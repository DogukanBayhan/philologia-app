const fs = require('node:fs');
const path = require('node:path');
const {
  authenticateRequest,
  store,
  setCors,
  parseBody
} = require('../_lib/auth');

const DATA_DIR = process.env.VERCEL ? '/tmp' : path.resolve(__dirname, '../../server-data');
const B2B_FILE = path.join(DATA_DIR, 'philologia-b2b.json');

function readB2bDb() {
  try {
    if (!fs.existsSync(B2B_FILE)) return { orgs: {} };
    const parsed = JSON.parse(fs.readFileSync(B2B_FILE, 'utf8'));
    return parsed && typeof parsed.orgs === 'object' ? parsed : { orgs: {} };
  } catch (e) {
    return { orgs: {} };
  }
}

function writeB2bDb(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(B2B_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function generateOrgCode(orgName) {
  const clean = String(orgName || 'ORG').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4) || 'ORG';
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORG-${clean}-${rand}`;
}

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  try {
    const body = parseBody(req);
    const action = String(body.action || '');

    if (action === 'create_org') {
      const orgName = String(body.orgName || '').trim();
      const seats = Math.max(5, Math.min(5000, parseInt(body.seats || '25', 10) || 25));
      const planTier = ['school', 'company', 'university'].includes(body.planTier) ? body.planTier : 'school';
      if (orgName.length < 2) {
        return res.status(400).json({ ok: false, error: 'invalid_org_name' });
      }
      const db = readB2bDb();
      const orgCode = generateOrgCode(orgName);
      const expiresAt = new Date(Date.now() + 365 * 86400000).toISOString();
      const org = {
        orgCode,
        orgName,
        planTier,
        seats,
        members: [],
        expiresAt,
        createdAt: new Date().toISOString()
      };
      db.orgs[orgCode] = org;
      writeB2bDb(db);
      return res.status(200).json({ ok: true, org });
    }

    if (action === 'redeem') {
      const auth = authenticateRequest(req);
      if (!auth) return res.status(401).json({ ok: false, error: 'unauthorized' });

      const orgCode = String(body.orgCode || '').trim().toUpperCase();
      if (!orgCode) return res.status(400).json({ ok: false, error: 'empty_code' });

      const db = readB2bDb();
      const org = db.orgs[orgCode];
      if (!org) return res.status(404).json({ ok: false, error: 'org_not_found' });
      if (org.expiresAt && Date.now() > Date.parse(org.expiresAt)) {
        return res.status(400).json({ ok: false, error: 'org_expired' });
      }

      const alreadyMember = org.members.some(m => m.email === auth.email);
      if (!alreadyMember && org.members.length >= org.seats) {
        return res.status(409).json({ ok: false, error: 'org_seats_full' });
      }

      const user = await store.findByEmail(auth.email);
      if (!user) return res.status(404).json({ ok: false, error: 'user_not_found' });

      if (!alreadyMember) {
        org.members.push({
          email: auth.email,
          username: user.username,
          joinedAt: new Date().toISOString()
        });
        writeB2bDb(db);
      }

      const userState = Object.assign({}, user.user_state || {});
      userState.subscription = {
        plan: 'b2b',
        interval: 'yearly',
        expiresAt: org.expiresAt,
        orgCode: org.orgCode,
        orgName: org.orgName,
        provider: 'b2b'
      };
      userState.hearts = Math.max(5, Number(userState.hearts) || 5);
      await store.updateUserState(auth.email, userState);

      return res.status(200).json({
        ok: true,
        org: { orgCode: org.orgCode, orgName: org.orgName, seats: org.seats, usedSeats: org.members.length, expiresAt: org.expiresAt },
        userState
      });
    }

    if (action === 'report') {
      const orgCode = String(body.orgCode || '').trim().toUpperCase();
      if (!orgCode) return res.status(400).json({ ok: false, error: 'empty_code' });
      const db = readB2bDb();
      const org = db.orgs[orgCode];
      if (!org) return res.status(404).json({ ok: false, error: 'org_not_found' });

      const memberStats = [];
      let totalXp = 0;
      let sumStreak = 0;
      for (const m of org.members) {
        const u = await store.findByEmail(m.email);
        const xp = Number(u?.user_state?.xp || 0);
        const streak = Number(u?.user_state?.streak || 1);
        totalXp += xp;
        sumStreak += streak;
        memberStats.push({ username: m.username, xp, streak, activeLang: u?.user_state?.activeLang || 'es' });
      }
      return res.status(200).json({
        ok: true,
        org: { orgCode: org.orgCode, orgName: org.orgName, planTier: org.planTier, seats: org.seats, usedSeats: org.members.length, expiresAt: org.expiresAt },
        summary: {
          totalXp,
          avgStreak: memberStats.length ? Math.round((sumStreak / memberStats.length) * 10) / 10 : 0,
          members: memberStats
        }
      });
    }

    return res.status(400).json({ ok: false, error: 'invalid_action' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'server_error', detail: String(err?.message || err) });
  }
};
