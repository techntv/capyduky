// Presence rooms. Players on this server copy are tracked in memory; other copies are reached through the bus
// only when the membership set shows another copy in the same room (plan Step 3).
import { randomUUID } from 'node:crypto';

export function createRooms({
  bus, inst = randomUUID(), now = () => Date.now(),
  graceMs = 10000, remoteTtlMs = 10000, memberEveryMs = 20000, readEveryMs = 5000, minPubMs = 500, keepaliveMs = 5000, memberTtlMs = 45000,
} = {}) {
  const rooms = new Map();
  const mkey = (name) => 'roomi:' + name;
  const quiet = (p) => { Promise.resolve(p).catch(() => {}); };

  const peersOf = (r) => {
    const out = new Map();
    for (const rm of r.remote.values()) for (const p of rm.peers) out.set(p.peer, p);
    for (const [id, e] of r.local) out.set(id, { peer: id, presence: e.presence }); // local wins over a stale remote copy
    return [...out.values()];
  };
  const broadcast = (name) => {
    const r = rooms.get(name); if (!r) return;
    const peers = peersOf(r);
    for (const e of r.local.values()) if (!e.closedAt) e.client.send({ t: 'peers', room: name, peers });
  };
  const readMembers = (name, r) => {
    r.lastRead = now();
    quiet(bus.zrangebyscore(mkey(name), now() - memberTtlMs).then((m) => { r.others = m.some((x) => x !== inst); }));
  };
  const writeMember = (name, r) => {
    r.lastMember = now();
    quiet(bus.zadd(mkey(name), now(), inst));
    quiet(bus.zremrangebyscore(mkey(name), now() - memberTtlMs));
  };
  const teardown = (name) => { const r = rooms.get(name); if (r) { r.unsub(); rooms.delete(name); } };

  function open(name) {
    let r = rooms.get(name);
    if (r) return r;
    r = { local: new Map(), remote: new Map(), others: false, dirty: true, lastPub: 0, lastMember: 0, lastRead: 0 };
    r.unsub = bus.subscribe('room:' + name, (f) => {
      if (!f || f.inst === inst || !Array.isArray(f.peers)) return;
      r.remote.set(f.inst, { peers: f.peers, seen: now() });
      broadcast(name);
    });
    rooms.set(name, r);
    writeMember(name, r); // right away, so other copies notice us within one read
    readMembers(name, r);
    return r;
  }

  return {
    inst,
    join(name, client) {
      const r = open(name);
      const old = r.local.get(client.id);
      r.local.set(client.id, { client, presence: old ? old.presence : null, closedAt: 0 });
      r.dirty = true;
      broadcast(name);
    },
    presence(name, id, presence) {
      const e = rooms.get(name)?.local.get(id); if (!e) return;
      e.presence = presence; rooms.get(name).dirty = true;
      broadcast(name);
    },
    // like drop: only the socket that made the entry can end it (a late leave from an old socket keeps the new join)
    leave(name, id, send) {
      const r = rooms.get(name), e = r && r.local.get(id);
      if (!e || e.client.send !== send) return;
      r.local.delete(id);
      r.dirty = true;
      if (!r.local.size) teardown(name); else broadcast(name);
    },
    // socket closed: keep the player visible for graceMs so a quick reconnect doesn't make their ghost blink.
    // Only entries this socket made: a late close of an old socket must not end the player's newer join.
    drop(id, send) { for (const r of rooms.values()) { const e = r.local.get(id); if (e && !e.closedAt && e.client.send === send) e.closedAt = now(); } },
    tick() {
      const t = now();
      for (const [name, r] of [...rooms]) {
        let changed = false;
        for (const [id, e] of r.local) if (e.closedAt && t - e.closedAt >= graceMs) { r.local.delete(id); r.dirty = true; changed = true; }
        for (const [i, rm] of r.remote) if (t - rm.seen >= remoteTtlMs) { r.remote.delete(i); changed = true; }
        if (!r.local.size) { teardown(name); continue; }
        if (changed) broadcast(name);
        if (t - r.lastMember >= memberEveryMs) writeMember(name, r);
        if (t - r.lastRead >= readEveryMs) readMembers(name, r);
        if (r.others && ((r.dirty && t - r.lastPub >= minPubMs) || t - r.lastPub >= keepaliveMs)) {
          r.dirty = false; r.lastPub = t;
          const peers = [...r.local].map(([id, e]) => ({ peer: id, presence: e.presence }));
          quiet(bus.publish('room:' + name, { inst, peers }));
        }
      }
    },
    _rooms: rooms,
  };
}
