const {
  verifyOtpChallenge,
  createSessionToken,
  store,
  setCors,
  parseBody
} = require('../_lib/auth');

function buildFreshUserState({ username, email, avatar, srcLang, tgtLang }) {
  const todayStr = new Date().toISOString().split('T')[0];
  return {
    name: username,
    username,
    email,
    avatar: avatar || '🦊',
    xp: 0,
    level: 1,
    streak: 1,
    hearts: 5,
    maxHearts: 5,
    gems: 150,
    streakFreeze: 1,
    sourceLang: srcLang || 'tr',
    activeLang: tgtLang || 'es',
    activeSection: 'A1',
    lastActiveDate: todayStr,
    lastHeartRefill: Date.now(),
    completedNodes: [],
    unlockedAchievements: [],
    theme: 'dark',
    soundEnabled: true,
    blitzBestScore: 0,
    weeklyXp: [0, 0, 0, 0, 0, 0, 0],
    mistakesBank: [],
    xpBoostUntil: 0,
    activeCostume: 'emerald',
    activeTheme: 'dark',
    dailyGoalXp: 50,
    ownedThemes: ['dark'],
    ownedCostumes: ['emerald'],
    srsMemory: {},
    dailyQuests: { date: todayStr, lessons: 0, typingCorrect: 0, perfectLessons: 0, claimed: [] }
  };
}

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  try {
    const body = parseBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const code = String(body.code || '').trim();
    const challengeToken = String(body.challengeToken || '');

    if (!email || !code || !challengeToken) {
      return res.status(400).json({ ok: false, error: 'empty_fields' });
    }

    const check = verifyOtpChallenge(challengeToken, email, code);
    if (!check.ok) {
      return res.status(400).json({ ok: false, error: check.error });
    }

    const p = check.data;
    const existingEmail = await store.findByEmail(p.email);
    if (existingEmail) {
      return res.status(409).json({ ok: false, error: 'email_exists' });
    }
    const existingUsername = await store.findByIdentifier(p.username);
    if (existingUsername) {
      return res.status(409).json({ ok: false, error: 'username_taken' });
    }

    const userState = buildFreshUserState(p);
    await store.createUser({
      email: p.email,
      username: p.username,
      password_hash: p.passwordHash,
      avatar: p.avatar,
      consent_accepted_at: p.consentAcceptedAt,
      user_state: userState
    });

    const token = createSessionToken({ email: p.email, username: p.username });
    return res.status(200).json({
      ok: true,
      token,
      user: { email: p.email, username: p.username, avatar: p.avatar },
      userState
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'server_error', detail: String(err?.message || err) });
  }
};
