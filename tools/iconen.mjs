// Bundelt iconen van game-icons.net (CC BY 3.0) naar src/iconen.js
import fs from 'fs';
const R = '/root/tools/homo-assets/dl-gameicons/repo/';
const KEUZE = { kruisboog: 'carl-olsen/crossbow', vuurpot: 'lorc/fire-bomb', katapult: 'heavenly-dog/catapult', blijde: 'delapouite/trebuchet',
  muur: 'delapouite/stone-wall', genezen: 'zeromancer/heart-plus', zwaard: 'lorc/broadsword', goud: 'delapouite/two-coins', wachten: 'lorc/hourglass',
  kasteel: 'delapouite/castle', vlag: 'lorc/flying-flag', springen: 'delapouite/jump-across', toverbol: 'lorc/magic-swirl', schild: 'willdabeast/round-shield',
  wind: 'lorc/wind-slap', menu: 'delapouite/hamburger-menu', volgende: 'delapouite/player-next', geluid: 'delapouite/sound-on', stil: 'delapouite/sound-off',
  strijder: 'delapouite/team-upgrade', terug: 'lorc/return-arrow', sluiten: 'sbed/cancel', zwaarden: 'lorc/crossed-swords', banier: 'delapouite/knight-banner' };
const uit = {};
for (const [k, f] of Object.entries(KEUZE)) {
  const s = fs.readFileSync(R + f + '.svg', 'utf8');
  uit[k] = [...s.matchAll(/<path[^>]*d="([^"]+)"/g)].map(m => m[1]).filter(d => d !== 'M0 0h512v512H0z').join(' ');
}
fs.writeFileSync(new URL('../src/iconen.js', import.meta.url), '// Iconen: game-icons.net (CC BY 3.0), makers in README. Gemaakt met tools/iconen.mjs\nexport const ICONEN = ' + JSON.stringify(uit) + ';\n' +
  'export const icoon = (naam, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 512 512" aria-hidden="true"><path d="${ICONEN[naam]}"/></svg>`;\n');
console.log(Object.keys(uit).length, 'iconen');
