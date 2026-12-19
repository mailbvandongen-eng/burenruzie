// Burenruzie: alles aan elkaar geknoopt (begin, beurten, kaarten en gebaren, computer, herhaling, opslaan, updates).
import { Spel, KAARTEN, DT, BEURT_TIJD, LIJF, GEZIN } from './regels.js';
import { W, GROND, HUIS } from './wereld.js';
import { Computer } from './ai.js';
import { Beeld, KLEUR_CSS, FAMILIE } from './beeld.js';
import { Geluid } from './geluid.js';
import { icoon } from './iconen.js';
import { VERSIE, VERSIES } from './versies.js';

const $ = (id) => document.getElementById(id);
const wacht = (ms) => new Promise(ok => setTimeout(ok, ms));
const OPSLAG = 'burenruzie-spel';
const beeld = new Beeld($('spel')), geluid = new Geluid();
let spel = null, opties = null, demo = true, computer = null;
const stand = { doelX: null, richten: null, lijn: null, doel: null, vrij: false, vrijTot: 0, tijdSchaal: 1, herhaling: null, kijkNaar: null, aiLopen: false, gesprongen: 0, vastTijd: 0 };
window.__burenruzie = window.__beleg = { get spel() { return spel; }, beeld, stand, get plaatjes() { return PLAATJE; }, vulHand: () => vulHand() };

$('menuKnop').innerHTML = icoon('menu');
const MUIS = matchMedia('(hover: hover) and (pointer: fine)').matches;
$('hint').innerHTML = MUIS
  ? '<svg viewBox="0 0 40 40"><rect x="10" y="4" width="20" height="32" rx="10" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M20 4v13M10 17h20" stroke="#fff" stroke-width="2.5"/><path d="M20 5.3a8.7 8.7 0 0 1 8.7 8.7v1.7H20z" fill="#f2b632"/></svg>'
  : '<svg viewBox="0 0 40 40"><circle class="vasthouden" cx="20" cy="14" r="4" fill="none" stroke="#f2b632" stroke-width="2.5"/><circle cx="20" cy="14" r="3.2" fill="#fff"/><path d="M17 16v12c0 2 1 6 7 6s8-4 8-7v-6c0-2-3-2-3 0M23 22v-5c0-2 3-2 3 0v5M17 22c-2-1-4 0-3 3l3 5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';
$('versieKnop').textContent = $('versieKnop2').textContent = 'Versie ' + VERSIE;

// ---------- laden ----------
const PLAATJE = {};
(async () => {
  await beeld.laad(p => $('laden').firstElementChild.style.width = Math.round(p * 100) + '%');
  startDemo();
  requestAnimationFrame(lus);
  PLAATJE.frikandel = beeld.plaatje('frikandel-speciaal', { draai: [0.6, 0.2, 0.2] });
  PLAATJE.vuurwerk = beeld.plaatje('vuurwerk', { draai: [0, 0.3, -0.5] });
  PLAATJE.gasfles = beeld.plaatje('gasfles', { draai: [0.2, 0.5, -0.25] });
  PLAATJE.koekenpan = beeld.plaatje('frying-pan', { draai: [0.7, 0.6, 0] });
  PLAATJE.verhuisdoos = beeld.plaatje('cardboardBoxClosed', { draai: [0.3, -0.6, 0] });
  PLAATJE.stofzuiger = beeld.plaatje('stofzuiger', { draai: [0.6, 0.3, 0] });
  PLAATJE.vliegtuig = beeld.plaatje('vliegtuig', { draai: [0.25, -0.5, 0] });
  PLAATJE.afvalheli = beeld.plaatje(null, { groep: beeld.samen([['heli', 0.075, 0, 0.55, [0, -0.6, 0]], ['vuilnisbak', 0.2, 0, -0.1, [0, 0, 0]]]), draai: [0.15, 0, 0] });
  PLAATJE.pakketdrone = beeld.plaatje(null, { groep: beeld.samen([['drone', 0.9, 0, 0.5, [0.3, 0.4, 0]], ['cardboardBoxClosed', 1.2, -0.12, 0, [0, -0.4, 0]]]), draai: [0.15, 0, 0] });
  PLAATJE.wasmachine = beeld.plaatje(null, { groep: beeld.samen([['heli', 0.075, 0, 0.62, [0, -0.6, 0]], ['wasmachine', 0.26, 0, -0.1, [0, -0.5, 0]]]), draai: [0.15, 0, 0] });
  PLAATJE.knokploeg = beeld.plaatje(null, { draai: [0.1, 0, 0], groep: beeld.groepje(['character-worker', 'character-female-b', 'character-female-a']) });
  $('laden').classList.add('verborgen'); $('beginKnoppen').classList.remove('verborgen');
  toonVerder(); toonWijzigingenNaUpdate();
})();
function tegelPlaatje() { // (niet meer gebruikt)
  const c = document.createElement('canvas'); c.width = c.height = 192; const g = c.getContext('2d');
  g.translate(96, 100); g.rotate(-0.35); g.fillStyle = '#6f6b66'; g.fillRect(-62, -44, 124, 96); g.fillStyle = '#a7a39c'; g.fillRect(-60, -52, 120, 92);
  g.fillStyle = 'rgba(0,0,0,0.08)'; for (let i = 0; i < 40; i++) g.fillRect(-58 + Math.random() * 110, -50 + Math.random() * 84, 3, 3);
  return c.toDataURL();
}
function toonVerder() {
  let ok = false; try { const b = JSON.parse(localStorage.getItem(OPSLAG)); ok = !!(b && b.burenruzie); if (!ok) localStorage.removeItem(OPSLAG); } catch { localStorage.removeItem(OPSLAG); }
  $('verder').classList.toggle('verborgen', !ok);
}
function startDemo() {
  demo = true; computer = null; spel = new Spel({ zaad: 20261219, modus: 'samen' }); spel.rust = 1e9;
  beeld.koppel(spel); beeld.verbergWijzer = true; beeld.cam.doelZicht = beeld.standaardZicht * 1.3; beeld.cam.doelY = 230;
  for (const id of ['boven', 'hand', 'doorgeven', 'film', 'hint']) $(id).classList.add('verborgen');
}

function begin(o, bewaard = null) {
  geluid.start();
  try { spel = bewaard ? new Spel({}, bewaard) : new Spel(o); } catch { localStorage.removeItem(OPSLAG); toonVerder(); return; }
  opties = { modus: spel.modus, moeilijk: spel.moeilijk };
  demo = false; computer = new Computer(spel);
  Object.assign(stand, { richten: null, lijn: null, doelX: null, herhaling: null, tijdSchaal: 1, aiLopen: false, vrij: false });
  spel.voorAfronden = voorAfronden;
  beeld.koppel(spel); beeld.verbergWijzer = false;
  koppelGebeurtenissen();
  ['begin', 'menu', 'einde'].forEach(id => $(id).classList.add('verborgen'));
  $('boven').classList.remove('verborgen');
  beurtBegonnen({ team: spel.beurt.team });
}

// ---------- gebeurtenissen van het spel ----------
function koppelGebeurtenissen() {
  const s = spel, camX = () => beeld.cam.x, waar = (x) => ({ x, camX: camX() });
  s.op('beurt', beurtBegonnen);
  s.op('start', () => { werkHudBij(); vulHand(); kiesEerste(); });
  s.op('kaart', () => { vulHand(); stand.doel = null; beeld.verbergRichten(); });
  s.op('tijdOp', () => { stand.doelX = null; stand.richten = null; stand.lijn = null; beeld.verbergRichten(); beeld.verbergLijn(); werkHudBij(); });
  s.op('gespeeld', ({ eenheid, kaart }) => {
    if (!stand.herhaling?.bezig) stand.gespeeldOp = performance.now();
    stand.vrij = false; stand.kijkNaar = null; stand.doelX = null; toonKantKnoppen(); vulHand(); werkHudBij();
    const f = beeld.figuren.get(eenheid.id); if (f) { f.rust = null; beeld.speel(f, KAARTEN[kaart].soort === 'tik' ? 'attack-melee-right' : KAARTEN[kaart].soort === 'gooi' ? 'holding-right-shoot' : 'interact-right', { eenmaal: true, snel: 1.4 }); }
    if (KAARTEN[kaart].soort === 'gooi') geluid.speel(kaart === 'vuurwerk' ? 'fluit' : kaart === 'gasfles' ? 'sis' : 'doek', { volume: 0.7, ...waar(eenheid.x) });
    stand.doel = null; beeld.verbergRichten();
    if (kaart === 'verhuisdoos') geluid.speel('plof', { ...waar(eenheid.x) });
    if (kaart === 'knokploeg') geluid.speel('juich', { volume: 0.5, toon: 0.8 });
    beeld.verbergLijn();
  });
  s.op('nieuw', e => { beeld.maakFiguur(e); if (e.team === -2) geluid.speel('stofzuiger', { volume: 0.7, ...waar(e.x) }); });
  s.op('roep', ({ eenheid, kaart }) => {
    beeld.walkie(eenheid); geluid.speel('walkie', { volume: 0.7 }); setTimeout(() => geluid.speel('radio', { volume: 0.8 }), 200);
    const f = beeld.figuren.get(eenheid.id); if (f) beeld.speel(f, 'interact-right', { eenmaal: true, snel: 0.8 });
    setTimeout(() => geluid.speel({ vliegtuig: 'vliegtuig', afvalheli: 'heli', pakketdrone: 'drone', wasmachine: 'heli' }[kaart], { volume: 0.9 }), 1000);
  });
  s.op('drop', d => geluid.speel('doek', { volume: 0.6, toon: 0.7, ...waar(d.x) }));
  s.op('glas', d => { beeld.glas(d); geluid.speel('klang', { volume: 0.6, toon: 2, ...waar(d.x) }); });
  s.op('ziek', ({ eenheid }) => { geluid.speel('hoest', { volume: 0.7, toon: eenheid.soort === 'puber' ? 1.2 : 1, ...waar(eenheid.x) }); });
  s.op('wolken', w => beeld.werkWolkenBij(w));
  s.op('weg', ({ eenheid }) => { beeld.gruis({ x: eenheid.x, y: eenheid.y + 10, n: 12 }); });
  s.op('klap', ({ dader, doel }) => { const f = beeld.figuren.get(dader.id); if (f) beeld.speel(f, 'attack-melee-right', { eenmaal: true, snel: 1.6 }); geluid.speel(dader.team < 0 ? 'plof' : 'pan', { volume: 0.8, ...waar(doel.x) }); beeld.cam.schud = Math.max(beeld.cam.schud, 4); });
  s.op('trap', d => { geluid.speel('plof', { volume: 0.7, ...waar(d.x) }); beeld.gruis({ x: d.x, y: d.y, n: 8 }); });
  s.op('stuiter', k => geluid.speel('plof', { volume: 0.5, toon: 1.4, ...waar(k.x) }));
  const traag = () => { const h = stand.herhaling; if (h?.bezig && h.stand === 'snel') { h.stand = 'traag'; h.traagTot = performance.now() + 4500; stand.tijdSchaal = 0.3; } };
  for (const n of ['ontploffing', 'klap', 'dood', 'brok', 'plons', 'drop']) s.op(n, traag);
  s.op('ontploffing', d => {
    beeld.ontploffing(d); stand.kijkNaar = { x: d.x, y: d.y };
    if (d.wapen === 'frikandel') geluid.speel('splat', { ...waar(d.x) });
    else if (d.wapen === 'vuilnisbak') { geluid.speel('kliko', { ...waar(d.x) }); geluid.speel('splat', { volume: 0.6, ...waar(d.x) }); }
    else if (d.wapen === 'machine') { geluid.speel('inslag', { toon: 0.8, ...waar(d.x) }); geluid.speel('klang', { toon: 0.6, ...waar(d.x) }); }
    else if (d.wapen === 'stoeptegel') geluid.speel('steen', { ...waar(d.x) });
    else geluid.speel('knal', { ...waar(d.x) });
    if (d.vak?.weg > 60) geluid.speel('inslag', { volume: 0.6, ...waar(d.x) });
  });
  s.op('spetter', d => { beeld.spetter(d); geluid.speel('vuur', { volume: 0.25, ...waar(d.x) }); });
  s.op('veld', vak => beeld.werkVeldBij(s.m, vak));
  s.op('brok', d => geluid.speel('kraak', { ...waar(d.x) }));
  s.op('dreun', d => { beeld.dreun(d); geluid.speel('inslag', { volume: Math.min(1, 0.4 + d.n / 3000), toon: 0.7, ...waar(d.x) }); });
  s.op('gruis', d => beeld.gruis(d));
  s.op('vuren', v => beeld.werkVurenBij(v));
  s.op('glad', () => beeld.werkGladBij(s.gladde));
  s.op('bordje', ({ team }) => { geluid.speel('klang', { toon: 0.6 }); stand.kijkNaar = { x: s.teams[team].huis.bordje.x, y: GROND + 40 }; });
  s.op('geraakt', ({ eenheid, d }) => {
    const f = beeld.figuren.get(eenheid.id); if (f && d > 0 && !eenheid.dood) beeld.speel(f, 'emote-no', { eenmaal: true, snel: 1.6 });
    if (d > 3 && eenheid.team >= 0) geluid.speel('au' + (1 + Math.floor(Math.random() * 3)), { volume: 0.7, toon: eenheid.soort === 'puber' ? 1.25 : eenheid.soort === 'opa' ? 0.85 : 1, ...waar(eenheid.x) });
    werkHudBij();
  });
  s.op('dood', ({ eenheid }) => {
    werkHudBij(); if (eenheid.team < 0 || eenheid.verdronken) return;
    geluid.speel('val', { ...waar(eenheid.x) });
    // de ambulance komt het gezinslid ophalen
    const h = s.teams[eenheid.team].huis, x = h.spiegel ? h.x0 + HUIS.b + 60 : h.x0 - 60;
    setTimeout(() => { if (spel === s) { beeld.ambulance(x, h.spiegel ? 1 : -1); geluid.speel('motor', { volume: 0.6, ...waar(x) }); } }, 900);
    setTimeout(() => { const f = beeld.figuren.get(eenheid.id); if (f && spel === s) f.groep.visible = false; }, 3300);
  });
  s.op('plons', d => { beeld.plons(d); geluid.speel('plons', { volume: d.groot ? 1 : 0.6, ...waar(d.x) }); stand.kijkNaar = { x: d.x, y: d.y + 40 }; });
  s.op('water', () => geluid.speel('plons', { volume: 0.5, toon: 0.7 }));
  s.op('sprong', e => { const f = beeld.figuren.get(e.id); if (f) beeld.speel(f, 'jump', { eenmaal: true, terug: 'fall', snel: 1.4 }); });
  s.op('geland', ({ eenheid, v }) => { if (v > 200) geluid.speel('plof', { volume: Math.min(1, v / 600), ...waar(eenheid.x) }); });
  s.op('terug', () => beeld.herstelFiguren());
  s.op('einde', ({ winnaar }) => {
    localStorage.removeItem(OPSLAG); $('hand').classList.add('verborgen');
    setTimeout(() => { for (const f of beeld.figuren.values()) if (!f.e.dood && f.e.team === winnaar) beeld.speel(f, 'emote-yes'); geluid.speel('juich', { volume: 0.8 }); }, 600);
    setTimeout(() => toonEinde(winnaar), 3200);
  });
}

function beurtBegonnen({ team }) {
  if (!spel || demo) return;
  Object.assign(stand, { richten: null, lijn: null, doelX: null, vrij: false, kijkNaar: null, aiLopen: false, herhaling: null, tijdSchaal: 1 });
  $('film').classList.add('verborgen'); beeld.verbergRichten(); beeld.verbergLijn(); toonKantKnoppen();
  for (const f of beeld.figuren.values()) f.rust = null;
  try { localStorage.setItem(OPSLAG, JSON.stringify(spel.bewaar())); } catch { }
  werkHudBij(); vulHand();
  const s0 = spel, nr = spel.beurtNr, nog = () => spel === s0 && spel.beurtNr === nr && spel.winnaar === null;
  if (spel.teams[team].ai) { computerBeurt(nog).catch(() => { if (nog() && spel.inActie()) spel.stopBeurt(); }); return; }
  if (spel.modus === 'samen') { $('doorgeven').classList.remove('verborgen'); $('doorgeven').querySelector('.beurtStip').style.background = KLEUR_CSS[team]; }
  else setTimeout(() => { if (nog()) spel.begin(); }, 900);
}
function kiesEerste() { if (mensAanZet() && !spel.beurt.kaart) { const k = spel.beurt.hand.find(k => KAARTEN[k].pijn) || spel.beurt.hand[0]; spel.kies(k); } }
$('doorgeven').addEventListener('click', () => { $('doorgeven').classList.add('verborgen'); geluid.start(); spel?.begin(); });

// ---------- hand ----------
const mensAanZet = () => spel && !demo && spel.inActie() && !spel.teams[spel.beurt.team].ai && !stand.herhaling;
function vulHand() {
  if (!spel || demo) return;
  const b = spel.beurt, mens = !spel.teams[b.team].ai && spel.winnaar === null;
  $('hint').classList.toggle('verborgen', !mens || !!b.gespeeld || !spel.inActie());
  $('hand').classList.toggle('verborgen', !mens || !!b.gespeeld);
  $('hand').classList.toggle('wacht', !spel.inActie());
  $('hand').innerHTML = b.hand.map((k, i) => `<button class="kaart ${b.kaart === k && i === b.hand.indexOf(k) ? 'aan' : ''} ${['knokploeg', 'vliegtuig'].includes(k) ? 'zeldzaam' : ''}" data-kaart="${k}" aria-label="${KAARTEN[k].naam}"><img src="${PLAATJE[k]}" alt=""></button>`).join('');
}
$('hand').addEventListener('click', ev => {
  const k = ev.target.closest('[data-kaart]')?.dataset.kaart; if (!k || !mensAanZet()) return;
  geluid.speel('doek', { volume: 0.4 });
  spel.kies(k);
});
function toonKantKnoppen() {}

// ---------- besturing ----------
// Laptop: wijs met de muis (vizier), rechtermuisknop = aanvallen, linkermuisknop = lopen.
// Telefoon: tik = lopen, lang drukken = vizier (schuif om te mikken), loslaten = aanvallen. Loslaten op je eigen figuur = toch niet.
const vingers = new Map(); let gebaar = null, lang = null;
const canvas = beeld.renderer.domElement;
canvas.addEventListener('contextmenu', ev => ev.preventDefault());
function richtOp(px, py, opMij = false) {
  if (!mensAanZet() || !spel.beurt.kaart) { stand.doel = null; beeld.verbergRichten(); return; }
  const e = spel.actief(), k = spel.beurt.kaart, w = KAARTEN[k], p = beeld.naarWereld(px, py);
  const arg = opMij ? null : spel.kanSpelen(k, { x: p.x, y: p.y });
  stand.doel = { x: p.x, y: p.y, geldig: !!arg };
  const punten = [];
  if (arg && w.soort === 'gooi') spel.baan(e.x, e.y + 18, arg.hoek, arg.kracht * GEZIN[e.soort].worp, k, 0.7, e.id, punten);
  if (arg && w.soort === 'gooi') e.kijk = Math.cos(arg.hoek) >= 0 ? 1 : -1; else if (!opMij) e.kijk = p.x >= e.x ? 1 : -1;
  const f = beeld.figuren.get(e.id); if (f) f.rust = w.soort === 'gooi' ? 'holding-right' : null;
  beeld.toonDoel(e, p.x, p.y, !!arg, punten, w.bereik || 0, w.soort === 'lucht');
}
function valAan() {
  const d = stand.doel; stand.doel = null; beeld.verbergRichten();
  if (!d || !d.geldig || !mensAanZet()) { const f = beeld.figuren.get(spel?.actief()?.id); if (f) f.rust = null; return false; }
  return spel.speel(spel.beurt.kaart, { x: d.x, y: d.y });
}
canvas.addEventListener('pointerdown', ev => {
  geluid.start(); canvas.setPointerCapture?.(ev.pointerId);
  if (ev.pointerType === 'mouse' && ev.button === 2) { richtOp(ev.clientX, ev.clientY); valAan(); return; }
  vingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, t0: performance.now(), ts0: ev.timeStamp });
  if (vingers.size === 2) { clearTimeout(lang); const [a, b] = [...vingers.values()]; gebaar = { soort: 'knijp', afstand: Math.hypot(a.x - b.x, a.y - b.y), zicht: beeld.cam.doelZicht }; stand.doel = null; beeld.verbergRichten(); return; }
  gebaar = { soort: 'schuif' };
  if (ev.pointerType !== 'mouse' && mensAanZet()) {
    clearTimeout(lang);
    lang = setTimeout(() => { const v = vingers.get(ev.pointerId); if (!v || gebaar?.soort !== 'schuif' || Math.hypot(v.x - v.x0, v.y - v.y0) > 12) return; gebaar = { soort: 'vizier' }; navigator.vibrate?.(15); richtOp(v.x, v.y - 60); }, 380);
  }
});
canvas.addEventListener('pointermove', ev => {
  const v = vingers.get(ev.pointerId);
  if (!v) { if (ev.pointerType === 'mouse') richtOp(ev.clientX, ev.clientY); return; }
  const dx = ev.clientX - v.x, dy = ev.clientY - v.y; v.x = ev.clientX; v.y = ev.clientY;
  if (!gebaar) return;
  if (gebaar.soort === 'knijp' && vingers.size === 2) { const [a, b] = [...vingers.values()]; beeld.cam.doelZicht = Math.max(260, Math.min(1900, gebaar.zicht * gebaar.afstand / Math.hypot(a.x - b.x, a.y - b.y))); return; }
  if (gebaar.soort === 'vizier') { const e = spel.actief(), me = e && beeld.naarScherm(e.x, e.y + 14); richtOp(ev.clientX, ev.clientY - 60, me && Math.hypot(me.x - ev.clientX, me.y - ev.clientY) < 30); return; }
  if (gebaar.soort === 'schuif' && Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) > 10) {
    clearTimeout(lang);
    stand.vrij = true; stand.vrijTot = performance.now() + 3000; const f = beeld.cam.zicht / beeld.b, c = beeld.cam;
    c.doelX -= dx * f; c.doelY += dy * f; c.x -= dx * f; c.y += dy * f;
  }
});
const loslaten = ev => {
  clearTimeout(lang);
  const v = vingers.get(ev.pointerId); vingers.delete(ev.pointerId); if (!v) return;
  // de echte duur van de aanraking (ook als het beeld even hapert)
  const kort = ev.timeStamp - v.ts0 < 380, stil = Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) < 10;
  if (gebaar?.soort === 'vizier' && kort && stil) { stand.doel = null; beeld.verbergRichten(); gebaar = { soort: 'schuif' }; }
  if (gebaar?.soort === 'vizier') valAan();
  else if (gebaar?.soort === 'schuif' && stil && kort && mensAanZet()) {
    const p = beeld.naarWereld(ev.clientX, ev.clientY); stand.doelX = Math.max(10, Math.min(W - 10, p.x)); stand.gesprongen = 0; stand.vastTijd = 0; // tik: lopen
  }
  if (vingers.size === 0) gebaar = null;
};
canvas.addEventListener('pointerup', loslaten); canvas.addEventListener('pointercancel', loslaten);
canvas.addEventListener('wheel', ev => { ev.preventDefault(); beeld.cam.doelZicht = Math.max(260, Math.min(1900, beeld.cam.doelZicht * (1 + ev.deltaY * 0.0012))); }, { passive: false });

// ---------- de computer ----------
async function computerBeurt(nog) {
  await wacht(900); if (!nog()) return;
  spel.begin(); await wacht(150); if (!nog()) return;
  const plan = computer.bedenk(); spel.kies(plan.kaart);
  stand.aiLopen = true;
  while (nog() && spel.inActie() && stand.aiLopen) await wacht(50);
  while (nog() && spel.actief()?.vliegt) await wacht(50);
  if (!nog() || !spel.inActie()) return;
  await wacht(350);
  const e = spel.actief(), k = plan.kaart, w = KAARTEN[k], arg = computer.zet();
  if (w.soort === 'gooi') {
    e.kijk = Math.cos(arg.hoek) >= 0 ? 1 : -1; const f = beeld.figuren.get(e.id); if (f) f.rust = 'holding-right';
    const start = e.kijk > 0 ? 0.5 : Math.PI - 0.5, t0 = performance.now();
    while (nog() && spel.inActie()) {
      const t = Math.min(1, (performance.now() - t0) / 1100), q = t * t * (3 - 2 * t), hoek = start + (arg.hoek - start) * q, kracht = 0.2 + (arg.kracht - 0.2) * q;
      const punten = []; spel.baan(e.x, e.y + 18, hoek, kracht * GEZIN[e.soort].worp, k, 0.32, e.id, punten);
      beeld.toonRichten(e, hoek, kracht, punten, { x: e.x - Math.cos(hoek) * (20 + kracht * 60), y: e.y + 18 - Math.sin(hoek) * (20 + kracht * 60) });
      if (t >= 1) break; await wacht(16);
    }
    await wacht(250); beeld.verbergRichten();
  } else if (arg && arg.x !== undefined) { // aanwijzen: vizier verschuift naar het doel
    const t0 = performance.now(), x0 = e.x, y0 = e.y + 40;
    while (nog() && spel.inActie()) { const t = Math.min(1, (performance.now() - t0) / 900), q = t * t * (3 - 2 * t); beeld.toonDoel(e, x0 + (arg.x - x0) * q, y0 + (arg.y - y0) * q, true, [], w.bereik || 0, w.soort === 'lucht'); if (t >= 1) break; await wacht(16); }
    await wacht(250); beeld.verbergRichten();
  } else await wacht(400);
  if (!nog() || !spel.inActie()) return;
  if (!spel.speel(k, arg)) { const g = spel.beurt.hand.find(x => KAARTEN[x].soort === 'gooi'); if (g) spel.speel(g, { hoek: e.kijk > 0 ? 0.8 : Math.PI - 0.8, kracht: 0.7 }); else spel.stopBeurt(); }
}

// ---------- herhaling na een flinke treffer ----------
function voorAfronden() {
  const b = spel.beurt, h = stand.herhaling;
  if (h?.bezig) { if (h.wacht > 0) return true; stand.herhaling = { klaar: true }; stand.tijdSchaal = 1; $('film').classList.add('verborgen'); return false; }
  if (h?.klaar || !spel.momentopname || !(b.schade >= 40 || b.doden > 0)) return false;
  stand.herhaling = { bezig: true, wacht: 1.0 }; return true;
}
function startHerhaling() {
  const o = spel.momentopname;
  spel.terugNaar(o); werkHudBij(); spel.speel(o.k, o.arg);
  stand.herhaling.stand = 'snel'; stand.tijdSchaal = 4; $('film').classList.remove('verborgen'); // snel door tot de eerste klap
}

// ---------- HUD ----------
function werkHudBij() {
  if (!spel || demo) return;
  const b = spel.beurt;
  spel.teams.forEach((t, i) => {
    const el = $('team' + i), alle = spel.eenheden.filter(e => e.team === i), hp = alle.reduce((s, e) => s + (e.dood ? 0 : Math.max(0, e.hp)), 0), max = alle.reduce((s, e) => s + e.max, 0);
    el.querySelector('.hp').style.width = (100 * hp / max) + '%'; el.classList.toggle('beurt', b && b.team === i && spel.winnaar === null);
  });
  const w = Math.max(-1, Math.min(1, spel.wind)), wi = $('wind').firstElementChild;
  wi.style.left = (50 + Math.min(0, w) * 50) + '%'; wi.style.width = Math.abs(w) * 50 + '%';
}
function werkKlokBij() {
  if (!spel || demo) return;
  const t = Math.max(0, Math.ceil(spel.beurt.tijd));
  $('klok').firstElementChild.textContent = spel.beurt.fase === 'na' ? '' : t;
  $('klok').classList.toggle('bijna', t <= 10 && spel.inActie());
}

// ---------- einde ----------
function toonEinde(winnaar) {
  const s = $('eindSchild'); s.innerHTML = ''; s.style.background = winnaar >= 0 ? KLEUR_CSS[winnaar] : '#888'; s.style.borderRadius = '50%'; s.style.border = '6px solid #fff';
  $('einde').classList.remove('verborgen');
}
$('nogEens').addEventListener('click', () => begin({ ...opties, zaad: undefined }));
$('naarBegin').addEventListener('click', () => { $('einde').classList.add('verborgen'); naarBegin(); });
function naarBegin() { startDemo(); $('begin').classList.remove('verborgen'); $('menu').classList.add('verborgen'); toonVerder(); }

// ---------- begin en menu ----------
document.querySelectorAll('[data-niveau]').forEach(k => k.addEventListener('click', () => begin({ modus: 'computer', moeilijk: +k.dataset.niveau })));
$('samen').addEventListener('click', () => begin({ modus: 'samen', moeilijk: 2 }));
$('verder').addEventListener('click', () => { try { begin(null, JSON.parse(localStorage.getItem(OPSLAG))); } catch { localStorage.removeItem(OPSLAG); toonVerder(); } });
$('menuKnop').addEventListener('click', () => { $('menuGeluid').textContent = geluid.aan ? 'Geluid uit' : 'Geluid aan'; $('menu').classList.remove('verborgen'); });
$('menuVerder').addEventListener('click', () => $('menu').classList.add('verborgen'));
$('menuNieuw').addEventListener('click', () => naarBegin());
$('menuGeluid').addEventListener('click', () => { geluid.start(); geluid.zetAan(!geluid.aan); $('menuGeluid').textContent = geluid.aan ? 'Geluid uit' : 'Geluid aan'; });
$('menuMakers').addEventListener('click', () => toonTekst(MAKERS));
for (const id of ['versieKnop', 'versieKnop2']) $(id).addEventListener('click', () => toonTekst(wijzigingenHtml()));
$('tekstDicht').addEventListener('click', () => { if ($('nietMeer').checked) localStorage.setItem('burenruzie-niet-meer', '1'); $('tekstVenster').classList.add('verborgen'); });
function toonTekst(html, nietMeer = false) { $('tekstInhoud').innerHTML = html; $('nietMeerRij').classList.toggle('verborgen', !nietMeer); $('tekstVenster').classList.remove('verborgen'); }
function wijzigingenHtml() { return '<h2>Wat is er nieuw</h2>' + VERSIES.map(v => `<h3>${v.versie} · ${v.datum}</h3><ul>${v.tekst.map(t => `<li>${t}</li>`).join('')}</ul>`).join(''); }
function toonWijzigingenNaUpdate() {
  const gezien = localStorage.getItem('beleg-versie-gezien'); localStorage.setItem('beleg-versie-gezien', VERSIE);
  if (gezien && gezien !== VERSIE && !localStorage.getItem('burenruzie-niet-meer')) toonTekst(wijzigingenHtml(), true);
}
const MAKERS = `<h2>Makers</h2>
<p><b>Gezinnen en knokploeg:</b> Mini Characters van Kenney (CC0).</p>
<p><b>Meubels, verhuisdoos:</b> Furniture Kit van Kenney (CC0). <b>Huizen in de verte, bomen:</b> City Kit Suburban van Kenney (CC0). <b>Ambulance en auto's:</b> Car Kit van Kenney (CC0). <b>Frikandel speciaal en koekenpan:</b> Food Kit van Kenney (CC0). <b>Ton:</b> Survival Kit van Kenney (CC0).</p>
<p><b>Uit Poly Pizza:</b> sproeivliegtuigje, robotstofzuiger, walkietalkie (Poly by Google, CC BY 3.0); helikopter (jeremy, CC BY 3.0); drone (Silly Fear, CC BY 3.0); vuurpijl (Josh Graham, CC BY 3.0); vuilnisbak, wasmachine, vuilniszak (Quaternius, CC0); gasfles (CreativeTrio, CC0).</p>
<p><b>Lucht en grond:</b> Poly Haven (CC0).</p>
<p><b>Geluid:</b> Freesound: egomassive, Atrius1, magnuswaker, mglennsound, StevenMyat_, MrFossy, felix.blume, Whiprealgood, itinerantmonk108, ReadeOnly, lolamadeus, AndrewAlexander, TheNashvilleJason, monosfera, Guardian2433, ciaranm758, TRP, henrikcederblad, Leemuffin, SEF7 (CC0); Artninja, Hybrid_V, copyc4t (CC BY 4.0). Kenney RPG Audio en Impact Sounds (CC0).</p>
<p><b>Menusymbool:</b> game-icons.net (CC BY 3.0): Delapouite. <b>Techniek:</b> three.js (MIT), meshoptimizer (MIT).</p>`;

// ---------- updates: kijk bij openen, bij terugkomen en elk halfuur ----------
const nieuwer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
let nieuweVersie = null;
async function kijkUpdate() {
  if (nieuweVersie || document.visibilityState !== 'visible' || !navigator.onLine) return;
  try { const v = (await (await fetch('versie.json?t=' + Date.now(), { cache: 'no-store' })).json()).versie; if (v && nieuwer(v, VERSIE)) { nieuweVersie = v; $('menuKnop').classList.add('bolletje'); $('bijwerken').classList.remove('verborgen'); toonBijwerkenBegin(); } } catch { }
}
function toonBijwerkenBegin() { if ($('bijwerkenBegin')) return; const k = $('bijwerken').cloneNode(true); k.id = 'bijwerkenBegin'; k.addEventListener('click', bijwerken); $('beginKnoppen').prepend(k); }
function bijwerken() { location.replace(location.pathname + '?v=' + nieuweVersie + '&bijgewerkt=' + Date.now()); }
$('bijwerken').addEventListener('click', bijwerken);
kijkUpdate(); document.addEventListener('visibilitychange', kijkUpdate); setInterval(kijkUpdate, 30 * 60 * 1000);
if (location.search.includes('bijgewerkt')) history.replaceState(null, '', location.pathname);

// ---------- de lus ----------
let vorige = performance.now(), rest = 0, stapTijd = 0;
function lus(nu) {
  requestAnimationFrame(lus);
  const dt = Math.min(0.1, (nu - vorige) / 1000); vorige = nu;
  if (spel) {
    const h = stand.herhaling;
    if (h?.bezig && h.wacht > 0) { h.wacht -= dt; if (h.wacht <= 0) startHerhaling(); }
    if (h?.bezig && h.stand === 'traag' && performance.now() > h.traagTot) { h.stand = 'rest'; stand.tijdSchaal = 2; }
    rest += dt * stand.tijdSchaal; let liep = false;
    while (rest >= DT) {
      rest -= DT;
      if (!demo && spel.inActie() && !stand.herhaling?.bezig) {
        const e = spel.actief();
        if (spel.teams[spel.beurt.team].ai) { if (stand.aiLopen) { const r = computer.lopen(DT); if (r) { if (spel.loop(r, DT)) liep = true; } else if (!e.vliegt) stand.aiLopen = false; } }
        else if (stand.doelX !== null && e && !e.vliegt) {
          const d = stand.doelX - e.x;
          if (Math.abs(d) < 2) stand.doelX = null;
          else if (spel.loop(Math.sign(d), DT)) { liep = true; stand.vastTijd = 0; }
          else { stand.vastTijd += DT; if (stand.vastTijd > 0.2) { if (stand.gesprongen < 2) { spel.spring(); stand.gesprongen++; stand.vastTijd = 0; } else stand.doelX = null; } }
        }
      }
      spel.stap(DT);
    }
    werkKlokBij();
    const e = spel.actief(), f = e && beeld.figuren.get(e.id);
    for (const g of beeld.figuren.values()) g.loopt = false;
    for (const k of spel.levend(-1)) { const g = beeld.figuren.get(k.id); if (g) { g.loopt = !k.vliegt; g.snel = true; } }
    if (f) f.loopt = liep;
    if (liep) { stapTijd -= dt; if (stapTijd <= 0) { stapTijd = 0.3; geluid.speel(Math.random() < 0.5 ? 'stap1' : 'stap2', { volume: 0.35, x: e.x, camX: beeld.cam.x }); } }
    // camera: het schot of vliegtuig volgen, daar even blijven, anders het gezinslid
    const c = beeld.cam;
    if (stand.vrij && performance.now() > stand.vrijTot && vingers.size === 0) stand.vrij = false;
    if (demo) { c.doelX = W / 2 + Math.sin(nu / 9000) * 700; c.snel = 0.6; }
    else if (!stand.vrij) {
      const s = spel.schoten.find(s => s.wapen !== 'klodder') || spel.schoten[0], v = spel.vliegers.find(v => !(v.wacht > 0)), kn = spel.levend(-1)[0] || spel.levend(-2)[0];
      const traag = stand.herhaling?.bezig && !(stand.herhaling.wacht > 0);
      if (spel.winnaar !== null) { const t = spel.teams[spel.winnaar >= 0 ? 1 - spel.winnaar : 0]; c.doelX = t.huis.x0 + HUIS.b / 2; c.doelY = GROND + 90; c.snel = 1.5; }
      else if (v && !s) { c.doelX = v.toestel === 'vliegtuig' ? v.x + v.ux * 80 : (v.x + v.doelX) / 2; c.doelY = v.y - 60; c.snel = 3; c.doelZicht = beeld.standaardZicht * 1.25; }
      else if (s) { c.doelX = s.x + s.vx * 0.12; c.doelY = s.y; c.snel = traag ? 6 : 4; c.doelZicht = beeld.standaardZicht * (traag ? 0.75 : 1.15); }
      else if (kn && spel.beurt.fase === 'na') { c.doelX = kn.x; c.doelY = kn.y + 40; c.snel = 2.5; }
      else if (stand.kijkNaar && spel.beurt.fase === 'na') { c.doelX = stand.kijkNaar.x; c.doelY = stand.kijkNaar.y + 30; c.snel = 3; c.doelZicht = beeld.standaardZicht * (traag ? 0.8 : 1); }
      else if (e && gebaar?.soort !== 'vizier' && !stand.doel) { c.doelX = e.x; c.doelY = e.y + 40; c.snel = 3; c.doelZicht += (beeld.standaardZicht - c.doelZicht) * Math.min(1, dt * 2); }
    }
  }
  beeld.teken(dt * (stand.tijdSchaal < 1 ? stand.tijdSchaal : 1));
}
