const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { test, expect, KEY } = require('./helpers');

// Loads the language files on their own, without a browser.
const dir = path.join(__dirname, '..', 'js', 'lang');
const LANGS = {};
for (const f of fs.readdirSync(dir)) vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { addLanguage: (code, d) => { LANGS[code] = d; } });
const others = Object.keys(LANGS).filter(c => c !== 'en');
const holes = s => (String(s).match(/\{\w+\}/g) || []).sort().join();

// The shape of the dictionary: every key, list length and text type must match; only the words may differ.
function shape(v) {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])]));
  return typeof v;
}

test('every language has the same texts as English, with the same placeholders', () => {
  expect(Object.keys(LANGS)).toEqual(expect.arrayContaining(['de', 'en']));
  const en = LANGS.en;
  for (const code of others) {
    const d = LANGS[code];
    expect(shape(d), `${code} has the same structure`).toEqual(shape(en));
    for (const k of Object.keys(en.ui)) {
      // German names the number twice in one sentence with other letters; the set of placeholders still has to match
      expect(holes(d.ui[k]), `${code} ui ${k}`).toBe(holes(en.ui[k]));
      expect(d.ui[k].trim() !== '' || en.ui[k].trim() === '', `${code} ui ${k} is empty`).toBe(true);
    }
    d.worlds.forEach((w, i) => w.riddles.forEach((r, j) => {
      const e = en.worlds[i].riddles[j];
      expect([r.ok, r.d, !!r.trick], `${code} riddle ${i}.${j}`).toEqual([e.ok, e.d, !!e.trick]);
    }));
    for (const part of ['story', 'after']) for (const day of Object.keys(en[part])) expect(d[part][day].map(l => l.who), `${code} ${part} ${day}`).toEqual(en[part][day].map(l => l.who));
  }
});

test('every key the code asks for exists', () => {
  const root = path.join(__dirname, '..', 'js');
  for (const f of fs.readdirSync(root).filter(f => f.endsWith('.js'))) {
    for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/\bloc\('([^'+]+)'\s*[,)]/g)) {
      expect(LANGS.en.ui[m[1]], `${f}: ${m[1]}`).not.toBeUndefined();
    }
  }
});

test('hints and coach texts fit their boxes in every language, also in a wider font', async ({ game }) => {
  await game.open();
  const data = {};
  for (const [code, d] of Object.entries(LANGS)) {
    data[code] = {
      coach: ['tapJump', 'tapPlat', 'tapHigh', 'tapAgain', 'roar', 'raptorRoar', 'duck', 'stompUp', 'stomp', 'dash', 'swim', 'glideJump', 'glide', 'fire'].map(k => d.ui['coach.' + k]),
      tips: [...Object.entries(d.ui).filter(([k]) => /^tip\./.test(k)).map(e => e[1]), ...['double', 'boulder', 'raptor', 'compy', 'wall', 'coral'].map(k => d.ui['coach.' + k]), ...d.treasures.map(t => t.tip), ...d.worlds.map(w => w.startTip)],
    };
  }
  const bad = await game.eval(data => {
    const c = document.createElement('canvas').getContext('2d'), out = [];
    const lines = (text, width) => text.split(' ').reduce((l, w) => { const t = l[l.length - 1] ? l[l.length - 1] + ' ' + w : w; if (c.measureText(t).width > width && l[l.length - 1]) l.push(w); else l[l.length - 1] = t; return l; }, ['']).length;
    for (const [code, d] of Object.entries(data)) {
      for (const s of d.coach) if (fitSize(s, 880, 46, 24) < 36) out.push(`${code} coach too long to read: ${s}`); // drawCoach shrinks to fit
      c.font = 'bold 17px Verdana, sans-serif';
      for (const s of d.tips) if (lines(s.replace(/\{\w+\}/g, 'Christopher'), 458) > 3) out.push(`${code} tip: ${s}`); // the narrowest hint box
    }
    return out;
  }, data);
  expect(bad).toEqual([]);
});

test.describe('on an English device', () => {
  test.use({ locale: 'en-GB' });

  test('the game starts in English and the title button switches and remembers the language', async ({ game, page }) => {
    await game.open({ lang: '' });
    expect(await page.title()).toBe('Dino Advent');
    expect(await game.eval(() => [document.documentElement.lang, WORLDS[0].name])).toEqual(['en', 'Jungle']);
    await page.waitForTimeout(300);
    await Promise.all([page.waitForNavigation(), page.mouse.click(100, 35)]);
    await page.waitForFunction(() => window.__dino);
    expect(await game.eval(() => [document.documentElement.lang, WORLDS[0].name])).toEqual(['de', 'Dschungel']);
    expect(await page.evaluate(k => JSON.parse(localStorage.getItem(k)).lang, KEY)).toBe('de');
    expect(game.errors).toEqual([]);
  });

  test('story, levels, map, book, shop, quiz and riddles draw in English without errors', async ({ game, page }) => {
    await game.open({ lang: '', amber: 500 });
    for (const scene of ['map', 'book', 'shop', 'board', 'title']) {
      await game.eval(s => window.__dino.go(s), scene);
      await page.waitForTimeout(150);
    }
    for (const wi of [0, 1, 2, 3, 4, 5, 6, 7]) { await game.start(wi); await page.waitForTimeout(100); }
    await game.eval(() => window.__dino.startQuiz(-1));
    await page.waitForTimeout(1200);
    await game.eval(() => window.__dino.startEnding());
    await page.waitForTimeout(300);
    expect(game.errors).toEqual([]);
  });
});

test.describe('on a device in a language we do not have', () => {
  test.use({ locale: 'fr-FR' });
  test('the game falls back to English', async ({ game }) => {
    await game.open({ lang: '' });
    expect(await game.eval(() => document.documentElement.lang)).toBe('en');
  });
});
