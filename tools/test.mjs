// Tests voor de spelregels en de computerspeler (zonder browser): node tools/test.mjs
import { Spel, WAPENS, DT, BEURT_TIJD, MAX_VOORRAAD } from '../src/regels.js';
import { W, H, WATER, maakVeld, vast, graaf, inpakken, uitpakken, oppervlak } from '../src/wereld.js';
import { Computer } from '../src/ai.js';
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
{ const v = maakVeld(9); const m2 = uitpakken(inpakken(v.m)); zeker(m2.every((x, i) => x === v.m[i]), 'inpakken en uitpakken gelijk'); }
{ const m = new Uint8Array(W * H); m.fill(1, 0, W * 300); for (let x = 600; x < 700; x++) for (let y = 0; y < 300; y++) m[y * W + x] = 2;
  graaf(m, 550, 200, 40); graaf(m, 650, 200, 40); zeker(!vast(m, 550, 230), 'aarde weg'); zeker(vast(m, 650, 230), 'steen aan de rand blijft'); zeker(!vast(m, 650, 205), 'steen in het midden weg'); }

// Start
{ const s = new Spel({ zaad: 5, modus: 'samen' }); for (let i = 0; i < 240; i++) s.stap();
  zeker(s.eenheden.every(e => !e.vliegt && !e.dood), 'iedereen staat bij de start');
  zeker(s.eenheden.length === 8, '8 figuren'); zeker(s.beurt.fase === 'kies', 'beurt begint in het kamp');
  zeker(!s.loop(1, DT), 'in het kamp nog niet lopen'); }

// Actie: lopen, tijd loopt af, beurt gaat over
{ const s = new Spel({ zaad: 5, modus: 'computer' }); s.begin(); const e = s.actief(); const x0 = e.x;
  for (let i = 0; i < 120; i++) { s.loop(1, DT); s.stap(); }
  zeker(Math.abs(e.x - x0) > 30 || e.vliegt, 'strijder loopt in de actie');
  for (let i = 0; i < 120 * (BEURT_TIJD + 5); i++) s.stap();
  zeker(s.beurt.team === 1 && s.beurt.fase === 'kies', 'na de tijd is de ander aan de beurt'); }

// Wachttijd en munitie
{ const s = new Spel({ zaad: 8, modus: 'samen' }); const e = s.levend(s.beurt.team).find(x => x.soort === 'schutter'); s.begin(e.id);
  zeker(s.vuur(1, 0.5), 'eerste pijl'); zeker(!s.vuur(1, 0.5), 'meteen nog een: nee (wachttijd)');
  for (let i = 0; i < 120; i++) s.stap(); zeker(s.vuur(1, 0.5), 'na de wachttijd wel');
  let n = 2; for (let k = 0; k < 10; k++) { for (let i = 0; i < 120; i++) s.stap(); if (s.vuur(1, 0.5)) n++; }
  zeker(n === WAPENS.kruisboog.munitie, `munitie op na ${WAPENS.kruisboog.munitie} pijlen (${n})`); }

// Vuurpot ontploft
{ const s = new Spel({ zaad: 8, modus: 'samen' }); const e = s.levend(s.beurt.team).find(x => x.soort === 'barbaar'); s.begin(e.id);
  let ontploft = null; s.op('ontploffing', d => ontploft = d);
  s.vuur(Math.PI / 2 - 0.3 * e.kijk, 0.5); for (let i = 0; i < 1200 && !ontploft; i++) s.stap();
  zeker(ontploft, 'vuurpot ontploft'); }

// Kopen in het kamp, gebruiken in de actie
{ const s = new Spel({ zaad: 8, modus: 'samen' }); const t = s.teams[s.beurt.team]; t.goud = 300;
  zeker(s.koop('katapult'), 'katapult kopen'); zeker(t.goud === 260 && t.voorraad.katapult === 1, 'goud eraf, in voorraad');
  zeker(s.koop('muur'), 'muur kopen'); zeker(s.koop('strijder', 'magier'), 'strijder kopen'); zeker(!s.koop('strijder', 'magier'), 'maar één strijder per beurt');
  zeker(s.levend(s.beurt.team).length === 5, 'vijf figuren');
  s.koop('muur'); zeker(!s.koop('muur'), `niet meer dan ${MAX_VOORRAAD} muren`);
  s.begin(); zeker(!s.koop('blijde'), 'in de actie niet kopen');
  zeker(s.bouwMuur(), 'muur bouwen voor de strijder'); zeker(t.voorraad.muur === 1, 'muur uit de voorraad');
  zeker(s.vuur(1.0, 0.6, 'katapult'), 'katapult afvuren'); zeker(t.voorraad.katapult === 0, 'katapult op'); }

// Verdedigers: ridder slaat terug, torens schieten
{ const s = new Spel({ zaad: 12, modus: 'samen' }); const b = s.beurt.team;
  const a = s.levend(b).find(x => x.soort === 'schutter'), d = s.levend(1 - b).find(x => x.soort === 'ridder');
  s.begin(a.id); a.x = d.x - 20; a.y = d.y; let slag = 0; s.op('slag', x => { if (x.eenheid === d) slag++; });
  for (let i = 0; i < 60; i++) s.stap(); zeker(slag > 0, 'ridder slaat terug als je te dichtbij komt'); }
{ const s = new Spel({ zaad: 12, modus: 'samen' }); const b = s.beurt.team; const a = s.levend(b)[1]; s.begin(a.id);
  const tw = s.teams[1 - b].kamp.toren; a.x = tw.x + (b === 0 ? -150 : 150); let y = 0; for (let yy = 899; yy > 0; yy--) if (s.m[yy * 2000 + Math.round(a.x)]) { y = yy + 1; break; } a.y = y;
  let schot = 0; s.op('torenschot', () => schot++); for (let i = 0; i < 300; i++) s.stap(); zeker(schot > 0, 'toren schiet op een vijand dichtbij'); }

// Regressie: strijder onder een dun randje (1 px) bleef eeuwig zweven
{ const s = new Spel({ zaad: 5, modus: 'computer' }); const e = s.actief(); const x = Math.round(e.x);
  for (let y = 0; y < 900; y++) for (let dx = -30; dx <= 30; dx++) s.m[y * 2000 + x + dx] = y < 300 ? 1 : 0;
  s.m[(300 + 9) * 2000 + x] = 1; e.y = 312; e.vliegt = true; e.vy = 0;
  for (let i = 0; i < 600; i++) s.stapEenheden(DT);
  zeker(!e.vliegt, 'strijder onder dun randje landt (y ' + e.y.toFixed(1) + ')'); }

// Opslaan en laden (midden in de actie: hervat in het kamp)
{ const s = new Spel({ zaad: 11, modus: 'computer' }); s.begin(); for (let i = 0; i < 100; i++) s.stap();
  const b = JSON.parse(JSON.stringify(s.bewaar())); const s2 = new Spel({}, b);
  zeker(s2.eenheden.length === s.eenheden.length && s2.m.every((x, i) => x === s.m[i]), 'opslaan en laden');
  zeker(s2.beurt.fase === 'kies', 'hervatten begint in het kamp'); }

// Regressie: een bewaard spel uit 1.0.0 (geen voorraad, beurt zonder fase) gaat gewoon verder
{ const s = new Spel({ zaad: 13, modus: 'computer' }); const oud = JSON.parse(JSON.stringify(s.bewaar()));
  for (const t of oud.teams) delete t.voorraad; oud.beurt = { team: 0, eenheid: oud.eenheden[0].id, budget: 230, actie: false, wapen: 'zwaard', gekocht: {}, klaar: false };
  const s2 = new Spel({}, oud); s2.teams[0].goud = 100;
  zeker(s2.beurt.fase === 'kies' && s2.koop('muur') && s2.begin(), 'spel uit 1.0.0 gaat verder'); }

// Computer tegen computer: hele potjes
export function speelPot(zaad, niveau, maxMin = 40) {
  const s = new Spel({ zaad, modus: 'samen', moeilijk: niveau }); const c = new Computer(s);
  let ms = 0, beurten = 0, schoten = 0; s.op('beurt', () => beurten++); s.op('schot', () => schoten++);
  for (let i = 0; i < 120 * 60 * maxMin && s.winnaar === null; i++) {
    if (s.beurt.fase === 'kies' && s.rust <= 0) { c.denk = 0; s.begin(c.kamp()); }
    let r = { lopen: 0 };
    if (s.inActie()) { const t0 = performance.now(); r = c.stap(DT); ms = Math.max(ms, performance.now() - t0); }
    if (r.lopen) s.loop(r.lopen, DT);
    s.stap();
  }
  return { s, ms, beurten, schoten };
}
for (const [zaad, niveau] of [[21, 3], [22, 2], [23, 1]]) {
  const { s, ms, beurten, schoten } = speelPot(zaad, niveau);
  zeker(s.winnaar !== null, `spel ${zaad} heeft een winnaar (beurten ${beurten})`);
  zeker(ms < 400, `computer hapert niet (${ms.toFixed(0)} ms)`);
  console.log(`  spel ${zaad} niveau ${niveau}: winnaar ${s.winnaar}, ${beurten} beurten (${(beurten * BEURT_TIJD / 60).toFixed(1)} min actie), ${schoten} schoten, langste denkstap ${ms.toFixed(0)} ms, vlaggen ${s.teams.map(t => t.vlag)}, levend ${s.teams.map(t => s.levend(t.nr).length)}`);
}
console.log(`${ok} goed, ${fout} fout`); process.exit(fout ? 1 : 0);
