// Vite builds the site. Until phase 2′ the game page itself stays frozen: frozenPage() emits legacy/index.html
// byte for byte, except the three CDN URLs below, which point at the same files taken from npm packages
// (byte-identical to what cdnjs serves). Vite's HTML/CSS pipeline never touches the page: it would rewrite the
// template's inline CSS and fail on the inline game script.
import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const PAGE = new URL('./legacy/index.html', import.meta.url);
export const VENDOR = [
  { url: 'https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js', file: require.resolve('phaser/dist/phaser.min.js'), name: 'phaser-3.80.1.min.js' },
  { url: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', file: require.resolve('three/build/three.min.js'), name: 'three-r128.min.js' },
];
const EMPTY = '\0frozen-page-entry';

// the page with each CDN URL swapped for url(vendor); every occurrence (Phaser once, three.js twice)
export function frozenHtml(url) {
  let html = readFileSync(PAGE, 'utf8');
  for (const v of VENDOR) html = html.split(v.url).join(url(v));
  return html;
}

function frozenPage() {
  return {
    name: 'frozen-page',
    config: () => ({ build: { rollupOptions: { input: EMPTY } } }), // Vite needs an entry; the page is not one
    resolveId: (id) => (id === EMPTY ? id : null),
    load: (id) => (id === EMPTY ? 'export {}' : null),
    generateBundle(_, bundle) {
      for (const k of Object.keys(bundle)) if (bundle[k].facadeModuleId === EMPTY) delete bundle[k];
      const refs = new Map(VENDOR.map((v) => [v, this.emitFile({ type: 'asset', name: v.name, source: readFileSync(v.file) })]));
      this.emitFile({ type: 'asset', fileName: 'index.html', source: frozenHtml((v) => '/' + this.getFileName(refs.get(v))) });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0];
        const vendor = VENDOR.find((v) => path === '/vendor/' + v.name);
        if (vendor) { res.setHeader('content-type', 'text/javascript'); return res.end(readFileSync(vendor.file)); }
        if (path === '/' || path === '/index.html') { res.setHeader('content-type', 'text/html; charset=utf-8'); return res.end(frozenHtml((v) => '/vendor/' + v.name)); }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [frozenPage()],
  build: { outDir: 'dist', emptyOutDir: true, assetsInlineLimit: 0, reportCompressedSize: false },
  server: {
    port: Number(process.env.PORT) || 3000,
    strictPort: true,
    proxy: { '/api': { target: `http://localhost:${process.env.API_PORT || 3001}`, ws: true } }, // dev/server.mjs (pnpm dev starts both)
  },
});
