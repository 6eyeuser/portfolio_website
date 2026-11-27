import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimit, RATE_LIMIT_WINDOW_MS } from "@/lib/rate-limit";

beforeEach(() => {
  resetRateLimit();
});

describe("checkRateLimit", () => {
  it("allows five messages per window and blocks the sixth", () => {
    const now = 1_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(checkRateLimit("visitor", now).allowed).toBe(true);
    }

    const blocked = checkRateLimit("visitor", now);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("keeps separate windows per key", () => {
    const now = 2_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) checkRateLimit("first", now);
    expect(checkRateLimit("first", now).allowed).toBe(false);
    expect(checkRateLimit("second", now).allowed).toBe(true);
  });

  it("allows again once the window has passed", () => {
    const now = 3_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) checkRateLimit("visitor", now);
    expect(checkRateLimit("visitor", now + RATE_LIMIT_WINDOW_MS + 1).allowed).toBe(true);
  });
});
