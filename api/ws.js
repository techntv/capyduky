// WebSocket endpoint, shaped like the plain-Node example in https://vercel.com/docs/functions/websockets
import http from 'node:http';
import { WebSocketServer } from 'ws';
import { attachWs } from '../lib/ws-handler.js';
import { bus, rooms } from '../lib/env.js';

const server = http.createServer();
attachWs(new WebSocketServer({ server }), { bus, rooms });

export default server;
