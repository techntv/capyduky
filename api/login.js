import { route } from '../lib/http.js';
import { handleLogin } from '../lib/api.js';
import { deps } from '../lib/env.js';

export default route(handleLogin, deps);
