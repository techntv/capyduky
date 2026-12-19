# Prompt: run "Capybara Du Ký" online on Vercel (free)

Open Claude Code **in this folder** (`game_capy/`) and paste everything below the line.

---

## Goal

Port my game **Capybara Du Ký** to a free personal deployment on **Vercel Hobby + Neon Postgres + Upstash Redis**. The game must look and play exactly like the original. **Do not rewrite, reformat or redesign the game.** Add only what it needs to run outside claude.ai.

## Source of truth (read these first, in this order)

1. `.omc/plans/capy-vercel-port.md`: the approved build plan (v3). **Follow it step by step.** It has every file to create, every line reference in the game, the tests, and the checks.
2. `.omc/specs/deep-interview-capy-build-prompt.md`: the decisions behind it (hosting, security level, testing approach).
3. `source/index.html` + `source/support.js`: the game, already copied here. Run `cd source && shasum -a 256 -c SHA256SUMS` before you start. **Never refetch them from claude.ai.**
4. https://vercel.com/docs/functions/websockets: read it before writing any WebSocket code.

If this prompt and the plan disagree, the plan wins.

## Tech stack

**Game (client), already written. Keep it as is:**

| Part | Tech |
|---|---|
| UI, menus, merge battler, mukbang, wardrobe, shops | Plain HTML/CSS/JS on the `<x-dc>` component runtime in `support.js` (React 18 + dc-runtime bundled). No build step. |
| 2D platformer (5 lands) | **Phaser 3.80.1**, 320×180 at zoom 3, `pixelArt`, Arcade physics (gravity 760) |
| 3D milk-tea shop | **three.js r128** |
| Art / sound | Drawn in code (canvas) / Web Audio oscillators. No asset files. |
| Saves | `localStorage` `capyDuKy.*` + online db |
| Languages | Vietnamese (default) + English through `L('vi','en')` |
| Layout | Fixed 1056×820 stage, scales down on small screens |

**Server, new. Build this:**

| Part | Tech |
|---|---|
| Hosting | Vercel Hobby (personal, non-commercial), static `public/` + Node functions in `api/` (Fluid compute) |
| Realtime | WebSocket function (`ws`). Rooms live in memory per server copy; Upstash Redis carries only traffic between copies (ioredis over TLS) |
| Database | Neon Postgres via `@neondatabase/serverless`; one `docs` table (jsonb) |
| Browser bridge | `public/claude-shim.js` provides `window.claude.use('db'\|'room')` with auto-reconnect (Vercel closes sockets every ≤300 s) |
| Local dev / tests | `npm run dev` and `node:test` with in-memory store + bus. No cloud accounts needed. |

## Design system (only for UI you add, e.g. a "reconnecting…" or login-error message)

Pastel pixel-art "sticker" style. **Don't restyle anything that already exists.**
- **Fonts:** `'Pixelify Sans'` (500/700) for headings, buttons and numbers; `'VT323'` for body and hints.
- **Colors:**
  - ink `#3b2a52` (all text and outlines), page `#fdf3ff`, cream `#fff8ec`
  - accents: yellow `#ffd36e`, pink `#ff9bb8`/`#ff7aa2`, sky `#8fd0ff`, mint `#a6e8b0`, lavender `#c9b6ff`
  - orange `#ffad42` = warning, red `#e8475a` = error, focus ring `3px dashed #9b84e8`
- **Shapes:** `3px solid #3b2a52` borders (4px for big cards), radius 10–16px, hard shadows only (`0 5px 0 #3b2a52`, no blur), `image-rendering: pixelated`.
- **Motion and access:** short bouncy keyframes, all off under `prefers-reduced-motion`; `aria-label` in both languages; visible `:focus-visible`.
- **Event themes:** the `.ev-theme-*` / `.ev-root-*` classes swap colors (tet, trungthu, halloween, xmas, sleep are dark), so new UI should inherit `color`.

## Hard rules

- `public/index.html` may differ from `source/index.html` in **only two places**:
  1. `<script src="./claude-shim.js"></script>` before the `support.js` tag (line 9)
  2. the account hunk in plan Step 5: `cloudGet` at lines 4792–4798 and the login branch at 4880–4904
- `public/support.js` is byte-identical to `source/support.js`.
- Prove `diff source/index.html public/index.html` at the end.
- **Step 1 is a gate.** Deploy the WebSocket echo spike to a Vercel preview and confirm it works before building the rest. If it fails, stop and tell me.
- Never send the account password hash (`capyAccounts.h`) to any browser.
- Validate every write on the server: allowed collections, sizes, gift `amt` ∈ {100, 1000, 2000}, rate limits.
- Things only I can do, so stop and ask me when you reach them:
  - log in to Vercel
  - add Neon + Upstash from the Vercel Marketplace
  - check the free-tier quotas
- Don't commit or push unless I ask.

## Done means

1. `shasum -c source/SHA256SUMS` passes and the `diff` shows only the two allowed hunks.
2. `npm test` passes with no network, including the shim reconnect tests and both login fallback tests.
3. `npm run dev`: the game loads with no console errors, and two local tabs see each other.
4. On a Vercel preview, all 8 checks in plan Step 9 pass. Report each one.
5. `README.md` covers everything in plan Step 10 (setup, deploy, migrate, Hobby limits, known risks, backup).
