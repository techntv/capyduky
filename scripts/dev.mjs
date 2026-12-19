// pnpm dev: the API + WebSocket dev server (in memory) on API_PORT, and Vite on PORT proxying /api to it.
import { startDev } from '../dev/server.mjs';
import { createServer } from 'vite';

const API_PORT = Number(process.env.API_PORT) || 3001;
process.env.API_PORT = String(API_PORT);
await startDev({ port: API_PORT });
const vite = await createServer();
await vite.listen();
console.log(`Capybara Du Ký dev: http://localhost:${vite.config.server.port} (API on ${API_PORT})`);
