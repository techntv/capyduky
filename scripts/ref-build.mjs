// Builds .reference/: the site exactly as deployed at commit dad0420 (public/ + vercel.json), the parity baseline.
import { execFileSync } from 'node:child_process';
import { rmSync, mkdirSync, renameSync, readdirSync } from 'node:fs';

const REF = 'dad0420', OUT = '.reference';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
execFileSync('sh', ['-c', `git archive ${REF} public vercel.json | tar -x -C ${OUT}`], { stdio: 'inherit' });
for (const f of readdirSync(`${OUT}/public`)) renameSync(`${OUT}/public/${f}`, `${OUT}/${f}`); // serve from the folder root
rmSync(`${OUT}/public`, { recursive: true });
console.log(`${OUT}/ built from ${REF}: ${readdirSync(OUT).join(', ')}`);
