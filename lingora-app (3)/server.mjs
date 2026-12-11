// Philologia Standalone Local Node Server (Zero external dependencies)
// Run: node server.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env if present
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) {
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      if (!(k in process.env)) process.env[k] = v;
    }
  }
}

const sendCodeHandler = require('./api/auth/send-code.js');
const verifySignupHandler = require('./api/auth/verify-signup.js');
const loginHandler = require('./api/auth/login.js');
const syncHandler = require('./api/user/sync.js');
const ttsHandler = require('./api/tts.js');
const billingHandler = require('./api/billing/checkout.js');
const b2bHandler = require('./api/b2b/license.js');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav'
};

function enhanceRes(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (data) => {
    if (!res.getHeader('Content-Type')) res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
    return res;
  };
  res.send = (data) => { res.end(data); return res; };
  return res;
}

function readRawBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', () => resolve(''));
  });
}

const WWW_DIR = fs.existsSync(path.join(__dirname, 'www')) ? path.join(__dirname, 'www') : __dirname;

const server = http.createServer(async (req, res) => {
  enhanceRes(res);
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  req.query = Object.fromEntries(urlObj.searchParams.entries());

  if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
    req.body = await readRawBody(req);
  }

  const p = urlObj.pathname;
  if (p === '/api/auth/send-code') return sendCodeHandler(req, res);
  if (p === '/api/auth/verify-signup') return verifySignupHandler(req, res);
  if (p === '/api/auth/login') return loginHandler(req, res);
  if (p === '/api/user/sync') return syncHandler(req, res);
  if (p === '/api/tts') return ttsHandler(req, res);
  if (p === '/api/billing/checkout') return billingHandler(req, res);
  if (p === '/api/b2b/license') return b2bHandler(req, res);

  // Static file serving
  let rel = p === '/' ? '/index.html' : p;
  const safePath = path.normalize(rel).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(WWW_DIR, safePath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(__dirname, safePath);
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.statusCode = 404;
    return res.end('Not found');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  if (p === '/sw.js') res.setHeader('Cache-Control', 'no-cache');
  fs.createReadStream(filePath).pipe(res);
});

const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
  console.log(`Philologia server running at http://localhost:${PORT}`);
});
