// Tests voor Burenruzie (zonder browser): node tools/test.mjs
import { Spel, WAPENS, DT, BEURT_TIJD, TERUG_TIJD, LIJF, ARSENAAL } from '../src/regels.js';
import { W, H, WATER, M, maakVeld, vast, graaf, inpakken, uitpakken, oppervlak, vulRechthoek, rng } from '../src/wereld.js';
import { Computer } from '../src/ai.js';
import { potje } from './balans.mjs';
let fout = 0, ok = 0;
const zeker = (v, wat) => { if (v) ok++; else { fout++; console.log('FOUT:', wat); } };
const loopTot = (s, f, max = 120 * 40) => { for (let i = 0; i < max && !f(); i++) s.stap(); return f(); };
// zonder huizen, met vlakke grond (hoogte 200)
function leeg(s, hoogte = 200) {
  s.grond.fill(0); vulRechthoek(s.grond, 0, 0, W, hoogte, M.AARDE);
  for (const d of s.bouw.el) d.staat = 'weg'; for (const k of s.bouw.kamers) k.weg = 0; s.bouw.lichamen = [];
  const t = s.bouw.toestand(); s.bouw.herstart(t); for (const d of s.bouw.el) d.kost = 0;
}
// een proefveld: vlak, met de actieve figuur links en een vijand rechts
function proef(zaad = 1, wapen = 'bazooka') {
  const s = new Spel({ zaad, modus: 'samen' });
  leeg(s); s.objecten = [];
  s.eenheden.forEach((e, i) => { e.x = 300 + i * 160; e.y = 200; e.vliegt = false; });
  s.beurt.eenheid = s.levend(s.beurt.team)[0].id; const e = s.actief(); e.x = 400; e.y = 200; e.kijk = 1;
  const v = s.levend(1 - e.team)[0]; v.x = 700; v.y = 200;
  for (const u of s.levend()) if (u !== e && u !== v) u.x = 1700 + u.id * 30;
  s.begin(); s.kiesWapen(wapen); return { s, e, v };
}

// Veld
for (const zaad of [1, 2, 42]) { const v = maakVeld(zaad); zeker(oppervlak(v.m, 5) < WATER && oppervlak(v.m, W - 5) < WATER, 'sloot aan beide kanten'); zeker(v.plekken.every(p => p.length >= 4), 'genoeg plekken in de tuinen'); zeker(v.huizen.length === 2, 'twee huizen'); }
{ const v = maakVeld(9); zeker(uitpakken(inpakken(v.m)).every((x, i) => x === v.m[i]), 'inpakken gelijk'); }

// Start
{ const s = new Spel({ zaad: 5 }); zeker(s.eenheden.length === 8, '8 figuren');
  zeker(s.eenheden.filter(e => e.y > 200).length === 2, 'twee figuren boven in huis'); zeker(s.beurt.fase === 'wacht', 'beurt wacht op begin');
  for (let i = 0; i < 240; i++) s.stap(); zeker(s.eenheden.every(e => !e.vliegt && !e.dood), 'iedereen staat stil');
  zeker(s.bouw.schadeTotaal(0) === 0 && s.bouw.schadeTotaal(1) === 0 && s.bouw.lichamen.length === 0, 'huizen blijven staan zonder klap'); }


// ---------- 7.2: vuur en burenwapens ----------
{ const vlak2 = (k) => { const q = proef(3, k); q.s.wind = 0; return q; };
  { const { s } = vlak2('brandbom'); s.vuur({ hoek: 0.7, kracht: 0.6 }); loopTot(s, () => !s.schoten.length); zeker(s.zones.filter(z => z.soort === 'vuur').length >= 5, 'brandbom legt een rij vuur'); const u = s.levend(1 - s.beurt.team)[0], z = s.zones[3]; u.x = z.x; u.y = z.y; u.brandT = 0; u.vliegt = false; const hp = u.hp; for (let i = 0; i < 60; i++) s.stap(); zeker(u.hp < hp, 'in het vuur staan doet pijn'); }
  { const { s } = vlak2('vuurwerk'); let n = 0; s.op('ontploffing', d => { if (d.wapen === 'ster') n++; }); s.vuur({ hoek: 1.2, kracht: 0.8 }); loopTot(s, () => s.schoten.length > 5); zeker(s.schoten.length === 12, 'vuurwerk spat open in 12 sterren'); loopTot(s, () => !s.schoten.length); zeker(n === 12, 'elke ster knalt'); }
  { const { s, e, v } = vlak2('brander'); v.x = e.x + 70; const hp = v.hp; s.vuur({ hoek: 0, kracht: 1 }); zeker(s.beurt.fase === 'straal', 'brander is een straal'); loopTot(s, () => s.beurt.fase !== 'straal'); zeker(v.hp < hp - 5 && s.beurt.fase === 'terug', `brander verbrandt van dichtbij (${hp - v.hp})`); }
  { const { s, e, v } = vlak2('maaier'); v.x = e.x + 220; const hp = v.hp; s.vuur({}); loopTot(s, () => s.objecten.every(o => o.weg)); zeker(v.hp < hp, 'grasmaaier rijdt naar de buurman en ontploft'); }
  { const { s } = vlak2('knalmat'); let n = 0; s.op('ontploffing', d => { if (d.wapen === 'rotje') n++; }); s.vuur({}); loopTot(s, () => s.objecten.every(o => o.weg)); zeker(n === 14, `knalmat knalt 14 keer (${n})`); }
  { const { s } = vlak2('mestbom'); s.vuur({ hoek: 0.8, kracht: 0.6 }); loopTot(s, () => !s.schoten.length); const m = s.zones.find(z => z.soort === 'mest'); zeker(!!m, 'mestbom geeft een wolk'); let knal = 0; s.op('ontploffing', d => { if (d.wapen === 'mestknal') knal++; }); s.nieuwVuur(m.x, m.y); for (let i = 0; i < 90; i++) s.stap(); zeker(knal === 1, 'stankwolk ontploft bij vuur'); }
  { const { s } = vlak2('gasfles'); let r = 0; s.op('ontploffing', d => { r = Math.max(r, d.straal); }); s.vuur({ hoek: 0.7, kracht: 0.7 }); loopTot(s, () => !s.schoten.length); zeker(r === 56 && s.zones.length > 0, 'gasfles: grote knal met vuur'); }
  { const s = new Spel({ zaad: 6, modus: 'samen' }); s.begin(); s.kiesWapen('napalm'); s.vuur({ x: 1400, y: 200 }); loopTot(s, () => !s.vliegers.length && !s.schoten.length); zeker(s.zones.filter(z => z.soort === 'vuur').length > 12, 'napalm legt een vuurtapijt'); let n = 0; while (s.zones.some(z => z.soort === 'vuur') && n++ < 12) s.zonesBeurt(); for (const k of [1, -1]) { const q = new Spel({ zaad: 6, modus: 'samen' }); q.wind = 0; q.begin(); q.wind = 0; q.actief().kijk = k; q.kiesWapen('luchtaanval'); const X = []; q.op('ontploffing', d => { if (d.wapen === 'bom') X.push(d.x); }); q.vuur({ x: 760, y: 200 }); loopTot(q, () => !q.vliegers.length && !q.schoten.length); const m = X.reduce((a, b) => a + b, 0) / X.length; zeker(X.length === 5 && Math.max(...X) - Math.min(...X) > 70 && Math.abs(m - 760) < 45, `luchtaanval valt in een rij op het doel, richting ${k} (midden ${m.toFixed(0)})`); } zeker(n < 12, `vuur dooft vanzelf (${n} beurten)`); zeker(s.zones.some(z => z.soort === 'rook'), 'daarna rookt het na'); }
  { const s = new Spel({ zaad: 6, modus: 'samen' }); s.begin(); const a = s.bouw.el.find(d => d.tex === 's_auto_b'); let k = 0; s.op('ontploffing', d => { if (d.wapen === 'autoknal') k++; }); s.ontplof(a.x, a.y, 'dynamiet', null, { team: 0 }); for (let i = 0; i < 200; i++) s.stap(); zeker(k === 1, 'auto vliegt in brand en ontploft'); const b = JSON.parse(JSON.stringify(s.bewaar())), q = new Spel({}, b); zeker(q.zones.length === s.zones.length, 'vuur wordt mee opgeslagen'); }
}
// ---------- huizen van onderdelen ----------
{ // dekking: achter een tuinmuurtje krijg je veel minder schade
  const klap = (dx) => { const s = new Spel({ zaad: 5, modus: 'samen' }); s.begin(); const m = s.bouw.el.find(d => d.tex === 'muurtje_onder' && d.team === 0), e = s.eenheden.find(u => u.team === 0); e.x = m.x + dx; e.y = m.y - 5; for (const u of s.eenheden) if (u !== e) u.x = 300; for (let i = 0; i < 60; i++) s.stap(); const dk = s.dekking(e), hp = e.hp; s.ontplof(m.x + 45, e.y + 6, 'bazooka', null, { team: 1 }); return { dk, schade: hp - e.hp }; };
  const achter = klap(-13), voor = klap(13); zeker(achter.dk === 1, 'figuur ziet dat hij dekking heeft'); zeker(achter.schade * 2 < voor.schade, `muurtje beschermt (${achter.schade.toFixed(0)} tegen ${voor.schade.toFixed(0)})`);
}
{ // regressie Bob 26-12: Henk zat gevangen tussen de brokken van een boom
  let vast = 0; for (let z = 1; z <= 14; z++) { const s = new Spel({ zaad: z, modus: 'samen' }); s.begin(); const boom = s.bouw.el.find(d => d.tex === 's_boom' && d.team === 0), e = s.eenheden.find(u => u.team === 0 && u.x > 460);
    e.x = boom.x + 30; e.y = 400; e.vliegt = true; e.hp = e.max = 1000; s.ontplof(boom.x, boom.y - 20, 'bazooka', null, { team: 1 }); s.ontplof(boom.x, boom.y + 20, 'bazooka', null, { team: 1 });
    for (let i = 0; i < 700; i++) s.stap(); s.beurt.eenheid = e.id; s.beurt.fase = 'actie'; const x0 = e.x; let ver = 0;
    for (const r of [1, -1]) for (let i = 0; i < 480; i++) { s.beurt.tijd = 99; s.loop(r, DT); s.stap(); ver = Math.max(ver, Math.abs(e.x - x0)); } if (ver < 60) vast++; }
  zeker(vast === 0, `niemand zit vast tussen takken (${vast} van 14)`);
}
{ // ook uit een ingestort huis kom je weg
  let vast = 0; for (let z = 1; z <= 8; z++) { const s = new Spel({ zaad: z, modus: 'samen' }); s.begin(); const e = s.eenheden.find(u => u.team === 1 && u.x > 1550 && u.y < 200); e.hp = e.max = 5000;
    s.ontplof(1690, 200, 'dynamiet', null, { team: 0 }); for (let i = 0; i < 900; i++) s.stap(); s.beurt.eenheid = e.id; s.beurt.fase = 'actie'; const x0 = e.x; let ver = 0;
    for (const r of [-1, 1]) for (let i = 0; i < 1100; i++) { s.beurt.tijd = 99; s.loop(r, DT); s.stap(); ver = Math.max(ver, Math.abs(e.x - x0)); } if (ver < 60) { vast++; } }
  zeker(vast === 0, `uit het puin van een huis kom je altijd weg (${vast} van 8 vast)`);
}
{ // 7.0: spullen buiten staan op de grond, kosten geld, en de gasfles gaat mee
  const s = new Spel({ zaad: 31, modus: 'samen' }); s.begin(); s.beurt.team = 0; const b = s.bouw.el.filter(d => d.soort === 'buiten'); zeker(b.length === 23, `23 spullen buiten (${b.length})`);
  for (let i = 0; i < 240; i++) s.stap(); zeker(b.every(d => d.staat === 'vast') && s.waarde(0) === 400000 && s.waarde(1) === 400000, 'alles staat stil en is heel');
  const g = b.find(d => d.tex === 's_gasfles' && d.team === 1); let vat = 0; s.op('ontploffing', d => { if (d.wapen === 'vat') vat++; });
  s.ontplof(g.x, g.y, 'bazooka', null, { team: 0 }); for (let i = 0; i < 60; i++) s.stap(); zeker(vat === 1, 'gasfles ontploft mee');
  const a = b.find(d => d.tex === 's_auto_b'), voor = s.waarde(1); s.ontplof(a.x, a.y, 'dynamiet', null, { team: 0 }); for (let i = 0; i < 240; i++) s.stap(); zeker(voor - s.waarde(1) >= 18000, 'auto in puin kost minstens € 18.000');
}
const rust = (s, max = 120 * 12) => { let i = 0; while (i < max && !(s.bouw.rustig() && !s.schoten.length)) { s.stap(); i++; } return i; };
const deel = (s, team, soort, f = () => true) => s.bouw.el.filter(d => d.team === team && d.soort === soort && f(d));
{ // bazooka tegen de achtergevel: een gat, brokken, schade bij Rood, niet bij Blauw
  const s = new Spel({ zaad: 11, modus: 'samen' }); s.begin(); const b = s.beurt; b.team = 0;
  const muur = deel(s, 1, 'muur').sort((a, c) => a.x - c.x)[0];
  s.ontplof(muur.x - 8, muur.y, 'bazooka', null, { team: 0 }); rust(s);
  const r = s.bouw.schadeTotaal(1);
  zeker(r > 3000 && r < 60000, `bazooka op de gevel: realistische schade (€ ${r})`);
  zeker(s.bouw.schadeTotaal(0) === 0, 'bij Blauw niets kapot');
  zeker(b.euro === r, 'schade telt voor de schutter');
  zeker(s.bouw.el.some(d => d.staat === 'kapot'), 'er is iets gebroken');
  zeker(s.waarde(1) === 400000 - r, 'waarde van het perceel daalt');
}
{ // regressie: tv op tv-meubel en dozen op elkaar blijven staan als er elders iets gebeurt
  const s = new Spel({ zaad: 12, modus: 'samen' }); s.begin(); s.ontplof(1560, 250, 'bazooka', null, { team: 0 }); rust(s);
  zeker(s.bouw.el.filter(d => d.team === 0).every(d => d.staat === 'vast' && d.kost === 0), 'huis Blauw onaangeroerd');
}
{ // glas: een raket vliegt door het raam (breekt het) en ontploft verderop
  const s = new Spel({ zaad: 13, modus: 'samen' }); s.begin(); const raam = deel(s, 1, 'raam').sort((a, c) => a.x - c.x)[0];
  let knal = null; s.op('ontploffing', d => knal ??= d);
  s.schoten.push({ wapen: 'bazooka', x: raam.x - 60, y: raam.y, vx: 600, vy: 0, t: 1, van: -1, team: 0, stil: false, stuiter: 0 });
  for (let i = 0; i < 120 && !knal; i++) s.stap();
  zeker(raam.staat === 'kapot', 'raam kapot'); zeker(knal && knal.x > raam.x + 4, 'raket vloog door het raam');
}
{ // instorten: woonkamer met dynamiet → de verdieping zakt, veel schade, figuur boven valt
  const s = new Spel({ zaad: 14, modus: 'samen' }); s.begin();
  const boven = s.eenheden.find(e => e.team === 1 && e.y > 200), y0 = boven.y;
  s.ontplof(1650, 195, 'dynamiet', null, { team: 0 }); rust(s); for (let i = 0; i < 240; i++) s.stap();
  zeker(s.bouw.el.filter(d => d.team === 1 && d.staat === 'los').length > 3, 'delen vallen los (instorten)');
  zeker(s.bouw.schadeTotaal(1) > 50000, `dynamiet binnen: zware schade (€ ${s.bouw.schadeTotaal(1)})`);
  zeker(!s.bouw.el.some(d => d.staat === 'vast' && d.soort === 'vloer' && Math.abs(d.x - boven.x) < 25 && Math.abs(d.y + 4 - y0) < 6) && (boven.hp < 100 || boven.y < y0 - 20), 'vloer onder de figuur boven is weg, hij is geraakt of gevallen');
  zeker(s.bouw.lichamen.every(l => l.statisch || !s.bouw.lijf.get(l.sleutel).isAwake()), 'puin ligt stil');
}

{ // regressie (Bob 20-12): wie binnen begint, kan via deur en trap naar de tuin lopen
  for (const team of [0, 1]) { const s = new Spel({ zaad: 22, modus: 'samen' }); s.begin();
    for (const e of s.eenheden.filter(e => e.team === team && (team ? e.x > 1550 : e.x < 450))) {
      s.beurt.eenheid = e.id; s.beurt.fase = 'actie'; s.beurt.tijd = 99; const r = team ? -1 : 1;
      for (let i = 0; i < 120 * 7; i++) { s.loop(r, DT); s.stap(); }
      zeker(team ? e.x < 1550 : e.x > 450, `${e.naam} komt van binnen in de tuin`);
    } }
  const s = new Spel({ zaad: 22, modus: 'samen' }); const deur = s.bouw.el.find(d => d.soort === 'deur');
  zeker(s.m[Math.round(deur.y) * W + Math.round(deur.x)] === 5 && !s.vastF(deur.x, deur.y), 'deur: dicht voor raketten, open voor figuren');
}
{ // vallend puin raakt een figuur
  const s = new Spel({ zaad: 15, modus: 'samen' }); s.begin(); const e = s.eenheden.find(e => e.team === 1 && e.y < 200 && e.x > 1550 && e.x < 1750);
  const hp = e.hp; let puin = 0; s.op('puinRaak', () => puin++);
  s.ontplof(e.x, e.y + 70, 'dynamiet', null, { team: 0 }); rust(s);
  zeker(puin > 0 && e.hp < hp, 'puin doet pijn');
}
{ // herhaling: precies dezelfde brokken en schade
  const s = new Spel({ zaad: 16, modus: 'samen' }); s.begin(); const e = s.actief(); s.beurt.wapen = 'bazooka';
  const doel = s.bouw.el.find(d => d.team !== e.team && d.soort === 'muur');
  const hoek = Math.atan2(80, doel.x - e.x);
  s.vuur({ hoek, kracht: 0.75 }); const o = s.momentopname;
  for (let i = 0; i < 120 * 8; i++) s.stap();
  const a = JSON.stringify([s.bouw.schadeTotaal(0), s.bouw.schadeTotaal(1), s.bouw.toestand().lichamen.map(l => [l.x.toFixed(4), l.y.toFixed(4)])]);
  s.terugNaar(o); s.beurt.fase = 'actie'; s.beurt.schoten = 0; s.vuur(o.arg); for (let i = 0; i < 120 * 8; i++) s.stap();
  const b = JSON.stringify([s.bouw.schadeTotaal(0), s.bouw.schadeTotaal(1), s.bouw.toestand().lichamen.map(l => [l.x.toFixed(4), l.y.toFixed(4)])]);
  zeker(a === b, 'herhaling met brokken is exact gelijk');
}
{ // opslaan en laden met puin
  const s = new Spel({ zaad: 17, modus: 'samen' }); s.begin(); s.ontplof(1600, 260, 'dynamiet', null, { team: 0 }); rust(s);
  const t = JSON.parse(JSON.stringify(s.bewaar())), s2 = new Spel({}, t);
  zeker(s2.bouw.schadeTotaal(1) === s.bouw.schadeTotaal(1) && s2.bouw.lichamen.length === s.bouw.lichamen.length, 'opslaan/laden: zelfde schade en puin');
  zeker(s2.m.every((v, i) => v === s.m[i]), 'opslaan/laden: zelfde botsmasker');
  let oud = false; try { new Spel({}, { ...t, versie: 5 }); } catch { oud = true; } zeker(oud, 'spel uit 5.0 wordt geweigerd');
}
{ // de balk van een gezin gaat van 100 naar 0; alleen die telt, niet het huis
  const s = new Spel({ zaad: 18, modus: 'samen' }); zeker(s.leven(0) === 100 && s.leven(1) === 100, 'balk begint op 100');
  const [a, ...rest] = s.eenheden.filter(e => e.team === 1); a.hp = 0; s.sterf(a); zeker(s.leven(1) < 100 && s.leven(1) > 0, `balk zakt (${s.leven(1)})`);
  s.ontplof(s.bouw.el.find(d => d.team === 0 && d.soort === 'schoorsteen').x, 380, 'bazooka', null, { team: 1 }); rust(s); zeker(s.bouw.schadeTotaal(0) > 0 && s.leven(0) > s.leven(1), 'schade aan het huis telt niet voor de balk');
  let einde = null; s.op('einde', d => einde = d); s.beurtNr = 40; s.beurt.fase = 'na'; s.beurt.klaar = true; s.rust = 0;
  for (let i = 0; i < 10 && !einde; i++) s.stap(); zeker(einde?.opLeven && s.winnaar === 0, 'na 20 rondes wint de volste balk');
  for (const e of rest) { e.hp = 0; s.sterf(e); } zeker(s.leven(1) === 0, 'iedereen weg = 0');
}
{ // rekentijd: een grote klap mag de telefoon niet laten haperen
  const s = new Spel({ zaad: 19, modus: 'samen' }); s.begin(); s.ontplof(1650, 195, 'dynamiet', null, { team: 0 });
  const t0 = performance.now(); for (let i = 0; i < 240; i++) s.stap(); const ms = (performance.now() - t0) / 240;
  console.log(`  rekentijd na dynamiet: ${ms.toFixed(2)} ms per stap`); zeker(ms < 3, 'rekentijd binnen de grens');
}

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
// Vaste volgorde: ook als er iemand wegvalt slaat niemand een beurt over (regressie 30-12)
{ const s = new Spel({ zaad: 9, modus: 'samen' }), rij = [], verder = () => { s.beurt.fase = 'na'; s.beurt.klaar = true; s.rust = 0; s.stap(); };
  for (let i = 0; i < 14; i++) { if (s.beurt.team === 0) rij.push(s.actief().naam); if (rij.length === 2 && s.beurt.team === 1) { const d = s.eenheden[0]; if (!d.dood) { d.hp = 0; s.sterf(d); } } verder(); }
  zeker(rij.slice(0, 7).join() === 'Bas,Ingrid,Henk,Fenna,Ingrid,Henk,Fenna', 'volgorde na een dode: ' + rij.slice(0, 7).join()); }
// Hervatten (opslag en elke onlinebeurt): dezelfde figuur blijft aan de beurt
{ let goed = 0; for (let z = 0; z < 6; z++) { const s = new Spel({ zaad: 60 + z, modus: 'samen' }); const s2 = new Spel({}, JSON.parse(JSON.stringify(s.bewaar()))); if (s2.actief().id === s.actief().id) goed++; } zeker(goed === 6, `hervatten houdt dezelfde figuur aan de beurt (${goed}/6)`); }
// Over het eigen tuinmuurtje springen, ook als je ertegenaan staat (was 0 van 60)
{ let over = 0, n = 0; for (let z = 30; z < 50; z++) { const s = new Spel({ zaad: z, modus: 'samen' }); s.begin(); const e = s.actief(), r = e.team ? -1 : 1;
  for (const d of s.bouw.el.filter(d => d.tex === 'muurtje_boven' && (d.x > 1000) === !!e.team)) { e.x = d.x - r * 9; e.y = d.y + 60; while (e.y > 40 && !s.vastF(e.x, e.y - 1)) e.y--; e.vliegt = false; e.kijk = r; for (let i = 0; i < 40; i++) s.loop(r, DT); s.spring(); for (let i = 0; i < 200 && (e.vliegt || i < 20); i++) s.stap(); n++; if ((e.x - d.x) * r > 4) over++; } } zeker(over / n > 0.95, `over het tuinmuurtje (${over}/${n})`); }
// Herhaling is alleen beeld: daarna geldt de echte uitslag (helikopterbom en weglopen telden niet meer mee)
{ const s = new Spel({ zaad: 8, modus: 'samen' }); s.begin(); const e = s.actief(); s.vuur({ hoek: e.team ? 2.2 : 0.9, kracht: 0.8 }); for (let i = 0; i < 1080; i++) { if (s.beurt.fase === 'terug') s.loop(e.team ? 1 : -1, DT); s.stap(); }
  const beeld = () => JSON.stringify([s.eenheden.map(u => [u.x, u.y, u.hp]), s.bouw.schadeTotaal(0), s.bouw.schadeTotaal(1)]), voor = beeld(), m = s.m.slice(), echt = s.maakMomentopname(null), o = s.momentopname;
  s.terugNaar(o); s.vuur(o.arg); for (let i = 0; i < 900; i++) s.stap(); const tussen = beeld(); s.terugNaar(echt); zeker(tussen !== voor && beeld() === voor && s.m.every((v, i) => v === m[i]), 'na de herhaling staat de echte uitslag er weer'); }
// Sloot tussen de tuinen: brug houdt je, zonder brug verdrink je, en je kunt eroverheen springen
{ const s = new Spel({ zaad: 21, modus: 'samen' }); s.begin(); const e = s.actief(), r = e.team ? -1 : 1; for (let i = 0; i < 120; i++) s.stap(); const brug = s.bouw.el.filter(d => d.soort === 'brug');
  zeker(brug.length === 6 && brug.every(d => d.staat === 'vast'), 'de brug ligt en blijft liggen'); e.x = 1000 - r * 90; e.y = s.opGrond(e.x, 300); e.vliegt = false; for (let i = 0; i < 120 * 5 && (e.x - 1000) * r < 80; i++) { s.loop(r, DT); s.stap(); } zeker((e.x - 1000) * r >= 80 && !e.dood, 'over de brug lopen');
  s.ontplof(1000, 92, 'dynamiet', null, {}); for (let i = 0; i < 400; i++) s.stap(); zeker(!s.pixel(1000, 84), 'dynamiet slaat de brug weg'); const v = s.levend(1 - e.team)[0]; v.x = 1000; v.y = 200; v.vliegt = true; v.vx = 0; for (let i = 0; i < 300; i++) s.stap(); zeker(v.verdronken, 'zonder brug in de sloot = af');
  zeker(s.eenheden.length === 8 && [40, 41, 42, 43, 44, 45].every(z => new Spel({ zaad: z }).eenheden.every(u => Math.abs(u.x - 1000) > 100)), 'niemand begint in of vlak bij de sloot'); }
// Pakketjes: vallen langzaam, wie erbij komt krijgt de inhoud, een klap laat ze ontploffen
{ let n = 0; const s = new Spel({ zaad: 22, modus: 'samen' }); s.op('pakket', () => n++); s.beurtNr = 5; for (let i = 0; i < 60; i++) { s.objecten = []; s.pakketje(); } zeker(n > 10 && n < 32, `pakketje in ongeveer een op de drie beurten (${n}/60)`);
  s.objecten = []; s.begin(); const e = s.actief(); e.x = 640; e.y = s.opGrond(640, 330); const zet = inhoud => { const o = s.nieuwObject('pakket', e.x, false, e.y + 120); Object.assign(o, { inhoud, vliegt: true, parachute: true }); for (let i = 0; i < 300 && !o.weg; i++) s.stap(); return o; };
  const m = s.teams[e.team].munitie.napalm; zeker(zet('napalm').weg && s.teams[e.team].munitie.napalm === m + 1, 'kist: wapen erbij'); e.hp = 40; zet('levens'); zeker(e.hp === 75, 'verbandkoffer: 35 levens erbij'); e.hp = 90; zet('levens'); zeker(e.hp === 100, 'nooit boven 100');
  let k = 0; s.op('ontploffing', d => { if (d.wapen === 'vat') k++; }); const o = s.nieuwObject('pakket', 620); o.inhoud = 'levens'; s.ontplof(630, o.y + 10, 'bazooka', null, {}); zeker(o.weg && k === 1, 'geraakt pakketje ontploft'); }
// Wind verandert geleidelijk; het vorige schot van elk figuur blijft bewaard
{ const s = new Spel({ zaad: 23, modus: 'samen' }); let groot = 0, min = 9, max = -9; for (let i = 0; i < 300; i++) { const w = s.wind; s.waai(); groot = Math.max(groot, Math.abs(s.wind - w)); min = Math.min(min, s.wind); max = Math.max(max, s.wind); } zeker(groot <= 0.41 && min < -0.5 && max > 0.5 && min >= -1 && max <= 1, `wind: stapjes van hooguit ${groot.toFixed(1)}`);
  s.begin(); const e = s.actief(); s.vuur({ hoek: Math.PI - 0.7, kracht: 0.63 }); zeker(Math.abs(e.vorig.hoek - 0.7) < 1e-9 && e.vorig.kracht === 0.63 && new Spel({}, JSON.parse(JSON.stringify(s.bewaar()))).eenheden.find(u => u.id === e.id).vorig.kracht === 0.63, 'vorig schot onthouden en bewaard'); }
// Water is dodelijk
{ const { s, e } = proef(13); e.x = 30; e.y = 300; e.vliegt = true; s.m.fill(0, 0, W * 200); loopTot(s, () => e.dood, 600); zeker(e.dood && e.verdronken, 'in het water = af'); }
// Opslaan en laden
{ const s = new Spel({ zaad: 15 }); const s2 = new Spel({}, JSON.parse(JSON.stringify(s.bewaar()))); zeker(s2.eenheden.length === 8 && s2.m.every((x, i) => x === s.m[i]), 'opslaan en laden'); let weg = false; try { new Spel({}, { burenruzie: 1 }); } catch { weg = true; } zeker(weg, 'oud spel geweigerd'); }
// Herhaling exact gelijk
{ const { s, e, v } = proef(14); s.wind = 0.3; s.vuur({ hoek: 0.4, kracht: 0.9 }); const o = s.momentopname; let vrij = false; s.voorAfronden = () => !vrij ? (vrij = true, true) : false;
  loopTot(s, () => vrij); const na = JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp])), mNa = s.m.slice();
  s.terugNaar(o); s.vuur(o.arg); let k = false; s.voorAfronden = () => { k = true; return true; }; loopTot(s, () => k);
  zeker(JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp])) === na && s.m.every((x, i) => x === mNa[i]), 'herhaling exact gelijk'); }

// Computer: elk niveau mikt anders (eerlijk: zelfde regels). Gemiddelde schade per schot op een vast doel; vast toeval, dus elke keer dezelfde uitslag.
const echtToeval = Math.random; Math.random = rng(4711);
for (const niveau of [1, 2, 3]) {
  let totaal = 0, raak = 0; const N = 48;
  for (let i = 0; i < N; i++) {
    const { s, e, v } = proef(100 + i % 24); s.moeilijk = niveau; s.wind = ((i % 5) - 2) / 4; v.x = 650 + (i % 4) * 60; const c = new Computer(s);
    c.bedenk(); c.plan = { x: e.x, k: 'bazooka' }; s.kiesWapen('bazooka'); const z = c.mik(); const hp = v.hp;
    s.vuur({ hoek: z.hoek, kracht: z.kracht }); loopTot(s, () => !s.schoten.length && s.beurt.fase === 'na', 120 * 10);
    totaal += hp - v.hp; if (hp - v.hp > 15) raak++;
  }
  console.log(`  niveau ${niveau}: gemiddeld ${(totaal / N).toFixed(1)} schade per schot, ${raak}/${N} raak`);
  globalThis['n' + niveau] = totaal / N;
}
zeker(globalThis.n1 < globalThis.n2 && globalThis.n2 < globalThis.n3, 'makkelijk < normaal < moeilijk');
zeker(globalThis.n1 < 26, 'makkelijk schiet vaak mis');
// Nadenken in stukjes mag het spel niet veranderen: bij elke tussenstap staat het figuur op zijn eigen plek en is de wind gelijk
{ const s = new Spel({ zaad: 31, modus: 'samen', moeilijk: 3 }); s.begin(); const c = new Computer(s), e = s.actief(), x = e.x, y = e.y, w = s.wind; let n = 0, schoon = true;
  for (const _ of c.denk()) { n++; if (e.x !== x || e.y !== y || s.wind !== w) schoon = false; }
  zeker(schoon && n > 20, `nadenken in stukjes laat het spel met rust (${n} stukjes)`); }
// De burenwapens halen de tuin van de buren (7.2.0: brandbom en granaat vielen vaak al halverwege neer)
for (const k of ['granaat', 'brandbom', 'mestbom', 'bazooka']) zeker(WAPENS[k].v ** 2 / 640 / WAPENS[k].zwaarte > 1050, `${k} haalt de overkant`);
// Helikopter vanuit een kamer: niet meteen tegen het plafond kapot
{ const s = new Spel({ zaad: 77, modus: 'samen' }); s.begin(); const e = s.actief(); e.x = 375; e.y = 171; e.vliegt = false; let kapot = false; s.op('neergestort', () => kapot = true);
  zeker(s.kiesWapen('helikopter') && s.vuur({}), 'helikopter vanuit een kamer'); for (let i = 0; i < 60; i++) s.stap(); const v = s.vliegers.find(v => v.soort === 'heli');
  zeker(!kapot && v && v.y > 380, `helikopter begint boven het dak (hoogte ${v ? Math.round(v.y) : 'weg'})`); }
// Wisselen en wegduiken over een paar potjes
{ const l = [41, 42, 43].map(z => potje(z, 2)), w = new Set(l.flatMap(p => Object.keys(p.wapens))), alle = l.flatMap(p => Object.values(p.wapens)).reduce((a, b) => a + b, 0), baz = l.reduce((a, p) => a + (p.wapens.bazooka || 0), 0);
  zeker(w.size >= 4 && baz / alle < 0.7, `computer wisselt van wapen (${w.size} soorten, bazooka ${Math.round(100 * baz / alle)}%)`);
  zeker(l.some(p => p.gelopen > 0) && l.some(p => p.dek > 0), 'computer loopt en zoekt dekking'); zeker(l.every(p => p.winnaar !== null && !p.vast), 'deze potjes lopen uit zonder vast te zitten'); }
Math.random = echtToeval;

// Hele potjes computer tegen computer
for (const [zaad, niveau] of [[21, 3], [22, 2], [23, 1]]) {
  const s = new Spel({ zaad, modus: 'samen', moeilijk: niveau }); const c = new Computer(s); let beurten = 0, vast_ = 0; s.op('beurt', () => beurten++);
  let actieT = 0, terugVan = -1;
  for (let i = 0; i < 120 * 60 * 30 && s.winnaar === null; i++) {
    if (s.beurt.fase === 'wacht') { s.begin(); c.bedenk(); actieT = 0; }
    if (s.inActie()) { actieT += DT; const r = c.lopen(DT); if (r) s.loop(r, DT); else if (!s.actief().vliegt) { const z = c.mik(); s.kiesWapen(z.k); if (z.doel) s.zetDoel(z.doel.x, z.doel.y); if (z.lont) s.zetLont(z.lont); if (!s.vuur(WAPENS[z.k].soort === 'doel' ? z.doel || {} : z)) { s.kiesWapen('bazooka'); s.vuur({ hoek: 1, kracht: 0.6 }); } } }
    if (s.beurt.fase === 'terug') { if (terugVan !== s.beurtNr) { terugVan = s.beurtNr; c.terugtrekken(); } const r = c.lopen(DT); if (r) s.loop(r, DT); }
    if (actieT > 50) vast_++;
    s.stap();
  }
  zeker(s.winnaar !== null, `potje ${zaad} (niveau ${niveau}) heeft een winnaar na ${beurten} beurten`);
  console.log(`  potje ${zaad} niveau ${niveau}: winnaar ${s.winnaar}, ${beurten} beurten, over ${s.teams.map(t => s.levend(t.nr).length)}`);
}
console.log(`${ok} goed, ${fout} fout`); process.exit(fout ? 1 : 0);
