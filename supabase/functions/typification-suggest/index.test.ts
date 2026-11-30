import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateChatCompletion } from "npm:@lovable.dev/ai-gateway@0.1.13";
import { recordAiUsage } from "../_shared/ai-usage.ts";

vi.mock("npm:@lovable.dev/ai-gateway@0.1.13", () => ({ generateChatCompletion: vi.fn(), GatewayError: class extends Error {} }));
vi.mock("../_shared/ai-usage.ts", () => ({ recordAiUsage: vi.fn() }));
const contactId = "14172f96-3bcb-44d5-9444-99bc8e95463d";
const outcomeId = "11111111-1111-4111-8111-111111111111";
const typId = "22222222-2222-4222-8222-222222222222";
vi.mock("npm:@supabase/supabase-js@2", () => ({ createClient: () => ({
  auth: { getUser: async () => ({ data: { user: { id: "advisor" } } }) },
  from: (table: string) => {
    const data = table === "contacts" ? { id: contactId, tenant_id: "tenant" }
      : table === "outcome_typifications" ? [{ id: typId, label: "Solicita visita", sentiment: "positivo" }] : [];
    const q = { select: () => q, eq: () => q, or: () => q, order: () => q, limit: () => q,
      maybeSingle: async () => ({ data }), then: (resolve: (value: unknown) => unknown) => Promise.resolve({ data }).then(resolve) };
    return q;
  },
}) }));

let handler: (req: Request) => Promise<Response>;
afterEach(() => vi.unstubAllGlobals());
beforeEach(async () => {
  vi.clearAllMocks();
  vi.resetModules();
  vi.stubGlobal("Deno", { env: { get: () => "test" }, serve: (h: typeof handler) => { handler = h; } });
  vi.mocked(generateChatCompletion).mockResolvedValue({ choices: [{ message: { content: typId } }], usage: { prompt_tokens: 50, completion_tokens: 10, total_tokens: 60 } } as never);
  await import("./index.ts");
});

describe("typification model", () => {
  it("uses Gemini Flash and records exactly one attributed usage entry", async () => {
    const response = await handler(new Request("http://localhost", { method: "POST", headers: { Authorization: "Bearer test" },
      body: JSON.stringify({ contactId, outcomeId, note: "Pidió una visita" }) }));
    expect(await response.json()).toEqual({ typificationId: typId });
    expect(generateChatCompletion).toHaveBeenCalledWith(expect.objectContaining({ model: "google/gemini-3.8-flash", max_completion_tokens: 200 }), { maxRetries: 0 });
    expect(recordAiUsage).toHaveBeenCalledTimes(1);
    expect(recordAiUsage).toHaveBeenCalledWith({ tenantId: "tenant", userId: "advisor", surface: "typification_suggest", model: "google/gemini-3.8-flash", charge: false,
      inputTokens: 50, outputTokens: 10, totalTokens: 60 });
  });
});