const {
  authenticateRequest,
  store,
  setCors,
  parseBody
} = require('../_lib/auth');

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  const auth = authenticateRequest(req);
  if (!auth) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }

  try {
    if (req.method === 'GET') {
      const user = await store.findByEmail(auth.email);
      if (!user) return res.status(404).json({ ok: false, error: 'not_found' });
      return res.status(200).json({
        ok: true,
        user: { email: user.email, username: user.username, avatar: user.avatar || '🦊' },
        userState: user.user_state || null
      });
    }

    if (req.method === 'POST') {
      const body = parseBody(req);
      const userState = body.userState;
      if (!userState || typeof userState !== 'object') {
        return res.status(400).json({ ok: false, error: 'invalid_state' });
      }
      const updated = await store.updateUserState(auth.email, userState);
      if (!updated) return res.status(404).json({ ok: false, error: 'not_found' });
      return res.status(200).json({ ok: true, updatedAt: new Date().toISOString() });
    }

    if (req.method === 'DELETE') {
      await store.deleteUser(auth.email);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'server_error', detail: String(err?.message || err) });
  }
};
