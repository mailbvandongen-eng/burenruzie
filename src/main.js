// Beleg: alles aan elkaar geknoopt (begin, wapenkeuze, beurten, bediening, computer, herhaling, opslaan, updates).
import { Spel, WAPENS, KIESBAAR, MAX_EXTRA, DT, BEURT_TIJD } from './regels.js';
import { W } from './wereld.js';
import { Computer, besteSchot, RUIS } from './ai.js';
import { Beeld, KLEUR_CSS } from './beeld.js';
import { Geluid } from './geluid.js';
import { icoon } from './iconen.js';
import { VERSIE, VERSIES } from './versies.js';

const $ = (id) => document.getElementById(id);
const wacht = (ms) => new Promise(ok => setTimeout(ok, ms));
const OPSLAG = 'beleg-spel', KEUZE = 'beleg-wapens';
const beeld = new Beeld($('spel')), geluid = new Geluid();
let spel = null, opties = null, demo = true, computer = null;
const stand = { doelX: null, richten: null, vrij: false, vrijTot: 0, tijdSchaal: 1, herhaling: null, kijkNaar: null, doorgeven: false, aiLopen: false, gesprongen: 0, vastTijd: 0 };
window.__beleg = { get spel() { return spel; }, beeld, stand, get plaatjes() { return PLAATJE; } };

$('menuKnop').innerHTML = icoon('menu');
$('versieKnop').textContent = $('versieKnop2').textContent = 'Versie ' + VERSIE;

// ---------- laden ----------
const PLAATJE = {};
(async () => {
  await beeld.laad(p => $('laden').firstElementChild.style.width = Math.round(p * 100) + '%');
  startDemo();
  requestAnimationFrame(lus);
  const draai = { pistool: [0.2, -1.57, 0], granaat: [0.2, 0.4, 0], bazooka: [0.2, -1.57, 0], kanon: [0.25, -0.9, 0], kruisboog: [0.4, 1.57, 0.3], vuurpot: [0.3, 0.4, 0], geweer: [0.2, -1.57, 0], kruitvat: [0.3, 0.4, 0] };
  for (const k in WAPENS) PLAATJE[k] = beeld.plaatje(WAPENS[k].model, { draai: draai[k] });
  $('laden').classList.add('verborgen'); $('beginKnoppen').classList.remove('verborgen');
  toonVerder();
  toonWijzigingenNaUpdate();
})();
function toonVerder() {
  let ok = false; try { const b = JSON.parse(localStorage.getItem(OPSLAG)); ok = !!(b && b.wapens && b.beurt && b.beurt.fase !== undefined && b.beurt.tijd <= BEURT_TIJD); if (!ok) localStorage.removeItem(OPSLAG); } catch { localStorage.removeItem(OPSLAG); }
  $('verder').classList.toggle('verborgen', !ok);
}

function startDemo() {
  demo = true; computer = null; spel = new Spel({ zaad: 20261218, modus: 'samen' }); spel.rust = 1e9;
  beeld.koppel(spel); beeld.verbergWijzer = true; beeld.cam.doelZicht = beeld.standaardZicht * 1.25; beeld.cam.doelY = 470;
  for (const id of ['boven', 'wapenbalk', 'doorgeven', 'film']) $(id).classList.add('verborgen');
}

// ---------- wapens kiezen (vóór het spel) ----------
let keuze = (() => { try { const k = JSON.parse(localStorage.getItem(KEUZE)); if (Array.isArray(k)) { const g = k.filter(x => KIESBAAR.includes(x)).slice(0, MAX_EXTRA); if (g.length) return g; } } catch { } return ['granaat', 'bazooka']; })();
function toonKeuze(o) {
  opties = o; $('begin').classList.add('verborgen'); $('keuze').classList.remove('verborgen');
  $('keuzeWapens').innerHTML = Object.entries(WAPENS).map(([k, w]) => `<button class="keuzeWapen ${w.vast ? 'vast' : w.later ? 'later' : keuze.includes(k) ? 'aan' : ''}" data-wapen="${k}" ${w.later ? 'disabled' : ''}><img src="${PLAATJE[k]}" alt="">${w.naam}</button>`).join('');
}
$('keuzeWapens').addEventListener('click', ev => {
  const k = ev.target.closest('[data-wapen]')?.dataset.wapen; if (!k || !KIESBAAR.includes(k)) return;
  if (keuze.includes(k)) { if (keuze.length > 1) keuze = keuze.filter(x => x !== k); } else { keuze.push(k); if (keuze.length > MAX_EXTRA) keuze.shift(); }
  localStorage.setItem(KEUZE, JSON.stringify(keuze)); geluid.start(); geluid.speel('doek', { volume: 0.4 }); toonKeuze(opties);
});
$('keuzeStart').addEventListener('click', () => { $('keuze').classList.add('verborgen'); begin({ ...opties, wapens: keuze }); });
$('keuzeTerug').addEventListener('click', () => { $('keuze').classList.add('verborgen'); $('begin').classList.remove('verborgen'); });

function begin(o, bewaard = null) {
  geluid.start();
  try { spel = bewaard ? new Spel({}, bewaard) : new Spel(o); } catch { localStorage.removeItem(OPSLAG); toonVerder(); return; }
  opties = { modus: spel.modus, moeilijk: spel.moeilijk, wapens: spel.wapens.slice(1) };
  demo = false; computer = new Computer(spel);
  Object.assign(stand, { richten: null, doelX: null, herhaling: null, tijdSchaal: 1, aiLopen: false, vrij: false });
  spel.voorAfronden = voorAfronden;
  beeld.koppel(spel); beeld.verbergWijzer = false;
  koppelGebeurtenissen();
  ['begin', 'menu', 'einde', 'keuze'].forEach(id => $(id).classList.add('verborgen'));
  $('boven').classList.remove('verborgen');
  geluid.speel('hoorn', { volume: 0.55 });
  vulWapenbalk();
  beurtBegonnen({ team: spel.beurt.team });
}

// ---------- gebeurtenissen van het spel ----------
function koppelGebeurtenissen() {
  const s = spel, camX = () => beeld.cam.x;
  s.op('beurt', beurtBegonnen);
  s.op('start', () => { werkHudBij(); beeld.geefWapen(s.actief(), s.beurt.wapen); });
  s.op('wapen', w => { beeld.geefWapen(s.actief(), w); werkWapenbalkBij(); geluid.speel('doek', { volume: 0.4 }); });
  s.op('tijdOp', () => { stand.doelX = null; stand.richten = null; beeld.verbergRichten(); werkHudBij(); });
  s.op('schot', ({ eenheid, wapen }) => {
    stand.vrij = false; stand.kijkNaar = null; stand.doelX = null;
    const f = beeld.figuren.get(eenheid.id);
    if (f) { f.rust = null; beeld.speel(f, { pistool: '1H_Ranged_Shoot', granaat: 'Throw', bazooka: '2H_Ranged_Shoot', kanon: 'Interact' }[wapen] || 'Throw', { eenmaal: true, snel: 1.3 }); }
    if (wapen === 'granaat') setTimeout(() => beeld.geefWapen(null), 250);
    geluid.speel({ pistool: 'klang', granaat: 'doek', bazooka: 'knal', kanon: 'inslag' }[wapen], { volume: wapen === 'bazooka' ? 0.5 : 0.8, toon: wapen === 'pistool' ? 1.8 : wapen === 'kanon' ? 0.6 : 1, x: eenheid.x, camX: camX() });
    if (wapen === 'kanon') beeld.ontploffing({ x: eenheid.x + eenheid.kijk * 22, y: eenheid.y + 12, wapen: 'pistool', straal: 14 });
    werkHudBij();
  });
  s.op('kogel', k => geluid.speel('klang', { volume: 0.6, toon: 1.8, x: k.x, camX: camX() }));
  s.op('stuiter', k => geluid.speel('plof', { volume: 0.5, toon: 1.4, x: k.x, camX: camX() }));
  s.op('ontploffing', d => {
    beeld.ontploffing(d); stand.kijkNaar = { x: d.x, y: d.y };
    if (d.wapen === 'pistool') geluid.speel('pijlhout', { volume: 0.6, toon: 1.3, x: d.x, camX: camX() });
    else if (d.straal > 55) geluid.speel('inslag', { toon: 0.85, x: d.x, camX: camX() });
    else geluid.speel('knal', { x: d.x, camX: camX() });
  });
  s.op('veld', vak => beeld.werkVeldBij(s.m, vak));
  s.op('geraakt', ({ eenheid, d }) => {
    const f = beeld.figuren.get(eenheid.id); if (f && d > 0) beeld.speel(f, d > 20 ? 'Hit_B' : 'Hit_A', { eenmaal: true, snel: 1.3 });
    if (d > 3) geluid.speel('au' + (1 + Math.floor(Math.random() * 3)), { volume: 0.7, toon: eenheid.soort === 'schutter' || eenheid.soort === 'magier' ? 1.15 : 0.95, x: eenheid.x, camX: camX() });
    werkHudBij();
  });
  s.op('dood', ({ eenheid }) => { if (!eenheid.verdronken) geluid.speel('val', { x: eenheid.x, camX: camX() }); werkHudBij(); });
  s.op('plons', d => { beeld.plons(d); geluid.speel('plons', { volume: d.groot ? 1 : 0.6, x: d.x, camX: camX() }); stand.kijkNaar = { x: d.x, y: d.y + 40 }; });
  s.op('water', () => geluid.speel('plons', { volume: 0.5, toon: 0.7 }));
  s.op('sprong', e => { const f = beeld.figuren.get(e.id); if (f) beeld.speel(f, 'Jump_Start', { eenmaal: true, terug: 'Jump_Idle', snel: 1.8 }); });
  s.op('geland', ({ eenheid, v }) => { if (v > 200) geluid.speel('plof', { volume: Math.min(1, v / 600), x: eenheid.x, camX: camX() }); });
  s.op('einde', ({ winnaar }) => {
    localStorage.removeItem(OPSLAG); $('wapenbalk').classList.add('verborgen');
    setTimeout(() => { for (const f of beeld.figuren.values()) if (!f.e.dood && f.e.team === winnaar) beeld.speel(f, 'Cheer'); geluid.speel('juich', { volume: 0.8 }); }, 600);
    setTimeout(() => toonEinde(winnaar), 3000);
  });
}

function beurtBegonnen({ team }) {
  if (!spel || demo) return;
  Object.assign(stand, { richten: null, doelX: null, vrij: false, kijkNaar: null, aiLopen: false, herhaling: null, tijdSchaal: 1 });
  $('film').classList.add('verborgen'); beeld.verbergRichten();
  for (const f of beeld.figuren.values()) f.rust = null;
  beeld.geefWapen(null);
  try { localStorage.setItem(OPSLAG, JSON.stringify(spel.bewaar())); } catch { }
  werkHudBij();
  const s0 = spel, nr = spel.beurtNr;
  const nog = () => spel === s0 && spel.beurtNr === nr && spel.winnaar === null;
  if (spel.teams[team].ai) { computerBeurt(nog); return; }
  if (spel.modus === 'samen') {
    stand.doorgeven = true; $('doorgeven').classList.remove('verborgen'); $('doorgeven').querySelector('.beurtStip').style.background = KLEUR_CSS[team];
  } else setTimeout(() => { if (nog()) spel.begin(); }, 900);
}
$('doorgeven').addEventListener('click', () => { stand.doorgeven = false; $('doorgeven').classList.add('verborgen'); geluid.start(); spel?.begin(); });

// ---------- wapenbalk ----------
function vulWapenbalk() {
  $('wapenbalk').innerHTML = spel.wapens.map(k => `<button class="wapenKnop" data-wapen="${k}" aria-label="${WAPENS[k].naam}"><img src="${PLAATJE[k]}" alt=""></button>`).join('');
}
function werkWapenbalkBij() {
  if (!spel || demo) return;
  const mens = !spel.teams[spel.beurt.team].ai && spel.winnaar === null;
  $('wapenbalk').classList.toggle('verborgen', !mens);
  $('wapenbalk').classList.toggle('wacht', !spel.inActie());
  for (const k of $('wapenbalk').children) k.classList.toggle('aan', k.dataset.wapen === spel.beurt.wapen);
}
$('wapenbalk').addEventListener('click', ev => { const k = ev.target.closest('[data-wapen]')?.dataset.wapen; if (k && mensAanZet()) spel.kiesWapen(k); });
const mensAanZet = () => spel && !demo && spel.inActie() && !spel.teams[spel.beurt.team].ai && !stand.herhaling;

// ---------- aanraken: tik op de grond = lopen, je strijder spannen = mikken, twee vingers = zoomen ----------
const vingers = new Map(); let gebaar = null;
const canvas = beeld.renderer.domElement;
canvas.addEventListener('pointerdown', ev => {
  geluid.start(); canvas.setPointerCapture?.(ev.pointerId);
  vingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, t0: performance.now() });
  if (vingers.size === 2) { const [a, b] = [...vingers.values()]; gebaar = { soort: 'knijp', afstand: Math.hypot(a.x - b.x, a.y - b.y), zicht: beeld.cam.doelZicht }; stand.richten = null; beeld.verbergRichten(); return; }
  gebaar = { soort: 'schuif' };
  if (!mensAanZet()) return;
  const e = spel.actief(); if (!e || e.vliegt) return;
  const p = beeld.naarScherm(e.x, e.y + 16);
  if (Math.hypot(p.x - ev.clientX, p.y - ev.clientY) < 55) { gebaar = { soort: 'span' }; stand.doelX = null; }
});
canvas.addEventListener('pointermove', ev => {
  const v = vingers.get(ev.pointerId); if (!v) return;
  const dx = ev.clientX - v.x, dy = ev.clientY - v.y; v.x = ev.clientX; v.y = ev.clientY;
  if (!gebaar) return;
  if (gebaar.soort === 'knijp' && vingers.size === 2) { const [a, b] = [...vingers.values()]; beeld.cam.doelZicht = Math.max(260, Math.min(1900, gebaar.zicht * gebaar.afstand / Math.hypot(a.x - b.x, a.y - b.y))); return; }
  if (gebaar.soort === 'span') { span(ev.clientX, ev.clientY); return; }
  if (gebaar.soort === 'schuif' && Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) > 8) {
    stand.vrij = true; stand.vrijTot = performance.now() + 3000; const f = beeld.cam.zicht / beeld.b, c = beeld.cam;
    c.doelX -= dx * f; c.doelY += dy * f; c.x -= dx * f; c.y += dy * f;
  }
});
const loslaten = ev => {
  const v = vingers.get(ev.pointerId); vingers.delete(ev.pointerId); if (!v) return;
  if (gebaar?.soort === 'span') {
    const r = stand.richten; stand.richten = null; beeld.verbergRichten();
    if (r && r.kracht > 0.12 && mensAanZet()) spel.vuur(r.hoek, r.kracht);
    else { const f = beeld.figuren.get(spel.actief()?.id); if (f) f.rust = null; }
  } else if (gebaar?.soort === 'schuif' && Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) < 10 && performance.now() - v.t0 < 450 && mensAanZet()) {
    // tik op de grond: daarheen lopen
    const p = beeld.naarWereld(ev.clientX, ev.clientY); stand.doelX = Math.max(10, Math.min(W - 10, p.x)); stand.gesprongen = 0; stand.vastTijd = 0;
  }
  if (vingers.size === 0) gebaar = null;
};
canvas.addEventListener('pointerup', loslaten); canvas.addEventListener('pointercancel', loslaten);
canvas.addEventListener('wheel', ev => { ev.preventDefault(); beeld.cam.doelZicht = Math.max(260, Math.min(1900, beeld.cam.doelZicht * (1 + ev.deltaY * 0.0012))); }, { passive: false });

// Spannen: trek van je strijder weg; het schot gaat de andere kant op. Hoe verder, hoe harder.
function span(px, py) {
  const e = spel.actief(); if (!e) return;
  const p = beeld.naarScherm(e.x, e.y + 18), dx = px - p.x, dy = py - p.y, d = Math.hypot(dx, dy);
  const hoek = Math.atan2(dy, -dx), kracht = WAPENS[spel.beurt.wapen].kogels ? (d > 18 ? 1 : 0) : Math.min(1, Math.max(0, (d - 14) / 130));
  if (d > 14) e.kijk = -dx >= 0 ? 1 : -1;
  stand.richten = { hoek, kracht };
  const f = beeld.figuren.get(e.id); if (f) f.rust = { pistool: '1H_Ranged_Aiming', bazooka: '2H_Ranged_Aiming' }[spel.beurt.wapen] || null;
  const punten = []; if (kracht > 0.1) spel.baan(e.x, e.y + 18, hoek, kracht, spel.beurt.wapen, WAPENS[spel.beurt.wapen].kogels ? 0.25 : 0.32, e.id, punten);
  beeld.toonRichten(e, hoek, kracht, punten, beeld.naarWereld(px, py));
}

// ---------- de computer ----------
async function computerBeurt(nog) {
  await wacht(900); if (!nog()) return;
  spel.begin(); await wacht(150); if (!nog()) return;
  const plan = computer.bedenk(); spel.kiesWapen(plan.wapen);
  stand.aiLopen = true;
  while (nog() && spel.inActie() && stand.aiLopen) await wacht(50);
  while (nog() && spel.actief()?.vliegt) await wacht(50);
  if (!nog() || !spel.inActie()) return;
  await wacht(300);
  // vanaf de echte plek opnieuw mikken
  const e = spel.actief(), z = besteSchot(spel, e, plan.wapen), r = RUIS[spel.moeilijk] || RUIS[2], g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  const doelH = (z?.hoek ?? plan.hoek) + g() * r.hoek, doelK = Math.min(1, Math.max(0.12, (z?.kracht ?? plan.kracht) + g() * r.kracht));
  e.kijk = Math.cos(doelH) >= 0 ? 1 : -1;
  const f = beeld.figuren.get(e.id); if (f) f.rust = { pistool: '1H_Ranged_Aiming', bazooka: '2H_Ranged_Aiming' }[plan.wapen] || null;
  const start = e.kijk > 0 ? 0.4 : Math.PI - 0.4, t0 = performance.now();
  while (nog() && spel.inActie()) {
    const t = Math.min(1, (performance.now() - t0) / 1200), k = t * t * (3 - 2 * t), hoek = start + (doelH - start) * k, kracht = 0.2 + (doelK - 0.2) * k;
    const punten = []; spel.baan(e.x, e.y + 18, hoek, kracht, plan.wapen, 0.32, e.id, punten);
    const vx = e.x - Math.cos(hoek) * (20 + kracht * 60), vy = e.y + 18 - Math.sin(hoek) * (20 + kracht * 60);
    beeld.toonRichten(e, hoek, kracht, punten, { x: vx, y: vy });
    if (t >= 1) break; await wacht(16);
  }
  await wacht(300); beeld.verbergRichten(); if (!nog() || !spel.inActie()) return;
  spel.vuur(doelH, doelK);
}

// ---------- herhaling na een flinke treffer ----------
function voorAfronden() {
  const b = spel.beurt, h = stand.herhaling;
  if (h?.bezig) { if (h.wacht > 0) return true; stand.herhaling = { klaar: true }; stand.tijdSchaal = 1; $('film').classList.add('verborgen'); return false; }
  if (h?.klaar || !spel.momentopname || !(b.schade >= 40 || b.doden > 0)) return false;
  stand.herhaling = { bezig: true, wacht: 1.0 };
  return true;
}
function startHerhaling() {
  const o = spel.momentopname;
  spel.terugNaar(o); beeld.herstelFiguren(); werkHudBij();
  beeld.geefWapen(spel.actief(), spel.beurt.wapen);
  spel.vuur(o.hoek, o.kracht);
  stand.tijdSchaal = 0.3; $('film').classList.remove('verborgen');
}

// ---------- HUD ----------
function werkHudBij() {
  if (!spel || demo) return;
  const b = spel.beurt;
  spel.teams.forEach((t, i) => {
    const el = $('team' + i);
    const alle = spel.eenheden.filter(e => e.team === i), hp = alle.reduce((s, e) => s + (e.dood ? 0 : Math.max(0, e.hp)), 0), max = alle.reduce((s, e) => s + e.max, 0);
    el.querySelector('.hp').style.width = (100 * hp / max) + '%';
    el.classList.toggle('beurt', b && b.team === i && spel.winnaar === null);
  });
  const w = Math.max(-1, Math.min(1, spel.wind)), wi = $('wind').firstElementChild;
  wi.style.left = (50 + Math.min(0, w) * 50) + '%'; wi.style.width = Math.abs(w) * 50 + '%';
  werkWapenbalkBij();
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
document.querySelectorAll('[data-niveau]').forEach(k => k.addEventListener('click', () => toonKeuze({ modus: 'computer', moeilijk: +k.dataset.niveau })));
$('samen').addEventListener('click', () => toonKeuze({ modus: 'samen', moeilijk: 2 }));
$('verder').addEventListener('click', () => { try { begin(null, JSON.parse(localStorage.getItem(OPSLAG))); } catch { localStorage.removeItem(OPSLAG); toonVerder(); } });
$('menuKnop').addEventListener('click', () => { $('menuGeluid').textContent = geluid.aan ? 'Geluid uit' : 'Geluid aan'; $('menu').classList.remove('verborgen'); });
$('menuVerder').addEventListener('click', () => $('menu').classList.add('verborgen'));
$('menuNieuw').addEventListener('click', () => naarBegin());
$('menuGeluid').addEventListener('click', () => { geluid.start(); geluid.zetAan(!geluid.aan); $('menuGeluid').textContent = geluid.aan ? 'Geluid uit' : 'Geluid aan'; });
$('menuMakers').addEventListener('click', () => toonTekst(MAKERS));
for (const id of ['versieKnop', 'versieKnop2']) $(id).addEventListener('click', () => toonTekst(wijzigingenHtml()));
$('tekstDicht').addEventListener('click', () => { if ($('nietMeer').checked) localStorage.setItem('beleg-niet-meer', '1'); $('tekstVenster').classList.add('verborgen'); });
function toonTekst(html, nietMeer = false) { $('tekstInhoud').innerHTML = html; $('nietMeerRij').classList.toggle('verborgen', !nietMeer); $('tekstVenster').classList.remove('verborgen'); }
function wijzigingenHtml() { return '<h2>Wat is er nieuw</h2>' + VERSIES.map(v => `<h3>${v.versie} · ${v.datum}</h3><ul>${v.tekst.map(t => `<li>${t}</li>`).join('')}</ul>`).join(''); }
function toonWijzigingenNaUpdate() {
  const gezien = localStorage.getItem('beleg-versie-gezien'); localStorage.setItem('beleg-versie-gezien', VERSIE);
  if (gezien && gezien !== VERSIE && !localStorage.getItem('beleg-niet-meer')) toonTekst(wijzigingenHtml(), true);
}
const MAKERS = `<h2>Makers</h2>
<p><b>Strijders:</b> KayKit Adventurers van Kay Lousberg (CC0).</p>
<p><b>Wapens:</b> Blaster Kit van Kenney (CC0); kanon en kogel uit de Pirate Kit van Kenney (CC0).</p>
<p><b>Torens, vlaggen, bomen, bron:</b> Castle Kit en Fantasy Town Kit van Kenney (CC0).</p>
<p><b>Lucht en grond:</b> Poly Haven (CC0): Kloofendal Partly Cloudy, Brown Mud 03, Rocks Ground 05.</p>
<p><b>Geluid:</b> Freesound: Ali_6868, JoeDinesSound, egomassive, Atrius1, magnuswaker, mglennsound, StevenMyat_, MrFossy, klavo1985, felix.blume (CC0); cetsoundcrew, Artninja, Hybrid_V (CC BY 4.0). Kenney RPG Audio en Impact Sounds (CC0).</p>
<p><b>Menusymbool:</b> game-icons.net (CC BY 3.0): Delapouite.</p>
<p><b>Techniek:</b> three.js (MIT), meshoptimizer (MIT).</p>`;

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
          else { stand.vastTijd += DT; if (stand.vastTijd > 0.25) { if (stand.gesprongen < 1) { spel.spring(); stand.gesprongen++; stand.vastTijd = 0; } else stand.doelX = null; } }
        }
      }
      spel.stap(DT);
    }
    werkKlokBij();
    const e = spel.actief(), f = e && beeld.figuren.get(e.id);
    for (const g of beeld.figuren.values()) g.loopt = false;
    if (f) f.loopt = liep;
    if (liep) { stapTijd -= dt; if (stapTijd <= 0) { stapTijd = 0.3; geluid.speel(Math.random() < 0.5 ? 'stap1' : 'stap2', { volume: 0.35, x: e.x, camX: beeld.cam.x }); } }
    // camera: het schot volgen tot de inslag, daar even blijven, anders de strijder
    const c = beeld.cam;
    if (stand.vrij && performance.now() > stand.vrijTot && vingers.size === 0) stand.vrij = false;
    if (demo) { c.doelX = W / 2 + Math.sin(nu / 9000) * 520; c.snel = 0.6; }
    else if (!stand.vrij) {
      const s = spel.schoten.find(s => !(s.wacht > 0));
      const traag = stand.herhaling?.bezig && !(stand.herhaling.wacht > 0);
      if (spel.winnaar !== null) { const t = spel.teams[spel.winnaar >= 0 ? spel.winnaar : 0]; c.doelX = t.kamp.x; c.doelY = t.kamp.y + 80; c.snel = 1.5; }
      else if (s) { c.doelX = s.x + s.vx * 0.12; c.doelY = s.y; c.snel = traag ? 6 : 4; c.doelZicht = beeld.standaardZicht * (traag ? 0.75 : 1.15); }
      else if (stand.kijkNaar && spel.beurt.fase === 'na') { c.doelX = stand.kijkNaar.x; c.doelY = stand.kijkNaar.y + 30; c.snel = 3; c.doelZicht = beeld.standaardZicht * (traag ? 0.8 : 1); }
      else if (e && !stand.richten && gebaar?.soort !== 'span') { c.doelX = e.x; c.doelY = e.y + 50; c.snel = 3; c.doelZicht += (beeld.standaardZicht - c.doelZicht) * Math.min(1, dt * 2); }
    }
  }
  beeld.teken(dt * (stand.tijdSchaal < 1 ? stand.tijdSchaal : 1));
}
