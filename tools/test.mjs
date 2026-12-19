// Tests voor Burenruzie (zonder browser): node tools/test.mjs
import { Spel, WAPENS, DT, BEURT_TIJD, TERUG_TIJD, LIJF, ARSENAAL } from '../src/regels.js';
import { W, H, WATER, M, maakVeld, vast, graaf, inpakken, uitpakken, oppervlak, vulRechthoek } from '../src/wereld.js';
import { Computer } from '../src/ai.js';
let fout = 0, ok = 0;
const zeker = (v, wat) => { if (v) ok++; else { fout++; console.log('FOUT:', wat); } };
const loopTot = (s, f, max = 120 * 40) => { for (let i = 0; i < max && !f(); i++) s.stap(); return f(); };
// een proefveld: vlak, met de actieve figuur links en een vijand rechts
function proef(zaad = 1, wapen = 'bazooka') {
  const s = new Spel({ zaad, modus: 'samen' });
  s.m.fill(0); vulRechthoek(s.m, 0, 0, W, 200, M.AARDE); s.objecten = [];
  s.eenheden.forEach((e, i) => { e.x = 300 + i * 160; e.y = 200; e.vliegt = false; });
  s.beurt.eenheid = s.levend(s.beurt.team)[0].id; const e = s.actief(); e.x = 400; e.y = 200; e.kijk = 1;
  const v = s.levend(1 - e.team)[0]; v.x = 700; v.y = 200;
  for (const u of s.levend()) if (u !== e && u !== v) u.x = 1700 + u.id * 30;
  s.begin(); s.kiesWapen(wapen); return { s, e, v };
}

// Veld
for (const zaad of [1, 2, 42]) { const v = maakVeld(zaad); zeker(oppervlak(v.m, 5) < WATER, 'rand is zee'); zeker(v.plekken.length >= 15, 'genoeg plekken'); }
{ const v = maakVeld(9); zeker(uitpakken(inpakken(v.m)).every((x, i) => x === v.m[i]), 'inpakken gelijk'); }

// Start
{ const s = new Spel({ zaad: 5 }); zeker(s.eenheden.length === 8 && s.objecten.length >= 5, '8 figuren, mijnen en vaten'); zeker(s.beurt.fase === 'wacht', 'beurt wacht op begin');
  for (let i = 0; i < 240; i++) s.stap(); zeker(s.eenheden.every(e => !e.vliegt && !e.dood), 'iedereen staat stil'); }

// Lopen: alleen als gevraagd, kijkrichting = looprichting
{ const { s, e } = proef(); const x0 = e.x; for (let i = 0; i < 120; i++) s.stap(); zeker(e.x === x0, 'geen beweging zonder vragen');
  for (let i = 0; i < 60; i++) { s.loop(-1, DT); s.stap(); } zeker(e.x < x0 && e.kijk === -1, 'links lopen: kijkt links');
  for (let i = 0; i < 60; i++) { s.loop(1, DT); s.stap(); } zeker(e.kijk === 1, 'rechts lopen: kijkt rechts'); }

// Bazooka: parabool, wind, krater, schade, weggeblazen
{ const { s, e, v } = proef(); s.wind = 0; let knal = null; s.op('ontploffing', d => knal = d);
  const hp = v.hp; zeker(s.vuur({ hoek: 0.35, kracht: 0.95 }), 'bazooka vuurt'); zeker(!s.vuur({ hoek: 0.35, kracht: 0.9 }), 'niet twee keer');
  loopTot(s, () => knal); zeker(knal && knal.wapen === 'bazooka', 'bazooka ontploft'); zeker(!vast(s.m, knal.x, knal.y - 5) || knal.y > 199, 'krater');
  const a = new Spel({ zaad: 2, modus: 'samen' }); a.wind = 1; const p1 = a.baan(500, 700, 0.8, 0.8, 'bazooka'); a.wind = -1; const p2 = a.baan(500, 700, 0.8, 0.8, 'bazooka'); zeker(p1.x - p2.x > 50, 'wind telt'); }
// Granaat: lont instelbaar, stuitert
{ const { s, e } = proef(3, 'granaat'); s.zetLont(2); let knal = null, t0 = 0; s.op('ontploffing', d => knal = d);
  s.vuur({ hoek: 0.7, kracht: 0.5 }); const g = s.schoten[0]; zeker(g.lont === 2, 'lont 2 s'); loopTot(s, () => knal); zeker(knal && g.t >= 2 - 0.02, 'granaat pas na de lont'); void t0; void e; }
// Shotgun: twee schoten per beurt, recht
{ const { s, e, v } = proef(4, 'shotgun'); const hp = v.hp; v.y = 200; zeker(s.vuur({ hoek: 0, kracht: 1 }) && s.beurt.fase === 'actie', 'shotgun: eerste schot, nog in de beurt');
  zeker(v.hp < hp, 'shotgun raakt recht vooruit'); loopTot(s, () => !v.vliegt, 400); zeker(s.vuur({ hoek: 0, kracht: 1 }) && s.beurt.fase === 'terug', 'tweede schot, dan weglopen'); }
// Dynamiet: ligt bij je voeten, weglopen in de terugtijd
{ const { s, e } = proef(5, 'dynamiet'); const x0 = e.x; let knal = null; s.op('ontploffing', d => knal = d);
  zeker(s.vuur(), 'dynamiet gelegd'); zeker(s.beurt.fase === 'terug', 'terugtijd na het leggen');
  for (let i = 0; i < 120 * TERUG_TIJD - 2; i++) { s.loop(-1, DT); s.stap(); } zeker(e.x < x0 - 100, 'weglopen kan'); for (let i = 0; i < 10; i++) s.stap();
  zeker(!s.loop(-1, DT) || s.beurt.fase !== 'terug', 'daarna niet meer lopen'); loopTot(s, () => knal); zeker(knal && knal.straal >= 70, 'grote knal'); }
// Mijn: gaat af als iemand te dichtbij komt
{ const { s, e, v } = proef(6, 'mijn'); s.vuur(); e.x = 200; loopTot(s, () => s.objecten.some(o => o.gewapend), 600); const m = s.objecten.find(o => o.soort === 'mijn');
  zeker(m && m.gewapend, 'mijn op scherp'); let piep = 0, knal = null; s.op('piep', () => piep++); s.op('ontploffing', d => knal = d);
  v.x = m.x + 10; v.y = m.y; v.vliegt = false; loopTot(s, () => knal, 600); zeker(piep === 1 && knal, 'mijn piept en ontploft'); }
// Vat: ontploft als het geraakt wordt
{ const { s, e } = proef(7); const o = s.nieuwObject('vat', 560); let n = 0; s.op('ontploffing', d => { if (d.wapen === 'vat') n++; }); s.wind = 0;
  s.ontplof(565, 205, 'bazooka', null, { team: 0 }); zeker(n === 1 && o.weg, 'vat ontploft mee'); }
// Zoekraket: draait naar het doel
{ const { s, e, v } = proef(8, 'homing'); s.wind = 0; zeker(!s.vuur({ hoek: 1.2, kracht: 0.6 }), 'zoekraket eerst een doel'); s.zetDoel(v.x, v.y + 14);
  let knal = null; s.op('ontploffing', d => knal = d); s.vuur({ hoek: 1.4, kracht: 0.6 }); loopTot(s, () => knal); zeker(knal && Math.abs(knal.x - v.x) < 40, `zoekraket komt bij het doel (${knal && Math.round(knal.x - v.x)})`); }
// Luchtaanval: vliegtuig vliegt met de neus vooruit
{ const { s, e, v } = proef(9, 'luchtaanval'); e.kijk = 1; let bommen = 0; s.op('bomLos', () => bommen++);
  zeker(s.vuur({ x: v.x, y: v.y }), 'luchtaanval opgeroepen'); const vl = s.vliegers[0]; zeker(vl.richting === 1, 'vliegt in de kijkrichting');
  let vorig = vl.x, goed = true; for (let i = 0; i < 120 * 6 && s.vliegers.length; i++) { s.stap(); if (s.vliegers[0]) { if ((s.vliegers[0].x - vorig) * vl.richting < 0) goed = false; vorig = s.vliegers[0].x; } }
  zeker(goed, 'nooit achteruit'); zeker(bommen === WAPENS.luchtaanval.bommen, `${bommen} bommen`); }
// Helikopter: sturen, omdraaien, zweven, bom
{ const { s, e } = proef(10, 'helikopter'); s.vuur(); const h = s.vliegers[0]; zeker(h && s.beurt.fase === 'rijden', 'helikopter: zelf besturen');
  for (let i = 0; i < 120; i++) { s.stuur(1, 0.4); s.stap(); } zeker(h.vx > 50 && h.kijk === 1 && h.kantel < 0, 'naar rechts: kijkt rechts, kantelt voorover');
  for (let i = 0; i < 240; i++) { s.stuur(-1, 0); s.stap(); } zeker(h.vx < -50 && h.kijk === -1 && h.draai < -0.8, 'draait om en vliegt naar links');
  const y0 = h.y; for (let i = 0; i < 240; i++) { s.stuur(0, 0); s.stap(); } zeker(Math.abs(h.vx) < 20 && Math.abs(h.y - y0) < 40, 'zonder sturen: zweven');
  let knal = null; s.op('ontploffing', d => knal = d); zeker(s.bomLos(), 'bom los'); loopTot(s, () => knal, 1200); zeker(!!knal, 'bom ontploft'); loopTot(s, () => s.beurt.team !== 0 || s.beurt.klaar, 120 * 10); zeker(!s.vliegers.length, 'helikopter weg'); }
// Beurtwisseling en tijd
{ const s = new Spel({ zaad: 11, modus: 'computer' }); s.begin(); for (let i = 0; i < 120 * (BEURT_TIJD + 6); i++) s.stap(); zeker(s.beurt.team === 1, 'na de tijd is de ander'); }
{ const { s } = proef(12); s.vuur({ hoek: 0.4, kracht: 0.8 }); zeker(loopTot(s, () => s.beurt.team !== 0, 120 * 20), 'na het schot is de ander'); }
// Water is dodelijk
{ const { s, e } = proef(13); e.x = 30; e.y = 300; e.vliegt = true; s.m.fill(0, 0, W * 200); loopTot(s, () => e.dood, 600); zeker(e.dood && e.verdronken, 'in het water = af'); }
// Opslaan en laden
{ const s = new Spel({ zaad: 15 }); const s2 = new Spel({}, JSON.parse(JSON.stringify(s.bewaar()))); zeker(s2.eenheden.length === 8 && s2.m.every((x, i) => x === s.m[i]), 'opslaan en laden'); let weg = false; try { new Spel({}, { burenruzie: 1 }); } catch { weg = true; } zeker(weg, 'oud spel geweigerd'); }
// Herhaling exact gelijk
{ const { s, e, v } = proef(14); s.wind = 0.3; s.vuur({ hoek: 0.4, kracht: 0.9 }); const o = s.momentopname; let vrij = false; s.voorAfronden = () => !vrij ? (vrij = true, true) : false;
  loopTot(s, () => vrij); const na = JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp])), mNa = s.m.slice();
  s.terugNaar(o); s.vuur(o.arg); let k = false; s.voorAfronden = () => { k = true; return true; }; loopTot(s, () => k);
  zeker(JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp])) === na && s.m.every((x, i) => x === mNa[i]), 'herhaling exact gelijk'); }

// Computer: elk niveau mikt anders (eerlijk: zelfde regels). Gemiddelde schade per schot op een vast doel.
for (const niveau of [1, 2, 3]) {
  let totaal = 0, raak = 0; const N = 24;
  for (let i = 0; i < N; i++) {
    const { s, e, v } = proef(100 + i); s.moeilijk = niveau; s.wind = ((i % 5) - 2) / 4; v.x = 650 + (i % 4) * 60; const c = new Computer(s);
    c.bedenk(); c.plan.x = e.x; c.plan.k = 'bazooka'; s.kiesWapen('bazooka'); const z = c.mik(); const hp = v.hp;
    s.vuur({ hoek: z.hoek, kracht: z.kracht }); loopTot(s, () => !s.schoten.length && s.beurt.fase === 'na', 120 * 10);
    totaal += hp - v.hp; if (hp - v.hp > 15) raak++;
  }
  console.log(`  niveau ${niveau}: gemiddeld ${(totaal / N).toFixed(1)} schade per schot, ${raak}/${N} raak`);
  globalThis['n' + niveau] = totaal / N;
}
zeker(globalThis.n1 < globalThis.n2 && globalThis.n2 < globalThis.n3, 'makkelijk < normaal < moeilijk');
zeker(globalThis.n1 < 22, 'makkelijk schiet vaak mis');

// Hele potjes computer tegen computer
for (const [zaad, niveau] of [[21, 3], [22, 2], [23, 1]]) {
  const s = new Spel({ zaad, modus: 'samen', moeilijk: niveau }); const c = new Computer(s); let beurten = 0, vast_ = 0; s.op('beurt', () => beurten++);
  let actieT = 0;
  for (let i = 0; i < 120 * 60 * 30 && s.winnaar === null; i++) {
    if (s.beurt.fase === 'wacht') { s.begin(); c.bedenk(); actieT = 0; }
    if (s.inActie()) { actieT += DT; const r = c.lopen(DT); if (r) s.loop(r, DT); else if (!s.actief().vliegt) { const z = c.mik(); s.kiesWapen(z.k); if (z.doel) s.zetDoel(z.doel.x, z.doel.y); if (z.lont) s.zetLont(z.lont); if (!s.vuur(WAPENS[z.k].soort === 'doel' ? z.doel || {} : z)) { s.kiesWapen('bazooka'); s.vuur({ hoek: 1, kracht: 0.6 }); } } }
    if (s.beurt.fase === 'terug') { const e = s.actief(); const v = s.levend(1 - e.team)[0]; if (v) s.loop(-Math.sign(v.x - e.x) || 1, DT); }
    if (actieT > 50) vast_++;
    s.stap();
  }
  zeker(s.winnaar !== null, `potje ${zaad} (niveau ${niveau}) heeft een winnaar na ${beurten} beurten`);
  console.log(`  potje ${zaad} niveau ${niveau}: winnaar ${s.winnaar}, ${beurten} beurten, over ${s.teams.map(t => s.levend(t.nr).length)}`);
}
console.log(`${ok} goed, ${fout} fout`); process.exit(fout ? 1 : 0);
