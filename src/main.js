// Kort Lontje (tot 8.0 Burenruzie): begin, beurten, besturing (zoals een klassiek artilleriespel), computer, herhaling, opslaan, updates.
import { Spel, WAPENS, ARSENAAL, TEAMS, DT, BEURT_TIJD, LIJF } from './regels.js';
import { W, H } from './wereld.js';
import { Computer, NIVEAU } from './ai.js';
import { Beeld, KLEUR_CSS } from './beeld.js';
import { Geluid } from './geluid.js';
import { icoon } from './iconen.js';
import { VERSIE, VERSIES } from './versies.js';
import { initGamepad, PAD } from './gamepad.js';
import { GezinVenster, FIGUREN, leesGezin, standaardGezin, portret, schoneNaam, plakNamen } from './gezin.js';
import { Online } from './online.js';

const $ = (id) => document.getElementById(id);
const vang = (el, id) => { try { el.setPointerCapture(id); } catch { } };
const wacht = (ms) => new Promise(ok => setTimeout(ok, ms));
const OPSLAG = 'burenruzie-spel';
const beeld = new Beeld($('spel')), geluid = new Geluid();
let spel = null, opties = null, demo = true, computer = null;
// zoom: één niveau dat de speler kiest (knijpen, wieltje) en dat blijft, per stand van de telefoon bewaard
const zoomSleutel = () => 'burenruzie-zoom9-' + (beeld.b < beeld.h ? 'staand' : 'liggend');
const zoomNiveau = () => stand.zoom ?? beeld.standaardZicht;
const zichtHoogte = () => beeld.cam.zicht / beeld.aspect; // hoeveel wereld er in de hoogte in beeld is
const maxZoom = () => beeld.b < beeld.h ? 760 : W; // nooit verder dan het veld breed is
function zetZoom(z) { stand.zoom = Math.max(260, Math.min(maxZoom(), z)); beeld.cam.doelZicht = stand.zoom; try { localStorage.setItem(zoomSleutel(), String(Math.round(stand.zoom))); } catch { } }
const bewaardeZoom = (sl) => { const z = +localStorage.getItem(sl); return z ? Math.max(260, Math.min(maxZoom(), z)) : null; };
const stand = { zoom: bewaardeZoom(zoomSleutel()), richtHoek: 0.5, kracht: 0, laden: false, laadStart: 0, vrij: false, vrijTot: 0, tijdSchaal: 1, herhaling: null, kijkNaar: null, aiLopen: false, muis: null };
// online: main.js levert wat er met het spel gebeurt, online.js de verbinding en de wachtkamer
const online = new Online({ nieuwSpel: () => beurtInfo(new Spel({ modus: 'online', moeilijk: 2, gezinnen: online.gezinnen() })), opStaat: (staat) => { stand.nieuweStaat = { staat, sinds: performance.now() }; }, opLive: (d) => opLive(d), opEinde: (d) => opEinde(d), opSpelers: () => { toonNamen(); werkStandBij(); }, gezin: (klaar) => gezinVenster.open(true, klaar), weg: () => { $('einde').classList.add('verborgen'); toonNamen(); naarBegin(); } });
const aiAan = (team) => online.aan ? online.over && online.mijnBeurt() : !!spel.teams[team]?.ai; // online valt de computer in als iemand weg is
window.__burenruzie = window.__beleg = { get spel() { return spel; }, beeld, stand, geluid, online };
beeld.opMaat = () => { stand.zoom = bewaardeZoom(zoomSleutel()); };
addEventListener('resize', beeld.opMaat);

$('menuKnop').innerHTML = icoon('menu');
const PIJL = (r) => `<svg viewBox="0 0 24 24"><path d="${r < 0 ? 'M15 4 7 12l8 8z' : 'M9 4l8 8-8 8z'}"/></svg>`;
$('kLinks').innerHTML = PIJL(-1); $('kRechts').innerHTML = PIJL(1);
$('kSpring').innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 4 4 13h5v7h6v-7h5z"/></svg>';
$('kVuur').innerHTML = '<span class="laad"></span><i class="vorig"></i><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11"/><path d="M20 3v9M20 28v9M3 20h9M28 20h9"/></svg>';
$('versieKnop').textContent = $('versieKnop2').textContent = 'Versie ' + VERSIE;
const PLAATJE = Object.fromEntries(Object.keys(WAPENS).filter(k => WAPENS[k].beeld).map(k => [k, `./assets/klei/${WAPENS[k].beeld}.webp`]));

// ---------- laden ----------
(async () => {
  await beeld.laad(p => $('laden').firstElementChild.style.width = Math.round(p * 100) + '%');
  await startDemo(); requestAnimationFrame(lus);
  $('laden').classList.add('verborgen'); $('beginKnoppen').classList.remove('verborgen');
  toonVerder(); if (online.uitLink) { online.open(online.uitLink); if (localStorage.getItem('burenruzie-potje') === online.uitLink) online.naamKlaar(); } else toonWijzigingenNaUpdate();
})();
function toonVerder() { let ok = false; try { const b = JSON.parse(localStorage.getItem(OPSLAG)); ok = b?.versie === 13; if (!ok) localStorage.removeItem(OPSLAG); } catch { localStorage.removeItem(OPSLAG); } $('verder').classList.toggle('verborgen', !ok); }
async function startDemo() {
  const s = new Spel({ zaad: 20261220, modus: 'samen', gezinnen: [leesGezin(0), leesGezin(1)] }); await beeld.laadFiguren(s.eenheden.map(e => e.fig)); demo = true; computer = null; spel = s; spel.rust = 1e9;
  beeld.koppel(spel); beeld.cam.doelZicht = beeld.standaardZicht * 1.4;
  for (const id of ['boven', 'loopKnoppen', 'vuurKnoppen', 'wapenPaneel', 'doorgeven', 'film']) $(id).classList.add('verborgen');
}
async function begin(o, bewaard = null) {
  geluid.start(); stand.laadt = true;
  try { const s = bewaard ? new Spel({}, bewaard) : new Spel(o); await beeld.laadFiguren(s.eenheden.map(e => e.fig)); spel = s; } catch { stand.laadt = false; if (!online.aan) { localStorage.removeItem(OPSLAG); toonVerder(); } return; }
  stand.laadt = false;
  opties = { modus: spel.modus, moeilijk: spel.moeilijk }; demo = false; computer = new Computer(spel);
  Object.assign(stand, { laden: false, kracht: 0, herhaling: null, tijdSchaal: 1, aiLopen: false, vrij: false, aiRicht: null, live: null, aiTerug: false, inslagTot: 0, traagSinds: 0, vorigeSom: null });
  if (online.aan) koppelOnline();
  spel.voorAfronden = voorAfronden; beeld.koppel(spel); koppelGebeurtenissen();
  ['begin', 'menu', 'einde'].forEach(id => $(id).classList.add('verborgen')); $('boven').classList.remove('verborgen');
  toonNamen(); beurtBegonnen({ team: spel.beurt.team, geladen: true });
}

// ---------- online ----------
function beurtInfo(s) { const b = s.beurt; return { staat: JSON.stringify(s.bewaar()), team: b.team, j: Math.max(0, s.eenheden.filter(e => e.team === b.team).findIndex(e => e.id === b.eenheid)) }; }
const getal = (v, min, max, anders = 0) => typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : anders;
const rond = (v) => Math.round(v * 100) / 100;
function laadOnline() { // de stand aan het begin van een beurt: voor iedereen gelijk
  const { staat } = stand.nieuweStaat; stand.nieuweStaat = null; let b; try { b = JSON.parse(staat); } catch { return; }
  for (const t of b.teams || []) for (const k in t.munitie) t.munitie[k] = Math.round(getal(t.munitie[k], 0, 99)); // komt van een andere telefoon
  if (b.beurt) { const ars = ARSENAAL[b.teams?.[b.beurt.team]?.soort] || []; if (!ars.includes(b.beurt.wapen)) b.beurt.wapen = ars[0]; b.beurt.lont = getal(b.beurt.lont, 1, 5, 3); }
  for (const e of b.eenheden || []) { e.naam = schoneNaam(e.naam) || 'Buur'; if (!FIGUREN.includes(e.fig)) e.fig = FIGUREN[0]; } for (const t of b.teams || []) t.naam = schoneNaam(t.naam, 28);
  begin(null, b);
}
function koppelOnline() {
  const s = spel; s.volger = !online.mijnBeurt();
  toonNamen(); if (s.volger) return;
  const plek = () => { const e = s.actief(); return { x: rond(e.x), y: rond(e.y), kijk: e.kijk }; }, vuur = s.vuur.bind(s), bom = s.bomLos.bind(s);
  s.vuur = (arg = {}) => { const b = s.beurt, v = { k: 'vuur', ...plek(), w: b.wapen, l: b.lont, d: b.doel, arg }; const r = vuur(arg); if (r) online.live(v); return r; };
  const dax = s.laatDax.bind(s); s.laatDax = () => { const v = { k: 'dax', ...plek() }, r = dax(); if (r) online.live(v); return r; };
  s.bomLos = () => { const v = s.vliegers.find(v => v.soort === 'drone'), r = bom(); if (r) online.live({ k: 'bom', hx: rond(v.x), hy: rond(v.y) }); return r; };
}
function toonNamen() {
  document.body.classList.toggle('online', online.aan);
  [0, 1].forEach(t => { $('team' + t).querySelector('.teamNaam').textContent = !demo && spel ? naamVanTeam(t) : ''; });
}
let liveKlok = 0;
function stuurLive(nu, liep) { // zo'n 12 keer per seconde: waar ik ben en hoe ik richt
  if (!online.aan || demo || !spel || spel.volger || nu - liveKlok < 80) return; const b = spel.beurt, e = spel.actief(); if (!e || !['actie', 'rijden', 'terug', 'straal'].includes(b.fase)) return; liveKlok = nu;
  const h = spel.vliegers.find(v => v.soort === 'drone'), r = stand.aiRicht || { hoek: wereldHoek(), kracht: stand.laden ? stand.kracht : 0 };
  online.live({ k: 'p', f: b.fase, tijd: rond(b.tijd), n: rond(b.terug), x: rond(e.x), y: rond(e.y), vx: rond(e.vx), vy: rond(e.vy), v: e.vliegt ? 1 : 0, kijk: e.kijk, s: liep ? 1 : 0, r: rond(r.hoek), kr: rond(r.kracht), w: b.wapen, l: b.lont, d: b.doel, ...(h ? { hx: rond(h.x), hy: rond(h.y), hvx: rond(h.vx), hvy: rond(h.vy), hk: h.kijk } : {}) });
}
function zetPlek(e, d) { e.x = getal(d.x, 2, W - 2, e.x); e.y = getal(d.y, -50, H, e.y); e.kijk = d.kijk < 0 ? -1 : 1; }
function zetKeuze(b, d) {
  const w = spel.arsenaal(b.team).includes(d.w) ? d.w : b.wapen, l = Math.round(getal(d.l, 1, 5, 3)), anders = w !== b.wapen || l !== b.lont; b.wapen = w; b.lont = l;
  b.doel = d.d && typeof d.d === 'object' ? { x: getal(d.d.x, 0, W), y: getal(d.d.y, 0, H) } : null; if (anders) werkHudBij();
}
function opLive(d) { // een ander is aan de beurt
  if (!spel || demo || !spel.volger || stand.nieuweStaat || stand.laadt || spel.winnaar !== null) return; const e = spel.actief(), b = spel.beurt; if (!e) return;
  if (b.fase === 'wacht') spel.begin();
  if (d.k === 'p') {
    zetKeuze(b, d); b.tijd = getal(d.tijd, 0, 60, b.tijd); b.terug = getal(d.n, 0, 5); if (['actie', 'rijden', 'terug', 'straal'].includes(d.f) && (d.f !== 'straal' || b.straal)) b.fase = d.f; if (b.straal) b.straal.hoek = getal(d.r, -10, 10);
    stand.aiRicht = { hoek: getal(d.r, -10, 10), kracht: getal(d.kr, 0, 1) }; stand.live = { x: getal(d.x, 2, W - 2, e.x), y: getal(d.y, -50, H, e.y), loopt: !!d.s };
    if (d.v || Math.hypot(e.x - stand.live.x, e.y - stand.live.y) > 40) zetPlek(e, d); e.kijk = d.kijk < 0 ? -1 : 1; e.vliegt = !!d.v; e.vx = getal(d.vx, -1500, 1500); e.vy = getal(d.vy, -1500, 1500);
    const h = spel.vliegers.find(v => v.soort === 'drone'); if (h && d.hx !== undefined) { h.x = getal(d.hx, 0, W, h.x); h.y = getal(d.hy, 0, H, h.y); h.vx = getal(d.hvx, -900, 900); h.vy = getal(d.hvy, -900, 900); h.kijk = d.hk < 0 ? -1 : 1; }
  } else if (d.k === 'vuur') {
    zetKeuze(b, d); zetPlek(e, d); e.vliegt = false; e.vx = e.vy = 0; stand.live = null; stand.aiRicht = null; b.fase = 'actie';
    const a = d.arg || {}, arg = {}; for (const k of ['hoek', 'kracht', 'x', 'y']) if (typeof a[k] === 'number') arg[k] = getal(a[k], -5000, 5000); spel.vuur(arg);
  } else if (d.k === 'dax') { zetPlek(e, d); spel.laatDax();
  } else if (d.k === 'bom') { const h = spel.vliegers.find(v => v.soort === 'drone'); if (h) { h.x = getal(d.hx, 0, W, h.x); h.y = getal(d.hy, 0, H, h.y); spel.bomLos(); } }
}
function opEinde(d) {
  if (!spel || demo) return; let b; try { b = JSON.parse(d.staat); } catch { return; }
  for (const k of b.eenheden || []) { const e = spel.eenheden.find(u => u.id === k.id); if (e) { e.hp = getal(k.hp, 0, 100); if (k.dood) spel.sterf(e); } }
  spel.volger = true; spel.winnaar = getal(d.winnaar, -1, 1, -1); spel.zend('einde', { winnaar: spel.winnaar });
}

// ---------- stemmen van de gezinnen (eigen opnames van Bob) ----------
const STEM = {
  start: ['hello', 'yessir', 'orders', 'comeonthen', 'watchthis'], au: ['ow1', 'ow2', 'ow3', 'ouch', 'ooff1'], auKlein: ['ooff2', 'ooff3', 'ow2'],
  dood: ['byebye', 'ohdear', 'fatality'], raak: ['brilliant', 'amazing', 'excellent', 'perfect'], mis: ['missed', 'bummer', 'boring', 'uhoh'],
  eigen: ['oops', 'stupid'], wraak: ['justyouwait', 'illgetyou', 'youllregretthat', 'revenge', 'whatthe'], pesten: ['goaway', 'leavemealone'],
  lucht: ['incoming', 'takecover'], sprong: ['jump1', 'jump2'],
};
const VROUW = new Set(['b1', 'b2', 'f02', 'f05', 'f06', 'f07', 'f08', 'f09', 'm4']), KIND = new Set(['f08', 'f10', 'f11']);
const stemToon = (e) => (VROUW.has(e?.fig) ? 1.17 : 0.97) * (KIND.has(e?.fig) ? 1.28 : 1);
function zeg(namen, e, opties = {}) { if (!spel || demo || stand.herhaling?.bezig) return; geluid.stem(namen, { toon: stemToon(e), ...(e ? { x: e.x, camX: beeld.cam.x } : {}), ...opties }); }
const iemandVan = (team) => { const l = spel.levend(team); return l[Math.floor(Math.random() * l.length)]; };

// ---------- gebeurtenissen ----------
function koppelGebeurtenissen() {
  const s = spel, waar = (x) => ({ x, camX: beeld.cam.x });
  s.op('beurt', beurtBegonnen);
  s.op('start', ({ eenheid }) => { werkHudBij(); geluid.speel('doek', { volume: 0.4 }); if (Math.random() < 0.7) zeg(STEM.start, eenheid); });
  s.op('wapen', () => { werkHudBij(); stand.laden = false; stand.kracht = 0; geluid.speel('klik', { volume: 0.5 }); });
  s.op('lont', () => werkHudBij());
  s.op('doel', () => geluid.speel('klik', { volume: 0.6 }));
  s.op('tijdOp', () => { stand.laden = false; beeld.verbergRichten(); werkHudBij(); });
  s.op('terug', () => werkHudBij());
  s.op('schot', ({ eenheid, wapen }) => {
    if (!stand.herhaling?.bezig) { stand.stapTel = 0; stand.inslagStap = null; stand.knal = null; } stand.inslagTot = 0;
    const w = WAPENS[wapen]; if (['cobra', 'flits'].includes(wapen)) zeg('grenade', eenheid); else if (wapen === 'reus') zeg('runaway', eenheid, { belangrijk: true });
    else if (w.soort === 'doel') setTimeout(() => zeg(STEM.lucht, iemandVan(1 - eenheid.team)), 900); else if (Math.random() < 0.4) zeg('fire', eenheid);
    stand.vrij = false; stand.kijkNaar = null; werkHudBij();
    if (!stand.herhaling?.bezig) stand.gespeeldOp = performance.now();
    geluid.speel({ rubber: 'knal', traangas: 'plof', waterkanon: 'sirene', politieheli: 'heli', drone: 'drone', superspuit: 'straal', katapult: 'schiettuig', worst: 'klik', cobra: 'sis', reus: 'sis', vuurpijl: 'sis' }[wapen] || 'doek', { volume: 0.8, toon: wapen === 'rubber' ? 1.6 : 1, ...waar(eenheid.x) }); if (wapen === 'charge') zeg('comeonthen', eenheid, { belangrijk: true });
    if (wapen === 'vuurpijl') { geluid.speel('vlam', { volume: 1, toon: 1.5 }); geluid.speel('giert', { volume: 1, toon: 1.1, ...waar(eenheid.x) }); beeld.woef(eenheid); } // woef: vuurstaart, en dan gillen
    if (w.jet) setTimeout(() => geluid.speel('straal', { volume: 1 }), 600);
  });
  s.op('salvo', ({ eenheid, k }) => { geluid.speel(k === 'ei' ? 'doek' : 'kurk', { volume: 0.7, toon: 1.2 + Math.random() * 0.2, ...waar(eenheid.x) }); if (k !== 'ei') beeld.gloed.zet({ x: eenheid.x + 24 * eenheid.kijk, y: eenheid.y + 28, vx: 0, vy: 0, maat: 40, krimp: true, duur: 0.12, r: 1, g: 0.7, b: 0.3 }); });
  s.op('random', ({ eenheid, k }) => { beeld.toonGepakt(eenheid, k); if (k === 'keukenmeid') { geluid.speel('giert', { volume: 1, toon: 1.25, ...waar(eenheid.x) }); setTimeout(() => geluid.speel('giert', { volume: 0.8, toon: 1.5 }), 900); } else geluid.speel('klik', { volume: 0.8 }); });
  s.op('ding', o => geluid.speel(o.soort === 'fontein' ? 'sis' : 'ratel', { volume: 0.9, ...waar(o.x) }));
  s.op('dax', ({ eenheid }) => { geluid.speel('blaf', { volume: 1, ...waar(eenheid.x) }); werkHudBij(); }); s.op('uitgerend', d => { if (d.soort === 'dax') geluid.speel(d.eenheid ? 'grom' : 'blaf', { volume: 0.9, ...waar(d.x) }); else geluid.speel('plof', { ...waar(d.x) }); if (d.eenheid) { stand.kijkNaar = { x: d.x, y: d.y }; stand.inslagTot = performance.now() + 1200; } });
  s.op('worst', ({ eenheid }) => { beeld.toonGepakt(eenheid, 'worst'); geluid.speel('blaf', { volume: 0.8, toon: 1.15 }); });
  s.op('nat', d => { beeld.nat(d); if (!d.klein) geluid.speel('plons', { volume: 0.7, ...waar(d.x) }); }); s.op('struif', d => geluid.speel('splat', { volume: 0.6, toon: 1.3, ...waar(d.x) })); s.op('gas', d => geluid.speel('sis', { ...waar(d.x) }));
  s.op('mest', d => setTimeout(() => geluid.speel('scheet', { ...waar(d.x) }), 250)); s.op('ziek', ({ eenheid }) => geluid.speel('hoest', { volume: 0.8, toon: stemToon(eenheid), ...waar(eenheid.x) }));
  s.op('verbrand', ({ eenheid }) => { geluid.speel('sis', { volume: 0.5, ...waar(eenheid.x) }); }); s.op('gemaaid', ({ eenheid }) => zeg(STEM.au, eenheid, { belangrijk: true }));
  s.op('nogEens', () => { werkHudBij(); });
  s.op('pakket', () => geluid.speel('vliegtuig', { volume: 0.35 }));
  s.op('gepakt', ({ eenheid, inhoud }) => { beeld.toonGepakt(eenheid, inhoud); geluid.speel('klik', { volume: 0.9, toon: 0.8 }); zeg(STEM.raak, eenheid); werkHudBij(); });
  s.op('hagel', d => beeld.hagel(d));
  s.op('stuiter', k => geluid.speel('plof', { volume: 0.5, toon: 1.4, ...waar(k.x) }));
  s.op('ontploffing', d => { beeld.ontploffing(d); if (!stand.herhaling?.bezig && (!stand.knal || d.straal > stand.knal.straal)) stand.knal = { x: d.x, y: d.y, straal: d.straal, stap: stand.stapTel }; stand.kijkNaar = stand.knal || { x: d.x, y: d.y }; if (!STERREN.has(d.wapen) && d.wapen !== 'rotje') stand.inslagTot = performance.now() + (['goud', 'knetter', 'vlinder', 'palm', 'splitter'].includes(d.wapen) ? 900 : 2600); if (stand.inslagStap === null) stand.inslagStap = stand.stapTel; if (['bol', 'goud', 'knetter', 'vlinder', 'palm', 'splitter', 'reus'].includes(d.wapen)) { geluid.speel('vuurwerk', { ...waar(d.x) }); if (d.wapen === 'reus' || d.wapen === 'bol') geluid.speel('inslag', { volume: 1, toon: 0.7 }); } else if (['gloei', 'fladder', 'palmster', 'bolster'].includes(d.wapen)) { if (Math.random() < 0.3) geluid.speel('vlam', { volume: 0.3, ...waar(d.x) }); } else if (['stinkbom', 'ei'].includes(d.wapen)) geluid.speel('splat', { volume: 0.7, ...waar(d.x) }); else if (d.wapen === 'ballon') geluid.speel('plons', { ...waar(d.x) }); else if (d.wapen === 'kerstboom') geluid.speel('vlam', { ...waar(d.x) }); else if (d.wapen === 'traangas' || d.wapen === 'gasbus') geluid.speel('plof', { ...waar(d.x) }); else if (['ster', 'rotje', 'kaarsbal', 'knet', 'split', 'waaierster', 'fontein'].includes(d.wapen)) geluid.speel('ratel', { volume: 0.5, ...waar(d.x) }); else if (d.wapen === 'katapult' || d.wapen === 'rubber') geluid.speel('plof', { volume: 0.8, toon: 1.3, ...waar(d.x) }); else geluid.speel('inslag', { volume: Math.min(1, 0.5 + d.straal / 90), toon: Math.max(0.7, 1.3 - d.straal / 120), ...waar(d.x) }); });
  s.op('veld', vak => beeld.werkVeldBij(s.grond, vak));
  s.op('breek', d => { beeld.huis.breek(d); geluid.speel(d.mat === 'wagen' ? 'klang' : 'kraak', { volume: 0.8, toon: 0.85 + Math.random() * 0.3, ...waar(d.x) }); });
  s.op('hap', d => { beeld.huis.hap(d); const hout = d.delen.some(q => ['hout', 'latten', 'haag'].includes(s.bouw.el[q.id].mat)); if (d.r > 12 || Math.random() < 0.3) geluid.speel(hout ? 'kraak' : 'steen', { volume: Math.min(0.8, 0.25 + d.r / 70), toon: 0.85 + Math.random() * 0.3, ...waar(d.x) }); });
  s.op('valt', d => { beeld.huis.valt(d); geluid.speel('kraak', { volume: 0.7, toon: 0.7, ...waar(d.stukken[0].x) }); });
  s.op('gaten', () => beeld.huis.gatenVuil());
  s.op('geraakt', ({ eenheid, d }) => { const f = beeld.figuren.get(eenheid.id); if (f && d > 0) f.flits = 0.6; if (d > 3) { if (stand.herhaling?.bezig || !geluid.stem(d > 12 ? STEM.au : STEM.auKlein, { toon: stemToon(eenheid), x: eenheid.x, camX: beeld.cam.x })) geluid.speel('au' + (1 + Math.floor(Math.random() * 3)), { volume: 0.7, toon: VROUW.has(eenheid.fig) ? 1.25 : 0.95, ...waar(eenheid.x) }); } werkHudBij(); });
  s.op('dood', ({ eenheid }) => { if (!stand.herhaling?.bezig && !eenheid.verdronken) stand.engel = { id: eenheid.id, tot: performance.now() + 4200 }; if (!eenheid.verdronken) geluid.speel('val', { ...waar(eenheid.x) }); for (let q = 0; q < 9; q++) setTimeout(() => { if (spel === s && !demo) geluid.speel('doek', { volume: 0.4 - q * 0.035, toon: 1.5 + Math.random() * 0.2, ...waar(eenheid.x) }); }, 1500 + q * 503); // vleugelslagen
    zeg(eenheid.verdronken ? 'nooo' : STEM.dood, eenheid, { belangrijk: true }); werkHudBij(); });
  s.op('eersteBloed', () => setTimeout(() => zeg('firstblood', null, { belangrijk: true, toon: 1 }), 500));
  s.op('klaar', b => { // reacties na de beurt
    if (s.winnaar !== null) return; const dader = s.eenheden.find(e => e.id === b.eenheid);
    if (!b.gevuurd) { if (Math.random() < 0.6) zeg('coward', iemandVan(1 - b.team)); return; }
    if ((b.eigen || 0) > 15 && b.schade < b.eigen) zeg(STEM.eigen, dader?.dood ? iemandVan(b.team) : dader);
    else if (b.schade >= 40 || b.euro >= 30000) zeg(STEM.raak, dader?.dood ? iemandVan(b.team) : dader);
    else if (b.schade > 0 || b.euro > 0) { if (Math.random() < 0.6) zeg(STEM.wraak, iemandVan(1 - b.team)); }
    else zeg(STEM.mis, dader?.dood ? iemandVan(b.team) : dader);
  });
  s.op('plons', d => { beeld.plons(d); geluid.speel('plons', { volume: d.groot ? 1 : 0.6, ...waar(d.x) }); if (d.groot || !stand.kijkNaar) stand.kijkNaar = { x: d.x, y: d.y + 40 }; });
  s.op('piep', o => geluid.speel('klik', { volume: 0.8, toon: 1.8, ...waar(o.x) }));
  s.op('bomLos', d => { geluid.speel('doek', { volume: 0.6, toon: 0.7, ...waar(d.x) }); if (s.beurt?.fase === 'rijden') zeg('drop', s.actief()); });
  s.op('instappen', () => { geluid.speel('heli', { volume: 0.9 }); werkHudBij(); });
  s.op('water', () => geluid.speel('plons', { volume: 0.5, toon: 0.7 }));
  s.op('sprong', e => { geluid.speel('doek', { volume: 0.35, toon: 1.3, ...waar(e.x) }); zeg(STEM.sprong, e); if (e === s.actief()) stand.vrij = false; });
  s.op('geland', ({ eenheid, v }) => { if (v > 200) geluid.speel('plof', { volume: Math.min(1, v / 600), ...waar(eenheid.x) }); });
  s.op('terug', () => beeld.herstelFiguren());
  s.op('einde', ({ winnaar }) => {
    if (!online.aan && winnaar >= 0) { const st = leesStand(), k = standSleutel(); (st[k] ||= [0, 0])[winnaar]++; localStorage.setItem('burenruzie-stand', JSON.stringify(st)); }
    if (online.aan) { if (!s.volger) online.klaar({ t: 'einde', winnaar, staat: JSON.stringify(s.bewaar()) }); } else localStorage.removeItem(OPSLAG);
    toonBediening(false);
    setTimeout(() => { for (const f of beeld.figuren.values()) if (!f.e.dood && f.e.team === winnaar) f.juich = true; geluid.speel('juich', { volume: 0.8 });
      if (winnaar >= 0) { const w = iemandVan(winnaar), heel = s.eenheden.filter(e => e.team === winnaar).every(e => !e.dood); zeg(heel ? 'flawless' : 'victory', w, { belangrijk: true }); setTimeout(() => zeg('laugh', iemandVan(winnaar)), heel ? 2800 : 5200); } }, 3600);
    setTimeout(() => toonEinde(winnaar), 5600); // eerst de laatste zien wegfladderen
  });
}
function beurtBegonnen({ team, geladen }) {
  if (!spel || demo) return;
  if (geladen && spel.zones?.some(z => z.soort === 'vuur')) geluid.speel('vuur', { volume: 0.5 });
  losAlles(); Object.assign(stand, { laden: false, kracht: 0, vrij: false, kijkNaar: null, aiLopen: false, herhaling: null, tijdSchaal: 1, richtHoek: spel.actief()?.vorig?.hoek ?? 0.5 }); // begint waar dit figuur vorige keer op richtte
  { const p = spel.objecten.find(o => o.soort === 'pakket' && !o.weg && o.parachute && o.sinds === spel.beurtNr); if (p) { stand.kijkNaar = p; stand.inslagTot = performance.now() + 2000; } } // even naar het pakketje kijken
  $('film').classList.add('verborgen'); $('wapenPaneel').classList.add('verborgen'); beeld.verbergRichten();
  if (online.aan && !geladen) { spel.volger = true; toonBediening(false); online.klaar({ t: 'beurt', ...beurtInfo(spel) }); return; } // mijn beurt is klaar: stand naar iedereen
  if (!online.aan) try { localStorage.setItem(OPSLAG, JSON.stringify(spel.bewaar())); } catch { }
  werkHudBij();
  const s0 = spel, nr = spel.beurtNr, nog = () => spel === s0 && spel.beurtNr === nr && spel.winnaar === null;
  if (spel.volger) { toonBediening(false); return; }
  if (aiAan(team)) { toonBediening(false); computerBeurt(nog).catch(() => { if (nog() && spel.inActie()) spel.stopBeurt(); }); return; }
  if (spel.modus === 'samen') { $('doorgeven').classList.remove('verborgen'); $('doorgeven').querySelector('.beurtStip').textContent = naamVanTeam(team); }
  else setTimeout(() => { if (nog()) spel.begin(); }, 700);
}
$('doorgeven').addEventListener('click', () => { $('doorgeven').classList.add('verborgen'); geluid.start(); spel?.begin(); });
const mensAanZet = () => spel && !demo && spel.winnaar === null && spel.beurt && !spel.volger && !aiAan(spel.beurt.team) && !stand.herhaling;
function toonBediening(aan) { if (!aan && !$('loopKnoppen').classList.contains('verborgen')) { for (const k in knop) knop[k] = false; stand.laden = false; } for (const id of ['loopKnoppen', 'vuurKnoppen']) $(id).classList.toggle('verborgen', !aan); }

// ---------- wapenmenu ----------
let hudKlok = 0; function hudLater() { if (!hudKlok) hudKlok = setTimeout(() => { hudKlok = 0; werkHudBij(); }, 120); }
function werkHudBij() {
  if (!spel || demo) return;
  const b = spel.beurt, t = spel.teams[b.team];
  spel.teams.forEach((tm, i) => {
    const el = $('team' + i), leven = spel.leven(i);
    el.querySelector('.hp').style.width = leven + '%'; el.querySelector('.leefGetal').textContent = leven; el.classList.toggle('beurt', b.team === i && spel.winnaar === null);
  });
  const w = Math.max(-1, Math.min(1, spel.wind)), wi = $('wind').firstElementChild; wi.style.left = (50 + Math.min(0, w) * 50) + '%'; wi.style.width = Math.abs(w) * 50 + '%';
  const mens = mensAanZet() && (b.fase === 'actie' || b.fase === 'terug' || b.fase === 'rijden' || b.fase === 'straal' || b.fase === 'wacht');
  toonBediening(mens);
  const k = b.wapen, def = WAPENS[k];
  $('kWapen').querySelector('img').src = PLAATJE[k];
  $('kWapen').querySelector('.lont').textContent = def.soort === 'gooi' && !def.vastLont ? b.lont + 's' : '';
  $('kWapen').querySelector('.aantal').textContent = def.aantal ? t.munitie[k] : '';
  $('kWapen').disabled = b.fase !== 'actie' || b.schoten > 0;
  $('kDax').classList.toggle('verborgen', !t.dax || !mens); $('kDax').disabled = !spel.daxKan(); $('kDax').classList.toggle('worst', spel.beurtNr < t.daxRust);
}
function vulWapenPaneel() {
  const b = spel.beurt, t = spel.teams[b.team];
  $('wapenLijst').innerHTML = spel.arsenaal(b.team).filter(k => k !== 'worst' || spel.teams[1 - b.team].dax).map(k => `<button class="wapen ${b.wapen === k ? 'aan' : ''}" data-wapen="${k}" ${spel.heeft(k) ? '' : 'disabled'}><img src="${PLAATJE[k]}" alt="">${WAPENS[k].naam}${WAPENS[k].aantal ? `<span class="aantal">${t.munitie[k]}</span>` : ''}</button>`).join('');
  $('lontRij').innerHTML = WAPENS[b.wapen].soort === 'gooi' && !WAPENS[b.wapen].vastLont ? [1, 2, 3, 4, 5].map(n => `<button class="lontKnop ${b.lont === n ? 'aan' : ''}" data-lont="${n}">${n}</button>`).join('') : '';
}
function wisselPaneel(open) { if (!mensAanZet() || spel.beurt.fase !== 'actie') return; const nu = open ?? $('wapenPaneel').classList.contains('verborgen'); if (nu) vulWapenPaneel(); $('wapenPaneel').classList.toggle('verborgen', !nu); }
$('kWapen').addEventListener('click', () => wisselPaneel());
$('kDax').addEventListener('click', () => { if (mensAanZet()) spel.laatDax(); });
$('wapenLijst').addEventListener('click', ev => { const k = ev.target.closest('[data-wapen]')?.dataset.wapen; if (k && spel.kiesWapen(k)) { vulWapenPaneel(); if (WAPENS[k].soort !== 'gooi' || WAPENS[k].vastLont) wisselPaneel(false); } });
$('lontRij').addEventListener('click', ev => { const n = +ev.target.closest('[data-lont]')?.dataset.lont; if (n) { spel.zetLont(n); vulWapenPaneel(); wisselPaneel(false); } });

// ---------- besturing ----------
// Laptop: A/D of ←/→ lopen, W/S of ↑/↓ richten, spatie springen, Enter vasthouden = kracht, Backspace salto achterover. Muis = richten (je figuur kijkt mee).
//         Linkermuisknop vasthouden = kracht opladen, loslaten = schieten. Rechtermuisknop = wapenmenu. 1–5 = lont. Wieltje = zoomen.
//         Zoekraket en luchtaanval: eerst met de linkermuisknop het doel aanklikken. Helikopter: WASD sturen, spatie of klik = bom.
// Telefoon: ◀ ▶ lopen, ▲ springen, vinger op het veld = richten, vuurknop vasthouden = kracht, loslaten = schieten, wapenknop = menu.
//         Zoekraket en luchtaanval: tik eerst het doel aan. Twee vingers = rondkijken en zoomen.
const LAADTIJD = 1.5;
const toets = { links: false, rechts: false, op: false, neer: false }, knop = { links: false, rechts: false, op: false }, knopVinger = {};
// Alles los: een knop of vinger waarvan het loslaten gemist is (knoppen verdwijnen aan het eind van de beurt,
// de telefoon neemt een gebaar over, de app gaat naar de achtergrond), mag nooit blijven hangen (regressie Bob 24-12).
function losAlles() {
  for (const k in toets) toets[k] = false; for (const k in knop) knop[k] = false;
  if (stand.laden) stand.laden = false; stand.kracht = 0;
  if (typeof vingers !== 'undefined') { vingers.clear(); gebaar = null; }
}
addEventListener('blur', losAlles); document.addEventListener('visibilitychange', () => { if (document.hidden) losAlles(); });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, ev => {
  for (const r in knopVinger) if (knopVinger[r] === ev.pointerId) { knop[r] = false; delete knopVinger[r]; }
  if (typeof vingers !== 'undefined' && vingers.has(ev.pointerId) && ev.target !== beeld.renderer.domElement) { vingers.delete(ev.pointerId); if (!vingers.size) gebaar = null; }
}, true);
const wereldHoek = () => { const e = spel.actief(); return e.kijk > 0 ? stand.richtHoek : Math.PI - stand.richtHoek; };
const wapenSoort = () => WAPENS[spel.beurt.wapen];
const STERREN = new Set(['gloei', 'knet', 'fladder', 'ster', 'waaierster', 'palmster', 'split', 'bolster']);
const magRichten = () => spel.beurt.fase === 'actie' || spel.beurt.fase === 'straal';
function richtNaar(px, py) { // muis of vinger: richting vanaf het figuur, kijkrichting gaat mee
  if (!mensAanZet() || !magRichten()) return; const e = spel.actief(); if (!e) return;
  const p = beeld.naarScherm(e.x, e.y + 18), dx = px - p.x, dy = p.y - py; if (Math.hypot(dx, dy) < 8) return;
  if (!e.vliegt) { if (spel.beurt.fase === 'straal') e.kijk = dx >= 0 ? 1 : -1; else spel.draai(dx >= 0 ? 1 : -1); }
  stand.richtHoek = Math.max(-1.5, Math.min(1.55, Math.atan2(dy, Math.abs(dx))));
}
function drukVuur() {
  if (!mensAanZet()) return; const b = spel.beurt, w = wapenSoort();
  if (b.fase === 'rijden') { spel.bomLos(); return; }
  if (b.fase !== 'actie') return;
  if (w.soort === 'doel') { if (b.doel) spel.vuur({}); return; }
  if (w.doel && !b.doel) return; // eerst een doel
  if (['leg', 'voertuig', 'worst'].includes(w.soort)) { spel.vuur({}); return; }
  if (w.direct || w.soort === 'schot' || w.soort === 'straal') { spel.vuur({ hoek: wereldHoek(), kracht: 1 }); return; }
  stand.laden = true; stand.laadStart = performance.now(); stand.kracht = 0.03; stand.vrij = false;
}
function losVuur() { if (!stand.laden) return; stand.laden = false; stand.kracht = Math.min(1, 0.03 + (performance.now() - stand.laadStart) / 1000 / LAADTIJD); if (mensAanZet() && spel.inActie()) spel.vuur({ hoek: wereldHoek(), kracht: stand.kracht }); stand.kracht = 0; }
function klikDoel(px, py) { if (!mensAanZet() || !spel.inActie()) return false; const w = wapenSoort(); if (!(w.doel || w.soort === 'doel')) return false; const p = beeld.naarWereld(px, py); spel.zetDoel(p.x, p.y); if (w.soort === 'doel') spel.vuur({}); return true; }
// toetsenbord
const TOETS = { ArrowLeft: 'links', a: 'links', A: 'links', ArrowRight: 'rechts', d: 'rechts', D: 'rechts', ArrowUp: 'op', w: 'op', W: 'op', ArrowDown: 'neer', s: 'neer', S: 'neer' };
window.addEventListener('keydown', ev => {
  if (!spel || demo) return;
  if (TOETS[ev.key] || [' ', 'Backspace', 'Enter'].includes(ev.key)) ev.preventDefault();
  if (ev.key === 'Escape') { $('wapenPaneel').classList.add('verborgen'); return; }
  if (!mensAanZet()) return;
  if (TOETS[ev.key]) { toets[TOETS[ev.key]] = true; }
  else if (ev.key === ' ' && !ev.repeat) { if (spel.beurt.fase === 'rijden') spel.bomLos(); else spel.spring(); }
  else if (ev.key === 'Enter' && !ev.repeat) drukVuur();
  else if (ev.key === 'Backspace' && !ev.repeat) spel.spring(true);
  else if (ev.key === 'x' || ev.key === 'X') spel.laatDax();
  else if (/^[1-5]$/.test(ev.key)) spel.zetLont(+ev.key);
  else if ((ev.key === 'q' || ev.key === 'e' || ev.key === 'Tab') && spel.inActie()) { const l = spel.arsenaal(spel.beurt.team).filter(k => spel.heeft(k)), i = l.indexOf(spel.beurt.wapen); spel.kiesWapen(l[(i + (ev.key === 'q' ? -1 : 1) + l.length) % l.length]); }
});
window.addEventListener('keyup', ev => { if (TOETS[ev.key]) toets[TOETS[ev.key]] = false; if (ev.key === 'Enter') losVuur(); });
// knoppen op het scherm
for (const [id, r] of [['kLinks', 'links'], ['kRechts', 'rechts'], ['kSpring', 'op']]) {
  const k = $(id);
  k.addEventListener('pointerdown', ev => { ev.preventDefault(); vang(k, ev.pointerId); knop[r] = true; knopVinger[r] = ev.pointerId; geluid.start(); if (r === 'op' && mensAanZet() && spel.beurt.fase !== 'rijden') spel.spring(); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) k.addEventListener(t, () => { knop[r] = false; });
}
$('kVuur').addEventListener('pointerdown', ev => { ev.preventDefault(); vang($('kVuur'), ev.pointerId); geluid.start(); drukVuur(); });
for (const t of ['pointerup', 'pointercancel']) $('kVuur').addEventListener(t, () => losVuur());
// richtknop: draaien aan de knop = richten, ook als je ergens anders kijkt
const richtKnop = $('kRicht'); let richtVinger = null;
function draaiRicht(ev) { if (!mensAanZet() || !magRichten()) return; const r = richtKnop.getBoundingClientRect(), dx = ev.clientX - r.left - r.width / 2, dy = r.top + r.height / 2 - ev.clientY; if (Math.hypot(dx, dy) < 9) return; const e = spel.actief(); if (!e) return; if (Math.abs(dx) > 5 && !e.vliegt) { if (spel.beurt.fase === 'straal') e.kijk = dx > 0 ? 1 : -1; else spel.draai(dx > 0 ? 1 : -1); } stand.richtHoek = Math.max(-1.5, Math.min(1.55, Math.atan2(dy, Math.abs(dx)))); stand.vrij = false; }
richtKnop.addEventListener('pointerdown', ev => { ev.preventDefault(); vang(richtKnop, ev.pointerId); richtVinger = ev.pointerId; draaiRicht(ev); });
richtKnop.addEventListener('pointermove', ev => { if (ev.pointerId === richtVinger) draaiRicht(ev); });
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) richtKnop.addEventListener(t, () => { richtVinger = null; });
// het veld: één vinger = rondkijken, tenzij je het figuur of het kruis vastpakt; twee vingers of dubbeltik = zoomen
function pakRicht(px, py) { if (!mensAanZet() || !magRichten() || doelNodig()) return false; const e = spel.actief(); if (!e) return false; const v = beeld.naarScherm(e.x, e.y + 18), h = wereldHoek(), k = beeld.naarScherm(e.x + Math.cos(h) * 75, e.y + 18 + Math.sin(h) * 75); return Math.hypot(px - v.x, py - v.y) < 34 || Math.hypot(px - k.x, py - k.y) < 44; }
let laatsteTik = { t: 0, x: 0, y: 0 };
function dubbelTik(px, py) { const w = beeld.naarWereld(px, py), dichtbij = beeld.cam.doelZicht < beeld.standaardZicht * 1.35; zetZoom(dichtbij ? beeld.standaardZicht * 2.1 : beeld.standaardZicht * 0.95); Object.assign(beeld.cam, { doelX: w.x, doelY: Math.max(230, w.y), snel: 6 }); stand.vrij = true; stand.vrijTot = Infinity; }
const vingers = new Map(); let gebaar = null;
const canvas = beeld.renderer.domElement;
canvas.addEventListener('contextmenu', ev => { ev.preventDefault(); wisselPaneel(); });
canvas.addEventListener('pointerdown', ev => {
  geluid.start(); vang(canvas, ev.pointerId); $('wapenPaneel').classList.add('verborgen');
  for (const [id, f] of vingers) if (performance.now() - f.bewogen > 4000) vingers.delete(id); // vergeten vinger (loslaten gemist)
  vingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, ts0: ev.timeStamp, bewogen: performance.now() });
  if (vingers.size === 2) {
    stand.laden = false; if (gebaar?.soort === 'vinger' && !gebaar.wacht && gebaar.voor) { stand.richtHoek = gebaar.voor.hoek; if (spel?.actief()) spel.draai(gebaar.voor.kijk); }
    const [a, b] = [...vingers.values()]; gebaar = { soort: 'knijp', afstand: Math.hypot(a.x - b.x, a.y - b.y), zicht: beeld.cam.doelZicht, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; return;
  }
  if (ev.pointerType === 'mouse') {
    if (ev.button !== 0) return;
    if (klikDoel(ev.clientX, ev.clientY)) { gebaar = null; return; }
    if (mensAanZet() && spel.beurt.fase === 'rijden') { spel.bomLos(); return; }
    richtNaar(ev.clientX, ev.clientY); drukVuur(); gebaar = { soort: 'muisvuur' }; return;
  }
  // vinger: pas richten als hij beweegt of even blijft liggen (anders is het misschien het begin van knijpen)
  if (!pakRicht(ev.clientX, ev.clientY)) { gebaar = { soort: 'schuif', x: ev.clientX, y: ev.clientY }; return; }
  gebaar = { soort: 'vinger', wacht: true, t0: performance.now(), px: ev.clientX, py: ev.clientY, voor: { hoek: stand.richtHoek, kijk: spel?.actief()?.kijk ?? 1 } };
});
canvas.addEventListener('pointermove', ev => {
  if (ev.pointerType === 'mouse') { stand.muis = { x: ev.clientX, y: ev.clientY }; richtNaar(ev.clientX, ev.clientY); }
  const v = vingers.get(ev.pointerId); if (!v) return; v.x = ev.clientX; v.y = ev.clientY; v.bewogen = performance.now();
  if (gebaar?.soort === 'knijp' && vingers.size === 2) {
    const [a, b] = [...vingers.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, f = beeld.cam.zicht / beeld.b, c = beeld.cam;
    const voor = c.doelZicht; zetZoom(gebaar.zicht * gebaar.afstand / Math.hypot(a.x - b.x, a.y - b.y));
    const g = (voor - c.doelZicht) / beeld.b; // zoomen rond het midden tussen de vingers
    c.doelX += (mx - beeld.b / 2) * g; c.doelY -= (my - beeld.h / 2) * g;
    c.doelX -= (mx - gebaar.mx) * f; c.doelY += (my - gebaar.my) * f; c.x -= (mx - gebaar.mx) * f; c.y += (my - gebaar.my) * f; gebaar.mx = mx; gebaar.my = my;
    stand.vrij = true; stand.vrijTot = Infinity; return;
  }
  if (gebaar?.soort === 'schuif') { if (Math.hypot(v.x - v.x0, v.y - v.y0) < 7 && !gebaar.los) return; gebaar.los = true; const f = beeld.cam.zicht / beeld.b, c = beeld.cam, dx = (v.x - gebaar.x) * f, dy = (v.y - gebaar.y) * f; c.doelX = c.x -= dx; c.doelY = c.y += dy; gebaar.x = v.x; gebaar.y = v.y; stand.vrij = true; stand.vrijTot = Infinity; return; }
  if (gebaar?.soort === 'vinger') { if (gebaar.wacht && Math.hypot(ev.clientX - gebaar.px, ev.clientY - gebaar.py) > 6) gebaar.wacht = false; if (!gebaar.wacht) richtNaar(ev.clientX, ev.clientY); }
});
const loslaten = ev => {
  const v = vingers.get(ev.pointerId); vingers.delete(ev.pointerId); if (!v) return;
  if (gebaar?.soort === 'muisvuur') losVuur();
  else if (gebaar?.soort === 'schuif' && !gebaar.los && ev.timeStamp - v.ts0 < 400 && !klikDoel(ev.clientX, ev.clientY)) { const nu = ev.timeStamp; if (nu - laatsteTik.t < 400 && Math.hypot(ev.clientX - laatsteTik.x, ev.clientY - laatsteTik.y) < 40) { dubbelTik(ev.clientX, ev.clientY); laatsteTik.t = 0; } else laatsteTik = { t: nu, x: ev.clientX, y: ev.clientY }; }
  if (vingers.size === 0) gebaar = null;
};
canvas.addEventListener('pointerup', loslaten); canvas.addEventListener('pointercancel', loslaten);
canvas.addEventListener('wheel', ev => { ev.preventDefault(); zetZoom(beeld.cam.doelZicht * (1 + ev.deltaY * 0.0012)); }, { passive: false });
// ---------- controller (GameSir e.d., Gamepad-API) ----------
// Linkerstick/◀▶ lopen · rechterstick richten · A springen · B salto · R2 of X vasthouden = kracht, los = schieten ·
// L1/R1 wapen · Y wapenmenu · ▲▼ zoomen · Start menu. Zoekraket/luchtaanval: rechterstick stuurt het doelkruis, R2 kiest.
// Helikopter: linkerstick sturen, A of R2 = bom. Menu's: kruistoetsen of stick en A (oranje rand), B = terug.
const padStand = { lx: 0, ly: 0, doel: null };
const zichtbaar = (id) => !$(id).classList.contains('verborgen');
function padLaag() {
  const knoppen = (sel) => [...document.querySelectorAll(sel)];
  if (zichtbaar('tekstVenster')) return { id: 'tekst', els: knoppen('#tekstVenster button, #nietMeer'), back: () => $('tekstDicht').click(), modal: true, scroll: $('tekstInhoud').parentElement };
  if (zichtbaar('gezin')) return { id: 'gezin', els: knoppen('#gezin button'), back: () => $('gezinKlaar').click(), modal: true };
  if (zichtbaar('einde')) return { id: 'einde', els: knoppen('#einde button'), back: () => { }, modal: true };
  if (zichtbaar('menu')) return { id: 'menu', els: knoppen('#menu button:not(.verborgen)'), back: () => $('menuVerder').click(), modal: true };
  if (zichtbaar('online')) return { id: 'online', els: knoppen('#online button, #online a'), back: () => $('onlineWeg').click(), modal: true };
  if (zichtbaar('begin')) return { id: 'begin', els: knoppen('#begin button:not(.verborgen)'), back: () => { }, modal: true };
  if (zichtbaar('doorgeven')) return { id: 'door', els: [$('doorgeven')], back: () => { }, modal: true };
  if (zichtbaar('wapenPaneel')) return { id: 'wapens', els: knoppen('#wapenPaneel button:not(:disabled)'), back: () => wisselPaneel(false), modal: true };
  return null;
}
const beginDoel = () => { const e = spel.actief(), v = spel.levend(1 - e.team).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; return { x: v ? v.x : e.x + e.kijk * 300, y: v ? v.y + 15 : e.y + 60 }; };
const doelNodig = () => { if (!mensAanZet() || !spel.inActie()) return false; const w = wapenSoort(); return w.soort === 'doel' || (w.doel && !spel.beurt.doel); };
function padVuur() {
  if (!mensAanZet()) return;
  if (spel.beurt.fase === 'rijden') { spel.bomLos(); return; }
  if (doelNodig() && padStand.doel) { spel.zetDoel(padStand.doel.x, padStand.doel.y); if (wapenSoort().soort === 'doel') spel.vuur({}); padStand.doel = null; return; }
  drukVuur();
}
function wisselWapen(r) { if (!mensAanZet() || !spel.inActie()) return; const l = spel.arsenaal(spel.beurt.team).filter(k => spel.heeft(k)), i = l.indexOf(spel.beurt.wapen); spel.kiesWapen(l[(i + r + l.length) % l.length]); }
const pad = initGamepad({
  layer: padLaag,
  press: (i) => {
    if (i === PAD.START) { if (zichtbaar('menu')) $('menuVerder').click(); else if (spel && !demo) $('menuKnop').click(); return; }
    if (!mensAanZet()) return;
    if (i === PAD.A) { if (spel.beurt.fase === 'rijden') spel.bomLos(); else spel.spring(); }
    else if (i === PAD.B) spel.spring(true);
    else if (i === PAD.R2 || i === PAD.X) padVuur();
    else if (i === PAD.L1) wisselWapen(-1); else if (i === PAD.R1) wisselWapen(1);
    else if (i === PAD.Y) wisselPaneel(true); else if (i === PAD.L2) spel.laatDax();
  },
  release: (i) => { if (i === PAD.R2 || i === PAD.X) losVuur(); },
  move: (x, y) => { padStand.lx = x; padStand.ly = y; },
  look: (x, y, dt) => {
    if (!mensAanZet() || Math.hypot(x, y) < 0.01) { padStand.v = 0; return; }
    if (doelNodig()) { // doelkruis verschuiven
      padStand.doel ||= beginDoel();
      padStand.doel.x = Math.max(30, Math.min(W - 30, padStand.doel.x + x * 750 * dt)); padStand.doel.y = Math.max(20, Math.min(H - 40, padStand.doel.y - y * 750 * dt)); return;
    }
    const e = spel.actief(); if (!magRichten() || !e || e.vliegt) { padStand.v = 0; return; }
    // sturen in plaats van aanwijzen (Bob 31-12: "heel schokkerig"): klein beetje = langzaam, ver = snel, loslaten = blijft precies staan
    if (Math.abs(x) > 0.6 && Math.abs(x) > Math.abs(y) * 1.5) spel.draai(x > 0 ? 1 : -1); // alleen een duidelijke duw opzij draait je om
    const wil = -Math.sign(y) * Math.abs(y) ** 1.8 * 1.7; padStand.v = y ? (padStand.v || 0) + (wil - (padStand.v || 0)) * Math.min(1, dt * 14) : 0;
    stand.richtHoek = Math.max(-1.5, Math.min(1.55, stand.richtHoek + padStand.v * dt));
  },
});
function padStap(dt) {
  pad.step(dt);
  if (!pad.on) return;
  if (pad.held.has(PAD.UP) && !padLaag()) zetZoom(zoomNiveau() * (1 - dt * 1.3));
  if (pad.held.has(PAD.DOWN) && !padLaag()) zetZoom(zoomNiveau() * (1 + dt * 1.3));
  if (!doelNodig()) padStand.doel = null; else if (!padStand.doel) padStand.doel = beginDoel();
}
const padLinks = () => pad.on && !padLaag() && (padStand.lx < -0.3 || pad.held.has(PAD.LEFT));
const padRechts = () => pad.on && !padLaag() && (padStand.lx > 0.3 || pad.held.has(PAD.RIGHT));

// elke stap
function besturingStap(dt) {
  if (gebaar?.soort === 'vinger' && gebaar.wacht && vingers.size === 1 && performance.now() - gebaar.t0 > 90) { gebaar.wacht = false; richtNaar(gebaar.px, gebaar.py); }
  if (!mensAanZet()) return { lopen: 0 };
  const b = spel.beurt, e = spel.actief(); if (!e) return { lopen: 0 };
  const links = toets.links || knop.links || padLinks(), rechts = toets.rechts || knop.rechts || padRechts();
  if (b.fase === 'rijden' && pad.on && Math.hypot(padStand.lx, padStand.ly) > 0.05) { spel.stuur(padStand.lx, -padStand.ly); return { lopen: 0 }; }
  if (b.fase === 'rijden') { spel.stuur((rechts ? 1 : 0) - (links ? 1 : 0), (toets.op || knop.op ? 1 : 0) - (toets.neer ? 1 : 0) - (toets.op || knop.op || toets.neer ? 0 : 0.05)); return { lopen: 0 }; }
  if (stand.laden) { stand.kracht = Math.min(1, 0.03 + (performance.now() - stand.laadStart) / 1000 / LAADTIJD); if (stand.kracht >= 1) losVuur(); }
  { // ▲▼ (of W/S): richten, eerst langzaam en dan sneller
    const v = (toets.op ? 1 : 0) - (toets.neer ? 1 : 0); stand.richtV = v ? Math.min(1.9, (stand.richtV || 0.35) + dt * 2.2) : 0;
    if (v && magRichten()) stand.richtHoek = Math.max(-1.5, Math.min(1.55, stand.richtHoek + v * stand.richtV * dt));
  }
  const lopen = stand.laden ? 0 : (rechts ? 1 : 0) - (links ? 1 : 0); if (lopen) { stand.vrij = false; if (b.fase === 'terug' && !spel.schoten.length && performance.now() > (stand.traagSinds || 0) + 1500) stand.kijkNaar = null; } // zelf weglopen: camera terug naar je figuur
  return { lopen };
}
// Gezichtjes aan de rand: waar staat de vijand, en waar ben ik zelf? Tikken = daarheen kijken.
let wijsKlok = 0;
function werkWijzersBij(nu) {
  if (nu - wijsKlok < 140) return; wijsKlok = nu; const zie = !demo && spel && spel.winnaar === null && !stand.herhaling?.bezig, cam = beeld.camera, e = zie && spel.actief();
  for (const kant of [0, 1]) {
    const k = $('wijs' + kant); let u = null, n = 0; if (zie && e) { const uit = q => kant ? q.x > cam.right - 12 : q.x < cam.left + 12, ik = online.aan ? spel.eenheden.find(q => q.team === (online.speler(online.jij)?.plek ?? 0) % 2)?.team : spel.modus === 'computer' ? 0 : e.team; if (uit(e) && e.team === ik) { u = e; } else { const l = spel.levend(1 - ik).filter(uit).sort((a, b) => Math.abs(a.x - cam.left - (cam.right - cam.left) / 2) - Math.abs(b.x - cam.left - (cam.right - cam.left) / 2)); u = l[0] || null; n = l.length; } }
    k.classList.toggle('verborgen', !u); if (!u) continue; if (k.dataset.fig !== u.fig) { k.dataset.fig = u.fig; k.firstElementChild.style.backgroundImage = `url(./assets/klei/fig_${u.fig}.webp)`; } k.dataset.id = u.id; k.classList.toggle('zelf', u === e); k.lastElementChild.textContent = n > 1 ? n : '';
  }
}
for (const kant of [0, 1]) $('wijs' + kant).addEventListener('click', () => { const u = spel?.eenheden.find(q => q.id === +$('wijs' + kant).dataset.id); if (!u) return; if (u === spel.actief() && mensAanZet()) { stand.vrij = false; return; } Object.assign(beeld.cam, { doelX: u.x, doelY: u.y + 30, snel: 5 }); stand.vrij = true; stand.vrijTot = Infinity; });
function tekenBesturing() {
  werkWijzersBij(performance.now()); { const w = spel && !demo && WAPENS[spel.beurt.wapen], zie = !!w && mensAanZet() && magRichten() && ['schiet', 'gooi', 'schot', 'straal', 'salvo'].includes(w.soort); richtKnop.classList.toggle('uit', !zie); if (zie) richtKnop.firstElementChild.style.transform = `rotate(${52 - wereldHoek() * 180 / Math.PI}deg)`; }
  $('kVuur').querySelector('.laad').style.height = (stand.laden ? stand.kracht * 100 : 0) + '%';
  if (!spel || demo) return;
  { const v = $('kVuur').querySelector('.vorig'), q = spel.actief()?.vorig, zie = !!q?.kracht && mensAanZet() && ['schiet', 'gooi', 'salvo'].includes(WAPENS[spel.beurt.wapen].soort); v.style.display = zie ? '' : 'none'; if (zie) v.style.bottom = q.kracht * 100 + '%'; }
  const b = spel.beurt, e = spel.actief(), w = WAPENS[b.wapen], f = e && beeld.figuren.get(e.id);
  for (const g of beeld.figuren.values()) if (g !== f) g.richt = undefined;
  if (b.straal && mensAanZet()) b.straal.hoek = wereldHoek();
  const richten = e && (b.fase === 'actie' || b.fase === 'straal') && !e.vliegt && (mensAanZet() || stand.aiRicht);
  if (f) { f.richt = richten ? (stand.aiRicht ? stand.aiRicht.hoek : (e.kijk > 0 ? stand.richtHoek : stand.richtHoek)) : undefined; f.wapenNaam = b.wapen; if (f.richt !== undefined) f.richt = stand.aiRicht ? (e.kijk > 0 ? stand.aiRicht.hoek : Math.PI - stand.aiRicht.hoek) : stand.richtHoek; }
  const toonRicht = richten && b.fase === 'actie' && ['schiet', 'gooi', 'schot', 'straal', 'salvo'].includes(w.soort);
  if (toonRicht) beeld.toonVizier(e, stand.aiRicht ? stand.aiRicht.hoek : wereldHoek(), stand.aiRicht ? stand.aiRicht.kracht : (stand.laden ? stand.kracht : 0), mensAanZet() && !stand.aiRicht && w.soort !== 'schot' && e.vorig?.kracht ? e.vorig : null); else if (beeld.vizier) beeld.vizier.g.visible = false;
  if (b.doel && b.fase === 'actie') beeld.toonDoel(b.doel.x, b.doel.y); else if (padStand.doel && doelNodig()) beeld.toonDoel(padStand.doel.x, padStand.doel.y); else if (beeld.doelObj) beeld.doelObj.visible = false;
}

// ---------- de computer ----------
async function computerBeurt(nog) {
  const n = NIVEAU[spel.moeilijk] || NIVEAU[2];
  await wacht(800); if (!nog()) return; spel.begin();
  // nadenken in stukjes, zodat het beeld vloeiend blijft; op een traag toestel grotere stukjes, anders duurt de beurt te lang
  const klaarOm = performance.now() + n.denk[0] + Math.random() * (n.denk[1] - n.denk[0]), gen = computer.denk(); let plan = null, stuk = 6;
  while (!plan) {
    const t0 = performance.now(); while (!plan && performance.now() - t0 < stuk) { const q = gen.next(); if (q.done) plan = q.value; }
    const t1 = performance.now(); await wacht(0); if (!nog() || !spel.inActie()) return; stuk = Math.min(250, Math.max(6, performance.now() - t1));
  }
  await wacht(Math.max(0, klaarOm - performance.now())); if (!nog() || !spel.inActie()) return;
  spel.kiesWapen(plan.k); if (spel.daxKan() && Math.random() < 0.35 + 0.2 * (spel.moeilijk || 2)) { spel.laatDax(); await wacht(1200); while (nog() && spel.objecten.some(o => o.soort === 'dax' && !o.weg)) await wacht(100); if (!nog() || !spel.inActie()) return; }
  stand.aiLopen = true; while (nog() && spel.inActie() && stand.aiLopen) await wacht(50);
  while (nog() && spel.actief()?.vliegt) await wacht(50);
  if (!nog() || !spel.inActie()) return;
  await wacht(300);
  const z = computer.mik(); spel.kiesWapen(z.k); const w = WAPENS[z.k], e = spel.actief();
  if (z.doel) { spel.zetDoel(z.doel.x, z.doel.y); await wacht(700); }
  if (z.lont) spel.zetLont(z.lont);
  if (['schiet', 'gooi', 'schot', 'straal', 'salvo'].includes(w.soort)) { // zichtbaar richten en kracht opladen, net als een mens
    e.kijk = Math.cos(z.hoek) >= 0 ? 1 : -1; const doelH = e.kijk > 0 ? z.hoek : Math.PI - z.hoek, t0 = performance.now(), start = 0.4;
    while (nog() && spel.inActie()) { const t = Math.min(1, (performance.now() - t0) / 900), q = t * t * (3 - 2 * t), h = start + (doelH - start) * q; stand.aiRicht = { hoek: e.kijk > 0 ? h : Math.PI - h, kracht: 0 }; if (t >= 1) break; await wacht(16); }
    if (!w.direct && w.soort !== 'schot' && w.soort !== 'straal') { const t1 = performance.now(); while (nog() && spel.inActie()) { const k = Math.min(z.kracht, (performance.now() - t1) / 1000 / LAADTIJD); stand.aiRicht = { hoek: z.hoek, kracht: k }; if (k >= z.kracht) break; await wacht(16); } }
  }
  stand.aiRicht = null; if (!nog() || !spel.inActie()) return;
  if (!spel.vuur(w.soort === 'doel' ? (z.doel || {}) : z)) { spel.kiesWapen(spel.arsenaal(e.team)[0]); spel.vuur({ hoek: e.kijk > 0 ? 0.8 : Math.PI - 0.8, kracht: 0.6 }); }
  // shotgun: tweede schot, opnieuw gericht (de eerste kan het doel al verplaatst hebben)
  for (let n = 0; n < 3 && nog() && spel.inActie() && spel.beurt.schoten > 0; n++) {
    await wacht(900); if (!nog() || !spel.inActie()) return;
    const z2 = computer.mik(); stand.aiRicht = { hoek: z2.hoek, kracht: 0 }; await wacht(500); stand.aiRicht = null;
    if (!nog() || !spel.inActie()) return;
    if (!spel.vuur({ hoek: z2.hoek, kracht: 1 })) spel.stopBeurt();
  }
  // terugtrekken na het schieten
  stand.aiTerug = 1; await wacht(TERUG_MS); stand.aiTerug = false;
}
const TERUG_MS = 3400;

// ---------- herhaling ----------
function voorAfronden() {
  if (online.aan) return false; // online geen herhaling: iedereen moet gelijk door kunnen
  const b = spel.beurt, h = stand.herhaling;
  if (h?.bezig) { if (h.wacht > 0) return true; spel.terugNaar(h.echt); stand.herhaling = { klaar: true }; stand.tijdSchaal = 1; $('film').classList.add('verborgen'); werkHudBij(); return true; } // de herhaling is alleen beeld: verder met de echte uitslag, ook als je bent weggelopen
  if (h?.klaar || !spel.momentopname || b.wapen === 'drone' || b.dax || !(b.schade >= 40 || b.doden > 0 || b.euro >= 40000)) return false;
  stand.herhaling = { bezig: true, wacht: 0.8, echt: spel.maakMomentopname(null) }; return true;
}
function startHerhaling() {
  const o = spel.momentopname; spel.terugNaar(o); werkHudBij(); spel.vuur(o.arg);
  // niet doorspoelen in beeld: onzichtbaar naar vlak voor de klap rekenen en dan vertraagd laten zien (Bob 26-12)
  $('film').classList.remove('verborgen'); stand.herhaling.stand = 'traag'; stand.herhaling.traagTot = performance.now() + 5000; stand.tijdSchaal = 0.25;
  const n = Math.max(0, (stand.knal?.stap ?? stand.inslagStap ?? 0) - 55); geluid.stil = true; for (let i = 0; i < n; i++) spel.stap(DT); geluid.stil = false;
  const k = stand.knal || spel.schoten[0] || stand.kijkNaar; if (k) Object.assign(beeld.cam, { x: k.x, doelX: k.x, y: k.y, doelY: k.y });
  const traag = () => { const h = stand.herhaling; if (h?.bezig && h.stand === 'snel') { h.stand = 'traag'; h.traagTot = performance.now() + 4000; stand.tijdSchaal = 0.3; } };
  spel.op('ontploffing', traag); spel.op('geraakt', traag);
}

// ---------- einde, begin, menu ----------
const leesStand = () => { try { return JSON.parse(localStorage.getItem('burenruzie-stand')) || {}; } catch { return {}; } };
const standSleutel = () => spel.modus === 'computer' ? 'computer' + spel.moeilijk : 'samen';
const naamVanTeam = (t) => spel.teams[t].naam || Object.values(TEAMS).find(q => q.figuren.includes(spel.eenheden.find(e => e.team === t)?.fig))?.naam || '';
function toonEinde(winnaar) { // het winnende gezin juicht; wie het niet haalde, heeft een steen
  const k = $('eindGezin'); k.replaceChildren(); $('eindTitel').textContent = winnaar >= 0 ? `${naamVanTeam(winnaar)} wint!` : 'Gelijkspel'; $('einde').dataset.team = winnaar;
  for (const e of spel.eenheden.filter(e => winnaar < 0 ? !e.dood : e.team === winnaar)) {
    const d = document.createElement('div'), f = document.createElement('i'), n = document.createElement('span'); d.className = e.dood ? 'weg' : ''; f.className = e.dood ? 'steen' : 'juicht'; f.style.backgroundImage = `url(./assets/klei/fig_${e.fig}.webp)`; f.style.animationDelay = -Math.random() * 0.6 + 's';
    n.textContent = e.naam; d.append(f, n); k.append(d);
  }
  $('nogEens').textContent = online.aan && !online.ikBenBaas() ? 'Verder' : 'Revanche'; werkStandBij(); $('einde').classList.remove('verborgen');
}
function werkStandBij() { // wie won hoe vaak
  if (!spel || demo) return; const p = $('eindStand'); p.replaceChildren();
  const l = online.aan ? online.spelers.map(s => [s.naam, s.gewonnen, s.plek % 2]) : (leesStand()[standSleutel()] || [0, 0]).map((n, t) => [naamVanTeam(t), n, t]);
  for (const [naam, n, t] of l) { const d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span'); d.className = 'stand' + t; b.textContent = n; s.textContent = naam; d.append(s, b); p.append(d); }
}
$('nogEens').addEventListener('click', () => { if (online.aan) { $('einde').classList.add('verborgen'); online.revanche(); } else nieuwPotje(opties); });
$('naarBegin').addEventListener('click', () => { $('einde').classList.add('verborgen'); if (online.aan) online.verlaat(); else naarBegin(); });
function naarBegin() { startDemo(); toonGezinKnop(); $('begin').classList.remove('verborgen'); $('menu').classList.add('verborgen'); toonVerder(); }
document.querySelectorAll('[data-niveau]').forEach(k => k.addEventListener('click', () => nieuwPotje({ modus: 'computer', moeilijk: +k.dataset.niveau })));
$('samen').addEventListener('click', () => nieuwPotje({ modus: 'samen', moeilijk: 2 }));
function nieuwPotje(o) { begin({ modus: o.modus, moeilijk: o.moeilijk, gezinnen: [leesGezin(0), leesGezin(1)] }); }
const gezinVenster = new GezinVenster();
function toonGezinKnop() { const g = leesGezin(0) || standaardGezin(0); const n = $('gezinKnop').firstElementChild; n.textContent = g.naam || TEAMS[g.team].naam; n.style.setProperty('--krap', Math.min(1, 8.5 / n.textContent.length)); }
$('gezinKnop').addEventListener('click', () => gezinVenster.open(true, toonGezinKnop)); toonGezinKnop();
$('verder').addEventListener('click', () => { try { begin(null, JSON.parse(localStorage.getItem(OPSLAG))); } catch { localStorage.removeItem(OPSLAG); toonVerder(); } });
$('menuKnop').addEventListener('click', () => { $('menuGeluid').textContent = geluid.aan ? 'Geluid uit' : 'Geluid aan'; $('menu').classList.remove('verborgen'); });
$('menuVerder').addEventListener('click', () => $('menu').classList.add('verborgen'));
$('menuNieuw').addEventListener('click', () => online.aan ? online.verlaat() : naarBegin());
$('menuGeluid').addEventListener('click', () => { geluid.start(); geluid.zetAan(!geluid.aan); $('menuGeluid').textContent = geluid.aan ? 'Geluid uit' : 'Geluid aan'; });
$('menuMakers').addEventListener('click', () => toonTekst(MAKERS));
for (const id of ['versieKnop', 'versieKnop2']) $(id).addEventListener('click', () => toonTekst(wijzigingenHtml()));
$('tekstDicht').addEventListener('click', () => { if ($('nietMeer').checked) localStorage.setItem('burenruzie-niet-meer', '1'); $('tekstVenster').classList.add('verborgen'); });
function toonTekst(html, nietMeer = false) { $('tekstInhoud').innerHTML = html; $('nietMeerRij').classList.toggle('verborgen', !nietMeer); $('tekstVenster').classList.remove('verborgen'); }
function wijzigingenHtml() { return '<h2>Wat is er nieuw</h2>' + VERSIES.map(v => `<h3>${v.versie} · ${v.datum}</h3><ul>${v.tekst.map(t => `<li>${t}</li>`).join('')}</ul>`).join(''); }
function toonWijzigingenNaUpdate() { const g = localStorage.getItem('beleg-versie-gezien'); localStorage.setItem('beleg-versie-gezien', VERSIE); if (g && g !== VERSIE && !localStorage.getItem('burenruzie-niet-meer')) toonTekst(wijzigingenHtml(), true); }
const MAKERS = `<h2>Makers</h2>
<p><b>Alles wat je ziet</b> is speciaal voor dit spel van klei gemaakt in Blender: de buren, de familie, de ME, DAX, de straat, het vuurwerk en de bediening.</p>
<p><b>Letters:</b> Titan One, Bungee en Permanent Marker (Google Fonts, open licentie).</p>
<p><b>Stemmen:</b> eigen opnames van Bob.</p>
<p><b>Geluid:</b> Freesound (CC0 en CC BY 4.0; namen in de README) en Kenney (CC0).</p>
<p><b>Techniek:</b> three.js en Planck.js (MIT).</p>`;

// ---------- updates ----------
const nieuwer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
let nieuweVersie = null;
async function kijkUpdate() { if (nieuweVersie || document.visibilityState !== 'visible' || !navigator.onLine) return; try { const v = (await (await fetch('versie.json?t=' + Date.now(), { cache: 'no-store' })).json()).versie; if (v && nieuwer(v, VERSIE)) { nieuweVersie = v; $('menuKnop').classList.add('bolletje'); $('bijwerken').classList.remove('verborgen'); toonBijwerkenBegin(); } } catch { } }
function toonBijwerkenBegin() { if ($('bijwerkenBegin')) return; const k = $('bijwerken').cloneNode(true); k.id = 'bijwerkenBegin'; k.addEventListener('click', bijwerken); $('beginKnoppen').prepend(k); }
function bijwerken() { location.replace(location.pathname + '?v=' + nieuweVersie + '&bijgewerkt=' + Date.now() + (online.id ? '&potje=' + online.id : '')); }
$('bijwerken').addEventListener('click', bijwerken);
kijkUpdate(); document.addEventListener('visibilitychange', kijkUpdate); setInterval(kijkUpdate, 30 * 60 * 1000);
if (location.search.includes('bijgewerkt')) history.replaceState(null, '', location.pathname + (online.uitLink ? '?potje=' + online.uitLink : ''));

// ---------- de lus ----------
let vorige = performance.now(), rest = 0, klokTekst = '';
function lus(nu) {
  requestAnimationFrame(lus);
  const dt = Math.min(0.25, (nu - vorige) / 1000); vorige = nu;
  // nieuwe stand van een ander: pas laden als het schot bij mij ook uitgewoed is (of na 3,5 s)
  if (stand.nieuweStaat && (demo || !spel || (!spel.schoten.length && !spel.vliegers.length) || nu - stand.nieuweStaat.sinds > 3500)) laadOnline();
  if (spel) {
    const h = stand.herhaling;
    if (h?.bezig && h.wacht > 0) { h.wacht -= dt; if (h.wacht <= 0) startHerhaling(); }
    if (h?.bezig && h.stand === 'traag' && performance.now() > h.traagTot) { h.stand = 'rest'; stand.tijdSchaal = 1; }
    padStap(dt);
    const ik = besturingStap(dt);
    // zware klap: het spel zelf gaat even in slow motion (geld of levens die in één beeld verdwijnen)
    { const b = spel.beurt, som = (b.euro || 0) + (b.schade || 0) * 250; if (!demo && !h?.bezig && som - (stand.vorigeSom ?? som) > 7000 && nu - (stand.traagSinds || 0) > 4000) { stand.traagSinds = nu; stand.inslagTot = nu + 4200; } stand.vorigeSom = som; }
    const sinds = nu - (stand.traagSinds || -9999), slow = h?.bezig ? 1 : sinds < 1700 ? 0.28 : sinds < 2500 ? 0.28 + 0.72 * (sinds - 1700) / 800 : 1, tempo = stand.tijdSchaal * slow; stand.tempo = tempo;
    rest += dt * tempo; let liep = false;
    if (!online.aan && !demo && (zichtbaar('menu') || zichtbaar('tekstVenster'))) rest = 0; // menu open = pauze (online niet: de ander speelt door)
    while (rest >= DT) {
      rest -= DT;
      if (!demo && !stand.herhaling?.bezig) {
        const e = spel.actief();
        if (spel.volger) { if (stand.live && e && !e.vliegt && ['actie', 'terug'].includes(spel.beurt.fase)) { e.x += (stand.live.x - e.x) * 0.12; e.y += (stand.live.y - e.y) * 0.12; liep = stand.live.loopt; } }
        else if (aiAan(spel.beurt.team)) {
          if (stand.aiLopen && spel.inActie()) { const r = computer.lopen(DT); if (r) { if (spel.loop(r, DT)) liep = true; } else if (!e.vliegt) stand.aiLopen = false; }
          if (stand.aiTerug && spel.beurt.fase === 'terug' && e) { if (stand.aiTerug === 1) { computer.terugtrekken(); stand.aiTerug = 2; } const r = computer.lopen(DT); if (r && spel.loop(r, DT)) liep = true; } // dekking zoeken
        } else if (ik.lopen && e && !e.vliegt && spel.kanBewegen()) { if (spel.loop(ik.lopen, DT)) liep = true; }
      }
      spel.stap(DT); stand.stapTel = (stand.stapTel || 0) + 1;
    }
    // klok
    if (!demo) { const b = spel.beurt, t = b.fase === 'terug' ? Math.ceil(b.terug) : b.fase === 'na' ? '' : Math.max(0, Math.ceil(b.tijd)); if (String(t) !== klokTekst) { klokTekst = String(t); if (t === 10 && b.fase === 'actie' && mensAanZet()) zeg('hurry', spel.actief()); $('klok').firstElementChild.textContent = t; $('klok').classList.toggle('bijna', b.fase === 'terug' || (t !== '' && t <= 10)); } }
    tekenBesturing(); stuurLive(nu, liep);
    const e = spel.actief(), f = e && beeld.figuren.get(e.id);
    for (const g of beeld.figuren.values()) g.loopt = false; if (f) f.loopt = liep;
    if (liep && Math.random() < dt * 4) geluid.speel(Math.random() < 0.5 ? 'stap1' : 'stap2', { volume: 0.3, x: e.x, camX: beeld.cam.x });
    // camera: schot, toestel of het figuur dat aan de beurt is; even blijven bij de inslag
    const c = beeld.cam;
    if (stand.vrij && performance.now() > stand.vrijTot && [...vingers.values()].every(f => performance.now() - f.bewogen > 4000)) stand.vrij = false;
    if (demo) { c.doelX = W / 2 + Math.sin(nu / 9000) * 400; c.doelY = 330; c.snel = 0.6; }
    else if (!stand.vrij) {
      c.doelZicht = zoomNiveau(); // elke tak hieronder mag dit bijstellen; anders blijft een oude stand (herhaling, kaars, herladen) hangen
      const engel = stand.engel && nu < stand.engel.tot && !spel.schoten.length && beeld.figuren.get(stand.engel.id);
      const zwerm = spel.schoten.filter(k => STERREN.has(k.wapen)); const s = spel.schoten[0], v = spel.vliegers.find(v => !(v.wacht > 0));
      const traag = stand.herhaling?.bezig && stand.herhaling.stand === 'traag';
      if (engel) { c.doelX = engel.groep.position.x; c.doelY = engel.groep.position.y + 45; c.snel = 4; } // kijken hoe hij wegfladdert
      else if (spel.winnaar !== null) { const w = spel.levend().filter(u => u.team === spel.winnaar)[0]; if (w) { c.doelX = w.x; c.doelY = w.y + 15 + zichtHoogte() * 0.06; } c.snel = 1.5; }
      else if (spel.beurt.fase === 'straal' && WAPENS[spel.beurt.wapen].bal && e) { c.doelX = e.x + e.kijk * c.doelZicht * 0.33; c.doelY = e.y + 60; c.snel = 3; c.doelZicht = Math.min(maxZoom(), Math.max(zoomNiveau(), beeld.standaardZicht * 1.45)); } // kaars: jezelf én de inslagen zien, want je stuurt bij
      else if (stand.herhaling?.bezig && stand.knal) { c.doelX = stand.knal.x; c.doelY = stand.knal.y + 22; c.snel = 5; c.doelZicht = zoomNiveau() * 0.72; } // herhaling: strak op de klap
      else if (zwerm.length > 3) { const n = zwerm.length, gx = zwerm.reduce((q, k) => q + k.x, 0) / n, gy = zwerm.reduce((q, k) => q + k.y, 0) / n, laag = spel.opGrond(Math.max(5, Math.min(W - 5, gx)), gy); c.doelX = gx; c.doelY = laag + Math.max(40, (gy - laag) * 0.6); c.snel = 3; c.doelZicht = Math.min(maxZoom(), Math.max(zoomNiveau(), Math.min(beeld.standaardZicht * 1.6, zoomNiveau() * 1.35))); } // sterren die neerdwarrelen: meekijken tot op de grond
      else if (stand.kijkNaar && nu < (stand.inslagTot || 0)) { c.doelX = stand.kijkNaar.x; c.doelY = stand.kijkNaar.y + 30; c.snel = 3; } // eerst de inslag zien, ook als er nog meer in de lucht hangt
      else if (s) { c.doelX = s.x + s.vx * 0.1; c.doelY = s.y; c.snel = 4; c.doelZicht = zoomNiveau() * (traag ? 0.7 : 1); }
      else if (v) { c.doelX = v.soort === 'vliegtuig' ? v.x + v.richting * 150 : v.x; c.doelY = v.y - zichtHoogte() * 0.15; c.snel = 3; c.doelZicht = zoomNiveau(); }
      else if (stand.kijkNaar && (spel.beurt.fase === 'na' || spel.beurt.fase === 'terug' || nu < (stand.inslagTot || 0))) { c.doelX = stand.kijkNaar.x; c.doelY = stand.kijkNaar.y + 30; c.snel = 3; }
      else if (padStand.doel && doelNodig()) { c.doelX = padStand.doel.x; c.doelY = padStand.doel.y; c.snel = 4; }
      else if (e) { c.doelX = e.x; c.doelY = e.y + 20 + (beeld.b < beeld.h ? zichtHoogte() * 0.04 : 0); c.snel = 3.5; c.doelZicht = zoomNiveau(); }
    }
  }
  beeld.teken(dt * Math.min(1, stand.tempo ?? 1));
}
