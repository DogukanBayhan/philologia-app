const {
  authenticateRequest,
  store,
  setCors,
  parseBody
} = require('../_lib/auth');

const GEM_PACKS = {
  gems_100: { gems: 100, priceUsd: 0.99, priceTry: 29.99, label: '100 Gems' },
  gems_500: { gems: 500, priceUsd: 3.99, priceTry: 119.99, label: '500 Gems' },
  gems_1500: { gems: 1500, priceUsd: 9.99, priceTry: 299.99, label: '1500 Gems' }
};

const PRO_PLANS = {
  pro_monthly: { interval: 'monthly', days: 30, priceUsd: 5.99, priceTry: 59.99, label: 'Philologia Pro (Monthly)' },
  pro_yearly: { interval: 'yearly', days: 365, priceUsd: 39.99, priceTry: 449.99, label: 'Philologia Pro (Yearly)' }
};

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method === 'GET' && String(req.query?.status || '') === '1') {
    return res.status(200).json({
      ok: true,
      stripeConfigured: !!process.env.STRIPE_SECRET_KEY,
      plans: PRO_PLANS,
      gemPacks: GEM_PACKS
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const auth = authenticateRequest(req);
  if (!auth) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }

  try {
    const body = parseBody(req);
    const itemType = String(body.itemType || '');
    const packId = String(body.packId || '');
    const currency = String(body.currency || 'usd').toLowerCase() === 'try' ? 'try' : 'usd';

    const user = await store.findByEmail(auth.email);
    if (!user) return res.status(404).json({ ok: false, error: 'not_found' });

    const userState = Object.assign({}, user.user_state || {});

    if (itemType === 'cancel_pro') {
      userState.subscription = { plan: 'free', interval: null, expiresAt: null, orgCode: null, orgName: null, provider: null };
      await store.updateUserState(auth.email, userState);
      return res.status(200).json({ ok: true, mode: 'updated', userState });
    }

    let product = null;
    if (itemType === 'pro_monthly' || itemType === 'pro_yearly') {
      product = PRO_PLANS[itemType];
    } else if (itemType === 'gems' && GEM_PACKS[packId]) {
      product = GEM_PACKS[packId];
    } else {
      return res.status(400).json({ ok: false, error: 'invalid_item' });
    }

    // Live Stripe Checkout Session when STRIPE_SECRET_KEY is configured
    if (process.env.STRIPE_SECRET_KEY && !body.confirmDemo) {
      const unitAmount = Math.round((currency === 'try' ? product.priceTry : product.priceUsd) * 100);
      const isSub = itemType === 'pro_monthly' || itemType === 'pro_yearly';
      const params = new URLSearchParams();
      params.set('mode', isSub ? 'subscription' : 'payment');
      params.set('success_url', process.env.STRIPE_SUCCESS_URL || 'http://localhost:3000/?checkout=success');
      params.set('cancel_url', process.env.STRIPE_CANCEL_URL || 'http://localhost:3000/?checkout=cancel');
      params.set('customer_email', auth.email);
      params.set('line_items[0][price_data][currency]', currency);
      params.set('line_items[0][price_data][product_data][name]', product.label);
      params.set('line_items[0][price_data][unit_amount]', String(unitAmount));
      if (isSub) {
        params.set('line_items[0][price_data][recurring][interval]', itemType === 'pro_yearly' ? 'year' : 'month');
      }
      params.set('line_items[0][quantity]', '1');
      params.set('metadata[email]', auth.email);
      params.set('metadata[itemType]', itemType);
      if (packId) params.set('metadata[packId]', packId);

      const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.STRIPE_SECRET_KEY}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params.toString()
      });
      const stripeData = await stripeRes.json();
      if (!stripeRes.ok) {
        return res.status(502).json({ ok: false, error: 'stripe_error', detail: stripeData?.error?.message || 'Stripe error' });
      }
      return res.status(200).json({ ok: true, mode: 'stripe', checkoutUrl: stripeData.url, sessionId: stripeData.id });
    }

    // Verified test / instant fulfillment mode
    if (itemType === 'pro_monthly' || itemType === 'pro_yearly') {
      const expiresAt = new Date(Date.now() + product.days * 86400000).toISOString();
      userState.subscription = {
        plan: 'pro',
        interval: product.interval,
        expiresAt,
        orgCode: null,
        orgName: null,
        provider: 'demo'
      };
      userState.hearts = Math.max(5, Number(userState.hearts) || 5);
    } else if (itemType === 'gems') {
      userState.gems = (Number(userState.gems) || 0) + product.gems;
    }

    await store.updateUserState(auth.email, userState);
    return res.status(200).json({
      ok: true,
      mode: 'demo',
      credited: itemType === 'gems' ? product.gems : itemType,
      userState
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'server_error', detail: String(err?.message || err) });
  }
};
