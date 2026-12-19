// /api/db and /api/login (routed here by vercel.json rewrites): one Express app, one Vercel function.
import { createApp } from '../lib/app.js';
import { store, bus } from '../lib/env.js';

export default createApp({ store, bus });
