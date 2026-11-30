import { describe, it, expect } from "vitest";
import { telephonyMinutes } from "./callsReport";

describe("telephonyMinutes", () => {
  it("rounds each call up to the next minute for billing and ignores calls without duration", () => {
    const r = telephonyMinutes([{ duration_seconds: 61 }, { duration_seconds: 30 }, { duration_seconds: 0 }, { duration_seconds: null }]);
    expect(r.billedMinutes).toBe(3);
    expect(r.consumedMinutes).toBe(1.5);
    expect(r.calls).toBe(2);
  });
});
