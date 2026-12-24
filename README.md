# Capybara Du Ký: self-hosted on Vercel

The original Claude artifact game, served from Vercel with its online features (accounts, live players, tea-shop gifts, user-made games, comments) running on your own backend:

- **Vercel Hobby**: hosts the Vite-built game (`dist/`) and the functions in `api/`
- **Neon Postgres**: stores the data (one `docs` table)
- **Upstash Redis**: passes live traffic between server copies

`public/claude-shim.js` stands in for claude.ai's `window.claude.use('db' | 'room')`, so the game code is unchanged.

## Layout

| Path | What |
|---|---|
| `source/` | The original artifact files + `SHA256SUMS`. Never edit. |
| `legacy/index.html` | The frozen page (the original plus the shim and account hunks). `scripts/xdc-to-jsx.mjs` generates `src/game/view.jsx` and `public/game.css` from its `<x-dc>` template |
| `index.html`, `src/` | The game: `src/game/Component.js` (game class, verbatim), `src/game/view.jsx` (generated screens), `src/dc.js` (the state host it ran on, ported to React) |
| `public/` | Copied as-is into the build: `claude-shim.js` and the CSS |
| `api/rest.js`, `api/ws.js` | Vercel functions: the Express + helmet API (`/api/db`, `/api/login`, routed by `vercel.json` rewrites) and the WebSocket rooms/gifts |
| `lib/` | Express app (`app.js`), store (memory / Neon, see **Database tables**), the table registry (`tables.js`) and copy/check tools (`db-sync.js`), bus (memory / Redis), rooms, validation, rate limits |
| `dev/server.mjs` | Local server: same API + WebSocket on one port, in memory |
| `test/` | Vitest suite (`pnpm test`): API golden responses, the real shim and the game's real login code against the dev server |
| `tests-e2e/` | Playwright parity suite (`pnpm e2e`) against `.reference/` (`pnpm ref:build`), and the read-only `pnpm smoke` for deployments |

## Local development (no accounts needed)

```bash
pnpm install
```

```bash
pnpm dev
```

Open http://localhost:3000. Data lives in memory and resets on restart. `pnpm dev` runs Vite with the API behind it; the online features need that server. If port 3000 is taken, run `PORT=3001 pnpm dev`.

```bash
pnpm test
```

## Frozen game check

```bash
cd source && shasum -a 256 -c SHA256SUMS && cd ..
```

```bash
diff source/index.html legacy/index.html
```

The diff must show only:
1. the `<script src="./claude-shim.js">` tag
2. the account hunk: `cloudGet` returns `{exists:true}` when the shim is present, and `doAuth` asks `/api/login` to check the password

On claude.ai the shim does nothing (the real `window.claude` exists) and the account hunk falls back to the original code, so `legacy/index.html` still works there. The built site no longer uses `source/support.js` (the x-dc runtime); the tests use it to check the React port against the original.

## Deploy

1. Log in and link the project:
   ```bash
   pnpm dlx vercel login
   ```
   ```bash
   pnpm dlx vercel link
   ```
2. In the Vercel dashboard → your project → **Storage / Marketplace**, add **Neon** (Postgres) and **Upstash for Redis**, both on their free plans, connected to all environments. They set `DATABASE_URL` and `REDIS_URL` (`POSTGRES_URL` / `KV_URL` also work).
3. Nothing to run for the table: each server copy creates it on first use (`create table if not exists`). Vercel stores the connection strings as Sensitive, so `vercel env pull` only gives placeholders. `scripts/migrate.mjs` is there if you have a real `DATABASE_URL` from the Neon console.
4. Preview, then production:
   ```bash
   pnpm dlx vercel deploy
   ```
   ```bash
   pnpm dlx vercel deploy --prod
   ```
5. Custom domain: Vercel dashboard → project → **Settings → Domains → Add**. Then set the DNS records it shows at your registrar (an `A` record for the apex domain, or a `CNAME` to `cname.vercel-dns.com` for a subdomain). HTTPS is automatic.

## Limits of the free setup (read before sharing the link)

- **Personal use only.** Vercel Hobby is for non-commercial projects. Move to Pro before earning money from the game (ads, paid items, a company project).
- **Live connections reset every ≤300 s** (the Hobby function limit). The shim reconnects quietly and players keep their place. During a reset other players still see you for 10 s.
- **Memory quota.** An open socket keeps a function running, and that counts toward Hobby's 360 GB-hrs/month. Over the quota, Vercel pauses the feature for 30 days. The shim closes the socket after a tab has been hidden for 60 s.
- **Upstash free quota** (about 500K commands/month). On one server copy it's only used for room membership (~1.1K commands per room-hour). Cross-copy traffic is sent only when something changes.
- **Separate worlds.** Accounts and players on this site are separate from the claude.ai link (and any Netlify copy).

## Security headers

`vercel.json` sends a Content-Security-Policy, `X-Content-Type-Options: nosniff` and a Referrer-Policy on every response. `pnpm dev` sends the same headers.

- **Scripts:** only files from this site (`script-src 'self'`): no inline scripts, no inline event handlers, no `eval`. Phaser, three.js and React are bundled from npm.
- **Connections:** only this site (API and WebSocket). The page can't send data anywhere else.
- **Framing:** `frame-ancestors 'none'`, so no other site can embed the game.
- **Expected browser reports:** none. The parity tests fail on any CSP report or `404`.

## Database tables

The game reads and writes Firestore-style docs. On Neon they live in the `docs` table, and are moving to one table per kind of record:

| Table | Game collection | Columns (besides `id`, `t`, `created_t`, `t_in_data`, `extra`) |
|---|---|---|
| `accounts` | `capyAccounts` | `name`, `pw_hash`, `save` (jsonb), `saved_at` |
| `shops` | `tyShops` | `owner_name`, `rebirths`, `owned` (jsonb), `total` |
| `gifts` | `tyGifts` | `to_id`, `from_id`, `from_name`, `amount` (100, 1000 or 2000) |
| `studio_games` | `stGames` | `name`, `mode`, `cells` (jsonb), `author_id`, `author_name`, `plays`, `likes` |
| `studio_comments` | `stComments` | `game_id`, `author_id`, `author_name`, `text` (500 characters at most) |

- `lib/tables.js` holds the field-to-column rules. A value that doesn't fit its column (wrong type, too big, failed check) and any unknown field is kept in `extra`, so every doc comes back exactly as written.
- `t` (the doc's time) and `created_t` (first seen; for copied rows, the last save before the copy) are whole milliseconds, like `docs.t`.
- For readable dates, query the views: `accounts_v`, `shops_v`, `gifts_v`, `studio_games_v` and `studio_comments_v` add `updated_at` and `created_at`.
- `t_in_data` says whether the doc itself contained `t`.

**`DB_MODE`** (a Vercel environment variable, set per environment) picks what the store does:

| `DB_MODE` | Writes | Reads |
|---|---|---|
| `docs` (default) | `docs` only (as before) | `docs` |
| `shadow` | `docs` and the table, in one statement; if the table half fails the save still goes to `docs` and a `shadow-skip` line is logged | `docs` |
| `tables` | the table and `docs`, in one statement | the table |

**`scripts/db-sync.mjs`** checks and fixes the copies. It reads `DATABASE_URL` from an env file you pass with `node --env-file=...`, and never prints it.
- `copy`: fills in table rows that are missing. It never overwrites, so it's safe while the shadow build runs.
- `check`: read-only. Compares both sides id by id, and also lists orphan comments, duplicate account names and table sizes. Exits 1 on any missing or different row.
- `repair --from docs|tables`: makes the other side match. Use `docs` while in shadow mode, and `tables` after the switch.
- `compare-reads`: runs the game's four list reads and random gets in both modes and diffs them.
- `stress`: parallel updates. It only runs on the test branch.

`node scripts/migrate.mjs --tables` creates the tables up front; the shadow and tables modes also create them on first use.

**Rollback:**
- In shadow: redeploy the previous build; `docs` is still the truth. Before going forward again, run `copy`, then `repair --from docs`, then `check`.
- In tables: set `DB_MODE=shadow` and redeploy. `docs` was kept current in the same statements.

**Previews never touch live players.** Vercel gives Preview and Production the same `DATABASE_URL` and Redis, so a preview ignores that URL. It uses only `PREVIEW_DATABASE_URL` (without it: memory, so nothing is kept), and its rooms and gifts have their own `preview:` names in Redis. To set up the preview database:
1. Create a Neon branch for it.
2. On that branch only, never on production, add the marker row:
   ```sql
   create table if not exists db_guard(name text primary key);
   ```
   ```sql
   insert into db_guard values ('redesign-test');
   ```
3. In Vercel, for **Preview** only, set `PREVIEW_DATABASE_URL` to the branch's connection string and `DB_MODE` to the mode to try.

In the `shadow` and `tables` modes a preview refuses to start (every request fails) when the marker row is missing.

**Behaviour changes:**
- Responses from Postgres return object keys in jsonb's order. The content is the same.
- List results with equal `t`, and lists without `orderBy`, are now ordered by `id` in every store (memory included). Before, their order was arbitrary.

## Known risks / follow-ups

- **Accounts are protected by their hash.** An existing account can only be overwritten by a request that carries its stored password hash (the game's autosave always does), the hash is never sent to a browser, accounts can't be listed, and nothing but received gifts can be deleted. The hash is a single SHA-256 and works as the password itself, so keep the database private.
- **Shops and user-made games are shared.** Anyone can overwrite a shop or a game's stats, as on claude.ai. Fixing that needs per-player ownership.
- **Secret codes, including `ADMIN`, are in the game's JavaScript**, so anyone can read them. A follow-up could move code redemption to the server.
- **A second tab** of the same browser counts as a separate player.
- **Rate limits are per server copy** (writes 240/min per IP, logins 10/min per IP and account); gift limits (10/min per IP) are shared through Redis.
- **Open sockets cost function time.** Someone opening many WebSockets could use up Hobby's monthly quota. A Vercel Firewall rate-limit rule on `/api/ws` would cap that.

## Backup

```bash
pg_dump "$DATABASE_URL" > capy-backup.sql
```

This covers `docs` and the per-kind tables alike.
