#!/usr/bin/env node
/* THE OLD VERSIONS, FLAGGED AND WALLED OFF (Sir, 2026-12-31). A second to run, no browser.
     node tools/review/old_code.js                 every old piece and its live one; FAILS if live code can start an old version
     node tools/review/old_code.js --find <regex>  search the game's LIVE code only (says how many hits were in old code)
     node tools/review/old_code.js --at <line>     is this line old?
   An old piece is a function in game/index.html under a line "@OLD <name>: ..."; its ways in call oldWall(). */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '../..');
const L = fs.readFileSync(path.join(ROOT, 'game/index.html'), 'utf8').split('\n'), arg = process.argv.slice(2);
/* whole files that are old copies of the game or its art, kept to look back at */
const FILES = ['consistency-pass/index.html', 'live.html', 'prototypes/side-scroller.html', 'labs/cone-slalom.lab.js', 'labs/hydrant-jump.lab.js'];
const FLAGS = ['HOUSE_ART_LEGACY', 'YARD_FENCE_LEGACY', 'SHOP_ART_LEGACY', 'CORNER_ART_LEGACY'];
const old = [], bad = [];
L.forEach((l, i) => {
  const m = l.match(/^( *)\/\* @OLD ([\w-]+): (.*?) \*\/$/); if(!m) return;
  const f = (L[i + 1] || '').match(/^ *(?:async )?(?:function )?(\w+)\(/);
  if(!f){ bad.push(`line ${i + 1}: @OLD with no function under it`); return; }
  let e = i + 1; if(!/\}\s*$/.test(L[e]) || (L[e].match(/\{/g) || []).length !== (L[e].match(/\}/g) || []).length) while(++e < L.length && L[e].replace(/\s+$/, '') !== m[1] + '}');
  if(e >= L.length) bad.push(`${f[1]}: its end was not found`);
  old.push({ zone: m[2], say: m[3], name: f[1], a: i + 1, b: e + 1, wall: L[i + 1].includes(`oldWall("${f[1]}")`) });
});
const inOld = n => old.find(o => n >= o.a && n <= o.b);
if(arg[0] === '--at'){ const o = inOld(+arg[1]); console.log(o ? `OLD (${o.zone}, ${o.name}): ${o.say}` : 'live'); process.exit(0); }
if(arg[0] === '--find'){ const re = new RegExp(arg[1]); let h = 0;
  L.forEach((l, i) => { if(!re.test(l)) return; if(inOld(i + 1)) h++; else console.log(`${i + 1}: ${l.trim().slice(0, 200)}`); });
  console.log(`(${h} more in old versions, left out)`); process.exit(0); }
/* the code without its comments, line for line */
const C = L.join('\n').replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, '')).split('\n').map(l => l.replace(/(^|\s)\/\/.*$/, ''));
if(old.length < 1) bad.push('no @OLD pieces found');
for(const o of old.filter(o => o.wall)) C.forEach((l, i) => { if(!inOld(i + 1) && new RegExp('\\b' + o.name + '\\b').test(l)) bad.push(`line ${i + 1} (live) uses ${o.name}: ${o.say}`); });
for(const z of ['slalom-v1', 'hydrant-v1']) if(!old.some(o => o.zone === z && o.wall)) bad.push(`${z}: its way in has no wall`);
for(const f of FLAGS) if(!C.some(l => l.startsWith(`const ${f} = false;`))) bad.push(`${f} is not off`);
for(const f of FILES) if(fs.existsSync(path.join(ROOT, f)) && !fs.readFileSync(path.join(ROOT, f), 'utf8').slice(0, 600).includes('@OLD')) bad.push(`${f} has no @OLD line at its top`);
for(const z of [...new Set(old.map(o => o.zone))]){ const q = old.filter(o => o.zone === z); console.log(`${z}: ${q.reduce((n, o) => n + o.b - o.a + 1, 0)} lines. ${q[0].say}\n   ${q.map(o => o.name + (o.wall ? ' [walled]' : '') + ' ' + o.a + '-' + o.b).join(', ')}`); }
console.log('old files: ' + FILES.join(', ') + ' (and most of labs/: labs/README.md)');
bad.forEach(b => console.log('FAULT ' + b)); console.log(bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0);
