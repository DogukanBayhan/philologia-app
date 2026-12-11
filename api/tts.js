// Philologia Cloud Neural TTS Proxy (Vercel Serverless Function + Local Node Server)
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const TTS_CACHE_DIR = process.env.VERCEL ? '/tmp/philologia-tts-cache' : path.resolve(__dirname, '../server-data/tts-cache');
const TTS_MEM_CACHE = new Map();
function getCacheKey(provider, lang, speaker, rate, text) {
  return crypto.createHash('sha256').update(`${provider}|${lang}|${speaker}|${rate}|${text}`).digest('hex');
}
function readTtsCache(key) {
  if (TTS_MEM_CACHE.has(key)) return TTS_MEM_CACHE.get(key);
  try {
    const fp = path.join(TTS_CACHE_DIR, key + '.mp3');
    if (fs.existsSync(fp)) {
      const buf = fs.readFileSync(fp);
      TTS_MEM_CACHE.set(key, buf);
      return buf;
    }
  } catch (e) {}
  return null;
}
function writeTtsCache(key, buf) {
  if (!buf || !buf.length) return;
  if (TTS_MEM_CACHE.size < 500) TTS_MEM_CACHE.set(key, buf);
  try {
    fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
    fs.writeFileSync(path.join(TTS_CACHE_DIR, key + '.mp3'), buf);
  } catch (e) {}
}
// Supports OpenAI TTS, ElevenLabs, Google Cloud Text-to-Speech, and optional public fallback.

const OPENAI_VOICES = {
  lumi: 'nova',
  teacher: 'shimmer',
  waiter: 'onyx',
  traveler: 'alloy',
  narrator: 'echo'
};

const ELEVEN_DEFAULT_VOICES = {
  lumi: '21m00Tcm4TlvDq8ikWAM',
  teacher: 'EXAVITQu4vr4xnSDxMaL',
  waiter: 'ErXwobaYiN019PkySvjV',
  traveler: 'MF3mGyEYCl7XYWbV9V6O',
  narrator: 'TxGEqnHWrfWFTfGW9XjX'
};

// Map rare languages lacking dedicated Google TTS voices to closest phonological proxy
const GOOGLE_LANG_PROXY = {
  qu: 'es-PE',
  'qu-pe': 'es-PE',
  gn: 'es-PY',
  'gn-py': 'es-PY',
  la: 'it-IT',
  eo: 'es-ES',
  haw: 'en-US',
  'haw-us': 'en-US',
  mi: 'en-NZ',
  'mi-nz': 'en-NZ',
  yo: 'en-NG',
  'yo-ng': 'en-NG',
  az: 'tr-TR',
  'az-az': 'tr-TR'
};

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function getProvider() {
  return (process.env.TTS_PROVIDER || '').toLowerCase()
    || (process.env.OPENAI_API_KEY ? 'openai'
      : process.env.ELEVENLABS_API_KEY ? 'elevenlabs'
      : process.env.GOOGLE_TTS_API_KEY ? 'google'
      : process.env.ENABLE_PUBLIC_TTS_FALLBACK === 'true' ? 'public' : '');
}

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET' && String(req.query?.health || '') === '1') {
    const provider = getProvider();
    return res.status(200).json({ ok: true, configured: !!provider, provider: provider || 'none' });
  }

  let text = '';
  let lang = 'en-US';
  let rate = 1.0;
  let speaker = 'lumi';

  if (req.method === 'GET') {
    text = String(req.query?.text || '').trim();
    lang = String(req.query?.lang || 'en-US').trim();
    rate = Number(req.query?.rate || 1.0);
    speaker = String(req.query?.speaker || 'lumi').trim();
  } else if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    text = String(body.text || '').trim();
    lang = String(body.lang || 'en-US').trim();
    rate = Number(body.rate || 1.0);
    speaker = String(body.speaker || 'lumi').trim();
  } else {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!text || text.length > 1000) {
    return res.status(400).json({ error: 'Text is required and must be <= 1000 chars' });
  }

  const clampedRate = Math.max(0.65, Math.min(1.4, Number.isFinite(rate) ? rate : 1.0));
  const provider = getProvider();
  const normLang = lang.toLowerCase();
  const cacheKey = getCacheKey(provider || 'none', normLang, speaker, clampedRate, text);
  if (provider) {
    const cachedBuf = readTtsCache(cacheKey);
    if (cachedBuf) {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-TTS-Cache', 'HIT');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.status(200).send(cachedBuf);
    }
  }

  try {
    if (provider === 'openai' && process.env.OPENAI_API_KEY) {
      const voice = OPENAI_VOICES[speaker] || 'nova';
      const upstream = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: process.env.OPENAI_TTS_MODEL || 'tts-1',
          input: text,
          voice,
          speed: clampedRate,
          response_format: 'mp3'
        })
      });
      if (!upstream.ok) {
        return res.status(502).json({ error: 'OpenAI TTS error', status: upstream.status });
      }
      const buf = Buffer.from(await upstream.arrayBuffer());
      writeTtsCache(cacheKey, buf);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.status(200).send(buf);
    }

    if (provider === 'elevenlabs' && process.env.ELEVENLABS_API_KEY) {
      const voiceId = ELEVEN_DEFAULT_VOICES[speaker] || ELEVEN_DEFAULT_VOICES.lumi;
      const upstream = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': process.env.ELEVENLABS_API_KEY,
          'Content-Type': 'application/json',
          'Accept': 'audio/mpeg'
        },
        body: JSON.stringify({
          text,
          model_id: process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2',
          voice_settings: { stability: 0.5, similarity_boost: 0.75 }
        })
      });
      if (!upstream.ok) {
        return res.status(502).json({ error: 'ElevenLabs TTS error', status: upstream.status });
      }
      const buf = Buffer.from(await upstream.arrayBuffer());
      writeTtsCache(cacheKey, buf);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.status(200).send(buf);
    }

    if (provider === 'google' && process.env.GOOGLE_TTS_API_KEY) {
      const ssmlGender = speaker === 'waiter' || speaker === 'narrator' ? 'MALE' : 'FEMALE';
      const resolvedLang = GOOGLE_LANG_PROXY[normLang] || lang;
      const upstream = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(process.env.GOOGLE_TTS_API_KEY)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: { text },
          voice: { languageCode: resolvedLang, ssmlGender },
          audioConfig: { audioEncoding: 'MP3', speakingRate: clampedRate }
        })
      });
      if (!upstream.ok) {
        return res.status(502).json({ error: 'Google TTS error', status: upstream.status });
      }
      const data = await upstream.json();
      const buf = Buffer.from(data.audioContent || '', 'base64');
      writeTtsCache(cacheKey, buf);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.status(200).send(buf);
    }

    if (provider === 'public') {
      const baseCode = (GOOGLE_LANG_PROXY[normLang] || lang).split('-')[0];
      const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(baseCode)}&q=${encodeURIComponent(text.slice(0, 200))}`;
      const upstream = await fetch(ttsUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      if (upstream.ok) {
        const buf = Buffer.from(await upstream.arrayBuffer());
        writeTtsCache(cacheKey, buf);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.status(200).send(buf);
      }
    }

    return res.status(501).json({
      error: 'Neural TTS provider not configured. Set OPENAI_API_KEY, ELEVENLABS_API_KEY, or GOOGLE_TTS_API_KEY.'
    });
  } catch (err) {
    return res.status(500).json({ error: 'Internal TTS proxy error', detail: String(err?.message || err) });
  }
};
