# Capybara Du Ký: self-hosted on Vercel

The original Claude artifact game, served from Vercel with its online features (accounts, live players, tea-shop gifts, user-made games, comments) running on your own backend:

- **Vercel Hobby**: hosts the static game (`public/`) and the functions in `api/`
- **Neon Postgres**: stores the data (one `docs` table)
- **Upstash Redis**: passes live traffic between server copies

`public/claude-shim.js` stands in for claude.ai's `window.claude.use('db' | 'room')`, so the game code is unchanged.

## Layout

| Path | What |
|---|---|
| `source/` | The original artifact files + `SHA256SUMS`. Never edit. |
| `public/` | What gets served: the game + `claude-shim.js` |
| `api/rest.js`, `api/ws.js` | Vercel functions: the Express + helmet API (`/api/db`, `/api/login`, routed by `vercel.json` rewrites) and the WebSocket rooms/gifts |
| `lib/` | Express app (`app.js`), store (memory / Neon), bus (memory / Redis), rooms, validation, rate limits |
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

Open http://localhost:3000. Data lives in memory and resets on restart. Don't open `public/index.html` straight from Finder (`file://`): the online features need the server. If port 3000 is taken, run `PORT=3001 pnpm dev`.

```bash
pnpm test
```

## Frozen game check

```bash
cd source && shasum -a 256 -c SHA256SUMS && cd ..
```

```bash
diff source/index.html public/index.html
```

```bash
cmp source/support.js public/support.js
```

The diff must show only:
1. the `<script src="./claude-shim.js">` tag
2. the account hunk: `cloudGet` returns `{exists:true}` when the shim is present, and `doAuth` asks `/api/login` to check the password

On claude.ai the shim does nothing (the real `window.claude` exists) and the account hunk falls back to the original code, so the same `index.html` still works there.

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

- **Scripts:** only this site, cdnjs and jsdelivr (Phaser, three.js, React, Babel). `'unsafe-eval'` is required because the x-dc runtime compiles the game with `new Function` and Babel compiles at runtime, so the CSP limits where code comes from, not what runs once loaded.
- **Inline code:** the one inline script (the phone-scaling helper) is allowed by hash. So is React's event-support check (`onX="return;"`, via `'unsafe-hashes'`).
- **Connections:** only this site (API and WebSocket). The page can't send data anywhere else.
- **Framing:** `frame-ancestors 'none'`, so no other site can embed the game.
- **Expected browser reports:** 3 blocked `script-src-attr` reports on load come from the template's `onClick="{{ … }}"` placeholders, which the runtime reads as text. Blocking them changes nothing.

If you change `public/index.html`'s inline script, update its `sha256-…` hash in `vercel.json`.

## Known risks / follow-ups

- **Accounts are protected by their hash.** An existing account can only be overwritten by a request that carries its stored password hash (the game's autosave always does), the hash is never sent to a browser, accounts can't be listed, and nothing but received gifts can be deleted. The hash is a single SHA-256 and works as the password itself, so keep the database private.
- **Shops and user-made games are shared.** Anyone can overwrite a shop or a game's stats, as on claude.ai. Fixing that needs per-player ownership.
- **Secret codes, including `ADMIN`, are in the game's JavaScript**, so anyone can read them. A follow-up could move code redemption to the server.
- **A second tab** of the same browser counts as a separate player.
- **Rate limits are per server copy** (writes 240/min per IP, logins 10/min per IP and account); gift limits (10/min per IP) are shared through Redis.
- **Open sockets cost function time.** Someone opening many WebSockets could use up Hobby's monthly quota. A Vercel Firewall rate-limit rule on `/api/ws` would cap that.
- **Console noise.** About 140 `404`s and SVG attribute errors come from the original template's `{{ … }}` placeholders, which the browser fetches before the game fills them in. Same as on claude.ai; harmless.

## Backup

```bash
pg_dump "$DATABASE_URL" > capy-backup.sql
```
