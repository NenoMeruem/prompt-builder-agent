/**
 * Unit tests for ui/i18n.js and translation key coverage across ui/index.html & ui/main.js.
 * Run with: node ui/i18n.test.mjs
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const i18nSource = fs.readFileSync(path.join(__dirname, 'i18n.js'), 'utf8');
const {
  SUPPORTED_LANGS,
  TRANSLATIONS,
  normalizeLang,
  getLang,
  setLang,
  t,
  applyTranslations,
} = await import(`data:text/javascript;base64,${Buffer.from(i18nSource).toString('base64')}`);

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅  ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌  ${name}`);
    console.error(`       ${err.message}`);
    failed++;
  }
}

console.log('\n── i18n core & normalization ───────────────────────────────────');
test('supports en and vi locales', () => {
  assert.deepEqual(SUPPORTED_LANGS, ['en', 'vi']);
});

test('normalizeLang handles locale variants', () => {
  assert.equal(normalizeLang('vi'), 'vi');
  assert.equal(normalizeLang('vi-VN'), 'vi');
  assert.equal(normalizeLang('VI_vn'), 'vi');
  assert.equal(normalizeLang('en'), 'en');
  assert.equal(normalizeLang('en-US'), 'en');
  assert.equal(normalizeLang('ja'), null);
  assert.equal(normalizeLang(''), null);
  assert.equal(normalizeLang(null), null);
});

test('setLang and t switch cleanly between EN and VI with interpolation', () => {
  setLang('en', { persist: false });
  assert.equal(getLang(), 'en');
  assert.equal(t('settings.title'), 'Settings');
  assert.equal(t('palette.chainSteps', { count: 3 }), '🔗 3 steps');

  setLang('vi', { persist: false });
  assert.equal(getLang(), 'vi');
  assert.equal(t('settings.title'), 'Cài đặt');
  assert.equal(t('palette.chainSteps', { count: 3 }), '🔗 3 bước');
});

test('t falls back gracefully for missing keys', () => {
  setLang('vi', { persist: false });
  assert.equal(t('non.existent.key'), 'non.existent.key');
});

console.log('\n── Dictionary parity & placeholder consistency ─────────────────');
test('EN and VI dictionaries have identical key sets', () => {
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  const viKeys = Object.keys(TRANSLATIONS.vi).sort();
  const missingInVi = enKeys.filter(k => !Object.prototype.hasOwnProperty.call(TRANSLATIONS.vi, k));
  const extraInVi = viKeys.filter(k => !Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, k));
  assert.deepEqual(missingInVi, [], `Missing in VI: ${missingInVi.join(', ')}`);
  assert.deepEqual(extraInVi, [], `Extra in VI: ${extraInVi.join(', ')}`);
});

test('No empty translation strings in EN or VI', () => {
  for (const lang of SUPPORTED_LANGS) {
    for (const [key, val] of Object.entries(TRANSLATIONS[lang])) {
      assert.equal(typeof val, 'string', `${lang}.${key} must be string`);
      assert.ok(val.length > 0, `${lang}.${key} must not be empty`);
    }
  }
});

test('Interpolation placeholders match between EN and VI for every key', () => {
  const extractPlaceholders = (s) => {
    // Strip template literal {{selection}} / {{diagnosis}} / {{step_...}} first
    const cleaned = s.replace(/\{\{[^}]+\}\}/g, '');
    return [...cleaned.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
  };

  for (const key of Object.keys(TRANSLATIONS.en)) {
    const enPh = extractPlaceholders(TRANSLATIONS.en[key]);
    const viPh = extractPlaceholders(TRANSLATIONS.vi[key]);
    assert.deepEqual(viPh, enPh, `Placeholder mismatch for "${key}": EN=${enPh} vs VI=${viPh}`);
  }
});

console.log('\n── Static key coverage (index.html & main.js) ──────────────────');
test('Every data-i18n* attribute in ui/index.html exists in EN & VI', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const matches = [...html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)];
  assert.ok(matches.length > 50, 'expected many data-i18n attributes in index.html');
  const missing = [];
  for (const m of matches) {
    const key = m[1];
    if (!TRANSLATIONS.en[key] || !TRANSLATIONS.vi[key]) {
      missing.push(key);
    }
  }
  assert.deepEqual(missing, [], `Unknown data-i18n keys in index.html: ${missing.join(', ')}`);
});

test('Every static t("...") key in ui/main.js exists in EN & VI', () => {
  const js = fs.readFileSync(path.join(__dirname, 'main.js'), 'utf8');
  const matches = [...js.matchAll(/\bt\(\s*'([^']+)'/g)];
  assert.ok(matches.length > 40, 'expected many t(...) calls in main.js');
  const missing = [];
  for (const m of matches) {
    const key = m[1];
    if (!TRANSLATIONS.en[key] || !TRANSLATIONS.vi[key]) {
      missing.push(key);
    }
  }
  assert.deepEqual(missing, [], `Unknown t() keys in main.js: ${missing.join(', ')}`);
});

console.log('\n── applyTranslations DOM helper ────────────────────────────────');
test('applyTranslations updates textContent, placeholder, title, aria-label', () => {
  const makeNode = (attrs) => ({
    attrs: { ...attrs },
    textContent: '',
    getAttribute(k) { return this.attrs[k] ?? null; },
    setAttribute(k, v) { this.attrs[k] = v; },
  });

  const textEl = makeNode({ 'data-i18n': 'settings.title' });
  const inputEl = makeNode({ 'data-i18n-placeholder': 'header.searchPlaceholder' });
  const btnEl = makeNode({ 'data-i18n-title': 'header.settingsTitle' });
  const listEl = makeNode({ 'data-i18n-aria-label': 'palette.recipesTitle' });

  const fakeRoot = {
    querySelectorAll(sel) {
      if (sel === '[data-i18n]') return [textEl];
      if (sel === '[data-i18n-placeholder]') return [inputEl];
      if (sel === '[data-i18n-title]') return [btnEl];
      if (sel === '[data-i18n-aria-label]') return [listEl];
      return [];
    },
  };

  setLang('vi', { persist: false });
  applyTranslations(fakeRoot);

  assert.equal(textEl.textContent, 'Cài đặt');
  assert.equal(inputEl.attrs.placeholder, TRANSLATIONS.vi['header.searchPlaceholder']);
  assert.equal(btnEl.attrs.title, 'Cài đặt (⌘,)');
  assert.equal(listEl.attrs['aria-label'], 'Công thức');
});

console.log(`\n${'─'.repeat(60)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
