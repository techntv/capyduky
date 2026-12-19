# Deep Interview Spec: Capybara Du Ký — self-hosted build prompt

## Metadata
- Interview ID: capy-build-prompt-1
- Rounds: 6 (+ Round 0 topology)
- Final Ambiguity Score: 16%
- Type: brownfield (existing game code in the artifact)
- Generated: 2026-12-18
- Threshold: 0.2
- Threshold Source: default
- Initial Context Summarized: yes
- Status: PASSED — pending approval

## Verdict on BUILD_PROMPT.md as written
The prompt was **not ready** to run. Five gaps:
1. It assumed Docker + Caddy + SQLite on "my server". The chosen host is Vercel Hobby, which has no disk, closes WebSockets after 300 s, and runs several server copies at once.
2. It fetched the source through the Artifact tool, which a plain `claude` terminal session does not have.
3. Security covered account reads only. `cloudPut` lets any browser overwrite any account.
4. Its done-checks (`docker compose up`, `https://localhost`) don't apply to the chosen host.
5. The tests assumed local SQLite.

## Clarity Breakdown
| Dimension | Score | Weight | Weighted |
|---|---|---|---|
| Goal Clarity | 0.87 | 0.35 | 0.30 |
| Constraint Clarity | 0.80 | 0.25 | 0.20 |
| Success Criteria | 0.85 | 0.25 | 0.21 |
| Context Clarity | 0.80 | 0.15 | 0.12 |
| **Total Clarity** | | | **0.84** |
| **Ambiguity** | | | **0.16** |

## Topology
| Component | Status | Description | Coverage |
|---|---|---|---|
| Source acquisition | active | Copy `index.html` + `support.js` into `source/` with sha256 | R3: copy now, never refetch |
| Client shim | active | `window.claude.use('db'\|'room')` backed by own server | Original prompt + R4: auto-reconnect/rejoin |
| Server | active | Vercel Functions: REST db API + WebSocket rooms | R4: Neon + Upstash; R6: swappable store |
| Security | active | Validation, gift whitelist, rate limits, server-side login | R2: server login check, writes still trusted |
| Hosting | active | Vercel Hobby, personal use | R1, R4, R5 |
| Verification | active | node:test with in-memory store + one preview deploy check | R6 |

## Goal
Produce a prompt that Claude Code can run without help to port the Capybara Du Ký artifact to Vercel. The game code stays unchanged. A shim replaces `window.claude.use('db')` and `use('room')`. Data goes to Neon Postgres, live room traffic goes through Upstash Redis pub/sub, and the result is a working free deployment for personal use.

## Constraints
- Do not reformat `index.html` or `support.js`. Allowed edits: the shim `<script>` tag and the login lines in `cloudGet`/`cloudPut`/login flow.
- Vercel Hobby, personal/non-commercial only. Functions max out at 300 s, so WebSockets close at that point. The shim must reconnect, rejoin rooms, re-send presence and re-subscribe snapshots on its own, with backoff.
- One WebSocket is pinned to one server copy. Cross-copy broadcast (rooms, `onSnapshot`) goes through Upstash Redis pub/sub.
- Data lives in Neon Postgres: table `docs(coll, id, data jsonb, t bigint, pk(coll,id))` with indexes for the queries in use.
- Both Neon and Upstash are added through the Vercel Marketplace, with env vars from `vercel env pull`.
- Storage and pub/sub sit behind small interfaces with in-memory versions. Local dev and tests need no external services.
- The build session reads https://vercel.com/docs/functions/websockets before writing the WebSocket code.
- Idle sockets count toward Hobby's 360 GB-hrs of provisioned memory. Close sockets when the tab is hidden for more than 60 s, and use the lowest function memory setting that works.

## Non-Goals
- Token or session auth for writes. Account saves stay overwritable by any browser (known risk, listed in README).
- Moving secret/ADMIN codes to the server (phase 2).
- Migrating data from the claude.ai or Netlify copies.
- Docker, Caddy, self-managed servers.

## Acceptance Criteria
- [ ] `source/index.html` and `source/support.js` match the recorded sha256 and are byte-identical to `public/` apart from the allowed edits (diff shown).
- [ ] `npm test` (node:test, in-memory store) passes: doc get/set/update/delete; collection add/where/orderBy/limit/get/onSnapshot; room join/presence/onPeers/leave; validation rejects a bad collection, an oversize body, `tyGifts.amt` not in {100,1000,2000}, and rate-limit overflow.
- [ ] `npm run dev` serves the game locally with no external services and no console errors.
- [ ] `GET` on a `capyAccounts` doc never includes `h`. `POST /api/login {id, hash}` returns ok/fail plus the save data on success.
- [ ] Vercel preview deploy: two browsers on the same land see `onlineCount` = 2. After a forced reconnect, or after 5+ minutes, they still see each other.
- [ ] On the preview, a tea-shop gift arrives in the other browser, and a curl gift with `amt: 999999` is rejected.
- [ ] An account created in browser A logs in from a private window B.
- [ ] README covers local dev, Marketplace setup (Neon, Upstash), deploy, Hobby limits (5-min sockets, 360 GB-hrs, non-commercial, move to Pro before earning money), and known risks (trusted saves, client-side codes).

## Assumptions Exposed & Resolved
| Assumption | Challenge | Resolution |
|---|---|---|
| "My server" with Docker | Where does it actually run? | PaaS, then free: Vercel Hobby |
| SQLite on disk | What if the platform has no disk? | Neon Postgres |
| One process holds all rooms | Vercel runs many copies at once | Upstash Redis pub/sub |
| WebSockets stay open | Hobby limit is 300 s | Shim auto-reconnects |
| Only reads need protecting | `cloudPut` overwrites any account | Server-side login check; writes stay trusted (user choice) |
| Artifact tool is available | Plain CLI sessions lack it | Copy files into `source/` |
| Tests need a real DB | Simplest version? | In-memory store + one preview check |

## Technical Context
- `index.html`: `<x-dc>` component on the `support.js` runtime (React 18 + dc-runtime). The runtime only fetches its own page and posts to a parent window when framed, which is harmless.
- Engines: Phaser 3.80.1 (320×180, zoom 3, arcade gravity 760); three.js r128; Web Audio oscillators; sprites drawn in code.
- db API used: `doc(path).get/set/update/delete`; `collection(c).add/doc/where('==')/orderBy/limit/get/onSnapshot`. Collections: capyAccounts, tyShops, tyGifts, stGames, stComments.
- room API used: `join(name)` → `onPeers(cb, onClose)` with peers `{peer, kind:'viewer', isMe, sameTab, presence}`, `presence(obj)`, `leave()`.
- Login flow around lines 4790–4900: `cloudGet` reads the record, the browser compares the SHA-256 `h`, and `cloudPut` writes `{name, h, data, savedAt}`.

## Ontology (Key Entities)
| Entity | Type | Fields | Relationships |
|---|---|---|---|
| Game client | core | index.html, support.js | uses Shim |
| Shim | core | db, room, reconnect | talks to API + WebSocket |
| Doc | core | coll, id, data, t | stored in Neon |
| Room | core | name, peers, presence | fanned out through Upstash |
| Account | supporting | id, name, h, data, savedAt | a Doc in capyAccounts; checked by login endpoint |
| Host | external | Vercel Hobby, Neon, Upstash | runs Server |

## Interview Transcript
<details><summary>6 rounds</summary>

- R0 Topology: 6 components → **Looks right**
- R1 Where does it run? → **PaaS**
- R2 Account strictness? → **Server login, no tokens**
- R3 Source files? → **Copy into project now**
- R4 Which PaaS (contrarian: no disk)? → asked for something free like Vercel → **Vercel + Neon + Upstash**
- R5 Personal/non-commercial? → **Yes**
- R6 Testing (simplifier)? → **Swappable store + preview**
</details>
