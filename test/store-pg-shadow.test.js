// Golden API cases with the Neon store in 'shadow' mode on real Postgres (own file: the write limiter lives in the process).
import { test } from 'vitest';
import { goldenOnPostgres } from './_golden-pg.js';

test('API answers match the golden file with DB_MODE=shadow', () => goldenOnPostgres('shadow'), 60000);
