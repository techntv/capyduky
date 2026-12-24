// Message bus between server copies: memory (dev/tests, one process) or Upstash Redis (production).
// publish/subscribe carry JSON; zadd/zrangebyscore/zremrangebyscore track room membership; incr counts gifts.
import Redis from 'ioredis';

export function memoryBus() {
  const subs = new Map(), z = new Map(), n = new Map();
  return {
    async publish(ch, msg) { const s = subs.get(ch); if (s) for (const fn of [...s]) fn(structuredClone(msg)); },
    subscribe(ch, fn) {
      if (!subs.has(ch)) subs.set(ch, new Set());
      subs.get(ch).add(fn);
      return () => { subs.get(ch)?.delete(fn); };
    },
    async zadd(key, score, member) { if (!z.has(key)) z.set(key, new Map()); z.get(key).set(member, score); },
    async zrangebyscore(key, min) { return [...(z.get(key) || [])].filter(([, s]) => s >= min).map(([m]) => m); },
    async zremrangebyscore(key, max) { const s = z.get(key); if (s) for (const [m, v] of s) if (v <= max) s.delete(m); },
    async incr(key, ttlSec) {
      const now = Date.now(), e = n.get(key);
      const v = e && e.until > now ? e.v + 1 : 1;
      n.set(key, { v, until: e && e.until > now ? e.until : now + ttlSec * 1000 });
      return v;
    },
  };
}

// the same bus with every channel and key (always the first argument) under a prefix
export const prefixBus = (bus, prefix) => Object.fromEntries(Object.entries(bus).map(([k, fn]) => [k, (key, ...args) => fn(prefix + key, ...args)]));

export function redisBus(url) {
  // lazyConnect: a function paused right after its response would otherwise leave a half-open connect that times out.
  // enableReadyCheck off: its INFO check fails once a SUBSCRIBE has gone out ("Connection in subscriber mode").
  const opts = { lazyConnect: true, enableReadyCheck: false, maxRetriesPerRequest: 2 };
  const log = (what) => (e) => console.error('redis ' + what + ':', e?.message || e);
  const cmd = new Redis(url, opts); cmd.on('error', log('cmd'));
  const handlers = new Map();
  let sub; // a subscribed connection can't run other commands, and only the WebSocket function needs one
  const subConn = () => {
    if (sub) return sub;
    sub = new Redis(url, opts); sub.on('error', log('sub'));
    sub.on('message', (ch, raw) => {
      const s = handlers.get(ch); if (!s) return;
      let msg; try { msg = JSON.parse(raw); } catch { return; }
      for (const fn of [...s]) fn(msg);
    });
    return sub;
  };
  return {
    async publish(ch, msg) { await cmd.publish(ch, JSON.stringify(msg)); },
    subscribe(ch, fn) {
      if (!handlers.has(ch)) { handlers.set(ch, new Set()); subConn().subscribe(ch).catch(log('subscribe')); }
      handlers.get(ch).add(fn);
      return () => {
        const s = handlers.get(ch); if (!s) return;
        s.delete(fn);
        if (!s.size) { handlers.delete(ch); subConn().unsubscribe(ch).catch(log('unsubscribe')); }
      };
    },
    async zadd(key, score, member) { await cmd.zadd(key, score, member); },
    async zrangebyscore(key, min) { return cmd.zrangebyscore(key, min, '+inf'); },
    async zremrangebyscore(key, max) { await cmd.zremrangebyscore(key, '-inf', max); },
    async incr(key, ttlSec) { const v = await cmd.incr(key); if (v === 1) await cmd.expire(key, ttlSec); return v; },
  };
}
