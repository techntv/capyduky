// Sliding-window rate limiter.
// shortcut: counters live in one server copy's memory, so a client spread across copies gets a bit more; move to Redis if abuse shows up.
export function limiter(max, windowMs) {
  const hits = new Map();
  return (key, now = Date.now()) => {
    const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
    const ok = arr.length < max;
    if (ok) arr.push(now);
    hits.set(key, arr);
    if (hits.size > 10000) for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] >= windowMs) hits.delete(k);
    return ok;
  };
}
