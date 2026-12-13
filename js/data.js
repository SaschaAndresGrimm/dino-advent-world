'use strict';
// Game data: worlds, story, advent calendar. Classic script: shares one global scope with the other js/ files; load order is set in index.html.
// =====================================================================
// Game data
// =====================================================================
const WORLDS = [
  { speed: 282, segs: 24, patterns: ['rock', 'rock2', 'pit', 'pit', 'raptor', 'raptor2', 'plat', 'boulder', 'hopper', 'hopper2', 'plant', 'meteor', 'meteors', 'bounce', 'bounceUp', 'crumble', 'ptero', 'compy', 'pitRock'],

    sky: ['#0f3b3a', '#8cc49b'], far: '#2f6a50', mid: '#1f4a38', ground: '#4a3020', top: '#3f9b3a', dots: '#3a2416', edge: '#2e1d12', plat: '#6b4a2b', platTop: '#4caf50',
    rock: '#7b6b5a', deco: '#173d2c', volcS: 0.8, volcCol: '#4f8478', egg: '#f6e7b0', eggSpot: '#6aa84f' },
  { speed: 295, segs: 30, patterns: ['rock', 'rock2', 'pit', 'pit', 'raptor', 'ptero', 'swoop', 'boulder', 'plat', 'amber', 'low', 'low', 'pitRock', 'lowRock', 'wall', 'hopper', 'hopper2', 'plant', 'meteor', 'meteors', 'bounce', 'bounceUp', 'crumble', 'raptor2'],

    sky: ['#d9702e', '#f7d08a'], far: '#c0643a', mid: '#9a4a2a', ground: '#b5603a', top: '#d98b4e', dots: '#8e4526', edge: '#6e2f17', plat: '#8b4a2b', platTop: '#e0a060',
    rock: '#8d5a3b', deco: '#7a3a1e', volcS: 0.65, volcCol: '#9c5a3c', mesa: true, egg: '#cfe8ff', eggSpot: '#e07b39' },
  { speed: 315, segs: 34, patterns: ['rock', 'rock2', 'pit', 'icicle', 'icicle', 'raptor', 'ptero', 'boulder', 'plat', 'amber', 'low', 'compy', 'compy', 'geode', 'pitRock', 'lowRock', 'compyRun', 'hopper', 'plant', 'meteor', 'bounce', 'bounceUp', 'crumble', 'raptor2'],

    sky: ['#0b1f3f', '#5d86b8'], far: '#c9dcf0', mid: '#8fb0d6', ground: '#5f7591', top: '#f4f8ff', dots: '#4b5f7a', edge: '#3c4f68', plat: '#9fc3e6', platTop: '#ffffff',
    rock: '#7f93ab', deco: '#1d3b4f', volcS: 0.85, volcCol: '#3a4f6e', stars: true, snow: true, egg: '#e8f4ff', eggSpot: '#5aa0e0' },
  { speed: 335, segs: 36, patterns: ['pit', 'pit', 'geyser', 'geyser', 'raptor', 'ptero', 'swoop', 'boulder', 'rock2', 'plat', 'low', 'compy', 'compy', 'geode', 'pitRock', 'lowRock', 'compyRun', 'hopper', 'plant', 'meteor', 'meteors', 'bounce', 'crumble', 'raptor2'],

    sky: ['#1a0505', '#8a2a10'], far: '#3a0f0a', mid: '#250807', ground: '#2a1a16', top: '#4a2a20', dots: '#ff5a1f', edge: '#170c0a', plat: '#3a2722', platTop: '#ff7a2a',
    rock: '#4a3a36', deco: '#140404', volcS: 1.25, volcCol: '#43180f', lava: true, egg: '#ffd9c2', eggSpot: '#c0392b' },
  { art: 2, bonus: true, speed: 345, segs: 36, patterns: ['rock', 'rock2', 'pit', 'icicle', 'icicle', 'raptor', 'ptero', 'swoop', 'boulder', 'plat', 'amber', 'low', 'compy', 'geode', 'pitRock', 'lowRock', 'compyRun', 'hopper', 'hopper2', 'plant', 'meteor', 'meteors', 'bounce', 'bounceUp', 'crumble', 'raptor2'],

    sky: ['#050b24', '#1c3a6e'], far: '#9fb8dc', mid: '#6b8ab4', ground: '#4f6585', top: '#f4f8ff', dots: '#3c4f6a', edge: '#2c3c54', plat: '#8fb3d8', platTop: '#ffffff',
    rock: '#7088a2', deco: '#14303f', volcS: 0.85, volcCol: '#2c3f5e', stars: true, snow: true, egg: '#ffe9c2', eggSpot: '#d63a3a' },
];

function ART(wi) { return WORLDS[wi].art != null ? WORLDS[wi].art : wi; }

WORLDS.push(
  { art: 5, speed: 285, segs: 52, patterns: ['rock', 'rock2', 'pit', 'amber', 'raptor', 'plat', 'boulder', 'compy', 'wall', 'wall', 'tide', 'tide', 'hopper', 'plant', 'meteor', 'bounce', 'bounceUp', 'crumble', 'raptor2'],

    sky: ['#4fb6e8', '#bfe9ff'], far: '#7fd0e0', mid: '#e8d29a', ground: '#e8c985', top: '#f3dca0', dots: '#c9a95e', edge: '#a8883e', plat: '#b98a54', platTop: '#f3dca0', rock: '#b8a47a', deco: '#2f7d4a', volcS: 0.3, volcCol: '#6a8aa8', egg: '#fff0c8', eggSpot: '#ff7a5a' },
  { art: 6, swim: true, speed: 270, segs: 52, patterns: ['coralgate', 'coralgate', 'jellies', 'jellies', 'urchins', 'sword', 'bubbles', 'rockwall'],

    sky: ['#0a4a7a', '#2fb0c8'], far: '#2a7a9a', mid: '#1d6a8a', ground: '#d8c48a', top: '#e8d8a0', dots: '#b8a468', edge: '#8a7a48', plat: '#2f9a8a', platTop: '#7fe0c8', rock: '#5a7a8a', deco: '#1a5a6a', volcS: 0.3, volcCol: '#1d4a6a', egg: '#d8f4ff', eggSpot: '#ff8a6a' },
  { art: 7, speed: 300, segs: 52, patterns: ['rock', 'rock2', 'widegap', 'widegap', 'updraft', 'raptor', 'ptero', 'boulder', 'plat', 'amber', 'avalanche', 'compy', 'hopper', 'plant', 'meteor', 'meteors', 'bounce', 'crumble', 'raptor2'],

    sky: ['#3a6fb0', '#c9e0f5'], far: '#9db8d6', mid: '#6f8fb0', ground: '#7a7f88', top: '#9bb07a', dots: '#5a5f68', edge: '#40444c', plat: '#8a8f98', platTop: '#b8d09a', rock: '#7a8088', deco: '#2a5a3a', volcS: 0.5, volcCol: '#6f86a8', egg: '#eaf4ff', eggSpot: '#7a9ad6' },
);
WORLDS.forEach((w, i) => { const x = langText().worlds[i]; w.name = x.name; w.startTip = x.startTip; w.riddles = x.riddles; });

// Story, riddles, facts and every other text live in js/lang/*.js (one file per language).
// one card per level (24 days). Order follows the calendar: jungle, beach, canyon, underwater, ice age, mountains, volcano, Christmas.
const FACTS = langText().facts;
const TREASURES = langText().treasures;
// =====================================================================
// Story: the Krallenkönig stole the dino family's golden egg. Three bosses each hold a piece of his map.
// DAY_STORY plays once before a level (first time), DAY_AFTER once on the map after a boss, TEASERS on the results screen.
// =====================================================================
const DAY_STORY = langText().story;
const DAY_AFTER = langText().after;
const TEASERS = langText().teasers;
const medalTotal = () => save.lvM.flat().reduce((a, b) => a + b, 0);
const worldMedalsDone = wi => LEVELS.filter(l => l.wi === wi).every(l => save.lvM[l.li].every(Boolean));
function launchLevel(i) { // first time a day starts, Professor Fossil briefs the player (a short dialog on the map)
  const day = i + 1, lines = DAY_STORY[day];
  if (lines && !save.storySeen[day]) { save.storySeen[day] = 1; writeSave(); startDialog(lines, () => startLevel(i), false, { wi: LEVELS[i].wi, boss: LEVELS[i].boss || null }); } else startLevel(i);
}
// =====================================================================
// Advent calendar: 24 levels, a new one opens every day from 1 December
// =====================================================================
const ADVENT_START = new Date(2026, 11, 1);
function adventDay() { // how many doors are open today (0 before 1 Dec, 24 from 24 Dec on)
  if (save.dayOverride != null) return clamp(save.dayOverride, 0, 24);
  let q = null; if (DEBUG) try { q = new URLSearchParams(location.search).get('day'); } catch (e) {}
  if (q != null && q !== '') return clamp(parseInt(q) || 0, 0, 24);
  const n = new Date(); return clamp(Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - ADVENT_START) / 86400000) + 1, 0, 24);
}
const LEVEL_THEMES = [0, 0, 0, 5, 5, 5, 1, 1, 1, 6, 6, 6, 2, 2, 2, 7, 7, 7, 3, 3, 3, 4, 4, 4];
const LEVEL_TITLES = langText().levels;
const BOSS_DAYS = { 6: 'crab', 12: 'kraken', 18: 'queen', 24: 'king' };
const TREASURE_DAY = { 3: 0, 9: 1, 15: 2, 21: 3 }; // the professor's guitar, bike, rod and Kiwi
const MAX_HEARTS = 4; // story levels; endless and daily runs keep 3 (score challenge)
const LEVELS = LEVEL_THEMES.map((wi, li) => { const sub = li % 3, day = li + 1, boss = BOSS_DAYS[day] || null; return { li, day, wi, sub, title: LEVEL_TITLES[li], boss, treasure: TREASURE_DAY[day] != null ? TREASURE_DAY[day] : -1, segs: Math.round(46 + li * 0.9 - (boss ? 14 : 0)), speedMul: [0.98, 1.04, 1.1][sub], maxTier: [2, 3, 3][sub] }; });
// skills arrive with the calendar: dash on day 4, duck on 7, swim on 10, stomp on 13, glide on 16, fire on 19
const SKILL_DAYS = { dash: 4, duck: 7, swim: 10, stomp: 13, glide: 16, fire: 19 };
function progressLi() { // endless and daily runs: the skills of the furthest calendar level the kids have finished (null = all, after the story)
  if (save.finished) return null; let m = 0; for (let i = 0; i < LEVELS.length; i++) if (save.lvDone[i]) m = i; return m;
}
function skillsFor(li, wi) { const d = li == null ? 99 : li + 1; return { duck: d >= SKILL_DAYS.duck, stomp: d >= SKILL_DAYS.stomp, dash: d >= SKILL_DAYS.dash, glide: d >= SKILL_DAYS.glide, fire: d >= SKILL_DAYS.fire, swim: wi === 6 }; }
const THEME_LEARN = { 0: 'jump', 5: 'dash', 1: 'duck', 6: 'swim', 2: 'stomp', 7: 'glide', 3: 'fire' };
function giftFor(day) { // the cosmetic (or amber) hidden behind a door
  for (const [key, list] of [['skin', SKINS], ['hat', HATS], ['fire', FIRES]]) { const i = list.findIndex(it => it.gift === day); if (i >= 0) return { key, i, name: list[i].n }; }
  const a = { 5: 100, 11: 100, 21: 150 }[day]; return a ? { key: 'amber', n: a, name: a + loc('gift.amber') } : null;
}
function openDoorGift(day) { // first opening of a door: add the gift to the player's collection
  if (save.gifts.includes(day)) return null; const g = giftFor(day); if (!g) return null;
  save.gifts.push(day); if (g.key !== 'amber') save.newGifts.push(g.key + ':' + g.i); if (g.key === 'amber') save.amber += g.n; else if (!save.owned[g.key].includes(g.i)) save.owned[g.key].push(g.i); writeSave(); return g;
}
function hslHex(h, sat, l) { l /= 100; const a = sat / 100 * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12, c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(255 * c).toString(16).padStart(2, '0'); }; return `#${f(0)}${f(8)}${f(4)}`; }

const MEDALS = [[loc('medal.eggs'), loc('medal.eggsHow')], [loc('medal.clean'), loc('medal.cleanHow')], [loc('medal.amber'), loc('medal.amberHow')]];
const SKINS = [
  { n: loc('color.green'), cost: 0 },
  { n: loc('color.blue'), cost: 120, body: '#3f7fd0', dark: '#2a5aa0', belly: '#cfe6ff' },
  { n: loc('color.pink'), cost: 250, body: '#e06aa8', dark: '#b04580', belly: '#ffd9ec' },
  { n: loc('color.gold'), cost: 600, body: '#e0b030', dark: '#a67c10', belly: '#fff0b0' },
  { n: loc('color.red'), gift: 1, body: '#d8483a', dark: '#a02a20', belly: '#ffe0b0' },
  { n: loc('color.turquoise'), gift: 7, body: '#27b5b0', dark: '#16807c', belly: '#e0fff8' },
  { n: loc('color.purple'), gift: 12, body: '#8a56d6', dark: '#5e34a0', belly: '#f0e0ff' },
  { n: loc('color.mint'), gift: 17, body: '#7fd6a6', dark: '#4aa070', belly: '#f4ffe8' },
  { n: loc('color.night'), gift: 20, body: '#2f3b6e', dark: '#1a2248', belly: '#9aa8e8' },
  { n: loc('color.rainbow'), gift: 23, rainbow: true, body: '#e84a6f', dark: '#8a2a4a', belly: '#fff0f8' },
  { n: loc('skin.master'), gift: 25, rainbow: 'gold', body: '#ffd34d', dark: '#b07a10', belly: '#fff7c8' },
];
const HATS = [{ n: loc('hat.auto'), cost: 0 }, { n: loc('hat.beanieRed'), cost: 150, k: 'santa' }, { n: loc('hat.cowboy'), cost: 300, k: 'cowboy' }, { n: loc('hat.astro'), cost: 700, k: 'astro' },
  { n: loc('hat.straw'), gift: 2, k: 'straw' }, { n: loc('hat.pirate'), gift: 4, k: 'pirate' }, { n: loc('hat.goggles'), gift: 6, k: 'goggles' }, { n: loc('hat.chef'), gift: 8, k: 'chef' }, { n: loc('hat.top'), gift: 10, k: 'tophat' },
  { n: loc('hat.mountain'), gift: 13, k: 'beanie' }, { n: loc('hat.wizard'), gift: 14, k: 'wizard' }, { n: loc('hat.propeller'), gift: 16, k: 'propeller' }, { n: loc('hat.antlers'), gift: 18, k: 'antlers' }, { n: loc('hat.halo'), gift: 22, k: 'halo' }, { n: loc('hat.viking'), gift: 24, k: 'viking' }, { n: loc('hat.master'), gift: 25, k: 'mastercrown' }];
const FIRES = [
  { n: loc('color.orange'), cost: 0, a: '255,190,60', b: '255,80,10', c: '255,40,0', fl: ['#fff3b0', '#ffa628', '#ff4a10'], ball: '#ff8a20', glow: '255,140,30' },
  { n: loc('color.blue'), cost: 200, a: '130,200,255', b: '40,100,255', c: '0,30,200', fl: ['#e6f4ff', '#5fb0ff', '#2a50ff'], ball: '#4a90ff', glow: '80,150,255' },
  { n: loc('color.purple'), cost: 450, a: '225,160,255', b: '150,50,230', c: '90,0,160', fl: ['#f6e6ff', '#c070ff', '#8a30e0'], ball: '#b060ff', glow: '170,90,255' },
  { n: loc('color.green'), gift: 3, a: '170,255,150', b: '60,200,60', c: '0,120,20', fl: ['#f0ffe6', '#7aff7a', '#2ab52a'], ball: '#4adf4a', glow: '90,230,90' },
  { n: loc('color.rose'), gift: 9, a: '255,190,225', b: '240,90,170', c: '170,20,100', fl: ['#fff0f8', '#ff9ad0', '#e0409a'], ball: '#ff70b8', glow: '255,120,190' },
  { n: loc('color.gold'), gift: 15, a: '255,240,150', b: '255,190,30', c: '200,120,0', fl: ['#fffbe0', '#ffe066', '#e8a317'], ball: '#ffd034', glow: '255,215,80' },
  { n: loc('color.rainbow'), gift: 19, rainbow: true, a: '255,200,100', b: '255,80,80', c: '200,0,60', fl: ['#fff', '#ff9a3c', '#ff4a8a'], ball: '#ff8a20', glow: '255,160,80' },
];
// jackets: index 0 is the rider's red, 1 is the chief's yellow (both free); a jacket comes with its scarf
const JACKETS = [
  { n: loc('color.red'), cost: 0, jac: ['#f26a5e', '#e0473c', '#a82e26'], scarf: '#2e9e5b', scarfD: 'rgba(15,70,35,.5)', zip: '#ffd34d', pocket: 'rgba(120,20,20,.55)' },
  { n: loc('color.yellow'), cost: 0, jac: ['#ffd65c', '#f5b324', '#c2800e'], scarf: '#2f8fd6', scarfD: 'rgba(15,50,100,.5)', zip: '#fff4c8', pocket: 'rgba(140,80,0,.55)' },
  { n: loc('color.blue'), cost: 150, jac: ['#6aa8f2', '#3a7ee0', '#22549e'], scarf: '#ffb02e', scarfD: 'rgba(120,70,0,.5)', zip: '#fff', pocket: 'rgba(20,40,100,.55)' },
  { n: loc('color.green'), cost: 150, jac: ['#7fd67a', '#46ad4a', '#2a7a30'], scarf: '#e53935', scarfD: 'rgba(110,10,10,.5)', zip: '#ffe08a', pocket: 'rgba(20,70,20,.55)' },
  { n: loc('color.purple'), cost: 250, jac: ['#c49af0', '#9a5ed8', '#6a34a8'], scarf: '#ffd34d', scarfD: 'rgba(120,90,0,.5)', zip: '#fff', pocket: 'rgba(60,20,100,.55)' },
  { n: loc('color.night'), cost: 300, jac: ['#5a6aa8', '#34407a', '#1c2450'], scarf: '#40c4ff', scarfD: 'rgba(0,60,100,.5)', zip: '#ffd34d', pocket: 'rgba(0,0,30,.55)' },
  { n: loc('color.xmas'), cost: 400, jac: ['#e85a5a', '#c62828', '#8a1414'], scarf: '#ffffff', scarfD: 'rgba(160,160,170,.6)', zip: '#ffffff', pocket: 'rgba(255,255,255,.6)' },
  { n: loc('color.gold'), cost: 600, jac: ['#ffe680', '#f0c030', '#b08010'], scarf: '#c62828', scarfD: 'rgba(100,10,10,.5)', zip: '#fff8d0', pocket: 'rgba(120,80,0,.55)' },
];
// hair colours, chosen per kid and free: c = [shade, curl, shine, brow]. Index 0 has none: each kid keeps their own blond
const HAIRS = [{ n: loc('hair.blond') },
  { n: loc('hair.ginger'), c: ['#b8481c', '#e0692c', '#f59a5c', '#a0461e'] }, { n: loc('hair.brown'), c: ['#6b3f1d', '#8f5a2c', '#b98250', '#5a3416'] }, { n: loc('hair.black'), c: ['#141014', '#322b33', '#665d6b', '#2a1e1c'] },
  { n: loc('hair.pink'), c: ['#d0488c', '#f574b0', '#ffb4d6', '#b0467a'] }, { n: loc('hair.blue'), c: ['#2466c0', '#4c96ec', '#a8d0ff', '#2a5a9a'] }, { n: loc('hair.green'), c: ['#2a8a44', '#4cb85e', '#a6e8ac', '#2a6a38'] }, { n: loc('hair.purple'), c: ['#6a34a8', '#9a5ed8', '#cfaaf6', '#5a2e88'] }];
const CHILI_ITEMS = [{ n: loc('chili.none'), cost: 0 }, { n: loc('chili.bow'), cost: 80, k: 'bow' }, { n: loc('chili.scarf'), cost: 120, k: 'scarf' }, { n: loc('chili.hat'), cost: 150, k: 'santa' }, { n: loc('chili.glasses'), cost: 200, k: 'glasses' }, { n: loc('chili.pack'), cost: 250, k: 'pack' }, { n: loc('chili.flowers'), cost: 300, k: 'flowers' }];
function rgbStr(hex) { return `${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)}`; }
function fireOf(i) { const f = FIRES[i] || FIRES[0]; if (!f.rainbow) return f; const h = (T * 90) % 360, a = hslHex(h, 100, 78), b = hslHex(h, 100, 56), c = hslHex(h, 100, 36); return Object.assign({}, f, { a: rgbStr(a), b: rgbStr(b), c: rgbStr(c), fl: [hslHex(h, 100, 94), a, b], ball: b, glow: rgbStr(b) }); }
function rexLook(wi) { const sk = SKINS[save.equip.skin] || SKINS[0], h = HATS[save.equip.hat] || HATS[0], h2 = HATS[save.equip.chiefHat] || HATS[0], auto = wi === 2 || wi === 4 || wi === 7 ? 'santa' : null, jungle = wi === 0 && !sk.body; return { hat2: h2.k || auto, dive: wi === 6, rainbow: sk.rainbow, body: jungle ? '#22a98c' : sk.body, dark: jungle ? '#167a68' : sk.dark, belly: sk.belly, hat: h.k || (wi === 2 || wi === 4 || wi === 7 ? 'santa' : null) }; }
const WHO = { guide: loc('who.guide'), chili: loc('who.chili'), rex: () => save.rexName || loc('who.rex'), mami: loc('who.mami'), papi: loc('who.papi'), chief: () => save.chiefName || loc('name.chief'), kiwi: loc('who.kiwi') };
