/**
 * Very small in-memory rate limiter for the contact form.
 *
 * Note: memory is per server instance. That is fine for a single Node.js
 * server (Hostinger) and still useful on Vercel, where it limits bursts per
 * instance. For stricter limits across instances, swap this for a shared
 * store such as Upstash Redis.
 */

type Entry = { count: number; resetAt: number };

const store = new Map<string, Entry>();

export function rateLimit(key: string, { limit = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();

  // Occasionally clear expired entries so the map can't grow forever.
  if (store.size > 5000) {
    for (const [storedKey, entry] of store) if (entry.resetAt < now) store.delete(storedKey);
  }

  const entry = store.get(key);
  if (!entry || entry.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  entry.count += 1;
  return {
    allowed: entry.count <= limit,
    retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
  };
}
