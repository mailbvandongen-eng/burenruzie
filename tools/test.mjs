// Tests voor Burenruzie (zonder browser): node tools/test.mjs
import { Spel, KAARTEN, DT, BEURT_TIJD, HAND, STAPEL, GEZIN } from '../src/regels.js';
import { W, H, WATER, GROND, M, HUIS, maakVeld, vast, graaf, inpakken, uitpakken, losseBrokken, vulRechthoek } from '../src/wereld.js';
import { Computer, RUIS } from '../src/ai.js';
let fout = 0, ok = 0;
const zeker = (v, wat) => { if (v) ok++; else { fout++; console.log('FOUT:', wat); } };
const loopTot = (s, f, max = 120 * 30) => { for (let i = 0; i < max && !f(); i++) s.stap(); return f(); };

// Veld
for (const zaad of [1, 2, 42]) {
  const v = maakVeld(zaad);
  zeker(v.huizen.length === 2 && v.schuurtjes.length === 2 && v.schutting, 'twee huizen, schuurtjes, schutting');
  zeker(v.m[(GROND + 42) * W + v.huizen[0].x0] === M.BAKSTEEN, 'voorgevel van baksteen');
  zeker(v.m[30 * W + 40] === 0, 'sloot aan de rand');
  zeker(losseBrokken(v.m, 0, GROND - 14, W - 1, 400).length === 0, 'bij de start stort niets in');
}
{ const v = maakVeld(9); const m2 = uitpakken(inpakken(v.m)); zeker(m2.every((x, i) => x === v.m[i]), 'inpakken en uitpakken gelijk'); }
{ const m = new Uint8Array(W * H); vulRechthoek(m, 500, 0, 100, 200, M.AARDE); vulRechthoek(m, 700, 0, 100, 200, M.BAKSTEEN); vulRechthoek(m, 900, 0, 100, 200, M.GLAS);
  graaf(m, 550, 150, 30); graaf(m, 750, 150, 30); graaf(m, 950, 150, 30);
  zeker(!vast(m, 550 + 25, 150), 'aarde: gewone krater'); zeker(vast(m, 750 + 25, 150), 'baksteen is taai'); zeker(!vast(m, 950 + 40, 150), 'glas breekt ver'); }

// Instorten: zaag de muren van een huis door, de bovenkant valt
{ const s = new Spel({ zaad: 5, modus: 'samen' }); const h = s.huizen[0];
  let brok = 0, dreun = 0; s.op('brok', () => brok++); s.op('dreun', () => dreun++);
  const vak = graaf(s.m, h.x0 + 5, GROND + 30, 20); graaf(s.m, h.x0 + 235, GROND + 30, 20); graaf(s.m, h.x0 + 196, GROND + 30, 30); graaf(s.m, h.x0 + 104, GROND + 20, 20);
  vulRechthoek(s.m, h.x0, GROND + 20, 240, 20, 0);
  s.instort({ x0: h.x0, y0: GROND, x1: h.x0 + 240, y1: GROND + 60 });
  zeker(brok > 0, `losse bovenkant wordt een brok (${brok})`);
  loopTot(s, () => !s.brokken.length, 120 * 10); zeker(dreun > 0 && !s.brokken.length, 'brok valt en landt'); }

// Kaarten trekken
{ const s = new Spel({ zaad: 6 });
  zeker(s.beurt.hand.length === HAND, 'hand van 3'); zeker(s.beurt.hand.some(k => KAARTEN[k].pijn), 'altijd een pijnkaart');
  zeker(Object.values(STAPEL).reduce((a, b) => a + b) === 20, 'stapel van 20');
  let telling = 0; for (let i = 0; i < 40; i++) { const h = s.trek(0); telling += h.length; if (!h.some(k => KAARTEN[k].pijn)) zeker(false, 'hand zonder pijnkaart'); s.teams[0].afleg.push(...h); }
  zeker(telling === 120, 'trekken blijft werken na schudden'); }

// Een beurt: wacht → actie → kaart → ander
{ const s = new Spel({ zaad: 5, modus: 'computer' }); zeker(s.beurt.fase === 'wacht' && !s.loop(1, DT), 'eerst wachten');
  s.begin(); s.beurt.hand = ['vuurwerk', 'frikandel', 'koekenpan'];
  const e = s.actief(); zeker(s.speel('vuurwerk', { hoek: 0.9, kracht: 0.7 }), 'vuurpijl gooien');
  zeker(!s.speel('frikandel', { hoek: 0.9, kracht: 0.7 }), 'maar één kaart per beurt');
  zeker(loopTot(s, () => s.beurt.team === 1), 'daarna is de ander'); void e; }
{ const s = new Spel({ zaad: 6, modus: 'computer' }); s.begin(); for (let i = 0; i < 120 * (BEURT_TIJD + 4); i++) s.stap(); zeker(s.beurt.team === 1, 'na een minuut is de ander'); }

// Koekenpan: alleen naast een vijand
{ const s = new Spel({ zaad: 7, modus: 'samen' }); s.begin(); s.beurt.hand = ['koekenpan', 'vuurwerk', 'gasfles'];
  const e = s.actief(), v = s.gezin(1 - e.team)[0];
  zeker(!s.speel('koekenpan', { doel: v.id }), 'koekenpan: te ver weg');
  v.x = e.x + 25; v.y = e.y; v.vliegt = false; const hp = v.hp;
  zeker(s.speel('koekenpan', { doel: v.id }), 'koekenpan naast de vijand'); zeker(v.hp < hp && v.vliegt, 'klap en wegvliegen'); }

// Verhuisdoos, gasfles stuitert, frikandel maakt glad, vuurwerk geeft vuur
{ const s = new Spel({ zaad: 8, modus: 'samen' }); s.begin(); s.beurt.hand = ['verhuisdoos', 'vuurwerk', 'gasfles']; const e = s.actief();
  zeker(s.speel('verhuisdoos', { x: e.x + e.kijk * 50, y: e.y + 5 }), 'doos neerzetten'); zeker(s.m[(e.y + 10) * W + Math.round(e.x + e.kijk * 50)] === M.KARTON, 'doos van karton'); }
{ const s = new Spel({ zaad: 8, modus: 'samen' }); s.begin(); s.beurt.hand = ['gasfles', 'vuurwerk', 'frikandel']; const e = s.actief();
  let stuit = 0, knal = null; s.op('stuiter', () => stuit++); s.op('ontploffing', d => knal = d);
  s.speel('gasfles', { hoek: e.kijk > 0 ? 0.6 : Math.PI - 0.6, kracht: 0.7 }); loopTot(s, () => knal); zeker(knal && stuit > 0, `gasfles stuitert (${stuit}) en ontploft`); }
{ const s = new Spel({ zaad: 8, modus: 'samen' }); s.begin(); s.beurt.hand = ['frikandel', 'vuurwerk', 'gasfles']; const e = s.actief();
  s.speel('frikandel', { hoek: e.kijk > 0 ? 0.7 : Math.PI - 0.7, kracht: 0.6 }); loopTot(s, () => s.gladde.length > 0); zeker(s.gladde.length === 1, 'frikandel: gladde plek'); }
{ const s = new Spel({ zaad: 8, modus: 'samen' }); s.begin(); s.beurt.hand = ['vuurwerk', 'vuurwerk', 'gasfles']; const e = s.actief(); e.x = 480; e.y = 141; e.vliegt = false; e.kijk = 1;
  s.speel('vuurwerk', { hoek: e.kijk > 0 ? 0.5 : Math.PI - 0.5, kracht: 0.7 }); loopTot(s, () => s.beurt.klaar); zeker(s.vuren.length > 0, `vuurwerk: vonken geven vuur (${s.vuren.length})`); }

// Knokploeg en vliegtuigje
{ const s = new Spel({ zaad: 10, modus: 'samen' }); s.begin(); s.beurt.hand = ['knokploeg', 'vuurwerk', 'gasfles'];
  let klappen = 0; s.op('klap', () => klappen++);
  zeker(s.speel('knokploeg', { kant: 1 }) && s.levend(-1).length === 3, 'knokploeg: drie man');
  loopTot(s, () => !s.levend(-1).length, 120 * 12); zeker(!s.levend(-1).length, 'knokploeg gaat weer weg'); zeker(klappen > 0, `knokploeg deelt klappen uit (${klappen})`); }
{ const s = new Spel({ zaad: 11, modus: 'samen' }); s.begin(); s.beurt.hand = ['vliegtuig', 'vuurwerk', 'gasfles']; const v = s.gezin(1 - s.beurt.team)[0]; let roep = 0; s.op('roep', () => roep++);
  zeker(s.speel('vliegtuig', { x: v.x, y: v.y }) && roep === 1, 'walkietalkie: vliegtuigje opgeroepen');
  loopTot(s, () => s.beurt.klaar, 120 * 25); zeker(s.vuren.length >= 3, `vliegtuigje laat vuur vallen (${s.vuren.length})`); }
for (const [k, wat] of [['afvalheli', 'helikopter met vuilnisbakken'], ['pakketdrone', 'drone met pakketjes'], ['wasmachine', 'wasmachine uit de lucht']]) {
  const s = new Spel({ zaad: 16, modus: 'samen' }); s.begin(); s.beurt.hand = [k, 'vuurwerk', 'gasfles']; const x = 650; let drops = 0, knal = 0; s.op('drop', () => drops++); s.op('ontploffing', () => knal++);
  zeker(s.speel(k, { x, y: 140 }), wat + ' opgeroepen'); loopTot(s, () => s.beurt.klaar, 120 * 25);
  zeker(drops === KAARTEN[k].aantal && knal >= drops, `${wat}: ${drops} keer lading, ${knal} inslagen`);
  if (k === 'afvalheli') zeker(s.wolken.length >= 1, 'vuilnisbak: stinkwolk'); }
{ const s = new Spel({ zaad: 17, modus: 'samen' }); s.begin(); s.beurt.hand = ['afvalheli', 'vuurwerk', 'gasfles']; const v = s.gezin(1)[0]; v.x = 650; v.y = s.m ? 140 : 140;
  s.wolken.push({ x: 650, y: 150, r: 55, beurten: 3, team: 0 }); const hp = v.hp; s.tijdVoorbij(); zeker(v.hp < hp, 'in de stank word je ziek'); }
{ const s = new Spel({ zaad: 18, modus: 'samen' }); s.begin(); s.beurt.hand = ['stofzuiger', 'vuurwerk', 'gasfles']; const e = s.actief(); let knal = null; s.op('ontploffing', d => knal = d);
  zeker(s.speel('stofzuiger', { x: e.x + 100, y: e.y }) && s.levend(-2).length === 1, 'robotstofzuiger rijdt weg'); loopTot(s, () => knal, 120 * 10); zeker(knal && knal.wapen === 'stofzuiger', 'robotstofzuiger ontploft'); }
// Mikken op een punt: zonder wind landt de worp daar
{ const s = new Spel({ zaad: 19, modus: 'samen' }); s.begin(); const e = s.actief(); e.x = 480; e.y = s.m ? 141 : 141; e.vliegt = false; s.wind = 0; for (const u of s.levend()) if (u !== e && Math.abs(u.x - 600) < 200) u.x = 100;
  for (const [tx, k] of [[660, 'vuurwerk'], [520, 'frikandel'], [680, 'gasfles']]) { let ty = 0; for (let y = 899; y > 0; y--) if (s.m[y * W + tx]) { ty = y + 1; break; } const m = s.mikOp(e, k, tx, ty); zeker(m && m.d < 20, `mikken met ${k} op ${tx}: ${m ? Math.round(m.d) : '-'} ernaast`); } }
// Glas: een worp gaat door het raam en breekt het
{ const s = new Spel({ zaad: 20, modus: 'samen' }); const h = s.huizen[0], rx = h.x0 + 235, ry = GROND + HUIS.etage + 20;
  zeker(s.m[ry * W + rx] === M.GLAS, 'raam aan de tuinkant'); const p = s.baan(rx - 40, ry, 0, 0.6, 'vuurwerk', 1, -1); zeker(p.x > rx + 5, 'worp gaat door het glas'); }
// Beginplekken: hooguit twee binnen
for (const zaad of [1, 2, 3, 4, 5]) { const s = new Spel({ zaad }); for (const t of [0, 1]) { const h = s.huizen[t]; const binnen = s.gezin(t).filter(e => e.x > h.x0 && e.x < h.x0 + HUIS.b && e.y < GROND + 2 * HUIS.etage + 4).length; zeker(binnen <= 2, `zaad ${zaad} team ${t}: ${binnen} binnen`); } }

// Vuur brandt hout weg (zolder en vloeren)
{ const s = new Spel({ zaad: 12, modus: 'samen' }); const h = s.huizen[0], y = 140 + 100 - 6, x = h.x0 + 60;
  s.vuren.push({ x, y: y + 6, r: 12, beurten: 2 }); const voor = s.m[(y + 2) * W + x]; s.tijdVoorbij(); zeker(voor === M.HOUT && s.m[(y + 2) * W + x] === 0, 'vuur brandt hout weg'); }

// Naambordje: weg met de muur = verloren
{ const s = new Spel({ zaad: 13, modus: 'samen' }); const h = s.huizen[0]; let eind = null; s.op('einde', d => eind = d);
  vulRechthoek(s.m, h.x0, h.bordje.y, 10, h.bordje.h, 0); s.kijkBordjes(); s.afronden(); zeker(eind && eind.winnaar === 1, 'bordje valt: de ander wint'); }

// Herhaling: terug en precies hetzelfde
{ const s = new Spel({ zaad: 14, modus: 'samen' }); s.begin(); s.beurt.hand = ['gasfles', 'vuurwerk', 'frikandel']; const e = s.actief();
  s.speel('gasfles', { hoek: e.kijk > 0 ? 0.5 : Math.PI - 0.5, kracht: 0.8 }); const o = s.momentopname;
  let vrij = false; s.voorAfronden = () => !vrij ? (vrij = true, true) : false;
  loopTot(s, () => vrij); const na = JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp, e.dood])), mNa = s.m.slice();
  s.terugNaar(o); s.speel(o.k, o.arg); let klaar = false; s.voorAfronden = () => { klaar = true; return true; }; loopTot(s, () => klaar);
  zeker(JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp, e.dood])) === na, 'herhaling eindigt precies zo');
  zeker(s.m.every((v, i) => v === mNa[i]), 'herhaling: zelfde kapotte huizen'); }

// Opslaan en laden; oud spel geweigerd
{ const s = new Spel({ zaad: 15 }); const b = JSON.parse(JSON.stringify(s.bewaar())); const s2 = new Spel({}, b);
  zeker(s2.eenheden.length === 8 && s2.m.every((x, i) => x === s.m[i]) && s2.beurt.hand.join() === s.beurt.hand.join(), 'opslaan en laden (zelfde hand)');
  let weg = false; try { new Spel({}, { wapens: ['pistool'], beurt: { fase: 'wacht' } }); } catch { weg = true; } zeker(weg, 'spel uit Beleg wordt geweigerd'); }

// Computer tegen computer
export function speelPot(zaad, niveau, maxMin = 40) {
  const s = new Spel({ zaad, modus: 'samen', moeilijk: niveau }); const c = new Computer(s);
  let ms = 0, beurten = 0, sprongen = 0, maxSpr = 0; const kaarten = {};
  s.op('beurt', () => { beurten++; maxSpr = Math.max(maxSpr, sprongen); sprongen = 0; }); s.op('sprong', () => sprongen++); s.op('gespeeld', d => kaarten[d.kaart] = (kaarten[d.kaart] || 0) + 1);
  for (let i = 0; i < 120 * 60 * maxMin && s.winnaar === null; i++) {
    if (s.beurt.fase === 'wacht') { s.begin(); const t0 = performance.now(); c.bedenk(); ms = Math.max(ms, performance.now() - t0); }
    if (s.inActie()) { const r = c.lopen(DT); if (r) s.loop(r, DT); else if (!s.actief().vliegt) { const p = c.plan; if (!s.speel(p.kaart, c.zet())) { const k = s.beurt.hand.find(k => KAARTEN[k].soort === 'gooi'); if (k) s.speel(k, { hoek: s.actief().kijk > 0 ? 0.8 : Math.PI - 0.8, kracht: 0.7 }); else s.stopBeurt(); } } }
    s.stap();
  }
  return { s, ms, beurten, maxSpr, kaarten };
}
const totaal = {};
for (const [zaad, niveau] of [[21, 3], [22, 2], [23, 1]]) {
  const { s, ms, beurten, maxSpr, kaarten } = speelPot(zaad, niveau);
  zeker(s.winnaar !== null, `potje ${zaad} heeft een winnaar (${beurten} beurten)`);
  zeker(maxSpr <= 3, `computer springt hooguit 3× per beurt (${maxSpr})`);
  for (const [k, n] of Object.entries(kaarten)) totaal[k] = (totaal[k] || 0) + n;
  console.log(`  potje ${zaad} niveau ${niveau}: winnaar ${s.winnaar}, ${beurten} beurten, denktijd ${ms.toFixed(0)} ms, gezinnen ${s.teams.map(t => s.gezin(t.nr).length)}, bordjes ${s.teams.map(t => t.bordje ? 'ja' : 'nee')}`);
}
console.log('  kaarten gespeeld:', JSON.stringify(totaal));
console.log(`${ok} goed, ${fout} fout`); process.exit(fout ? 1 : 0);
