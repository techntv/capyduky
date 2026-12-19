import { route } from '../lib/http.js';
import { handleDb } from '../lib/api.js';
import { deps } from '../lib/env.js';

export default route(handleDb, deps);
