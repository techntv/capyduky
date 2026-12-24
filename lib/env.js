// One store, bus and room registry per server copy. Cloud services when their env vars are set, memory otherwise.
import { memoryStore, neonStore } from './store.js';
import { memoryBus, prefixBus, redisBus } from './bus.js';
import { createRooms } from './rooms.js';

// Vercel gives Preview and Production the same DATABASE_URL and Redis. A preview must never touch live players, so it uses
// only PREVIEW_DATABASE_URL (memory without it) and keeps its rooms and gifts under a prefix.
const preview = process.env.VERCEL_ENV === 'preview';
const dbUrl = preview ? process.env.PREVIEW_DATABASE_URL : process.env.DATABASE_URL || process.env.POSTGRES_URL;
const redisUrl = process.env.REDIS_URL || process.env.KV_URL;
const allBus = redisUrl ? redisBus(redisUrl) : memoryBus();

export const store = dbUrl ? neonStore(dbUrl) : memoryStore();
export const bus = preview ? prefixBus(allBus, 'preview:') : allBus;
export const rooms = createRooms({ bus });
export const deps = () => ({ store, bus });
