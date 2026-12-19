# Plan: Capybara Du Ký on React, Phaser, three.js, Vite, Express + helmet (pnpm)

Status: **PENDING APPROVAL** (consensus reached: Architect SOUND WITH CHANGES, Critic APPROVE WITH CHANGES; all changes applied in v3)
Spec: `.omc/specs/deep-interview-capy-frameworks.md` (ambiguity 18.25%)
Package manager: **pnpm** (user request, mid-planning)

## Requirements Summary
Replace the frozen artifact (`public/index.html` 943 KB, `public/support.js` x-dc runtime) with a Vite-built source project using React 18.3.1, Phaser 3.80.1 and three.js r128 from npm, and move `/api/db` + `/api/login` onto one Express 5 app with helmet. Exact parity, saves unchanged, deployable after every phase. Tests: Vitest (+ supertest), Playwright, and an exact template-equivalence oracle.

## Facts the plan is built on (checked in the repo / on Vercel)
- `public/support.js:1-349` **contains React + ReactDOM 18.3.1**; its loader `hn()` (`:351`) only falls back to jsdelivr when `window.React/ReactDOM` are missing, so no React comes from a CDN today. **Babel is never loaded** (only `<x-import>` jsx uses it; `index.html` has none).
- The game script (`<script type="text/x-dc">`) runs through `new Function("DCLogic","StreamableLogic","React", code + ";return Component")` (`support.js:350-351`), the only reason the CSP needs `'unsafe-eval'`. The runtime also puts `DCLogic` on `window` and exposes `window.__dcRegistry` / `window.__dcAnnotatedTemplate` (`support.js:351`).
- **`DCLogic.setState` is synchronous** (`__setLogicState` merges into `this.logic.state`, then bumps a version), lifecycle calls are wrapped in try/catch + `console.error`, and there is an error boundary. The game calls `setState` 122× and its Phaser loop reads `this.state` every frame. `data-props` defaults (`sound:true`, `lives:3`, `eventPreview:'auto'`, `index.html:1229`) back `this.props.*`. The game only defines `componentWillUnmount` (`:4919`).
- The runtime replaces `<x-dc>` with `div#dc-root`, renders inside `div.sc-host[data-sc-name]`, and injects head CSS: `html,body{height:100%;margin:0}#dc-root,#dc-root>.sc-host{height:100%}` (`jt`) plus `.sc-placeholder`/`.sc-interp` rules (`Dt`) (`support.js:350-351`). It adds `data-dc-tpl` to every element and keys children as `g + "|" + xe(t)` / `$index` Fragments (`Oe`, `we`).
- The template's `{{ }}` is a tiny expression language (path, `===`/`!==`/`==`/`!=`, `!`, literals) over **`renderVals()`** (`index.html:7364-7371`): `sc-if` 301×, `sc-for` (`list`/`as`/`$index`) 52×, 194 `onClick="{{`, 10 `ref="{{`. `<x-dc><helmet>` (`:13-124`) holds CSS/`<link>`/`<style>` with no bindings; more styles sit outside `<x-dc>` at `:1` and `:4-8`.
- Game class: constructor `:1231-4357` (3,127 lines, 291 `this.x = fn` closures over shared locals); `boot()` `:5663-7362` (1,700 lines, `class Level extends P.Scene` inside, retries `window.Phaser` 100× every 100 ms); 65 prototype methods (~1,400 lines). three.js loads in **2** places: `:2299-2301` and `needThree` `:3195`.
- npm vendor files are **byte-identical** to the cdnjs files the page uses: `phaser@3.80.1/dist/phaser.min.js` (sha256 `62081f6a1b51d040…`) and `three@0.128.0/build/three.min.js` (`9274bbcec8d96168…`).
- Vite 8.4.4 on the real page: the build fails on a bare `import('three')` in the inline script; Lightning CSS rewrites every inline `<style>`; with no `index.html`, Vite fails with `UNRESOLVED_ENTRY`.
- `lib/http.js:5-31` is the API's response contract: any content type parsed, empty body → `{}`, bad JSON → 400 `{error:'bad json'}`, > 80 KB → 413 `{error:'too big'}`, non-POST → 405 `{error:'POST only'}`, `content-type: application/json`, `cache-control: no-store`.
- Tests read `public/index.html` and `public/claude-shim.js` (`test/_browser.js:6-7`, `test/shim.test.js:28`); `account.test.js` runs 3 isolated fake browsers at once; `dev/server.mjs` applies the current `vercel.json` headers to whatever it serves.
- **Vercel:** `DATABASE_URL`, `REDIS_URL` (and the Neon/Upstash family) target **both preview and production**, so preview deployments read and write the production database and Redis. Docker 29.2.0 is installed but its daemon is not running.

## RALPLAN-DR Summary

### Principles
1. **Parity is the product.** Diffs are found by exact gates (byte equality, element-tree equality, state assertions); pixel checks only where pixels are deterministic.
2. **Always shippable.** Every phase, Phase 0 included, ends in a production deploy with a scripted smoke test and a rollback path.
3. **Move, don't rewrite.** Code is relocated verbatim; semantics the game relies on (synchronous state, lifecycle error handling, template scope, runtime-injected DOM/CSS, keys) are preserved by small ports of the existing runtime, not replaced by framework defaults.
4. **Contracts are frozen.** localStorage keys, account record shape, hash format, account paths, collection shapes, API status codes and bodies.
5. **Smallest framework surface.** Use a framework where it removes custom machinery; never ship two copies of a library or dead weight.

### Decision Drivers
1. Exact parity, including saves and the API's edge-case responses.
2. Risk containment on 6,262 untested game lines.
3. Maintainability: readable, testable modules.

### Viable Options

**Client order**
- **A′ (chosen): 0 → S → 1 (Vite + npm vendor files) → 2′ (React replaces the x-dc runtime; game class verbatim) → 3′ (split into modules).** The runtime is thin and deterministic, so the swap has an exact oracle; the split then happens on real ES modules.
- **A (spec order): 1 → modules → React.** Cons: every installer must be injected from inside the `text/x-dc` script that `new Function` evaluates, and tests must reach a class that only exists inside `support.js`. Viable but more glue, weaker checks. **Rejected in favor of A′; needs the user's approval (amendment 1).**
- **B: big-bang rewrite.** Invalidated: the user chose step-by-step (spec round 3); violates principle 2.

**Phase 1: frozen page vs Vite**
- **P1-a (chosen): frozen HTML outside Vite's HTML pipeline**, emitted by a plugin with listed URL substitutions only.
- **P1-b: Vite processes `index.html`.** Invalidated: reproduced build failure on the inline script and CSS rewriting (129-line diff).

**Phase 2′: React host semantics**
- **H-a (chosen): port `DCLogic` and its host into `src/dc.js`** (synchronous state, version re-render, lifecycle try/catch, error boundary, props refresh, `setState` callback after commit, `forceUpdate`, `#dc-root`/`.sc-host`, `jt`/`Dt` CSS).
- **H-b: game class as `React.Component`.** Invalidated: React 18 batching breaks read-after-write and the per-frame Phaser reads; a lifecycle error would unmount the app.

**Phase 2′: template conversion**
- **C1 (chosen): codemod → JSX `render(v)`, checked by an element-tree oracle**, then one screen extracted per commit.
- **C2: hand translation.** Rejected: 301 `sc-if`, 52 `sc-for`, 194 handlers by hand, no oracle.
- **C3: per-screen strangler via `<x-import component-from-global-scope>`.** Rejected: hooks need one shared React, so surgery on `support.js:1-349`; more glue for the same end state.

**Oracle**
- **Element trees with tagged function stubs and keys (chosen).** Checks handlers, refs, keys and controlled inputs.
- **Static markup (`renderToStaticMarkup`).** Rejected: blind to 194 handlers, 10 refs and remount behavior.

**Server**
- **S1 (chosen): `createApp(deps)` Express app as one Vercel function behind `vercel.json` rewrites, reusing `readJson`.** Identical responses by construction.
- **S1′: `express.json` + mapped errors.** Fallback only (more edge cases).
- **S2: zero-config Express preset.** Invalidated: competes with the static output and `/api/ws`.

**Playwright environment**
- **Local, pinned `@playwright/test@1.66.1` (chosen).** One Mac, no CI.
- **Pinned Docker image.** Rejected for now: daemon not running, macOS `node_modules` can't be mounted, adds nothing without CI.

## Spec amendments (require the user's approval before execution)
1. **Order:** client phases become 1 → 2′ (React replaces x-dc) → 3′ (modules), instead of 1 → modules → React.
2. **"Screens one at a time":** the whole template switches to JSX in one step, gated by the exact element-tree oracle; then each screen is extracted into its own component in its own deployable commit.
3. **"React from npm" in phase 1:** React stays the copy inside `support.js` (self-hosted) during phase 1; npm React arrives in phase 2′ when `support.js` is removed (avoids two Reacts).
4. **Canvas and online parity by state, not screenshots:** spec AC 7 asks for screenshots of key screens; DOM screens keep screenshot gates, but the Phaser/three.js canvases and online flows are checked by state (HUD text, WebSocket presence frames, save fixture), because headless canvas pixels are not deterministic.
5. **Reference build:** `.reference/` (today's deployed page at commit `dad0420`, built with `git archive`) replaces `source/` as the parity reference; `source/` stays as the original artifact for history.
6. **Preview deployments use the production database and Redis:** preview smoke tests write real (prefixed) data; there is no separate preview database.

## Implementation Steps

### Phase 0: pnpm, tests, reference build, parity harness (deploys; no user-visible change)
1. **pnpm:** `corepack enable`; `pnpm import` → `pnpm-lock.yaml` (lockfile v9); delete `package-lock.json`; `"packageManager": "pnpm@12.18.0"`; `.npmrc` `save-exact=true`; Vercel env `ENABLE_EXPERIMENTAL_COREPACK=1` (all environments); verify the build log shows pnpm 12.18.0, else `installCommand: "npx pnpm@12.18.0 install --frozen-lockfile"`.
2. **Scripts** (`package.json`): `dev` (Phase 0-S: `node dev/server.mjs`; from Phase 1: `node scripts/dev.mjs` = Vite + API), `build` (Phase 0-S: `node -e ""` no-op with `outputDirectory: public`; from Phase 1: `vite build`), `test` (`vitest run`), `e2e` (`playwright test`), `smoke` (`playwright test tests-e2e/smoke.spec.js`), `ref:build` (`node scripts/ref-build.mjs`), `migrate` (unchanged).
3. **Docs and tooling:** README commands → pnpm; `.claude/launch.json` `runtimeExecutable: "pnpm"`; the EADDRINUSE hint in `dev/server.mjs`; `.gitignore`: `dist/`, `.reference/`, `test-results/`, `playwright-report/`, `tests-e2e/.smoke-last.json`. No CI exists; checks run locally and on Vercel.
4. **Vitest:** port the 20 tests from `node:test`; `vitest.config.js` `test.include: ['test/**/*.test.js']`.
5. **Reference build:** `scripts/ref-build.mjs` runs `git archive dad0420 public vercel.json` into `.reference/`. `dev/server.mjs` gains `--root <dir>` and `--headers <file>`; the reference is always served with its own `.reference/vercel.json`.
6. **Playwright** (`@playwright/test@1.66.1`; `pnpm exec playwright install chromium`, ~150 MB, asked before downloading), run locally:
   - Network: cdnjs + Google Fonts served from a committed HAR (`tests-e2e/cdn.har`, recorded once from the reference with `routeFromHAR`); `document.fonts.ready` awaited.
   - Determinism: `page.clock.install({ time: '2026-12-19T09:00:00Z' })` with `pauseAt`/`runFor`; seeded `Math.random`; `prefers-reduced-motion`.
   - **DOM screens** (login, language, menu, shop, events, outfits, souvenirs, more-games list, settings): `toHaveScreenshot` with `maxDiffPixels: 50`, `threshold: 0.1`, masks listed in `tests-e2e/masks.js` (snow, moon, sleigh only).
   - **Canvas/online flows assert state:** HUD text (`Land 1/5`, coins, hearts), zero console errors, WebSocket frames (`page.on('websocket')`) showing presence `x` changing after arrow keys and both contexts in each other's peer list; the 3D mini-game opens and its loading text disappears.
   - Flows: create account → language → menu; log in from a second context; Land 1 move/jump; Play online with two contexts; one 3D mini-game; gift between two accounts; save → reload → same progress.
   - CSP watcher (`ReportingObserver`, buffered): only the 3 known x-dc `script-src-attr` reports allowed until phase 2′, zero after.
7. **Save fixtures:** localStorage snapshot + server account record from a reference session in `tests-e2e/fixtures/`; a test loads them into the build under test and checks identical progress.
8. **Metrics** (`tests-e2e/metrics.spec.js`): bytes transferred until the menu is visible, and median time-to-menu over 5 runs. Thresholds: bytes ≤ reference; time ≤ reference × 1.10.
9. **Live smoke** (`tests-e2e/smoke.spec.js`, `BASE_URL=<deployment>`): page 200; create a `smoke-<timestamp>` account; log in from a second context; save and read back; gift between two smoke accounts delivered over the WebSocket; read back the account recorded by the previous run in `tests-e2e/.smoke-last.json` (first run: skip that check and create the file). Previews: send `x-vercel-protection-bypass` with the project's automation bypass secret if Deployment Protection is on. Preview and production both write to the production database (amendment 6); the user is asked before the first production write. Smoke accounts can't be deleted through the API; the prefix marks them.
10. **Gate:** `pnpm test`, `pnpm e2e` (reference vs reference, run 3× to confirm stability), preview + production deploy, smoke. **Rollback:** Vercel Instant Rollback + `git revert`.

### Phase S: API on Express + helmet
1. `pnpm add express@5.3.0 helmet@9.0.0`; `pnpm add -D supertest`.
2. `lib/app.js` exports `createApp({ store, bus })` and `ipOf`:
   - `app.disable('x-powered-by')`, `app.set('etag', false)`;
   - `helmet({ contentSecurityPolicy: false, referrerPolicy: false })` (both stay in `vercel.json`);
   - body via the existing `readJson` (moved from `lib/http.js`);
   - `app.post('/api/db', …)` → `handleDb`, `app.post('/api/login', …)` → `handleLogin`, `app.all('*')` → 405 `{error:'POST only'}`; no `/api/rest` alias;
   - replies: `res.status(s).set('content-type','application/json').set('cache-control','no-store').send(JSON.stringify(obj))`;
   - error middleware: `Bad` → its status and `{error}`; else `console.error` + 500 `{error:'server error'}`.
3. `api/rest.js`: `export default createApp(deps())`; `vercel.json` rewrites `/api/db` and `/api/login` → `/api/rest`. Preview check: Express sees the original path (`req.originalUrl`); if not, switch to distinct destinations `/api/rest?fn=db` / `?fn=login` and route on the query. Then delete `api/db.js`, `api/login.js`, `lib/http.js`.
4. `dev/server.mjs` mounts `createApp({ store, bus })`; WebSocket unchanged; `api/ws.js` unchanged.
5. **Golden responses:** before the change, record status, body and `content-type` from the current server for every case; supertest asserts the same after: every game request shape, every audit attack (takeover 403, non-gift delete 403, account listing 403, write flood 429 at 240/min/IP, login limit 429, gift limit 429), bad JSON 400, > 80 KB 413, empty body, `text/plain` body, scalar JSON, GET 405; helmet headers present.
6. **Gate:** Vitest; preview deploy → path check, header dump (no duplicate CSP/Referrer-Policy), smoke; production deploy + smoke. Rollback as Phase 0.

### Phase 1: Vite build, vendor files from npm, zero CDN scripts
1. `pnpm add -D vite@8.4.4`; `pnpm add phaser@3.80.1 three@0.128.0`.
2. Move `public/index.html` → `legacy/index.html`; `public/` keeps `support.js` and `claude-shim.js` (copied unchanged).
3. `vite.config.js` plugin `frozenPage()`:
   - provides Rollup's input as an empty virtual module (Vite needs one);
   - copies `node_modules/phaser/dist/phaser.min.js` and `node_modules/three/build/three.min.js` as hashed assets;
   - in `generateBundle`, emits `dist/index.html` = `legacy/index.html` with exactly these substitutions: the cdnjs Phaser URL and the 2 cdnjs three.js URLs (`:2301`, `:3195`) → the hashed asset paths; nothing else touched;
   - dev: middleware serves the same transformed page (bypassing `transformIndexHtml`) and the vendor files at their asset paths.
4. **Byte-identity gate** (Vitest): `dist/index.html` equals `legacy/index.html` after reversing the listed substitutions; the inline phone-scaling script keeps its CSP hash.
5. `pnpm dev` (spec AC 11): `scripts/dev.mjs` starts `dev/server.mjs` on 3001 and Vite with `server.proxy: {'/api': {target:'http://localhost:3001', ws:true}}`. No CSP in dev (Vite's client needs inline scripts); CSP is checked on built output.
6. `vercel.json`: `buildCommand: "pnpm build"`, `outputDirectory: "dist"`; CSP `script-src` drops cdnjs and jsdelivr.
7. Tests: `test/_browser.js` reads `legacy/index.html`; shim path unchanged.
8. **Oracle spike** (end of Phase 1, before relying on amendment 2): prove capture and x-dc rendering on 3 screens (see 2′.6). If it fails, stop and return to the user with Option A.
9. **Gate:** Vitest (incl. byte identity, exact versions in `package.json`); Playwright parity vs `.reference/`; zero cdnjs/jsdelivr requests in the network log; metrics; preview + production deploy + smoke.

### Phase 2′: React replaces the x-dc runtime (game logic verbatim)
1. `pnpm add react@18.3.1 react-dom@18.3.1`.
2. `src/dc.js`: line-by-line port of `DCLogic` and its host from `support.js:350-351`: synchronous merge + version re-render, `setState` callback after commit, `forceUpdate`, `logic.props` refreshed each update with the `data-props` defaults, lifecycle try/catch, error boundary (`getDerivedStateFromError` + `componentDidCatch` logging), `div#dc-root` > `div.sc-host[data-sc-name]`, and the `jt` + `Dt` head CSS. Unit tests compare its behavior with the original class loaded from a kept copy of `support.js` in a vm.
3. `src/game/Component.js`: the `text/x-dc` script moved verbatim; only `export`, `import { DCLogic, StreamableLogic } from '../dc.js'` and `import React from 'react'` added. Vendor loading: `src/main.js` keeps Phaser as a classic `<script src>` to the hashed npm file in `index.html` (so `window.Phaser` exists before `boot()`); the 2 three.js URLs use `import threeUrl from 'three/build/three.min.js?url'` (one-line edit each).
4. `scripts/xdc-to-jsx.mjs` codemod → `src/game/view.jsx` exporting `render(v, logic)`, `v = logic.renderVals()`: null-safe paths, `===`/`!==`/`==`/`!=`/`!`/literals, `sc-if value`, `sc-for list/as/$index`, 10 refs, `value`/`checked` undefined → `''`/`false`, style strings converted like `st()`, `class` → `className`, and **x-dc's keys** (`g|xe(t)`, `$index` Fragments) so reconciliation, and the Phaser host div, behave as today. Codemod fixture tests.
5. Head: the new `index.html` keeps `index.html:1` and `:4-8` styles in order, then the Google Fonts `<link>` tag, then `public/game.css` (the `<helmet>` CSS, served unchanged), all at the end of `<head>` as the runtime placed them.
6. **Element-tree oracle:**
   - Capture: a Playwright `addInitScript` traps `window.DCLogic` (setter) and wraps `prototype.setState`; the first call yields the game instance; `inst.renderVals()` is serialized with every function replaced by a tagged stub named after its key path and refs as markers. No change to the page.
   - States: `tests-e2e/oracle-states.js` lists them: each `screen` value × `vi`/`en` × each `eventPreview` value × lands 1-5, plus generated variants flipping each `sc-if` path once per snapshot.
   - Compare (Vitest, jsdom): load a kept copy of `support.js` with only `<x-dc>` present (no `text/x-dc` script), force compilation with `__dcAnnotatedTemplate(root)`, take `__dcRegistry[root].tpl`, render each snapshot to a React element tree, strip `data-dc-tpl`, and compare type, props (incl. handler tags) and keys with `view.jsx`'s tree.
7. Remove `support.js`, the x-dc template and script from the build; `src/main.js` renders `<Host logic={Component} props={defaults} />` into the page and runs the phone-scaling helper after render (inline script and its CSP hash removed). `public/claude-shim.js` stays a classic script. Retire the phase-1 byte-identity test; `test/_browser.js` reads `src/game/Component.js`.
8. One commit per screen: extract `Login`, `Language`, `Menu`, `Lands`, `Shop`, `Events`, `Outfits`, `Souvenirs`, `MoreGames`, `Settings` from `view.jsx`; each passes the oracle and Playwright and is deployable.
9. CSP: drop `'unsafe-eval'` and the inline-script hash; keep `'unsafe-hashes'` + React's `return;` hash only if the CSP watcher still reports the probe.
10. **Gate:** oracle; Playwright parity; zero CSP violations; zero template-placeholder 404s; `dist/` has no `support.js`/`text/x-dc`; metrics; deploy + smoke.

### Phase 3′: split the game into modules
1. Constructor sections move verbatim into installers called in the original order (`installShop.call(this, shared)`, `installOnline…`); captured constructor locals are hoisted into one `shared` object first (reassigned `let`s become `shared.x`, the only textual change), listed per installer in its file header.
2. `boot()`'s scene → `src/game/phaser/level.js` `makeLevel(P, game, deps)`; each three.js mini-game → `src/game/three/<name>.js`.
3. The 65 prototype methods move into topic modules attached with `Object.assign(Component.prototype, …)`.
4. Modules required by the spec: `accounts`, `storage`, `i18n`, `sound` (Web Audio), `online` (rooms/presence/gifts), `shop`, `events`, `phaser/`, `three/`.
5. Accounts tests keep per-browser isolation: `test/_browser.js` evaluates `src/game/accounts.js` inside each vm context (exports stripped by the helper).
6. Vitest unit tests: `hashPw` vectors, `cloudPath`, create/login/save against the memory server, `L()`, save/load round trip, presence merge; a test fails if any `src/**` file exceeds 800 lines.
7. Commit series: accounts/storage/i18n/sound → online → shop/events → phaser level → three games → remaining methods; each passes Vitest + Playwright and deploys.
8. **Gate:** as Phase 2′.

## Acceptance Criteria
1. `pnpm build` creates `dist/`; `pnpm-lock.yaml` is the only lockfile; Vercel build log shows pnpm 12.18.0; all scripts in Phase 0 step 2 exist.
2. From Phase 1: zero cdnjs/jsdelivr requests in the Playwright network log; `package.json` pins `phaser 3.80.1`, `three 0.128.0`, `react 18.3.1`, `react-dom 18.3.1`, `express 5.3.0`, `helmet 9.0.0` exactly (test).
3. Phase 1: `dist/index.html` byte-identical to `legacy/index.html` apart from the 3 listed URL substitutions (test).
4. Every phase: Playwright parity vs `.reference/`: DOM screens `maxDiffPixels ≤ 50`, `threshold 0.1`, listed masks; canvas/online flows by the listed state assertions.
5. Every phase: the save fixture loads with identical progress.
6. Phase 2′: element-tree oracle equal for every state in `oracle-states.js` and every generated `sc-if` variant; `dist/` has no `support.js`/`text/x-dc`; CSP has no `'unsafe-eval'`; zero CSP violations; zero placeholder 404s; each listed screen is its own component file.
7. Phase 3′: every listed module exists; no `src/**` file over 800 lines (test); unit tests in 3′.6 pass.
8. Server: supertest matches the golden responses (status, body, content-type) for every listed case; helmet headers present; no duplicate CSP/Referrer-Policy on the preview deployment.
9. `api/ws.js` unchanged; shim/WebSocket tests green on Vitest.
10. `pnpm dev` serves the game with `/api` and the WebSocket proxied (Playwright run against dev: create account + Play online).
11. Every phase: bytes-to-menu ≤ reference; median time-to-menu ≤ reference × 1.10.
12. Every production deploy: `smoke.spec.js` passes, including reading back the previous run's smoke account.

## Risks and Mitigations
| Risk | Mitigation |
|---|---|
| Vercel ignores the pinned pnpm | corepack env var; Phase 0 build-log check; explicit `installCommand` fallback |
| Rewrite changes the path Express sees | preview `req.originalUrl` check; fallback to distinct `?fn=` destinations; no catch-all alias |
| Vercel and helmet headers duplicate | helmet CSP/Referrer-Policy off; preview header dump |
| Oracle capture fails (`window.DCLogic` not trappable) | Phase 1 spike; fallback capture by a React fiber walk from `#dc-root`; if both fail, stop and return to the user with Option A |
| Codemod misses an x-dc rule | rules ported from `support.js:350` (`P`, `_e`, `Oe`, `we`, `st`); element-tree oracle with keys, handler tags and `sc-if` variants |
| `src/dc.js` differs from `DCLogic` | line-by-line port; behavior tests against the original class in a vm |
| Head CSS order or runtime CSS lost | head order specified (2′.5); `jt`/`Dt` ported; DOM-screen pixel gates |
| Installers capture the wrong shared locals | hoist first, verbatim moves, tests after each installer commit |
| Canvas flows too coarse to catch a gameplay change | HUD/presence state assertions + save fixture; limit recorded in the README (amendment 4) |
| Preview tests write to production data | amendment 6; `smoke-` prefix; user asked before the first write |
| Playwright flakiness | fixed clock, seeded random, HAR, local pinned version; baseline run 3× before trusting it |

## Verification Steps (every phase)
`pnpm test` → `pnpm build` → `pnpm e2e` (parity, CSP, metrics) → preview deploy → `BASE_URL=<preview> pnpm smoke` → production deploy → `BASE_URL=https://capyduky.vercel.app pnpm smoke` → commit and push only with the user's go-ahead → rollback path noted.

## ADR
- **Decision:** Migrate in phases 0 → S → 1 → 2′ → 3′: pnpm/tests/parity harness; Express + helmet API (`createApp`, reused `readJson`, exact responses); Vite with the frozen page outside its HTML pipeline and npm vendor files; React replaces the x-dc runtime through a ported `DCLogic` host and an oracle-checked codemod; then installers split the game into modules.
- **Drivers:** exact parity including saves and API edge cases; containing risk on 6,262 untested lines; maintainable modules.
- **Alternatives considered:** spec order (modules before React), big-bang rewrite, Vite processing the page, `React.Component` host, hand translation, `<x-import>` per-screen strangler, static-markup oracle, `express.json` with mapped errors, zero-config Express preset, Docker-pinned Playwright.
- **Why chosen:** each choice keeps a verifiable, deployable state and an exact gate; the x-dc runtime turned out to be thin and deterministic (React inside, synchronous state, tiny template language), so replacing it first is smaller and better checked than gluing modules into it.
- **Consequences:** a ~30-line custom base class (`src/dc.js`) stays as the game's state model; the game remains one class until Phase 3′; React arrives from npm only in 2′; preview deploys share production data; canvas/online parity is checked by state, not pixels; harness code (oracle, HAR, golden responses) is a real part of the work.
- **Follow-ups:** per-player ownership for shops and games (audit); Vercel Firewall rule on `/api/ws`; optional TypeScript after 3′; replace `src/dc.js` with plain React state only if a later redesign accepts batched updates; a separate preview database if preview data becomes a problem.

## Changelog
- v1: initial draft.
- v2: synthesis of Architect (sound with changes) and Critic (reject): corrected runtime facts; frozen page outside Vite; order 1 → 2′ → 3′; markup oracle; Express reusing `readJson`; numeric gates; pnpm completed; AC 11; metrics, smoke, rollback; amendments 1-3.
- v3: synthesis of Architect (sound with changes) and Critic (approve with changes): oracle redesigned (Playwright-side `window.DCLogic` trap, x-dc compiler via `__dcAnnotatedTemplate`/`__dcRegistry` in jsdom, element trees with handler stubs and keys, explicit state list + `sc-if` variants, Phase 1 spike); `src/dc.js` scope extended (`#dc-root`, `.sc-host`, `jt`/`Dt` CSS, error boundary, props refresh, callbacks); head order for 2′; vendor loading in 2′ (classic Phaser tag, three `?url`); `frozenPage()` Rollup input + `generateBundle`; dev middleware serves vendor files; byte test retired and `_browser.js` re-pointed in 2′; `/api/rest` alias removed; Docker dropped (local pinned Playwright); preview smoke bypass header, production-data note, `.smoke-last.json` bootstrap; `package.json` scripts defined; `sound` module; amendments 4-6; ADR.
- execution notes (ralph run): staging branch with preview deploys, production on merge (user); smoke is read-only (user); WebSocket smoke skipped on protected previews; pnpm `saveExact` lives in `pnpm-workspace.yaml`; oracle uses the x-dc registry entry `Root` (`Logic` + compiled `tpl`) inside the reference page instead of a `DCLogic` trap + jsdom.
