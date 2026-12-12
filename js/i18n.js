'use strict';
// Languages. Each js/lang/<code>.js calls addLanguage(). The language is fixed for the whole page load (switching reloads),
// so data tables may look up text while the scripts load. Classic script: shares one global scope with the other js/ files.
const LANGS = {};
function addLanguage(code, dict) { LANGS[code] = dict; }
// The saved choice wins; otherwise the first language of the device that we have; otherwise English.
function pickLang(saved, wanted) {
  if (Object.hasOwn(LANGS, saved)) return saved;
  for (const w of wanted || []) { const c = String(w).slice(0, 2).toLowerCase(); if (Object.hasOwn(LANGS, c)) return c; }
  return 'en';
}
let langCode = '';
function lang() { return langCode || (langCode = pickLang(save.lang, navigator.languages || [navigator.language])); }
function langText() { return LANGS[lang()]; } // the whole dictionary, for story, riddles and other structured content
// UI text by key (not called t: many functions use a local t for time); {name} is filled from vars, unknown placeholders such as {rex} stay for fmt().
function loc(key, vars) {
  const s = langText().ui[key] ?? LANGS.en.ui[key] ?? key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (Object.hasOwn(vars, k) ? vars[k] : m)) : s;
}
const days = n => loc(n === 1 ? 'days.one' : 'days.many', { n });
function nextLang() { const codes = Object.keys(LANGS); return codes[(codes.indexOf(lang()) + 1) % codes.length]; }
function setLang(code) { save.lang = code; writeSave(); location.reload(); }
// the page itself: language attribute and window title
function applyLang() { document.documentElement.lang = lang(); document.title = loc('app.title'); }
