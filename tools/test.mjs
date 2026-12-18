// Tests voor de spelregels en de computerspeler (zonder browser): node tools/test.mjs
import { Spel, WAPENS, DT, BEURT_TIJD, KIESBAAR } from '../src/regels.js';
import { W, H, WATER, maakVeld, vast, graaf, inpakken, uitpakken, oppervlak } from '../src/wereld.js';
import { Computer, besteSchot, RUIS } from '../src/ai.js';
let fout = 0, ok = 0;
const zeker = (v, wat) => { if (v) ok++; else { fout++; console.log('FOUT:', wat); } };
const loopTot = (s, f, max = 120 * 30) => { for (let i = 0; i < max && !f(); i++) s.stap(); return f(); };

// Veld
for (const zaad of [1, 2, 3, 42, 777]) {
  const v = maakVeld(zaad);
  zeker(v.kampen.length === 2, 'twee kampen');
  for (const k of v.kampen) zeker(k.y > WATER + 100 && k.y < H - 200, `kamp op redelijke hoogte (${k.y})`);
  zeker(oppervlak(v.m, 5) < WATER, 'rand is water');
  zeker(v.blokken.length >= 5, `schuilblokken op het veld (${v.blokken.length})`);
}
{ const v = maakVeld(9); const m2 = uitpakken(inpakken(v.m)); zeker(m2.every((x, i) => x === v.m[i]), 'inpakken en uitpakken gelijk'); }
{ const m = new Uint8Array(W * H); m.fill(1, 0, W * 300); for (let x = 600; x < 700; x++) for (let y = 0; y < 300; y++) m[y * W + x] = 4;
  graaf(m, 550, 200, 40); graaf(m, 650, 200, 40); zeker(!vast(m, 550, 230), 'aarde weg'); zeker(vast(m, 650, 230), 'schuilblok aan de rand blijft'); zeker(!vast(m, 650, 205), 'schuilblok in het midden weg'); }

// Wapenkeuze
{ const s = new Spel({ zaad: 5, wapens: ['kanon', 'granaat', 'bazooka', 'kruisboog'] });
  zeker(s.wapens.join() === 'pistool,kanon,granaat', 'pistool vast + max 2 gekozen (' + s.wapens + ')');
  zeker(!KIESBAAR.includes('kruisboog'), 'kruisboog komt later');
  zeker(new Spel({ zaad: 5, wapens: [] }).wapens.length === 3, 'nooit alleen het pistool'); }

// Beurt: wacht → actie → één schot → na → ander
{ const s = new Spel({ zaad: 5, modus: 'computer' });
  zeker(s.beurt.fase === 'wacht' && !s.loop(1, DT), 'eerst wachten, nog niet lopen');
  s.begin(); const e = s.actief(), x0 = e.x;
  for (let i = 0; i < 120; i++) { s.loop(1, DT); s.stap(); }
  zeker(Math.abs(e.x - x0) > 20 || e.vliegt, 'strijder loopt');
  zeker(s.vuur(0.6 * (e.kijk > 0 ? 1 : -1) + (e.kijk > 0 ? 0 : Math.PI), 0.8), 'pistool schiet');
  zeker(!s.vuur(0.5, 0.5), 'maar één keer per beurt');
  zeker(loopTot(s, () => s.beurt.team === 1), 'daarna is de ander aan de beurt'); }
{ const s = new Spel({ zaad: 6, modus: 'computer' }); s.begin(); for (let i = 0; i < 120 * (BEURT_TIJD + 4); i++) s.stap();
  zeker(s.beurt.team === 1, 'na een minuut zonder schot is de ander aan de beurt'); }

// Pistool: drie kogels
{ const s = new Spel({ zaad: 8, modus: 'samen' }); s.begin(); let kogels = 0; s.op('kogel', () => kogels++);
  s.vuur(1.2, 1); zeker(s.schoten.length === 3, 'pistool: drie kogels'); loopTot(s, () => s.schoten.length === 0); zeker(kogels === 2, 'twee kogels later afgevuurd'); }

// Granaat stuitert en ontploft na de lont
{ const s = new Spel({ zaad: 8, modus: 'samen', wapens: ['granaat'] }); s.begin(); s.kiesWapen('granaat'); const e = s.actief();
  let stuit = 0, knal = null; s.op('stuiter', () => stuit++); s.op('ontploffing', d => knal = { ...d, t: s.schoten.length });
  s.vuur(e.kijk > 0 ? 0.5 : Math.PI - 0.5, 0.6); const t0 = s.schoten[0];
  loopTot(s, () => knal); zeker(knal, 'granaat ontploft'); zeker(stuit > 0, `granaat stuitert (${stuit}×)`); zeker(t0.t >= WAPENS.granaat.lont - 0.02, 'pas na de lont'); }

// Bazooka: wind telt
{ const a = new Spel({ zaad: 9, modus: 'samen', wapens: ['bazooka'] }); a.wind = 1; const p1 = a.baan(500, 600, 0.8, 0.8, 'bazooka', 6, -1); a.wind = -1; const p2 = a.baan(500, 600, 0.8, 0.8, 'bazooka', 6, -1);
  zeker(p1.x - p2.x > 50, 'wind duwt de bazooka'); }

// Na 30 beurten stijgt het water: wie te laag staat verdrinkt
{ const s = new Spel({ zaad: 15, modus: 'samen' }); const w0 = s.water; for (let i = 0; i < 31; i++) s.startBeurt(s.beurt.team === 0 ? 1 : 0);
  zeker(s.water > w0, `water stijgt na 30 beurten (${w0} → ${s.water})`); }

// Herhaling: terug naar vlak voor het schot en precies hetzelfde opnieuw
{ const s = new Spel({ zaad: 14, modus: 'samen', wapens: ['kanon'] }); s.begin(); s.kiesWapen('kanon'); const e = s.actief();
  const z = besteSchot(s, e, 'kanon'); s.vuur(z.hoek, z.kracht); const o = s.momentopname;
  let vrij = false; s.voorAfronden = () => !vrij ? (vrij = true, true) : false;
  loopTot(s, () => vrij); const na = JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp, e.dood])); const mNa = s.m.slice();
  s.terugNaar(o); s.vuur(o.hoek, o.kracht); s.voorAfronden = null; let klaar = false; s.voorAfronden = () => { klaar = true; return true; };
  loopTot(s, () => klaar);
  zeker(JSON.stringify(s.eenheden.map(e => [Math.round(e.x), Math.round(e.y), e.hp, e.dood])) === na, 'herhaling eindigt precies zo');
  zeker(s.m.every((v, i) => v === mNa[i]), 'herhaling: zelfde kraters'); }

// Regressie: strijder onder een dun randje (1 px) bleef eeuwig zweven
{ const s = new Spel({ zaad: 5, modus: 'computer' }); const e = s.actief(); const x = Math.round(e.x);
  for (let y = 0; y < 900; y++) for (let dx = -30; dx <= 30; dx++) s.m[y * 2000 + x + dx] = y < 300 ? 1 : 0;
  s.m[(300 + 9) * 2000 + x] = 1; e.y = 312; e.vliegt = true; e.vy = 0;
  for (let i = 0; i < 600; i++) s.stapEenheden(DT);
  zeker(!e.vliegt, 'strijder onder dun randje landt'); }

// Opslaan en laden; oud spel wordt geweigerd (dan begint de speler opnieuw)
{ const s = new Spel({ zaad: 11, modus: 'computer', wapens: ['granaat'] }); const b = JSON.parse(JSON.stringify(s.bewaar())); const s2 = new Spel({}, b);
  zeker(s2.eenheden.length === s.eenheden.length && s2.m.every((x, i) => x === s.m[i]) && s2.wapens.join() === 'pistool,granaat', 'opslaan en laden');
  let geweigerd = false; try { new Spel({}, { ...b, wapens: undefined }); } catch { geweigerd = true; } zeker(geweigerd, 'oud spel wordt netjes geweigerd'); }

// Regressie: de computer rent niet terug en springt niet de hele beurt
export function speelPot(zaad, niveau, wapens, maxMin = 60) {
  const s = new Spel({ zaad, modus: 'samen', moeilijk: niveau, wapens }); const c = new Computer(s);
  let ms = 0, beurten = 0, sprongen = 0, maxSprong = 0, schoten = 0; s.op('beurt', () => { beurten++; maxSprong = Math.max(maxSprong, sprongen); sprongen = 0; }); s.op('sprong', () => sprongen++); s.op('schot', () => schoten++);
  for (let i = 0; i < 120 * 60 * maxMin && s.winnaar === null; i++) {
    if (s.beurt.fase === 'wacht') { s.begin(); const t0 = performance.now(); c.bedenk(); ms = Math.max(ms, performance.now() - t0); }
    if (s.inActie()) {
      const r = c.lopen(DT);
      if (r) s.loop(r, DT);
      else if (!s.actief().vliegt) { const p = c.plan; const z = besteSchot(s, s.actief(), p.wapen); s.kiesWapen(p.wapen); const ru = RUIS[niveau]; s.vuur((z?.hoek ?? p.hoek) + (Math.random() - 0.5) * ru.hoek, (z?.kracht ?? p.kracht)); }
    }
    s.stap();
  }
  return { s, ms, beurten, maxSprong, schoten };
}
for (const [zaad, niveau, wapens] of [[21, 3, ['granaat', 'bazooka']], [22, 2, ['kanon']], [23, 1, ['bazooka', 'kanon']]]) {
  const { s, ms, beurten, maxSprong, schoten } = speelPot(zaad, niveau, wapens);
  zeker(s.winnaar !== null, `spel ${zaad} heeft een winnaar (beurten ${beurten})`);
  zeker(maxSprong <= 2, `computer springt hooguit 2× per beurt (${maxSprong})`);
  zeker(schoten >= beurten - 2, `computer schiet elke beurt (${schoten}/${beurten})`);
  console.log(`  spel ${zaad} niveau ${niveau} ${wapens}: winnaar ${s.winnaar}, ${beurten} beurten, langste denktijd ${ms.toFixed(0)} ms, levend ${s.teams.map(t => s.levend(t.nr).length)}`);
}
console.log(`${ok} goed, ${fout} fout`); process.exit(fout ? 1 : 0);
