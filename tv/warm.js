// Tijdens het laden alvast een paar klappen uitrekenen: de eerste keren zijn in deze browser tientallen keren trager.
import { Spel, DT } from '../src/regels.js';
const even = () => new Promise((g) => setTimeout(g, 0));
export async function warm(beeld) {
  const s = new Spel({ zaad: 7, modus: 'samen' }); beeld.warm(s); await even(); s.begin(); const e = s.actief();
  for (let i = 0; i < 6; i++) { s.bouw.hap(150 + i * 150, 190, 26); s.bouw.kijkSteun(); await even(); }
  s.kiesWapen('cobra'); s.vuur({ hoek: e.kijk > 0 ? 0.9 : 2.2, kracht: 0.5 }); for (let i = 0; i < 700; i++) { s.stap(DT); if (i % 120 === 0) await even(); } for (let i = 0; i < 4; i++) beeld.warm(s);
}
