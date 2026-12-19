// Vite builds the site from index.html + src/main.js. Phaser stays a classic <script> (the game reads
// window.Phaser in boot()), served from the npm package; three.js is imported with ?url in the game code.
import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const PHASER = { path: '/vendor/phaser-3.80.1.min.js', file: require.resolve('phaser/dist/phaser.min.js'), name: 'phaser-3.80.1.min.js' };

function vendorScripts() {
  let ref, building = false;
  return {
    name: 'vendor-scripts',
    enforce: 'post', // after Vite's HTML plugin has put index.html into the bundle
    configResolved(c) { building = c.command === 'build'; },
    buildStart() { if (building) ref = this.emitFile({ type: 'asset', name: PHASER.name, source: readFileSync(PHASER.file) }); },
    generateBundle(_, bundle) {
      const page = bundle['index.html'];
      if (page && ref) page.source = String(page.source).replace(PHASER.path, '/' + this.getFileName(ref));
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url.split('?')[0] !== PHASER.path) return next();
        res.setHeader('content-type', 'text/javascript');
        res.end(readFileSync(PHASER.file));
      });
    },
  };
}

export default defineConfig({
  plugins: [vendorScripts()],
  build: { outDir: 'dist', emptyOutDir: true, assetsInlineLimit: 0, reportCompressedSize: false, cssMinify: false },
  server: {
    port: Number(process.env.PORT) || 3000,
    strictPort: true,
    proxy: { '/api': { target: `http://localhost:${process.env.API_PORT || 3001}`, ws: true } }, // dev/server.mjs (pnpm dev starts both)
  },
});
