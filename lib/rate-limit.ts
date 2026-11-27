export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

type Bucket = number[];

/**
 * In-memory sliding window. Correct for a single long-lived process; on
 * serverless it is best-effort because instances do not share memory. Swap in
 * a shared store (Upstash Redis) before relying on it under bursty traffic.
 */
const buckets = new Map<string, Bucket>();

export type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

export function checkRateLimit(
  key: string,
  now: number = Date.now(),
  limit: number = RATE_LIMIT_MAX,
  windowMs: number = RATE_LIMIT_WINDOW_MS,
): RateLimitResult {
  const cutoff = now - windowMs;
  const recent = (buckets.get(key) ?? []).filter((timestamp) => timestamp > cutoff);

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    buckets.set(key, recent);
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  }

  recent.push(now);
  buckets.set(key, recent);

  if (buckets.size > 5000) {
    for (const [candidate, timestamps] of buckets) {
      if (timestamps.every((timestamp) => timestamp <= cutoff)) buckets.delete(candidate);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimit(): void {
  buckets.clear();
}
