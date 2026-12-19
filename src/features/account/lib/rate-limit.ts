interface Bucket {
  count: number;
  resetAt: number;
}

/**
 * Small fixed-window limiter, keyed per user. It lives in the isolate's memory, so on a serverless
 * edge it is a best-effort brake on abuse, not a global guarantee: Supabase Auth keeps its own
 * server-side limits and every sensitive route also requires a fresh sign-in.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, Bucket>();

  return function allow(key: string, nowMs = Date.now()): boolean {
    if (buckets.size > 5000) {
      for (const [k, bucket] of buckets) if (bucket.resetAt <= nowMs) buckets.delete(k);
    }
    const bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= nowMs) {
      buckets.set(key, { count: 1, resetAt: nowMs + windowMs });
      return true;
    }
    bucket.count += 1;
    return bucket.count <= limit;
  };
}
