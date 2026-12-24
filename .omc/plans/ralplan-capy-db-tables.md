# Plan: one table per kind of record (consensus v3, Architect APPROVE + Critic APPROVE)

Status: pending approval · Mode: RALPLAN-DR deliberate (data migration) · Spec: `.omc/specs/deep-interview-capy-db-tables.md`

## Requirements summary
Replace the single `docs` table (`lib/store.js:57-61`) with five tables (`accounts`, `shops`, `gifts`, `studio_games`, `studio_comments`) with real columns and an `extra` JSON column. `/api/db` and `/api/login` must keep giving the same status, headers and (parsed) bodies (`test/api-golden.test.js`, `test/api-cases.js`); the game and shim stay untouched; no save is ever lost. Interview decisions: column list (spec §Tables), `extra` for odd fields, exact round-trip proof, Neon branch `redesign-test` for previews, `docs` double-written for 2 weeks after the switch and kept as a backup.

## RALPLAN-DR summary

### Principles
1. **`docs` stays the truth until the tables are proven.** Before the read switch, no table error may ever fail or change a `docs` write.
2. **One registry, tested both ways.** A single module holds field→column rules, value ranges, constraints, DDL and query translation; store, copy, check and DDL are generated from it.
3. **The API contract is the test.** Golden cases plus randomized operation sequences must give the same answers on every store mode.
4. **Every step is reversible by a redeploy or one env var.**
5. **Smallest new surface.** No new runtime dependency, no new connection type; one dev-only test tool (PGlite).

### Decision drivers
1. Zero lost saves, including writes from old server copies still running during a deploy (Fluid Compute keeps instances warm; `lib/env.js:9` builds one store per instance at module load).
2. Exactness: `docs.data` and `docs.t` must be rebuildable exactly, because the game reads back what it wrote (likes/plays read-modify-write, `src/game/three/studio.js:211,489`).
3. Production `DATABASE_URL` is Vercel-Sensitive (`README.md` §Deploy step 3) and the Neon integration owns it for every environment, so database steps run inside deployments or from a URL the user supplies, and previews can hit production unless the user repoints them.

### Viable options
**A. Shadow first, then switch reads by env var (favored).** Phase 1 writes both copies in one SQL statement, reads `docs`, and a script copies and checks; Phase 2 reads tables and keeps writing `docs` for 2 weeks.
- Pros: tables are never the only copy before they're proven on real data; the Phase 2 promotion overlaps only with instances that already write both copies; each phase rolls back by redeploy or `DB_MODE`.
- Cons: two production deploys; ~3 weeks of double-write cost; the Phase 1 deploy itself overlaps docs-only writers, which a repair pass must clean up (Step 3).

**B. One deploy: copy, then serve from tables immediately.** Fair version: copy under a session lock (the Neon `Pool` has sessions), then serve from tables with double write.
- Pros: one deploy; literal spec wording.
- Cons: docs-only writes from old instances after promotion are invisible to any `t`-keyed re-copy (t-less `update`s for likes/plays keep `t`, `lib/store.js:42`); a mapping bug is live on reads the moment it ships, with no proof on production data first.

**C. Postgres triggers keep the tables in sync from `docs`.** Variant C′: triggers only during the shadow phase, which would also catch writes from old instances.
- Pros: no app write-path change; catches every writer.
- Cons: a second mapping in plpgsql (breaks Principle 2) that the JS test suite can't reach; as the only mechanism, the tables never enforce anything.

**D. Keep `docs` as the only write path; add CHECK constraints, expression indexes and readable views.** (Architect's steelman.)
- Pros: no copy, no exactness risk, no double write; the game reads by id or newest-by-`t`, so tables add little for the game itself.
- Cons: no real per-kind tables, foreign keys or column constraints on new writes; not the redesign the user chose in the interview.

**Choice: A.** B fails driver 1; C/C′ fail Principle 2; D fails the user's goal (it stays the cheap fallback if A is abandoned). A, with the single-statement write path below, keeps D-level simplicity in the write path.

**Deviations from the spec (named):**
- Spec "the switching build copies on start": the copy runs **by script**, not at cold start, because concurrent cold starts would race the copy against live writes; Phase 1 (shadow) also comes before the read switch.
- Spec AC2 "a newer `t` wins": replaced by a **guarded overwrite** (write only if the source row still equals what was read), because t-less updates make `t` an unreliable version.
- Spec columns `created_at`/`updated_at`/`saved_at` as timestamps: stored as **`bigint` milliseconds** (`t`, `created_t`) exactly like `docs.t` (`lib/store.js:58`), because `t` is client-supplied and unchecked (`lib/validate.js`), and `Date`/`timestamptz` overflow on values `docs` accepts today. Readable timestamps come from views (`accounts_v` etc., with a range-safe `case`).
- Spec "byte-identical responses": Neon already returns jsonb with keys reordered, so the bar is same status and headers plus deep-equal bodies.
- Spec AC5 "the database refuses a gift amount outside 100/1000/2000": the app already refuses it (`lib/validate.js:31`), and the DB check constraint exists and is tested on raw SQL; but `toRow` routes an out-of-range amount in **old** data to `extra` instead of failing, so the copy never drops a record.

## Implementation steps

### Step 1: Registry `lib/tables.js` (new)
- Per collection: `{ coll, table, tInData: 'usual' | 'absent', fields: [{ field, column, type, check? }] }`. Types: `text`, `bigint` (fits only if `Number.isSafeInteger`), `float8` (finite number), `jsonb-array`, `jsonb-object`, plus per-field checks (`amount ∈ {100,1000,2000}`, `text.length ≤ 500`, `text` columns ≤ 200 chars where `lib/validate.js` caps ids).
- `toRow(coll, id, data, t)` **never throws**. A value goes to its column only if its type and checks pass. Anything else (no column, wrong type, failed check, present `null`) goes to `extra` under its field name. The table row always stores `t` (bigint, copied from `docs.t`).
- `data.t` has three states, kept in a `t_in_data boolean` column (Architect): absent; a number (by invariant, always equal to `docs.t`, which tests assert in `memoryStore` and Postgres); or a non-number (stored in `extra.t`). Accounts normally have it absent (`src/game/accounts.js:99`), the other collections normally present, so normal rows keep `extra = '{}'`.
- Escaping: a user field literally named like a column or `extra` simply follows the same rule (it's a field name and the column map is by field, not by column), so no reserved keys exist. Tests cover a field named `extra` and one named `t_in_data`.
- `toDoc(coll, rowJson)` is the exact inverse. Table reads use `select to_jsonb(x) from <table> x`, so both the Neon driver and PGlite hand back JSON (no int8-as-string parsing).
- `created_t bigint`: set on first insert only, never by a later `set`/`update`; the backfill uses `docs.t` ("first seen", labelled so in the views).
- DDL generated from the registry: five tables, `extra jsonb not null default '{}'`, check constraints from the registry, and indexes on the exact expressions the queries use: `gifts((coalesce(to_id::text, extra->>'to')))`, `studio_comments((coalesce(game_id::text, extra->>'gid')))`, `shops(t, id)`, `studio_games(t, id)` (one btree serves both sort directions), and `(extra->>'to')`/`(extra->>'gid')` only where a collection has no such column. `accounts(name)` indexed, not unique (follow-up). No FK from comments to games (`studio.js:223` comments any `g.gid`, including samples); the check reports orphans.
- Query translation from the registry: `where f = v` becomes `coalesce(<col>::text, extra->>'f') = $v` (exactly `data->>'f'` semantics), or `extra->>'f'` when there is no column. `orderBy t` becomes `order by t <dir>, id <dir>`. Queries without `orderBy` get `order by id` in both modes. **Behaviour change, named:** today unordered queries (`studio.js:231`) and `t` ties return in arbitrary Postgres order; both modes now order by `id` as the tie-breaker. `memoryStore` gets the same tie-break.

### Step 2: Store modes in `lib/store.js`
- `neonStore(url, { mode = process.env.DB_MODE || 'docs', sql })`: `sql` injectable (PGlite in tests). Only the existing HTTP `neon()` driver; **no `Pool`** (Architect synthesis; the driver README asks `Pool`s not to outlive a request, `node_modules/@neondatabase/serverless/README.md:135`).
- `docs`: today's behaviour, plus the `id` tie-break.
- Every `shadow`/`tables` write is **one SQL statement with writable CTEs**: `with d as (<docs write> returning id) <table write> … from d`. The main query reads the docs CTE, so Postgres runs the docs half first (a data-modifying CTE that nothing references runs *after* the main query); every template (set/add/update/delete) has this same shape, with a code comment saying why. One statement is atomic, touches rows in one fixed order in both modes (no deadlock across mixed-mode instances), and handles the missing-row case with `insert … on conflict` (no lock-on-nothing race).
  - `set`/`add`: docs upsert as today plus `insert into <table> (cols…) values (toRow…) on conflict (id) do update set` every column except `created_t`.
  - `update`: docs merge exactly as today (`docs.data || patch`, `t` rule at `lib/store.js:40-43`). The table merge is built in JS from the **patch alone**: each patch key that fits its column sets it and is removed from `extra`; a key that doesn't fit sets the column to `null` and is added to `extra`. So `extra = (extra - $dropKeys) || $adds`, and `DO UPDATE SET` names **only the patch's columns** (never `excluded.col` for others, which would be null). `t` rule: a numeric patch `t` sets the `t` column and `t_in_data = true` and drops `extra.t`; a non-numeric patch `t` leaves the `t` column as docs does, sets `t_in_data = false` and adds `extra.t`; no `t` in the patch leaves `t_in_data` alone. For a new id this equals `toRow(patch)`, matching docs' "insert the patch". It's exact whenever the table row exists iff the `docs` row exists, which repair + check guarantee before Phase 2.
  - `delete`: delete from both.
- `shadow` reads `docs`. If the combined statement fails for **any** reason, the store retries the docs-only statement (today's SQL) and logs `shadow-skip <coll>/<id> <error>` (Principle 1); if that also fails the request gets today's outcome. All three writes are safe to repeat (`||` with the same patch, the `t` rule, delete). Repair picks the row up later.
- In `shadow`, the tables DDL runs in its **own** promise, apart from the docs `migrate()` (`lib/store.js:32-33`), serialized with `sql.transaction([select pg_advisory_xact_lock(<const>), …ddl])`. Until it succeeds, writes go docs-only with `shadow-skip`, so a DDL failure or a cold-start race never touches docs reads or writes.
- `tables` reads tables via `to_jsonb` + `toDoc`. Writes as above. No fallback: an error fails the request.
- **Preview guard:** tables DDL runs only in `shadow`/`tables` modes. In those modes, when `VERCEL_ENV=preview`, the guard query `select 1 from db_guard where name = 'redesign-test'` runs **before any DDL**; a missing table or missing row is a refusal (the store refuses to start). The migration never creates `db_guard`; the user creates it and its row only on the Neon branch (Step 5.2).
- `scripts/migrate.mjs`: runs `MIGRATION` and, with `--tables`, the tables DDL. The lazy `docs` migration keeps working unchanged.

### Step 3: Copy, repair and check: `lib/db-sync.js` + `scripts/db-sync.mjs` (new)
One script, explicit sub-commands, URL from `DATABASE_URL` (the user supplies it in a local env file they create; nothing prints it):
- `copy`: pages `docs` by `(coll,id)` in batches of 500; for each row one guarded statement `insert into <table> … select … where exists (select 1 from docs where coll=$c and id=$i and data=$d and t=$t for share) on conflict (id) do nothing`. `for share` holds the source row until commit, so a concurrent delete can't slip a deleted gift back in. It never overwrites, and never writes a row whose `docs` source changed since it was read.
- `repair --from docs|tables` (direction required, because a local script can't see Vercel's `DB_MODE`): for each mismatched id from `check`, a guarded overwrite (same `for share` guard) that writes only if the source row still equals what was read, as one statement. A row present only on the target side is **deleted** (guarded on the source row still being absent).
- `check` (read-only): per collection, a full outer join of `docs` (that coll) and the table on `id`, paged by `id` range (500 ids a page) inside one `sql.transaction([...], { isolationLevel: 'RepeatableRead', readOnly: true })` so every page sees one snapshot and no HTTP response holds a whole collection (account saves are up to 64 KB, `lib/validate.js:5`). Returns ids missing on either side or whose rebuilt doc differs (`toDoc` comparison in JS on the joined JSON). Also: orphan comments, duplicate account names, row counts, `pg_total_relation_size` of each table. Exits 1 on any missing/different id.
- `compare-reads`: runs the game's four query shapes (`tyShops` newest 300, `tycoon.js:702`; `stGames` newest 60, `studio.js:188`; `stComments` by `gid` limit 200, `studio.js:231`; `tyGifts` by `to`, `tycoon.js:451`) plus 50 random `get`s through a `docs`-mode and a `tables`-mode store on the same URL, and diffs the results.
- `stress` (Neon branch only, refuses unless `db_guard` has `redesign-test`): 50 parallel `update`s of different fields (`likes`, `plays`) on 10 new and 10 existing `stGames` ids, plus parallel `set`s; then asserts every field is present and `check` is clean.

### Step 4: Tests (`pnpm test`)
- `test/tables.test.js`: round-trip on fixtures from the real write sites (`src/game/three/tycoon.js:446,592,719`, `studio.js:223,278`, `accounts.js:99`); edge cases (odd field, wrong type, present `null`, `t` absent / number / string, unsafe integer `1e30`, `t = 9e15`, `amount = 50`, 501-char text, field named `extra`); 1,000 seeded generated docs per collection (no new dependency). Asserts `toRow` never throws.
- `test/store-pg-docs.test.js`, `test/store-pg-shadow.test.js`, `test/store-pg-tables.test.js` (one file per mode, so the per-process write limiter at `lib/api.js:6` resets): `runAll()` (`test/api-cases.js:71`, through `startDev({ store })`, `dev/server.mjs:20`) with a PGlite-backed `neonStore`, comparing status and headers exactly and bodies deep-equal to `test/fixtures/api-golden.json`. The PGlite target gives **each group a fresh (truncated) database**, as `memoryStore()` does today (`test/api-cases.js:66`), so no state leaks between groups.
- `test/store-pg-ops.test.js`: 300 seeded random op sequences (set/update with and without `t`, including string-`t` → numeric-`t` transitions, a patch moving a field between column and `extra` both ways/add/delete/get/query) run on `memoryStore`, docs-mode and tables-mode stores; every answer equal across all three; after each sequence the shadow store's `check` is clean. Plus: the `data.t` invariant; guarded copy skips a row changed mid-copy; repair fixes an injected mismatch; `check` finds an extra row on either side; the table half failing in shadow still writes `docs`; the preview guard refuses without `db_guard`; a tables-mode write reads back identically through a docs-mode store (rollback proof).
- PGlite pinned to Neon's Postgres major version (checked on the branch with `select version()`). Its single connection can't test concurrency; `stress` on the branch covers that.

### Step 5: Rollout. User-only steps are marked (U); Claude never sees connection strings.
1. (U) Check database size: run `select pg_total_relation_size('docs')` in the Neon SQL editor. It must leave room to double (free plan 0.5 GB).
2. (U) Create the Neon branch `redesign-test` from production, then in the Neon SQL editor **on the branch only** run `create table if not exists db_guard(name text primary key);` and `insert into db_guard(name) values ('redesign-test');`. Never on production: without this table a preview pointed at production refuses to start.
3. (U) In Vercel → Settings → Environment Variables → **Preview**: point **both** `DATABASE_URL` and `POSTGRES_URL` at the branch (`lib/env.js:6` falls back to `POSTGRES_URL`), and set `DB_MODE=shadow`. Claude confirms the preview's guard row is visible (`/api/db` works only if the guard passes) before any further preview test.
4. Deploy Phase 1 as a preview. (U) Run `db-sync copy`, then `check` on the branch URL: exit 0. Run `compare-reads` and `stress`: clean. Then browser flows on the preview with the bypass: sign in with an account copied from production; the save matches production's; autosave persists; gifts arrive; Studio list and comments match.
5. On approval to merge: (U) set `DB_MODE=shadow` for **Production**; deploy production. After 10 minutes (old instances drained): (U) `copy` → `check` → `repair --from docs` if needed → `check` exit 0.
6. (U) `check` daily; Claude reads `shadow-skip` and 5xx counts on `/api/rest` (Vercel runtime errors) against the 3-day baseline taken before Phase 1. Phase 2 needs 3 consecutive clean days and 0 `shadow-skip`.
7. Phase 2: refresh the branch from production, set Preview `DB_MODE=tables`, repeat step 4 (`compare-reads` must be clean). Then (U) Production `DB_MODE=tables` and redeploy; `check` right after; the read-only smoke test passes. The double write continues 2 weeks.
8. Rollback. Phase 1: redeploy the previous build (`docs` is the truth); before rolling forward again, `copy` + `repair --from docs` + `check`. Phase 2: (U) set `DB_MODE=shadow` and redeploy (`docs` is kept current in the same statement).
9. Follow-up, not in this plan: stop writing `docs`; make `accounts.name` unique if `check` shows no duplicates.

### Step 6: Docs
README §Layout/§Deploy/§Backup: the tables and views, `DB_MODE`, `db-sync` sub-commands, rollback per phase, previews must point at a Neon branch (both variables) with the guard row, and the named behaviour changes (key order, `id` tie-break).

## Acceptance criteria (each checked by the named test or command)
1. The tables DDL creates the five tables and the views (never `db_guard`); running it twice, or twice concurrently, is a no-op (`store-pg-ops`).
2. `toDoc(toRow(x))` deep-equals `x` for every fixture, edge case and 1,000 generated docs per collection, and `toRow` never throws (`tables.test.js`).
3. Golden cases: same status and headers, deep-equal bodies, in docs, shadow and tables modes (`store-pg-*.test.js`).
4. 300 random op sequences give equal answers on memory, docs and tables stores; shadow `check` stays clean (`store-pg-ops`).
5. Injected faults are caught: extra row on either side, changed row mid-copy, table-half failure (`docs` still written), missing guard (`store-pg-ops`).
6. Tables-mode writes read back identically through docs mode (`store-pg-ops`).
7. On the `redesign-test` preview: `check` exits 0, `compare-reads` shows no diff, `stress` is clean, a copied account signs in with a save equal to production's, and an autosave made on the preview is there after reload.
8. Production Phase 1: `check` exits 0 on 3 consecutive days; 0 `shadow-skip` log lines; `/api/rest` 5xx count not above the pre-Phase-1 baseline.
9. Production Phase 2: `check` exits 0 right after the switch, `compare-reads` is clean, the read-only smoke test passes.
10. All existing unit and browser tests pass (`pnpm test`, `pnpm e2e`); `git diff` shows no change under `src/` or to `public/claude-shim.js`.

## Risks and mitigations
| Risk | Mitigation (checkable) |
|---|---|
| Mapping loses or changes a value | AC2 round-trip incl. unsafe ints, huge `t`, present-null; `check` on real data before any read switch |
| Docs-only writers during the Phase 1 deploy | Runbook step 5: `copy` + `repair` + `check` after 10 minutes; Phase 2 promotion overlaps only shadow writers |
| Copy or repair overwrites a newer write | Guarded single statements (`where` source still equals what was read); AC5 |
| Flaky `check` under live traffic | One statement per collection over one snapshot; writes are atomic across both copies |
| Table half breaks a save in shadow | Docs-only retry + `shadow-skip` log; AC5; AC8 requires 0 skips |
| Previews write to production | Preview guard refuses without `db_guard` row; step 3 repoints both variables; AC5 tests the guard |
| Concurrency bugs PGlite can't see | `stress` on the Neon branch (AC7) |
| Ordering differs between modes | `id` tie-break in every mode; `compare-reads` (AC7, AC9) |
| Storage quota | Step 1 size check; `check` reports table sizes |
| Write latency | `stress` reports p50/p95 per op on the branch; Phase 1 production 5xx/latency read from Vercel runtime logs |
| Redis shared with previews | Preview tests send gifts only between test accounts copied into the branch |

## Pre-mortem
1. **"Likes jumped back after the switch."** A docs-only writer existed when reads moved. Guard: Phase 1 ≥ 3 clean days, and copy/repair/check after the Phase 1 deploy drains.
2. **"A save came back missing a field."** The mapping dropped a present-null or a wrong-type value. Guard: `extra` rules, AC2 edge cases, `check` on the branch's real data.
3. **"The preview changed production data."** The preview ran with production `POSTGRES_URL`. Guard: code-level preview guard (refuses without `db_guard`) plus step 3.
4. **"The copy put back a deleted gift, so coins paid twice."** A copy page raced a delete. Guard: guarded `copy` writes only while the source row still exists unchanged; `check` is two-sided (AC5).
5. **"Check fails every day, so we can't tell real drift."** Reads across separate queries saw autosaves in flight. Guard: one snapshot per collection; atomic double write.

## Expanded test plan
- **Unit:** registry round-trip (fixtures, edge cases, 1,000 generated per collection), query translation, never-throw, `data.t` invariant.
- **Integration (PGlite):** golden cases × 3 modes in separate files; 300 random op sequences across memory/docs/tables; guarded copy/repair; two-sided check; shadow fallback; preview guard; rollback readability; DB constraints.
- **E2E:** existing Playwright suite (memory store); preview pass on the Neon branch: copied-account sign-in with equal save, autosave persists, gifts arrive, Studio lists and comments equal (`compare-reads`).
- **Concurrency (Neon branch):** `stress` with 50 parallel mixed updates, new and existing ids.
- **Observability:** `check` output (missing/different ids, orphans, duplicates, sizes) after every deploy and daily in Phase 1; `shadow-skip` log count; `/api/rest` 5xx per day vs a 3-day pre-Phase-1 baseline (Vercel runtime errors); `stress` p50/p95 latency.

## Verification order
`pnpm test` → `pnpm e2e` → (U) steps 1–3 → preview Phase 1 + `copy`/`check`/`compare-reads`/`stress` + browser flows → production Phase 1 + post-drain `copy`/`repair`/`check` + daily checks × 3 → preview Phase 2 → production Phase 2 + `check` + `compare-reads` + smoke.

## ADR
- **Decision:** Option A. Shadow phase writing both copies in one writable-CTE statement over the existing HTTP driver; script-run guarded copy, repair and two-sided check; reads switched by `DB_MODE`; `docs` double-written for 2 weeks and kept as backup.
- **Drivers:** zero lost saves across deploys; exact round-trip; production URL unavailable locally and previews sharing production by default.
- **Alternatives considered:** B (single deploy, copy then read); C/C′ (triggers); D (constraints + views on `docs`). B fails zero-loss across deploys, C breaks the one-mapping rule, D isn't the chosen redesign (kept as fallback).
- **Why chosen:** no table is the sole copy of a write before it's proven on production data; one atomic statement per write gives correctness without new connection types; each phase rolls back by redeploy or env var.
- **Consequences:** two production deploys and ~3 weeks of double writes; times stored as bigint ms with readable views; `id` tie-break ordering in every mode; PGlite as a dev dependency; the registry is the one place that knows field names.
- **Follow-ups:** stop docs writes after 2 clean weeks; unique `accounts.name`; optional FK once orphans are resolved; a DB-stored mode flag if redeploy-to-switch proves too slow; per-table backup commands.

## Changelog
- v1: initial draft.
- v3: round 2 — Architect APPROVE, Critic APPROVE. Applied: guard table created by the user before the insert, guard checked before any DDL, missing table = refusal (Critic N1); expression indexes on the `coalesce` and `(t, id)` btrees (both); `check` paged by id in one RepeatableRead read-only transaction (both); `for share` on copy/repair guards and the main query reads the docs CTE so docs runs first (both); shadow retries docs-only on any error and runs tables DDL in its own advisory-locked promise (Architect); explicit `t` drop/adds rule and patch-only `DO UPDATE SET` columns (Architect); fresh DB per golden group (Critic N5); repair deletes target-only rows (Critic N6); gift-amount deviation named (Critic N7); AC7 autosave restored; `tycoon.js:446` path fixed.
- v2: applied Architect + Critic (round 1). Write path is now single-statement writable CTEs (no Pool; fixes deadlock and missing-row race). Times stored as bigint ms + views; safe-integer and check-aware routing; `to_jsonb` reads. `t_in_data` three-state. `coalesce(col, extra)` where-translation; `id` tie-break. Copy is script-only and guarded; repair has an explicit direction; check is two-sided in one snapshot; `compare-reads` and `stress` added. Shadow docs-only fallback. Preview guard (`db_guard`) and both URL variables. Golden comparison is deep-equal per mode file. Named spec deviations. Option D added, B steelmanned, C′ variant. Pre-mortem extended to 5; observability baselines.
