// One store, bus and room registry per server copy. Cloud services when their env vars are set, memory otherwise.
import { memoryStore, neonStore } from './store.js';
import { memoryBus, redisBus } from './bus.js';
import { createRooms } from './rooms.js';

const dbUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const redisUrl = process.env.REDIS_URL || process.env.KV_URL;

export const store = dbUrl ? neonStore(dbUrl) : memoryStore();
export const bus = redisUrl ? redisBus(redisUrl) : memoryBus();
export const rooms = createRooms({ bus });
export const deps = () => ({ store, bus });
