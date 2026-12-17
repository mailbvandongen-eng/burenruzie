// Tests voor de spelregels en de computerspeler (zonder browser): node tools/test.mjs
import { Spel, WAPENS, LOOP_BUDGET, DT } from '../src/regels.js';
import { W, H, WATER, maakVeld, vast, graaf, inpakken, uitpakken, oppervlak } from '../src/wereld.js';
import { kiesZet } from '../src/ai.js';
let fout = 0, ok = 0;
const zeker = (v, wat) => { if (v) ok++; else { fout++; console.log('FOUT:', wat); } };

// Veld
for (const zaad of [1, 2, 3, 42, 777]) {
  const v = maakVeld(zaad);
  zeker(v.kampen.length === 2, 'twee kampen');
  for (const k of v.kampen) zeker(k.y > WATER + 100 && k.y < H - 200, `kamp op redelijke hoogte (${k.y})`);
  zeker(v.bron.y > WATER + 60, 'bron boven water');
  zeker(oppervlak(v.m, 5) < WATER, 'rand is water');
}
// Inpakken
{ const v = maakVeld(9); const m2 = uitpakken(inpakken(v.m)); zeker(m2.every((x, i) => x === v.m[i]), 'inpakken en uitpakken gelijk'); }
// Graven: steen is taaier
{ const m = new Uint8Array(W * H); m.fill(1, 0, W * 300); for (let x = 600; x < 700; x++) for (let y = 0; y < 300; y++) m[y * W + x] = 2;
  graaf(m, 550, 200, 40); graaf(m, 650, 200, 40); zeker(!vast(m, 550, 230), 'aarde weg'); zeker(vast(m, 650, 230), 'steen aan de rand blijft'); zeker(!vast(m, 650, 205), 'steen in het midden weg'); }

// Figuren staan stil op de grond bij de start
{ const s = new Spel({ zaad: 5, modus: 'samen' }); for (let i = 0; i < 240; i++) s.stap();
  zeker(s.eenheden.every(e => !e.vliegt && !e.dood), 'iedereen staat bij de start');
  zeker(s.eenheden.length === 8, '8 figuren'); }

// Lopen kost budget en stopt
{ const s = new Spel({ zaad: 5, modus: 'computer' }); const e = s.actief(); const x0 = e.x;
  for (let i = 0; i < 600; i++) { s.loop(1, DT); s.stap(); }
  zeker(s.beurt.budget <= 0.01, 'budget op'); zeker(e.x - x0 > 50 || e.vliegt || e.x !== x0, 'figuur liep'); }

// Een vuurpot maakt een krater en raakt
{ const s = new Spel({ zaad: 8, modus: 'samen' }); const e = s.actief(); s.beurt.wapen = 'vuurpot';
  let ontploft = null; s.op('ontploffing', d => ontploft = d);
  s.vuur(Math.PI / 2 - 0.3 * e.kijk, 0.5); for (let i = 0; i < 1200 && !ontploft; i++) s.stap();
  zeker(ontploft, 'vuurpot ontploft'); }

// Kopen
{ const s = new Spel({ zaad: 8, modus: 'samen' }); const t = s.teams[s.beurt.team]; t.goud = 200;
  zeker(s.koop('katapult'), 'katapult kopen'); zeker(t.goud === 160, 'goud eraf'); zeker(!s.koop('katapult'), 'niet twee keer');
  zeker(s.beurt.wapen === 'katapult', 'katapult gekozen');
  zeker(s.koop('strijder', 'magier'), 'strijder kopen'); zeker(s.levend(s.beurt.team).length === 5, 'vijf figuren');
  const e = s.actief(); const mx = e.x + 120 * (e.team === 0 ? 1 : -1); zeker(s.koop('muur', { x: mx, y: oppervlak(s.m, mx) - 2 }), 'muur bouwen');
  zeker(!s.koop('muur', { x: e.x, y: e.y }), 'geen muur op een figuur'); }

// Regressie: strijder onder een dun randje (1 px) bleef eeuwig zweven
{ const s = new Spel({ zaad: 5, modus: 'computer' }); const e = s.actief(); const x = Math.round(e.x);
  for (let y = 0; y < 900; y++) for (let dx = -30; dx <= 30; dx++) s.m[y * 2000 + x + dx] = y < 300 ? 1 : 0;
  s.m[(300 + 9) * 2000 + x] = 1; e.y = 312; e.vliegt = true; e.vy = 0;
  for (let i = 0; i < 600; i++) s.stapEenheden(DT);
  zeker(!e.vliegt, 'strijder onder dun randje landt (y ' + e.y.toFixed(1) + ')'); }
// Opslaan en laden
{ const s = new Spel({ zaad: 11, modus: 'computer' }); for (let i = 0; i < 100; i++) s.stap();
  const b = JSON.parse(JSON.stringify(s.bewaar())); const s2 = new Spel({}, b);
  zeker(s2.eenheden.length === s.eenheden.length && s2.m.every((x, i) => x === s.m[i]), 'opslaan en laden'); }

// Computer tegen computer: een heel spel loopt goed af
for (const [zaad, niveau] of [[21, 3], [22, 2], [23, 1]]) {
  const s = new Spel({ zaad, modus: 'samen', moeilijk: niveau }); let beurten = 0, ms = 0, gekocht = 0;
  s.op('beurt', () => beurten++); s.op('goud', d => { if (d.d < 0) gekocht++; });
  let laatst = -1;
  for (let i = 0; i < 120 * 60 * 30 && s.winnaar === null; i++) {
    if (s.beurt && !s.beurt.actie && s.beurtNr !== laatst && s.eenheden.every(e => !e.vliegt) && s.schoten.length === 0) {
      laatst = s.beurtNr; const t0 = performance.now();
      let plan = kiesZet(s);
      if (plan.lopen) { s.kiesEenheid(plan.eenheid); const r = Math.sign(plan.lopen); for (let k = 0; k < 600 && s.beurt.budget > LOOP_BUDGET - Math.abs(plan.lopen); k++) { if (!s.loop(r, DT)) break; s.stap(); }
        for (let k = 0; k < 600 && s.actief().vliegt; k++) s.stap(); plan = kiesZet(s, { alleenEenheid: s.beurt.eenheid }); }
      ms = Math.max(ms, performance.now() - t0);
      s.kiesEenheid(plan.eenheid); for (const k of plan.koop) s.koop(k, k === 'strijder' ? 'schutter' : undefined);
      const a = plan.actie;
      if (a.soort === 'schot') { s.beurt.wapen = a.wapen; s.vuur(a.hoek, a.kracht); }
      else if (a.soort === 'slag') { s.actief().kijk = a.kijk; s.slaan(); }
      else if (a.soort === 'genees') { s.beurt.wapen = 'genezen'; s.genees(a.doel); }
      else s.overslaan();
    }
    s.stap();
  }
  if (s.winnaar === null) console.log('  vast:', JSON.stringify({ beurt: s.beurt, schoten: s.schoten.length, rust: s.rust, vliegt: s.eenheden.filter(e => e.vliegt).map(e => [e.id, e.x.toFixed(1), e.y.toFixed(1), e.vx.toFixed(1), e.vy.toFixed(1)]) }));
  zeker(s.winnaar !== null, `spel ${zaad} heeft een winnaar (beurten ${beurten})`);
  zeker(ms < 1500, `computer denkt niet te lang (${ms.toFixed(0)} ms)`);
  console.log(`  spel ${zaad} niveau ${niveau}: winnaar ${s.winnaar}, ${beurten} beurten, langste denktijd ${ms.toFixed(0)} ms, aankopen ${gekocht}, vlaggen ${s.teams.map(t => t.vlag)}, levend ${s.teams.map(t => s.levend(t.nr).length)}`);
}
console.log(`${ok} goed, ${fout} fout`); process.exit(fout ? 1 : 0);
