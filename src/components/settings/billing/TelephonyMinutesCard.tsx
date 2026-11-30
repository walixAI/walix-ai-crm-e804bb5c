import { useQuery } from "@tanstack/react-query";
import { Phone } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { readAllPages } from "@/lib/queries/paginate";
import { telephonyMinutes } from "@/lib/reports/callsReport";

/** Minutos de llamadas del mes en curso (informativo, sin costo). */
export function TelephonyMinutesCard({ tenantId }: { tenantId: string }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["billing-telephony-minutes", tenantId],
    queryFn: async () => {
      const now = new Date();
      const from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      const rows = await readAllPages((a, b) => supabase.from("calls").select("id, direction, duration_seconds")
        .eq("tenant_id", tenantId).gte("created_at", from).order("created_at").order("id").range(a, b));
      return {
        all: telephonyMinutes(rows),
        out: telephonyMinutes(rows.filter((r) => r.direction !== "inbound")),
        inb: telephonyMinutes(rows.filter((r) => r.direction === "inbound")),
      };
    },
  });
  const month = new Date().toLocaleDateString("es-MX", { month: "long", year: "numeric" });
  const items = data ? [
    { label: "Minutos consumidos", value: data.all.consumedMinutes.toLocaleString("es-MX") },
    { label: "Minutos facturados", value: data.all.billedMinutes.toLocaleString("es-MX") },
    { label: "Salientes / Entrantes", value: `${data.out.billedMinutes} / ${data.inb.billedMinutes}` },
    { label: "Llamadas con duración", value: data.all.calls.toLocaleString("es-MX") },
  ] : [];
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 font-semibold"><Phone className="h-4 w-4 text-primary" /> Minutos de llamadas · <span className="capitalize">{month}</span></div>
      {isError ? <p className="mt-3 text-sm text-destructive">No se pudieron cargar los minutos.</p> : (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {isLoading ? [...Array(4)].map((_, i) => <Skeleton key={i} className="h-12" />) : items.map((m) => (
            <div key={m.label}><div className="text-xs text-muted-foreground">{m.label}</div><div className="text-xl font-semibold tabular-nums">{m.value}</div></div>
          ))}
        </div>
      )}
      <p className="mt-3 text-xs text-muted-foreground">Según la duración que reporta el proveedor de telefonía; los facturados redondean cada llamada al minuto siguiente. Solo informativo, no se cobra en Walix.</p>
    </Card>
  );
}
