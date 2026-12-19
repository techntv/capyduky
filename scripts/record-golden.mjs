// Records the API's current answers to test/fixtures/api-golden.json. Run once before changing the API layer.
import { writeFileSync } from 'node:fs';
import { runAll } from '../test/api-cases.js';

const out = await runAll();
writeFileSync('test/fixtures/api-golden.json', JSON.stringify(out, null, 2) + '\n');
console.log(`recorded ${Object.keys(out).length} responses`);
