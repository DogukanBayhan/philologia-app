const {
  verifyPassword,
  createSessionToken,
  store,
  setCors,
  parseBody
} = require('../_lib/auth');

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  try {
    const body = parseBody(req);
    const identifier = String(body.identifier || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!identifier || !password) {
      return res.status(400).json({ ok: false, error: 'empty_fields' });
    }

    const user = await store.findByIdentifier(identifier);
    if (!user) {
      return res.status(404).json({ ok: false, error: 'not_found' });
    }

    if (!verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ ok: false, error: 'wrong_password' });
    }

    const token = createSessionToken({ email: user.email, username: user.username });
    return res.status(200).json({
      ok: true,
      token,
      user: { email: user.email, username: user.username, avatar: user.avatar || '🦊' },
      userState: user.user_state || null
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'server_error', detail: String(err?.message || err) });
  }
};
