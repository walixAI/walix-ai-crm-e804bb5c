import { describe, it, expect } from "vitest";
import { contextFingerprint, isCacheReusable } from "./cache";

const now = Date.parse("2026-11-30T12:00:00Z");
const row = (fp: string, daysOld: number) => ({ fingerprint: fp, updated_at: new Date(now - daysOld * 86_400_000).toISOString(), suggestions: [{ id: "ai-0" }] });

describe("contact suggestion cache", () => {
  it("reuses when the contact information did not change", () => expect(isCacheReusable(row("a", 1), "a", now)).toBe(true));
  it("regenerates when new messages or activity change the information", () => expect(isCacheReusable(row("a", 0), "b", now)).toBe(false));
  it("regenerates after 7 days even without changes", () => expect(isCacheReusable(row("a", 8), "a", now)).toBe(false));
  it("same information yields the same fingerprint", async () => expect(await contextFingerprint("x")).toBe(await contextFingerprint("x")));
});
