// Nederlands en Engels op de tv. De taal van de tv bepaalt het begin; wisselen kan in het menu en blijft bewaard.
import { WAPENS, TEAMS } from '../src/regels.js';
import { VERSIES } from '../src/versies.js';
const lees = () => { try { return localStorage.getItem('kortlontje-tv-taal'); } catch (e) { return null; } };
let nu = lees() || (/^nl/i.test(navigator.language || 'nl') ? 'nl' : 'en');
export const taal = () => nu;
const EN = {
  'Nieuwe versie · bijwerken': 'New version · update', Verder: 'Resume', 'Nieuw spel': 'New game', Makers: 'Credits', Menu: 'Menu', Revanche: 'Rematch', Gelijkspel: 'Draw', Sluiten: 'Close', Klaar: 'Done', 'Mijn team': 'My team', 'De overkant': 'Other side', 'Naam van het team': 'Team name',
  Muziek: 'Music', Geluiden: 'Sounds', Versie: 'Version', 'Niet meer tonen': "Don't show again", 'Wat is er nieuw': "What's new",
  'De buren': 'The neighbours', 'De familie': 'The family', 'De kinderen': 'The kids', ME: 'Riot cops',
  'Cobra 6': 'Cobra 6', 'Romeinse kaars': 'Roman candle', 'Driedubbele kaars': 'Triple candle', 'Vuurpijl uit de hand': 'Handheld rocket', Shell: 'Shell', Reuzenshell: 'Giant shell', Fontein: 'Fountain', Random: 'Random', 'Gillende keukenmeid': 'Screamer', Ratelband: 'Firecracker roll', 'Brandende kerstboom': 'Burning Christmas tree', Melkbus: 'Milk churn', Vuurwerktaart: 'Cake', Stinkbom: 'Stink bomb', Drone: 'Drone', Katapult: 'Slingshot', Waterballon: 'Water balloon', Eieren: 'Eggs', Superspuit: 'Super soaker', Traangas: 'Tear gas', Rubberkogels: 'Rubber bullets', Flitsgranaat: 'Flashbang', Waterkanon: 'Water cannon', Charge: 'Charge', Politiehelikopter: 'Police helicopter', 'Worst voor DAX': 'Sausage for DAX',
};
export const t = (s) => (nu === 'en' ? EN[s] || s : s);
const nl = new Map(); for (const o of [...Object.values(WAPENS), ...Object.values(TEAMS)]) if (o.naam) nl.set(o, o.naam);
const MUZIEK = '“Scheming Weasel (faster version)”, Kevin MacLeod (incompetech.com), CC BY 4.0';
export const makers = (h) => nu === 'en' ? `<h2>Credits</h2><p><b>Everything you see</b> was made from clay in Blender, just for this game: the neighbours, the family, the riot cops, DAX, the street, the fireworks and the controls.</p><p><b>Lettering:</b> Titan One, Bungee and Permanent Marker (Google Fonts, open licence).</p><p><b>Voices:</b> Bob's own recordings.</p><p><b>Music:</b> ${MUZIEK}.</p><p><b>Sound:</b> Freesound (CC0 and CC BY 4.0; names in the README) and Kenney (CC0).</p><p><b>Tech:</b> three.js (MIT).</p>` : h.replace('<p><b>Geluid:', `<p><b>Muziek:</b> ${MUZIEK}.</p>\n<p><b>Geluid:`);
// Engels: alleen de laatste versies, de oudere zijn nooit vertaald
const NIEUW = [['8.5.0', '31 December 2026', ['The field has been rebuilt from the air: behind the garden the car park, then grass, the playground and the path with the riot cops.', 'More height. You can stand on the porch roof, the house, the cars, the van and the climbing frame.', 'The fence in front of you is half as high. Throw over it and duck behind it.']], ['8.4.0', '31 December 2026', ['Whoever is knocked out grows angel wings and flutters up into the night.']], ['8.3.0', '31 December 2026', ['Fireworks now blast round, scorched holes in the fence, the hedge and the wall.', 'Loose things, like the barbecue, the car and the swing, get blown away.']]];
export const wijzigingen = (h) => nu === 'en' ? `<h2>${t('Wat is er nieuw')}</h2>` + NIEUW.map(([v, d, l]) => `<h3>${v} · ${d}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>`).join('') : h;
export function zetTaal(w) {
  if (w) { nu = w; try { localStorage.setItem('kortlontje-tv-taal', w); } catch (e) { /* alleen nu */ } }
  document.documentElement.lang = nu; document.title = nu === 'en' ? 'Short Fuse' : 'Kort Lontje'; document.body.classList.toggle('en', nu === 'en');
  for (const [o, n] of nl) o.naam = t(n);
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll('[data-ph]').forEach((e) => { e.placeholder = t(e.dataset.ph); });
  document.querySelectorAll('.ploeg').forEach((k) => { k.lastChild.textContent = TEAMS[k.dataset.team].naam; });
  const v = t('Versie') + ' ' + VERSIES[0].versie; for (const id of ['versieKnop', 'versieKnop2']) document.getElementById(id).textContent = v;
  document.getElementById('menuTaal').textContent = nu === 'en' ? 'Nederlands' : 'English';
}
