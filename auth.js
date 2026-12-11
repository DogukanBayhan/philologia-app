// Philologia Backend Auth, OTP, Email & Storage Helper (Zero external dependencies)
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const AUTH_SECRET = process.env.AUTH_SECRET || 'philologia-dev-secret-change-in-prod';
const DATA_DIR = process.env.VERCEL ? '/tmp' : path.resolve(__dirname, '../../server-data');
const DB_FILE = path.join(DATA_DIR, 'philologia-db.json');

function b64urlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function b64urlDecode(str) {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const b64 = String(str).replace(/-/g, '+').replace(/_/g, '/') + pad;
  return Buffer.from(b64, 'base64').toString('utf8');
}

function signPayload(payloadObj) {
  const body = b64urlEncode(JSON.stringify(payloadObj));
  const sig = b64urlEncode(crypto.createHmac('sha256', AUTH_SECRET).update(body).digest());
  return `${body}.${sig}`;
}

function verifyPayload(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expected = b64urlEncode(crypto.createHmac('sha256', AUTH_SECRET).update(body).digest());
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(b64urlDecode(body));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string') return false;
  if (storedHash.startsWith('scrypt:')) {
    const [, salt, hash] = storedHash.split(':');
    if (!salt || !hash) return false;
    const derived = crypto.scryptSync(String(password), salt, 64);
    const storedBuf = Buffer.from(hash, 'hex');
    return derived.length === storedBuf.length && crypto.timingSafeEqual(derived, storedBuf);
  }
  return false;
}

function hashOtp(email, code) {
  return crypto.createHmac('sha256', AUTH_SECRET).update(`${email.toLowerCase()}:${String(code).trim()}`).digest('hex');
}

function createOtpChallenge(data) {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const challengeToken = signPayload({
    kind: 'otp',
    email: data.email.toLowerCase(),
    username: data.username,
    passwordHash: data.passwordHash,
    avatar: data.avatar || '🦊',
    srcLang: data.srcLang || 'tr',
    tgtLang: data.tgtLang || 'es',
    consentAccepted: true,
    consentAcceptedAt: data.consentAcceptedAt || new Date().toISOString(),
    otpHash: hashOtp(data.email, code),
    exp: Date.now() + 5 * 60 * 1000
  });
  return { code, challengeToken };
}

function verifyOtpChallenge(challengeToken, email, code) {
  const payload = verifyPayload(challengeToken);
  if (!payload || payload.kind !== 'otp') return { ok: false, error: 'expired' };
  if (payload.email !== String(email || '').trim().toLowerCase()) return { ok: false, error: 'mismatch' };
  const candidate = hashOtp(payload.email, code);
  const a = Buffer.from(candidate, 'hex');
  const b = Buffer.from(payload.otpHash || '', 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return { ok: false, error: 'invalid_code' };
  return { ok: true, data: payload };
}

function createSessionToken(user) {
  return signPayload({
    kind: 'session',
    email: user.email.toLowerCase(),
    username: user.username,
    iat: Date.now(),
    exp: Date.now() + 30 * 24 * 60 * 60 * 1000
  });
}

function authenticateRequest(req) {
  const authHeader = req.headers?.authorization || req.headers?.Authorization || '';
  const m = /^Bearer\s+(.+)$/i.exec(String(authHeader));
  if (!m) return null;
  const payload = verifyPayload(m[1].trim());
  if (!payload || payload.kind !== 'session') return null;
  return payload;
}

// --- Storage Adapter (Supabase REST with Service Role Key OR Local JSON DB) ---
function useSupabaseRest() {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function readLocalDb() {
  try {
    if (!fs.existsSync(DB_FILE)) return { users: {} };
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.users === 'object' ? parsed : { users: {} };
  } catch (e) {
    return { users: {} };
  }
}

function writeLocalDb(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}

async function sbFetch(relPath, options = {}) {
  const base = process.env.SUPABASE_URL.replace(/\/+$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return fetch(`${base}/rest/v1/${relPath}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'apikey': key,
      'Authorization': `Bearer ${key}`,
      ...(options.headers || {})
    }
  });
}

const store = {
  async findByEmail(email) {
    const norm = String(email || '').trim().toLowerCase();
    if (!norm) return null;
    if (useSupabaseRest()) {
      const res = await sbFetch(`philologia_accounts?email=eq.${encodeURIComponent(norm)}&select=*&limit=1`);
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) return rows[0];
      }
      return null;
    }
    const db = readLocalDb();
    return db.users[norm] || null;
  },

  async findByIdentifier(identifier) {
    const norm = String(identifier || '').trim().toLowerCase();
    if (!norm) return null;
    if (useSupabaseRest()) {
      const byEmail = await this.findByEmail(norm);
      if (byEmail) return byEmail;
      const res = await sbFetch(`philologia_accounts?username_lower=eq.${encodeURIComponent(norm)}&select=*&limit=1`);
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) return rows[0];
      }
      return null;
    }
    const db = readLocalDb();
    if (db.users[norm]) return db.users[norm];
    return Object.values(db.users).find(u => u && u.username_lower === norm) || null;
  },

  async createUser(record) {
    const email = record.email.toLowerCase();
    const row = {
      email,
      username: record.username,
      username_lower: record.username.toLowerCase(),
      password_hash: record.password_hash,
      avatar: record.avatar || '🦊',
      email_verified: true,
      consent_accepted: true,
      consent_accepted_at: record.consent_accepted_at || new Date().toISOString(),
      user_state: record.user_state,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    if (useSupabaseRest()) {
      const res = await sbFetch('philologia_accounts', {
        method: 'POST',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify(row)
      });
      if (!res.ok) throw new Error('Supabase createUser failed: ' + res.status);
      const rows = await res.json();
      return rows[0] || row;
    }
    const db = readLocalDb();
    db.users[email] = row;
    writeLocalDb(db);
    return row;
  },

  async updateUserState(email, userState) {
    const norm = String(email || '').trim().toLowerCase();
    const now = new Date().toISOString();
    if (useSupabaseRest()) {
      const res = await sbFetch(`philologia_accounts?email=eq.${encodeURIComponent(norm)}`, {
        method: 'PATCH',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify({
          user_state: userState,
          avatar: userState?.avatar || '🦊',
          updated_at: now
        })
      });
      return res.ok;
    }
    const db = readLocalDb();
    if (!db.users[norm]) return false;
    db.users[norm].user_state = userState;
    if (userState?.avatar) db.users[norm].avatar = userState.avatar;
    db.users[norm].updated_at = now;
    writeLocalDb(db);
    return true;
  },

  async deleteUser(email) {
    const norm = String(email || '').trim().toLowerCase();
    if (useSupabaseRest()) {
      const res = await sbFetch(`philologia_accounts?email=eq.${encodeURIComponent(norm)}`, { method: 'DELETE' });
      return res.ok;
    }
    const db = readLocalDb();
    delete db.users[norm];
    writeLocalDb(db);
    return true;
  }
};

// --- Live Email Delivery (Resend API or Generic Email Webhook) ---
async function sendOtpEmail({ email, username, code }) {
  const subject = `Philologia Doğrulama Kodun: ${code}`;
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;background:#0F172A;color:#F8FAFC;border-radius:16px;">
      <h2 style="margin:0 0 8px;color:#58CC02;">🦉 Philologia</h2>
      <p style="margin:0 0 16px;color:#CBD5E1;">Merhaba <strong>@${username}</strong>, e-posta adresini doğrulamak için aşağıdaki 6 haneli kodu gir:</p>
      <div style="font-size:32px;font-weight:900;letter-spacing:6px;text-align:center;padding:16px;background:#1E293B;border-radius:12px;color:#FDE047;margin:16px 0;">
        ${code}
      </div>
      <p style="margin:0;font-size:12px;color:#94A3B8;">Bu kod 5 dakika geçerlidir. Eğer bu işlemi sen başlatmadıysan bu e-postayı görmezden gelebilirsin.</p>
    </div>
  `;

  if (process.env.RESEND_API_KEY) {
    const from = process.env.RESEND_FROM_EMAIL || 'Philologia <onboarding@resend.dev>';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ from, to: [email], subject, html })
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Resend error (${res.status}): ${errText}`);
    }
    return { delivered: true, mode: 'email', provider: 'resend' };
  }

  if (process.env.EMAIL_WEBHOOK_URL) {
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.EMAIL_WEBHOOK_KEY) headers['Authorization'] = `Bearer ${process.env.EMAIL_WEBHOOK_KEY}`;
    const res = await fetch(process.env.EMAIL_WEBHOOK_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({ to: email, username, code, subject, html })
    });
    if (!res.ok) {
      throw new Error(`Email webhook error (${res.status})`);
    }
    return { delivered: true, mode: 'email', provider: 'webhook' };
  }

  return { delivered: false, mode: 'demo', provider: 'none' };
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; }
  }
  return {};
}

module.exports = {
  hashPassword,
  verifyPassword,
  createOtpChallenge,
  verifyOtpChallenge,
  createSessionToken,
  authenticateRequest,
  store,
  sendOtpEmail,
  setCors,
  parseBody
};
