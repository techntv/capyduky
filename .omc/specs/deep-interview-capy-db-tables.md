# Deep Interview Spec: One table per kind of record

## Metadata
- Interview ID: capy-db-tables-20261223
- Rounds: 5 (plus Round 0 scope check)
- Final Ambiguity Score: 16%
- Type: brownfield
- Generated: 2026-12-23
- Threshold: 0.2
- Threshold Source: default
- Initial Context Summarized: no
- Status: PASSED — pending approval

## Goal
Replace the single `docs` table (`coll, id, data jsonb, t`) with one Postgres table per kind of record, with real columns, constraints and a link from comments to games, while the game code, the `/api/db` + `/api/login` contract and every existing save keep working unchanged.

## Topology
| Part | Status | Outcome |
|---|---|---|
| New tables | active | 5 tables with columns, checks and an `extra` JSON column |
| Storage layer | active | `lib/store.js` maps the unchanged Firestore-style API onto the tables |
| Data copy | active | Every `docs` row copied; an exact round-trip check proves nothing was lost |
| Rollout | active | Test on a Neon branch via previews, switch production, double-write to `docs` for 2 weeks |

No parts deferred.

## Tables (agreed in Round 1, extended in Round 4)
| Table | From `coll` | Columns |
|---|---|---|
| `accounts` | `capyAccounts` | `id` (the path id, e.g. `a<hex>`), `name`, `pw_hash` (field `h`), `save` jsonb (field `data`), `saved_at` (field `savedAt`), `created_at` (new: first save; old rows get their first known time), `updated_at` (`t`), `extra` jsonb |
| `shops` | `tyShops` | `id` (player id), `owner_name` (`n`), `rebirths` (`reb`), `owned` jsonb list, `total`, `updated_at` (`t`), `extra` |
| `gifts` | `tyGifts` | `id`, `to_id` (`to`), `from_id` (`from`), `from_name` (`fn`), `amount` (`amt`, check in 100/1000/2000), `created_at` (`t`), `extra` |
| `studio_games` | `stGames` | `id` (`gid`), `name`, `mode`, `cells` jsonb, `author_id` (`aid`), `author_name` (`an`), `plays`, `likes`, `created_at` (new), `updated_at` (`t`), `extra` |
| `studio_comments` | `stComments` | `id`, `game_id` (`gid`) linked to `studio_games`, `author_id` (`id` field), `author_name` (`n`), `text` (≤ 500 chars), `created_at` (`t`), `extra` |

Rule: a field gets a column when it is searched, counted or checked; it stays JSON when the game always loads it whole (save, owned items, cells).

`extra` (Round 4): holds any field without its own column and any value whose type does not fit its column. Normal rows have `extra = '{}'`. Nothing is ever dropped.

## Constraints
- Game code under `src/game/` and `public/claude-shim.js` is not changed. The request/response shapes of `/api/db` and `/api/login` stay byte-identical (existing `test/api-golden.test.js` + `test/api-cases.js` are the contract).
- Existing rules stay: account writes need the stored hash, `query` on accounts is refused, gifts are add-only and deletable, `h` is never returned.
- Index needs from today's queries: gifts by `to_id`, comments by `game_id`, shops and games by `updated_at desc`.
- Comment → game link must not break today's behavior. Comments can currently exist for a game id that was never published (or a test id), so the link is checked in the migration report, and how strictly to enforce it is a planning decision (see Open questions).
- Tables are created by the same lazy, repeatable migration the server runs today (`lib/store.js` MIGRATION), and `scripts/migrate.mjs` keeps working.
- `memoryStore` (dev and tests) keeps behaving identically. Whether it mirrors the tables is a planning choice.
- Rollout (Round 2): on start, the new build copies `docs` into the tables. The copy is safe to repeat, and on a re-run a newer `docs.t` wins over an older table row, which catches writes from old instances during the switch. For 2 weeks every write also goes to `docs`, so redeploying the old build loses nothing. A later, separate change stops the double write. `docs` then stays as a read-only backup and is never dropped in this work.
- Test copy (Round 5): the user creates a Neon branch `redesign-test` and sets it as `DATABASE_URL` for Vercel **Preview only**. No preview of the new code is deployed before that is done, because today previews share the production database. The user handles the connection strings; Claude never prints or commits them.
- No production writes during testing. Production changes only after the user approves merging staging into main.

## Non-goals
- Splitting the account save (the game's browser storage copy) into columns.
- Changing the game, the shim or the API contract.
- Dropping `docs`, or ending the double write (that is a later change).
- Moving to an ORM or a different database.

## Acceptance criteria
1. A migration creates the 5 tables with the columns, checks and indexes above; running it twice changes nothing.
2. The copy moves every `docs` row into its table; running it again changes nothing unless `docs` has a newer `t`.
3. A read-only check script reports, per collection: `docs` row count = table row count, and every record rebuilt from its table row equals its original `docs.data` exactly (deep-equal, including `t`). It exits non-zero on any mismatch and lists the ids.
4. With the new store, `test/api-golden.test.js` and `test/api-cases.js` pass unchanged, and the same cases give identical responses against the old store.
5. New unit tests cover: an unknown field ending up in `extra` and coming back; a wrong-type value going to `extra`; a gift amount outside 100/1000/2000 refused by the database; a comment longer than 500 chars refused; `query` with `where to`/`gid` and `orderBy` returning the same rows and order as before.
6. Every write during the double-write period lands in both the table and `docs`; a test proves a write made by the new store is readable by the old store.
7. On the `redesign-test` preview: the check script passes, sign-in with an existing account works and returns the same save, autosave persists, shops/gifts/Studio lists match what production showed at branch time.
8. After the production switch: the check script passes against production, and the read-only smoke test passes.
9. All existing unit and browser tests still pass.

## Open questions for planning
- Comment → game link: a real foreign key (orphan comments go to a holding state, or the link is nullable), or a checked-but-not-enforced relation?
- Should `memoryStore` mirror the table shapes (closer to production) or stay doc-shaped?
- Where the production check runs: the user runs it locally with the production URL in `.env.local`, or a protected one-off endpoint.
- `created_at` for old rows: the earliest `t` known is the last save, not the sign-up. Label it as such or leave it null.

## Ontology (key entities)
| Entity | Type | Key fields | Relationships |
|---|---|---|---|
| Account | core | id, name, pw_hash, save, saved_at | owns a Shop (same player id); writes Comments, Games |
| Shop | core | id, owner_name, rebirths, owned, total | belongs to a player |
| Gift | core | to_id, from_id, from_name, amount | sent between players |
| Studio game | core | id, name, mode, cells, author, plays, likes | has many Comments |
| Studio comment | core | game_id, author, text | belongs to a Studio game |
| docs backup | supporting | coll, id, data, t | source of the copy; double-written for 2 weeks |

## Ontology convergence
Round 1 introduced the 5 core entities; Round 2 added the docs backup; Rounds 3–5 reused every name (stability 1.0 from Round 2 on).

## Clarity breakdown
| Dimension | Score |
|---|---|
| Goal | 0.85 |
| Constraints | 0.85 |
| Success criteria | 0.80 |
| Context | 0.85 |

## Transcript
- R0 Scope: 4 parts (tables, storage layer, data copy, rollout). Answer: looks right.
- R1 Columns: the column list above. Answer: use this list.
- R2 Rollout: copy on start, double-write to docs for 2 weeks, docs kept as read-only backup. Answer: double-write 2 weeks.
- R3 Proof: row counts plus exact round-trip of every record, on the test copy and after the switch; API tests identical on both stores. Answer: exact round-trip.
- R4 Odd fields: per-table `extra` JSON column for unknown or wrong-type fields. Answer: keep them in extra.
- R5 Test copy: Neon branch `redesign-test` as Preview-only DATABASE_URL, set by the user. Answer: Neon branch for previews.
