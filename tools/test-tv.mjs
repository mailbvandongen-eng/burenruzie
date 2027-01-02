// Rekent de snelle versie voor de tv (tv/steun.js) precies hetzelfde uit als src/bouw.js?  node tools/test-tv.mjs
import { Spel } from '../src/regels.js'; import { HB, losMat, MAT } from '../src/bouw.js'; import { kijkSteun, hap } from '../tv/steun.js'; import { W } from '../src/wereld.js';
let fout = 0, vielen = 0;
for (let z = 1; z <= 12; z++) {
  const maak = (snel) => { const s = new Spel({ zaad: z * 977, modus: 'samen' }), g = []; s.bouw.op = (n, d) => g.push([n, d]); let r = z * 7919; const rnd = () => (r = (r * 1103515245 + 12345) % 2147483648) / 2147483648; for (let i = 0; i < 26; i++) { const q = [rnd() * W, 150 + rnd() * 170, 14 + rnd() * 62]; if (snel) hap(s.bouw, HB, losMat, MAT, ...q, 200); else s.bouw.hap(...q); } return [s, g]; };
  const [a, ga] = maak(false), [b, gb] = maak(true); a.bouw.kijkSteun(); kijkSteun(b.bouw, HB, losMat);
  if (JSON.stringify(ga) !== JSON.stringify(gb) || Buffer.compare(Buffer.from(a.bouw.weg), Buffer.from(b.bouw.weg)) || Buffer.compare(Buffer.from(a.m), Buffer.from(b.m)) || JSON.stringify(a.bouw.el) !== JSON.stringify(b.bouw.el)) { fout++; console.log('FOUT: anders bij zaad', z); } for (const [n, d] of ga) if (n === 'valt') vielen += d.n;
}
console.log(fout ? 'FOUT' : 'goed', '12 velden met gaten, losse stukjes:', vielen); process.exit(fout ? 1 : 0);
