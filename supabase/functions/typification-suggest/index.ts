import type {} from "../_shared/generated/ai-gateway/models.d.ts";
import { generateChatCompletion, GatewayError } from "npm:@lovable.dev/ai-gateway@0.1.13";
import { recordAiUsage } from "../_shared/ai-usage.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { isUuid } from "../_shared/tenant-authorization.ts";
import { storedCallTypification } from "../_shared/call-suggestion.ts";

interface Body {
  contactId: string;
  outcomeId: string;
  callId?: string;
  note?: string;
}

/** Sugiere la tipificación más probable para un seguimiento según la conversación reciente. */
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (payload: unknown, status = 200) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  try {
    const auth = req.headers.get("Authorization") ?? "";
    if (!auth.startsWith("Bearer ")) return json({ error: "No autenticado" }, 401);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: auth } } },
    );
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) return json({ error: "No autenticado" }, 401);

    const body = (await req.json().catch(() => ({}))) as Partial<Body>;
    if (!isUuid(body.contactId) || !isUuid(body.outcomeId)) return json({ error: "Identificadores inválidos" }, 400);
    if (body.callId !== undefined && !isUuid(body.callId)) return json({ error: "Llamada inválida" }, 400);
    const { data: contact } = await supabase.from("contacts").select("id,tenant_id").eq("id", body.contactId).maybeSingle();
    if (!contact) return json({ error: "Contacto no disponible" }, 404);

    // Catálogo aplicable: del resultado elegido + globales del tenant.
    const { data: typs, error: tErr } = await supabase
      .from("outcome_typifications")
      .select("id, label, sentiment")
      .eq("tenant_id", contact.tenant_id)
      .or(`outcome_id.eq.${body.outcomeId},outcome_id.is.null`)
      .eq("is_active", true)
      .order("position", { ascending: true });
    if (tErr) return json({ error: tErr.message }, 500);
    if (!typs?.length) return json({ typificationId: null });

    const note = String(body.note ?? "").trim().slice(0, 1000);
    if (body.callId) {
      const { data: call, error } = await supabase.from("calls")
        .select("ai_summary,ai_suggestions").eq("id", body.callId)
        .eq("contact_id", body.contactId).eq("tenant_id", contact.tenant_id).maybeSingle();
      if (error || !call) return json({ error: "Llamada no disponible" }, 404);
      const saved = storedCallTypification(call, body.outcomeId, note, typs.map(t => t.id));
      if (saved) return json({ typificationId: saved, reused: true });
    }

    // Contexto: últimos mensajes de la conversación del contacto.
    const { data: convs } = await supabase
      .from("conversations")
      .select("id")
      .eq("contact_id", body.contactId)
      .order("last_message_at", { ascending: false })
      .limit(1);
    let transcript = "";
    if (convs?.length) {
      const { data: msgs } = await supabase
        .from("messages")
        .select("direction, body, created_at")
        .eq("conversation_id", convs[0].id)
        .order("created_at", { ascending: false })
        .limit(12);
      transcript = (msgs ?? [])
        .reverse()
        .map((m: any) => `${m.direction === "inbound" ? "Lead" : "Asesor"}: ${String(m.body ?? "").slice(0, 300)}`)
        .join("\n");
    }
    if (!transcript.trim() && !note) return json({ typificationId: null });

    const catalog = typs.map((t: any) => `- ${t.id}: ${t.label} (${t.sentiment})`).join("\n");
    const data = await generateChatCompletion({
        model: "google/gemini-3.8-flash",
        reasoning_effort: "low",
        messages: [
          {
            role: "system",
            content:
              "Eliges la tipificación que mejor describe la razón real por la que el lead avanza o no avanza. " +
              "El comentario del asesor es la fuente más importante: si existe, manda sobre la conversación. " +
              "Detecta objeciones implícitas aunque el lead no diga que no (lo está pensando, consulta con familia, espera dinero, dudas de validez, tiempo, etc.). " +
              "Responde SOLO con el id exacto de la lista, o con la palabra NINGUNA si ninguna aplica claramente.",
          },
          {
            role: "user",
            content: `Tipificaciones disponibles:\n${catalog}\n\nComentario del asesor:\n${note || "(sin comentario)"}\n\nConversación reciente:\n${transcript || "(sin conversación)"}`,
          },
        ],
        max_completion_tokens: 200,
    }, { maxRetries: 0 }).catch((error: unknown) => {
      if (!(error instanceof GatewayError)) throw error;
      console.error("[typification-suggest] gateway", error.code, error.httpStatus);
      return null;
    });
    if (!data) return json({ typificationId: null });
    await recordAiUsage({ tenantId: contact.tenant_id, userId: userData.user.id,
      surface: "typification_suggest", model: "google/gemini-3.8-flash", charge: false,
      inputTokens: data.usage?.prompt_tokens, outputTokens: data.usage?.completion_tokens,
      totalTokens: data.usage?.total_tokens });
    const raw = String(data?.choices?.[0]?.message?.content ?? "").trim();
    const match = typs.find((t: any) => raw.includes(t.id));
    return json({ typificationId: match?.id ?? null });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Error" }, 500);
  }
});
