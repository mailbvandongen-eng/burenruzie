// Balans meten zonder beeld: potjes van een "gewone speler" tegen elk niveau, en wat de computer zoal doet.
// node tools/balans.mjs [potjes per niveau] [eerste zaad]
import { Spel, DT, WAPENS } from '../src/regels.js';
import { Computer, MENS } from '../src/ai.js';
import { rng } from '../src/wereld.js';
const N = +(process.argv[2] || 10), z0 = +(process.argv[3] || 500);
const G = (team, l) => ({ team, naam: '', leden: l.map(fig => ({ fig, naam: fig })) });
const LINKS = { buren: G('buren', ['b1', 'b2', 'b3', 'b4']), kleine: G('kleine', ['f07', 'f08', 'f09', 'f10']) };
export function potje(zaad, niveau, mens = MENS, links = zaad % 3 === 2 ? 'kleine' : 'buren') {
  const oud = Math.random; Math.random = rng(zaad * 7 + niveau);
  const s = new Spel({ zaad, modus: 'samen', moeilijk: niveau, gezinnen: [LINKS[links], G('me', ['m1', 'm2', 'm3', 'm4'])] }), cs = [new Computer(s, mens), new Computer(s)];
  const uit = { beurten: 0, wapens: {}, pak: 0, plons: 0, schade: [0, 0], raak: [0, 0], schoten: [0, 0], eigen: [0, 0], dek: 0, terug: 0, gelopen: 0, sprong: 0, vast: 0, denk: 0 };
  s.op('klaar', b => { uit.schoten[b.team]++; uit.schade[b.team] += b.schade || 0; uit.eigen[b.team] += b.eigen || 0; if (b.schade > 10) uit.raak[b.team]++; });
  s.op('sprong', e => { if (e.team) uit.sprong++; });
  s.op('klaar', b => { if (!b.team) return; const e = s.eenheden.find(u => u.id === b.eenheid); if (e && !e.dood) { uit.terug++; if (s.dekking(e)) uit.dek++; } });
  s.op('gepakt', () => uit.pak++); s.op('dood', ({ eenheid }) => { if (eenheid.verdronken) uit.plons++; });
  let t = 0, bezig = false, x0 = 0;
  for (let i = 0; i < 120 * 60 * 40 && s.winnaar === null; i++) {
    const b = s.beurt, c = cs[b.team];
    if (b.fase === 'wacht') { s.begin(); uit.beurten++; x0 = s.actief().x; const q = performance.now(); c.bedenk(); uit.denk = Math.max(uit.denk, performance.now() - q); t = 0; bezig = false; }
    if (s.inActie()) { t += DT; if (s.daxKan() && t > 0.5 && Math.random() < 0.01) { s.laatDax(); uit.dax = (uit.dax || 0) + 1; } const r = c.lopen(DT); if (r) s.loop(r, DT); else if (!s.actief().vliegt) {
      if (b.team && !b.schoten && Math.abs(s.actief().x - x0) > 15) uit.gelopen++;
      const z = c.mik(); s.kiesWapen(z.k); if (!b.schoten) uit.wapens[z.k] = (uit.wapens[z.k] || 0) + 1;
      if (z.doel) s.zetDoel(z.doel.x, z.doel.y); if (z.lont) s.zetLont(z.lont);
      if (!s.vuur(WAPENS[z.k].soort === 'doel' ? z.doel || {} : z)) { s.kiesWapen(s.arsenaal(b.team)[0]); s.vuur({ hoek: b.team ? 2 : 1, kracht: 0.6 }); } } if (t > 40 && !uit.vast++) console.log('  VAST', zaad, niveau, JSON.stringify({ e: s.actief(), plan: c.plan, wapen: b.wapen, schoten: b.schoten })); }
    if (s.beurt.fase === 'terug') { if (!bezig) { bezig = true; c.terugtrekken(); } const r = c.lopen(DT); if (r) s.loop(r, DT); }
    s.stap();
  }
  uit.links = links; uit.heel = s.bouw.el.filter(d => d.soort === 'schutting' && d.staat === 'vast').length; uit.hek = s.bouw.el.filter(d => d.soort === 'tuinhek' && !d.team).map(d => d.staat === 'vast').filter(Boolean).length; Math.random = oud; uit.winnaar = s.winnaar; uit.over = s.teams.map(t => s.levend(t.nr).length); return uit;
}
if (process.argv[1].endsWith('balans.mjs')) for (const niveau of process.argv[4] ? [+process.argv[4]] : [1, 2, 3]) {
  const t0 = performance.now(), l = Array.from({ length: N }, (_, i) => potje(z0 + i, niveau)), som = f => l.reduce((a, p) => a + f(p), 0), w = {};
  for (const p of l) for (const k in p.wapens) w[k] = (w[k] || 0) + p.wapens[k];
  const sch = som(p => p.schoten[1]);
  console.log(`niveau ${niveau}: speler wint ${som(p => p.winnaar === 0)}/${N}, beurten gem ${(som(p => p.beurten) / N).toFixed(1)} (${Math.min(...l.map(p => p.beurten))}-${Math.max(...l.map(p => p.beurten))}), schade per beurt speler ${(som(p => p.schade[0]) / som(p => p.schoten[0])).toFixed(1)} computer ${(som(p => p.schade[1]) / sch).toFixed(1)}, raak ${(100 * som(p => p.raak[1]) / sch).toFixed(0)}%, eigen schade ${(som(p => p.eigen[1]) / sch).toFixed(1)}, loopt ${(100 * som(p => p.gelopen) / sch).toFixed(0)}%, sprongen ${som(p => p.sprong)}, eindigt in dekking ${(100 * som(p => p.dek) / Math.max(1, som(p => p.terug))).toFixed(0)}%; schutting weg in ${som(p => !p.heel)}, kinderen winnen ${som(p => p.links === 'kleine' && p.winnaar === 0)}/${som(p => p.links === 'kleine')}, gepakt ${som(p => p.pak)}, verdronken ${som(p => p.plons)}, vast ${som(p => p.vast)}, denktijd max ${Math.max(...l.map(p => p.denk)).toFixed(0)} ms, ${((performance.now() - t0) / 1000).toFixed(0)} s`);
  console.log('   ', Object.entries(w).sort((a, b) => b[1] - a[1]).map(a => a.join(' ')).join(', '));
}
