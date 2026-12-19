# Deep Interview Spec: Capybara Du Ký on real frameworks (React, Phaser, three.js, Vite, Express, helmet)

## Metadata
- Interview ID: capy-frameworks-1
- Rounds: 6 (plus Round 0 topology)
- Final Ambiguity Score: 18.25%
- Type: brownfield
- Generated: 2026-12-19
- Threshold: 0.2
- Threshold Source: default
- Initial Context Summarized: no
- Status: PASSED (pending approval)

## Clarity Breakdown
| Dimension | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Goal Clarity | 0.85 | 0.35 | 0.2975 |
| Constraint Clarity | 0.80 | 0.25 | 0.20 |
| Success Criteria | 0.80 | 0.25 | 0.20 |
| Context Clarity | 0.80 | 0.15 | 0.12 |
| **Total Clarity** | | | **0.8175** |
| **Ambiguity** | | | **0.1825** |

## Topology
| Component | Status | Description | Coverage |
|-----------|--------|-------------|----------|
| Game client | active | Turn the frozen 943 KB `public/index.html` into a Vite-built source project: React components, Phaser scenes and three.js modules installed from npm, tested with Vitest and Playwright | Goal, 3-phase migration, parity gates (AC 1-12) |
| Server | active | Move `/api/db` and `/api/login` onto one Express app with helmet; WebSocket stays its own function; tests on Vitest + supertest | AC 13-19 |

## Goal
Make the codebase maintainable and robust by replacing the frozen single-file artifact with a real source project (React 18, Phaser 3.80, three.js r128 from npm, bundled by Vite, tested with Vitest and Playwright) and the hand-wired API with Express + helmet. Players must not notice anything: the game looks and plays exactly as today and existing saves keep working.

## Constraints
- **Exact parity.** Same screens, 5 lands, mini-games, events, shops, both languages. Any behavior or visual difference is a bug.
- **Saves stay compatible.** localStorage keys (`capyDuKy.*`), account record shape (`name`, `h`, `data`, `savedAt`), password hashing (`SHA-256("capyDuKy|"+id+"|"+pw)`), account paths (`capyAccounts/a<hex>`), and every collection's document shape are unchanged.
- **Step-by-step client migration; the site stays playable and deployed after every phase:**
  1. Vite bundles the existing code; Phaser, three.js and React come from npm instead of CDNs; game code otherwise unchanged.
  2. Game logic split into modules (Phaser scenes, each three.js game, accounts, online/rooms, i18n, sound, storage).
  3. Screens moved from x-dc templates to React components one at a time; `support.js` (x-dc runtime) and Babel removed at the end.
- **Static files stay on Vercel's CDN.** Security headers for the page stay in `vercel.json`. Express + helmet handle only the API.
- **WebSocket stays a separate Vercel function** (`/api/ws`), using the same Node HTTP server pattern as today.
- **Vercel Hobby + Neon + Upstash stay** (free tier, personal use).
- **Audit protections stay** with identical status codes: account writes require the stored hash (403), deletes only for gifts (403), no account listing (403), write limit 240/min per IP (429), login limit, gift limits, size caps, gift amount whitelist.
- **The frozen-file rule is retired.** `source/` stays as the reference build for parity checks. Keeping the repo runnable as a claude.ai artifact is no longer a goal.
- **Ask before committing or pushing** (standing rule).

## Non-Goals
- Gameplay changes, redesign, new features, or fixing game bugs (parity first; fixes are separate work).
- Moving the game page behind Express.
- Changing hosting, the database or Redis.
- Per-player ownership for shops and user-made games (separate follow-up from the audit).
- TypeScript (not requested; see Open decisions).

## Acceptance Criteria
**Game client**
- [ ] 1. `npm run build` (Vite) produces the deployable site; `vercel.json` serves the Vite output from the CDN.
- [ ] 2. Phaser 3.80.1, three.js r128 and React 18.3.1 are npm dependencies at those exact versions; no game script loads from cdnjs or jsdelivr.
- [ ] 3. Phase 1 ships with game code unchanged except imports/bundling; Playwright parity suite passes.
- [ ] 4. Phase 2: no source module over ~800 lines; Phaser scenes, each three.js game, accounts, online/rooms, i18n, sound and storage are separate modules with Vitest unit tests for the non-visual logic (accounts, hashing, save/load, room/presence handling, i18n `L()`).
- [ ] 5. Phase 3: every screen is a React component; `support.js`, Babel and the `text/x-dc` script are gone from the build.
- [ ] 6. Phase 3: CSP in `vercel.json` drops `'unsafe-eval'`, `'unsafe-hashes'` (if React's check no longer trips it) and the CDN hosts; the browser reports no CSP violations during the Playwright suite.
- [ ] 7. Playwright parity suite plays: create account, log in on a second browser context, language choice, main menu, Land 1 movement/jump, Play online with two contexts seeing each other, one three.js mini-game, a gift between two accounts, save and reload; compares screenshots of key screens against the reference build (`source/`, served the same way) within a small pixel tolerance.
- [ ] 8. A save created by today's site (localStorage + server record) loads in every phase's build with identical progress (fixture-based test).
- [ ] 9. The ~140 template-placeholder 404s disappear by phase 3 (side effect of removing x-dc; not a separate fix).
- [ ] 10. Each phase deploys to production and passes the live smoke checks (page, API, WebSocket, gift via Redis, data persistence).
- [ ] 11. `npm run dev` runs Vite with the API and WebSocket available (proxy to the Express app/dev server).
- [ ] 12. Bundle size and first load are no worse than today's 943 KB HTML + CDN scripts (report numbers per phase).

**Server**
- [ ] 13. `/api/db` and `/api/login` are served by one Express app (one Vercel function, routed by `vercel.json`) with helmet and a shared JSON error handler.
- [ ] 14. Validation, rate limits and handlers keep their current logic (`lib/validate.js`, `lib/limit.js`, `lib/api.js` reused or moved, not rewritten).
- [ ] 15. `/api/ws` stays its own function; behavior unchanged (rooms, presence, gifts over Redis).
- [ ] 16. All current tests are ported from `node:test` to Vitest; HTTP-level tests use supertest against the Express app.
- [ ] 17. Every audit attack still fails with the same status: takeover 403, non-gift delete 403, account listing 403, write flood 429 at 240/min per IP.
- [ ] 18. API responses carry helmet's headers; JSON bodies and status codes are byte-identical to today for the game's requests.
- [ ] 19. Live checks after deploy: account create/login/save, gift delivery via Redis, data survives a redeploy.

## Assumptions Exposed & Resolved
| Assumption | Challenge | Resolution |
|------------|-----------|------------|
| "The code doesn't use Phaser/three.js/React" | They're loaded from CDNs inside the frozen file | Install them from npm and make them visible in source |
| helmet secures the whole site | helmet only covers Express responses; the page is CDN-served | helmet on the API only; page headers stay in `vercel.json` |
| One rewrite gets there faster | Nothing would work until everything works | 3 deployable phases |
| Vitest proves parity | Vitest can't see the screen | Vitest for logic + Playwright flows with screenshot comparison against the reference build |
| Phases 1-2 might be enough | Phase 3 is the largest piece | All 3 phases, each shippable; stopping early leaves a working site |
| Express should host the WebSocket too | Long-lived sockets would share the API function | WebSocket stays its own function |

## Technical Context
- `public/index.html`: x-dc markup template 299 KB / 1,217 lines (custom `{{ }}` syntax with `onClick="{{ … }}"` bindings, ~230 handlers); game code 611 KB / 6,262 lines in one `text/x-dc` script (77 class methods); CSS 95 KB; one inline phone-scaling script.
- Phaser via `boot() { const P = window.Phaser; … }`, one `Phaser.Game` (320×180, zoom 3, arcade gravity 760); three.js r128 lazily injected from cdnjs for 3D mini-games (4 start sites); React 18 + Babel live inside `support.js` (x-dc runtime, compiles with `new Function`).
- `public/claude-shim.js` provides `window.claude.use('db'|'room')`; after phase 3 it can become a normal module.
- Server: `lib/` (store, bus, rooms, validate, limit, api, http, ws-handler, env), `api/db.js`, `api/login.js`, `api/ws.js`; 20 `node:test` tests incl. the game's real account code (`test/_browser.js` extracts methods from `public/index.html`, which must be re-pointed once the code moves).
- Headers: CSP + nosniff + Referrer-Policy in `vercel.json`, mirrored by `dev/server.mjs`.

## Open decisions (defaults chosen, change in planning if wanted)
- Language: stay JavaScript (ES modules); TypeScript is out of scope.
- Reference build for Playwright: today's deployed version (`source/` + shim + account hunk, commit `dad0420`).
- Screenshot tolerance: small pixel threshold per screen; animated areas masked.

## Ontology (Key Entities)
| Entity | Type | Fields | Relationships |
|--------|------|--------|---------------|
| Game client | core domain | screens, Phaser scene, three.js games, i18n, sound | built by Vite; renders via React; talks to API layer |
| Migration phase | supporting | number (1-3), scope, gate | each ends in a deploy that passes parity checks |
| Reference build | supporting | source/ files, commit | Playwright compares the new build against it |
| Browser flow test | supporting | flows, screenshots, tolerance | Playwright; gate for every phase |
| Test suite | supporting | Vitest unit, supertest HTTP, Playwright | covers client logic, server, parity |
| Saves | core domain | localStorage keys, account record, hash | must load unchanged in every phase |
| Server | core domain | Express app, WebSocket function | serves the API layer |
| Express app | supporting | helmet, error handler, routes | hosts /api/db and /api/login |
| API layer | supporting | db, login, ws | validated by lib/validate, limits |
| Security headers | supporting | CSP, nosniff, Referrer-Policy, helmet | page: vercel.json; API: helmet |
| Frozen artifact | external/legacy | index.html, support.js | replaced; kept in source/ as reference |

## Ontology Convergence
| Round | Entity Count | New | Changed | Stable | Stability Ratio |
|-------|-------------|-----|---------|--------|----------------|
| 1 | 6 | 6 | - | - | - |
| 2 | 7 | 1 | 0 | 6 | 86% |
| 3 | 8 | 1 | 0 | 7 | 88% |
| 4 | 10 | 2 | 0 | 8 | 80% |
| 5 | 11 | 1 | 0 | 10 | 91% |
| 6 | 11 | 0 | 0 | 11 | 100% |

## Interview Transcript
<details>
<summary>Full Q&A (Round 0 + 6 rounds)</summary>

### Round 0 (topology)
**Q:** Two jobs: game client restructure (React/Phaser/three.js source, ends the frozen-file rule) and server (Express + helmet)?
**A:** Both jobs, add Vite for bundling and Vitest for testing.

### Round 1
**Q:** Must the restructured game look and play exactly like today, with saves still loading?
**A:** Exact parity.
**Ambiguity:** 48.5%

### Round 2
**Q:** Keep the page on Vercel's CDN with vercel.json headers; Express + helmet only for the API?
**A:** API only.
**Ambiguity:** 45%

### Round 3
**Q:** Migrate in 3 deployable steps (bundle, modules, React screens)?
**A:** Step by step.
**Ambiguity:** 36%

### Round 4 (contrarian)
**Q:** Vitest can't see the screen. Gate each phase with Vitest + Playwright screenshot flows against the frozen reference build?
**A:** Vitest + Playwright.
**Ambiguity:** 31%

### Round 5
**Q:** Server done = one Express app with helmet for db/login, WebSocket separate, tests on Vitest + supertest, audit attacks still fail with the same statuses?
**A:** Yes.
**Ambiguity:** 20.75%

### Round 6 (simplifier)
**Q:** Commit to phase 3 too (React screens, remove x-dc and Babel, drop 'unsafe-eval')?
**A:** All 3 phases.
**Ambiguity:** 18.25%
</details>
