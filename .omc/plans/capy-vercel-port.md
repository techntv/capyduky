# Plan: Capybara Du Ký → Vercel Hobby + Neon + Upstash

Status: **pending approval**. Final v3: consensus reached (Architect SOUND-WITH-CHANGES, Critic APPROVE-WITH-IMPROVEMENTS, round 2; all improvements applied).
Spec: `.omc/specs/deep-interview-capy-build-prompt.md`
Game source (artifact v1797503527-3a4e): line refs below are `index.html:N`.

## Requirements Summary
Serve the artifact game unchanged from Vercel. Replace `window.claude.use('db'|'room')` with a shim backed by our own API: Neon for docs, and in-instance rooms with Upstash Redis used only for cross-instance fan-out and gift delivery. Check passwords on the server and never send the hash out. Dev and tests need no cloud accounts. Personal, non-commercial Hobby use.

## RALPLAN-DR Summary

### Principles
1. **Game code is frozen** except two hunks: the shim `<script>` before `:9`, and the account hunk `:4792-4798` + `:4880-4904`.
2. **Prove the platform first.** The Step 1 WebSocket spike gates everything after it.
3. **Local-first fan-out.** Same-instance peers never touch Redis; Redis carries only cross-instance deltas and gifts.
4. **The server validates every input**; account hashes never leave the server.
5. **Reconnects are invisible to the game.** The shim hides 300 s resets; the game's own 2–3 s presence re-sends (`:2814`, `:5171`) refill state.

### Decision Drivers
1. $0 within the Hobby / Neon free / Upstash free quotas.
2. Zero game behavior change, including across socket resets.
3. Testable locally with no services.

### Viable Options
| | A. WS + in-instance rooms + Upstash cross-instance (chosen) | B. WS + Neon LISTEN/NOTIFY | C. HTTP polling, presence in Redis |
|---|---|---|---|
| Latency | real-time | real-time | ~1 s, choppy ghosts |
| Upstash use, 1 instance (usual at hobby scale) | membership only: ~1.1K cmds/room-hour (ZRANGEBYSCORE every 5 s + ZADD/ZREM every 20 s) → ~450 room-hours/mo | none | ~7.2K cmds/player-hour (SET+GET at 1 Hz) → ~70 player-hours/mo |
| Upstash use, spread across instances | + PUBLISH only on change (≤2 Hz) plus a 5 s keepalive: ≤7.2K/instance-room-hour while moving, ~0.7K idle | none | same as above |
| Vercel cost | sockets hold GB-hrs (360/mo) | same | ~1M invocations/mo ≈ 280 player-hours |
| Why not | — | LISTEN needs an unpooled connection per instance; NOTIFY at 2–10 Hz loads Postgres; Neon free scale-to-zero drops listeners | worse on both quotas and feel |

A is the only option that fits the free tier at typical hobby load (one instance). **Fallback:** if the spike or logs show sockets regularly spread across instances, move rooms to a room-native host (e.g. a Cloudflare Durable Object). That would be a separate plan. Quota figures assume Upstash free = 500K commands/month; check this at setup.

## Implementation Steps

### Step 0: Source in repo
- Copy the artifact files to `source/`. Write `source/SHA256SUMS` for both files (support.js `b795ee21…`; compute index.html's at copy time).
- Copy them to `public/`. The README gives `shasum -c source/SHA256SUMS` and `diff source/index.html public/index.html`; the diff must show only the two allowed hunks. (No custom check script.)

### Step 1: Platform spike (gate)
- `api/ws.js`: WebSocket echo per vercel.com/docs/functions/websockets (plain Node, `ws`, Fluid). `vercel.json`: `outputDirectory: "public"`, functions `api/*.js`, `index.html` with `Cache-Control: no-cache`.
- Preview deploy. Verify: static page served, WS connect + echo, forced close at ≤300 s (log it), and whether function memory can be lowered on Hobby (record the GB-hrs budget in the README).
- **Gate:** WS fails → stop and re-plan (option C or Durable Object).

### Step 2: Shim, `public/claude-shim.js`
- `clientId` = random, generated once per page load and held in memory (not sessionStorage).
- **db:** `doc(p).get()` → `{exists, id, data()}` (`exists` is a property; `data()` a method, per `:2890`, `:2634`); `set/update/delete`; `collection(c).add/doc/where('==')/orderBy/limit/get` → `{docs:[{id, data()}]}`; `onSnapshot` is supported **only** for `tyGifts where to==X` (the sole use, `:2630`): first a full query, then `gift:<to>` pushes over the socket.
- **room:** `join(name)` → `r` with `onPeers(cb, onClose)`, `presence(obj)`, `leave()`. Peer = `{peer: clientId, kind:'viewer', isMe, sameTab, presence}`, with `isMe = sameTab = (peer === myClientId)`. This covers the `sameTab` filters at `:2791`, `:3434` and the `isMe` filter at `:5148`. A second tab of the same browser shows as a separate player (documented).
- One socket. Ping every 20 s. Reconnect with backoff 0.5→8 s + jitter. On reconnect: rejoin every room with the same `clientId`, re-send the last presence, re-subscribe gifts and re-query once.
- Offline more than 10 s → call `cb({peers: []})` so ghosts clear. **Never call `onClose` except after `leave()`**: the game drops the room for good on `onClose` (`:2647`).
- Hidden tab more than 60 s → close the socket; reopen on visible.
- Add `<script src="./claude-shim.js"></script>` before `:9`.

### Step 3: Server core (`lib/`)
- `lib/store.js`: `memory()` and `neon(url)` objects with the same 7 methods (get/set/update/delete/add/query/close). Neon uses the `@neondatabase/serverless` `neon()` HTTP driver. Table `docs(coll text, id text, data jsonb, t bigint, primary key(coll,id))`; indexes `(coll, (data->>'to'))`, `(coll, (data->>'gid'))`, `(coll, t desc)`.
- `lib/bus.js`: `memory()` and `redis(url)` with publish/subscribe/zadd/zrange. Redis uses `ioredis` over TLS as a module-level singleton (`lazyConnect`, ref-counted SUBSCRIBE, auto-resubscribe after a thaw). `@upstash/redis` REST can't hold a SUBSCRIBE.
- `lib/rooms.js`: per-instance `Map(room → Map(clientId → {ws, presence, lastSeen}))`.
  - A rejoin with the same `clientId` replaces the entry.
  - **Socket close keeps the entry and its last presence for a 10 s grace period** before removing and broadcasting, so other players' ghosts don't rebuild on every 300 s reset.
  - Membership: ZSET `roomi:<name>` (member = instanceId, score = lastSeen).
    - **ZADD immediately when an instance gets its first socket in a room**, then every 20 s together with `ZREMRANGEBYSCORE -inf now-45s`.
    - Read every 5 s with a single `ZRANGEBYSCORE now-45s +inf`.
  - Cross-instance: only when another instance is a member, publish a coalesced frame `{inst, peers:[{clientId, presence}]}` on `room:<name>` **only when presence changed** (at most every 500 ms), plus a keepalive every 5 s.
    - Drop room frames carrying your own `inst`.
    - Remote peers expire in memory after 10 s without a frame.
    - Two emotes or chats less than 500 ms apart collapse to the last one, and remote ghosts move at about 2 Hz, smoothed by the game's lerp at `:2809` (documented, accepted).
- `lib/validate.js`:
  - collection ∈ {capyAccounts, tyShops, tyGifts, stGames, stComments}
  - id ≤ 200 chars; body ≤ 64 KB
  - `tyGifts.amt` ∈ {100,1000,2000}
  - `stComments.text` ≤ 500 chars
- `lib/limit.js`: in-memory sliding window, keyed `clientId` (sent in an `X-Client` header) + IP. Writes 60/min (the game saves about 21/min; `:4833`, tyShops every 10 s). Login 10/min per IP+id. `// shortcut: per-instance counters, move to Redis if abuse appears.` Gifts: Redis `INCR`+`EXPIRE` 10/min per IP (cross-instance, since gifts are currency).

### Step 4: API
- `api/db.js`: POST `{op, path|coll, data, query}`. Every read path (get, query, gift push) strips `h` from `capyAccounts`. A `capyAccounts` `set` without `h` keeps the stored `h` (server-side merge). A tyGifts **add** publishes `gift:<to>` with the doc; a delete publishes nothing. There is no self-instance filter on `gift:*`. Writes stay trusted otherwise (spec; README risk).
- `api/login.js`: POST `{id, h, hRaw}` → `{ok, rec}`. `rec` has no `h`; `matched` is `'h'|'hRaw'`.
- `api/ws.js`: messages `join/leave/presence/subGift/ping`.

### Step 5: Account hunk in `public/index.html` (the only game-logic change)
- `cloudGet(id)` (`:4792-4798`): returns `undefined` (no db) / `null` (name free) / `{exists:true}` (taken). Keeps `if (local || cloud)` at `:4883` correct.
- Login branch (`:4880-4904`), when `cloud` is `{exists:true}`, call `/api/login {id, h, hRaw}`:
  - **ok** → `rec = cloud = serverRec`, with `rec.h` set to the matched local hash (`h` or `hRaw`) **before** `:4900` stores it. The reads at `:4898`/`:4903` (`savedAt`, `data`) then see the real record.
  - **mismatch** → `rec = local` and `cloud = undefined`, then the existing local check runs. No `{exists:true}` ever reaches `:4891`/`:4899`/`:4900`.
  - **network error** → `cloud = undefined` (offline login path, so `best` never picks an empty cloud and `useData({})` can't wipe the local save).
- `h` is never undefined, so the autosave at `:4835` can't wipe it.
- `cloudPut` unchanged.

### Step 6: Cloud wiring
- Add Neon + Upstash through the Vercel Marketplace, then `vercel env pull .env.local`. `lib/env.js` picks neon/redis when `DATABASE_URL`/`REDIS_URL` are set, memory otherwise.
- `npm run migrate` (idempotent `CREATE … IF NOT EXISTS`) is run by hand, not at build.
  - Production: `vercel env pull --environment=production` → migrate.
  - Previews: enable the Neon integration's per-preview branch option if it exists. Otherwise previews share the production `DATABASE_URL` and the README says so. Check which applies at setup and record it.

### Step 7: Local dev
- `npm run dev` → `dev/server.mjs`: `node:http` serves `public/` and mounts `api/*` handlers plus `ws` on one port, with memory adapters.

### Step 8: Tests (node:test, no services)
- Server: every db op and query in use; `h` stripped on get/query/gift; a `capyAccounts` set without `h` keeps it; validation rejects; limits trip.
- Rooms: same-`clientId` rejoin replaces (no duplicate); close removes; two fake instances over the memory bus see each other; remote expiry after 10 s; no publish when alone.
- **Shim** (runs in Node 22 with global `WebSocket`, `globalThis.window = globalThis`, against `dev/server.mjs`):
  - force-close the socket → rejoin with the same id; for a solo player the `isMe`/`sameTab`-filtered peer list stays empty
  - a second client sees no remove/re-add of the first during the 10 s grace
  - gift `onSnapshot` delivers after a reconnect
  - offline more than 10 s → `cb({peers:[]})`; `onClose` is never called
- Account:
  - create → login from a fresh client → hash intact in store after 3 autosave cycles
  - **server mismatch + local match → local login, local `h` intact, no local save overwritten**
  - **`/api/login` network error → offline login, local save intact**

### Step 9: Preview verification
Two browsers on the preview:
1. Same land → `onlineCount` = 2.
2. Alone in a land after a forced reset → `onlineCount` = 1 (no self-ghost).
3. Kill the socket in DevTools → peers back within 10 s.
4. Stay 6 minutes, see at least one ≤300 s reset in the function logs → still connected.
5. A gift arrives in the other browser.
6. `curl` gift with `amt: 999999` → 400.
7. Create an account in A, wait 10 s (2 autosaves), log in from a private window B → success.
8. `curl` a `capyAccounts` get or query → no `h`.

### Step 10: Docs
- `README.md`:
  - local dev, Marketplace setup, `vercel deploy`
  - `npm run migrate`
  - Hobby limits: 300 s sockets, the GB-hrs figure from Step 1, Upstash 500K/mo, non-commercial → Pro before earning money
  - known risks: trusted account writes; client-side secret/ADMIN codes; a second tab counts as a separate player
  - backup: `pg_dump "$DATABASE_URL"`
  - the frozen-file check commands
- Rewrite `BUILD_PROMPT.md` to match this plan.

## Acceptance Criteria
1. `shasum -c source/SHA256SUMS` passes; `diff source/index.html public/index.html` shows only the two allowed hunks; `support.js` is identical.
2. `npm test` passes with no network.
3. `npm run dev` → the game loads with no console errors; two local tabs see each other.
4. Preview checks 9.1–9.8 all pass.
5. No response from any endpoint or socket message contains a `capyAccounts.h`.
6. README covers every item in Step 10.

## Risks and Mitigations
| Risk | Mitigation |
|---|---|
| WS on a plain Node function differs from the docs | Step 1 gate; re-plan before further work |
| Sockets spread across instances → Upstash cost goes up | 2 Hz coalesced, publish only when another instance is present; log instance count; fallback re-plan if regular |
| Hobby GB-hrs used up (feature blocked 30 days) | Close hidden tabs after 60 s; record the actual memory setting in Step 1; README warning |
| Account lockout via missing `h` | Step 5 sets `rec.h` from the matched hash + server keeps the stored `h`; tests in Steps 8 and 9.7 |
| Self-ghost / duplicates after reset | Stable `clientId`, replace-on-rejoin, remove-on-close; tests in Steps 8 and 9.2 |
| Neon cold start ~1 s | The game already waits up to 8 s (`:4795`) |
| Shared-IP households hitting limits, saves lost silently | Key on `clientId`+IP, 60/min covers about 21/min of saves |
| Accounts overwritable by anyone | Accepted per spec; README; token auth is a follow-up |

## ADR
- **Decision:** Option A: Vercel WebSocket functions with in-instance rooms; Upstash only for cross-instance frames, membership and gifts; Neon for docs; frozen game plus shim.
- **Drivers:** $0 quotas, no game behavior change, local testability.
- **Alternatives considered:** B (Neon LISTEN/NOTIFY), C (HTTP polling), a room-native host (Durable Objects; Architect's steelman).
- **Why chosen:** A is the only option that fits the free tier at the usual single-instance hobby load and keeps real-time ghosts. B fails on Neon connections and scale-to-zero; C costs more on both quotas.
- **Consequences:** Sockets reset every ≤300 s (hidden by the shim); cost grows if instances spread; account writes stay trusted.
- **Follow-ups:** token auth for account writes; move secret/ADMIN codes to the server; room-native host if instances spread; Redis-backed write limits if abuse appears.

## Changelog (v1 → v2)
- Fixed the account lockout (`:4900` `h` round-trip) and the "name taken" bug; widened the hunk to `:4880-4904`; the server keeps `h` on sets without it. (Critic C1/C2, Architect)
- Stable per-page `clientId`; `isMe = sameTab = own`; replace-on-rejoin; never call `onClose` except on leave; offline → empty peers. (Critic M3, Architect)
- Per-field TTL → ZSET membership + in-memory remote expiry. (Critic M4, Architect)
- Presence no longer stored in Redis; local-first; 2 Hz coalesced cross-instance frames only. Redid the quota math for A and C. (Critic M5, Architect)
- Generic snapshot engine replaced by a `gift:<to>` channel. (Architect, ultra cut)
- Added shim tests against the dev server. (Critic M6)
- Limits keyed by `clientId`+IP, in memory; login limited; gift limit per IP in Redis. (Critic minor, Architect)
- `h` stripped on every read path; `{id,h,hRaw}` documented; both hashes recorded; `outputDirectory` set; migrations manual, not run at build. (Critic minors)
- Neon HTTP driver and ioredis singleton specified. (Architect)
- Cut: `check-frozen.mjs` → `shasum` + `diff`; separate interface files → one object per adapter. (ultra)

## Changelog (v2 → v3, round 2)
- Login: mismatch → `rec = local`, `cloud = undefined`; network error → `cloud = undefined`; ok → `cloud = rec`. Tests for both fallbacks. (Critic N1, Architect 1)
- 10 s close grace so other players' ghosts don't churn every reset. (Architect 2)
- Immediate first ZADD; one `ZRANGEBYSCORE` read; ZREM only alongside ZADD; quota figures corrected to ~1.1K/room-hour. (Architect 3–4, Critic N2)
- Cross-instance frames sent only on change, plus a 5 s keepalive; emote collapse documented. (Architect 5)
- Gift channel: no publish on delete, no self-echo filter. (Architect 6)
- Line refs fixed (`:2791`, `:4883`); shim test asserts the filtered peer list, not `onlineCount`; preview migration target spelled out. (Critic)
