import { describe, it, expect, vi } from "vitest";

describe("recoveryHash", () => {
  it("deja de contar como recuperación después de usarse", async () => {
    window.location.hash = "#access_token=abc&type=recovery";
    vi.resetModules();
    const m = await import("./recoveryHash");
    expect(m.readRecoveryHash().isRecovery).toBe(true);
    m.consumeRecoveryHash();
    expect(m.readRecoveryHash().isRecovery).toBe(false);
    expect(m.getInitialHash()).toBe("");
  });
});
