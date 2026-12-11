import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const www = path.join(root, 'www');

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'icons'), { recursive: true });
fs.mkdirSync(path.join(www, 'locales'), { recursive: true });

const requiredFiles = ['index.html', 'manifest.json', 'sw.js'];
for (const file of requiredFiles) {
  const src = path.join(root, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required web asset: ${src}`);
  }
  fs.copyFileSync(src, path.join(www, file));
}

const iconsSrc = path.join(root, 'icons');
if (fs.existsSync(iconsSrc)) {
  for (const entry of fs.readdirSync(iconsSrc)) {
    if (entry.endsWith('.png') || entry.endsWith('.svg')) {
      fs.copyFileSync(path.join(iconsSrc, entry), path.join(www, 'icons', entry));
    }
  }
}

// Export 45 modular lazy-loadable locale JSON packs into www/locales/<lang>.json
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [];
const re = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
let m;
while ((m = re.exec(indexHtml)) !== null) {
  if (!m[0].includes('src=')) scripts.push(m[1]);
}
const noop = () => {};
const el = () => ({ style: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, addEventListener: noop, appendChild: noop, querySelector: () => el(), querySelectorAll: () => [], setAttribute: noop, getAttribute: () => null, innerHTML: '', textContent: '' });
const sandbox = {
  window: { addEventListener: noop, scrollTo: noop, matchMedia: () => ({ matches: false, addEventListener: noop }), location: { search: '', hash: '', href: '' }, localStorage: { getItem: () => null, setItem: noop, removeItem: noop } },
  document: { getElementById: () => el(), querySelector: () => el(), querySelectorAll: () => [], createElement: () => el(), addEventListener: noop, body: el(), documentElement: el() },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  navigator: { userAgent: 'node', language: 'tr-TR' },
  URLSearchParams, console, setTimeout: () => 0, clearTimeout: noop, setInterval: () => 0, clearInterval: noop,
  fetch: async () => ({ ok: false, json: async () => ({}) }),
  Intl, Math, Date, JSON, Array, Object, String, Number, Boolean, RegExp, Set, Map, Promise, Error
};
sandbox.window.document = sandbox.document;
sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);
for (const s of scripts) {
  try { vm.runInContext(s, ctx, { timeout: 5000 }); } catch (e) {}
}
const exported = vm.runInContext(`
  (() => {
    const out = {};
    for (const lang of (LANGUAGES_DB || [])) {
      out[lang.code] = {
        code: lang.code,
        meta: lang,
        lex: CurriculumEngine._getLexicon(lang.code),
        register: (CurriculumEngine._REGISTER_45 && CurriculumEngine._REGISTER_45[lang.code]) || null,
        articles: (CurriculumEngine._GENDER_ARTICLES && CurriculumEngine._GENDER_ARTICLES[lang.code]) || null
      };
    }
    return out;
  })()
`, ctx);
for (const [code, pack] of Object.entries(exported)) {
  fs.writeFileSync(path.join(www, 'locales', `${code}.json`), JSON.stringify(pack));
}

const stats = fs.statSync(path.join(www, 'index.html'));
console.log(`Built www/ cleanly: index.html (${stats.size} bytes), icons (${fs.readdirSync(path.join(www, 'icons')).length} files), locales (${Object.keys(exported).length} packs)`);
