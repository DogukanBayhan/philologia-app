const {
  hashPassword,
  createOtpChallenge,
  store,
  sendOtpEmail,
  setCors,
  parseBody
} = require('../_lib/auth');

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  try {
    const body = parseBody(req);
    const username = String(body.username || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const avatar = String(body.avatar || '🦊');
    const srcLang = String(body.srcLang || 'tr');
    const tgtLang = String(body.tgtLang || 'es');
    const consentAccepted = !!body.consentAccepted;

    if (!username || !email || !password) {
      return res.status(400).json({ ok: false, error: 'empty_fields' });
    }
    if (!/^[a-zA-Z0-9_.-]{3,24}$/.test(username)) {
      return res.status(400).json({ ok: false, error: 'invalid_username' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, error: 'invalid_email' });
    }
    if (password.length < 6) {
      return res.status(400).json({ ok: false, error: 'weak_password' });
    }
    if (!consentAccepted) {
      return res.status(400).json({ ok: false, error: 'consent_required' });
    }

    const existingEmail = await store.findByEmail(email);
    if (existingEmail) {
      return res.status(409).json({ ok: false, error: 'email_exists' });
    }
    const existingUsername = await store.findByIdentifier(username);
    if (existingUsername) {
      return res.status(409).json({ ok: false, error: 'username_taken' });
    }

    const passwordHash = hashPassword(password);
    const { code, challengeToken } = createOtpChallenge({
      email,
      username,
      passwordHash,
      avatar,
      srcLang,
      tgtLang,
      consentAcceptedAt: body.consentAcceptedAt || new Date().toISOString()
    });

    const mail = await sendOtpEmail({ email, username, code });
    return res.status(200).json({
      ok: true,
      mode: mail.mode,
      provider: mail.provider,
      challengeToken,
      ...(mail.mode === 'demo' ? { demoCode: code } : {})
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'server_error', detail: String(err?.message || err) });
  }
};
