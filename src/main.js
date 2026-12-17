// Beleg: alles aan elkaar geknoopt (beginscherm, beurten, bediening, computerspeler, opslaan, updates).
import { Spel, WAPENS, SOORTEN, DT, LOOP_BUDGET, LIJF, VOLGORDE, VLAG } from './regels.js';
import { W, H, grondOnder } from './wereld.js';
import { kiesZet } from './ai.js';
import { Beeld, KLEUR_CSS } from './beeld.js';
import { Geluid } from './geluid.js';
import { icoon } from './iconen.js';
import { VERSIE, VERSIES } from './versies.js';

const $ = (id) => document.getElementById(id);
const wacht = (ms) => new Promise(ok => setTimeout(ok, ms));
const OPSLAG = 'beleg-spel';
const beeld = new Beeld($('spel')), geluid = new Geluid();
let spel = null, opties = null, demo = true;
const stand = { lopen: 0, richten: null, plaatsMuur: false, bezig: false, vrij: false, computer: false, doorgeven: false };
window.__beleg = { get spel() { return spel; }, beeld, stand, kiesZet };

// ---------- iconen in de knoppen ----------
$('menuKnop').innerHTML = icoon('menu');
$('links').innerHTML = icoon('terug'); $('links').querySelector('svg').style.transform = 'scaleX(1)';
$('rechts').innerHTML = icoon('terug'); $('rechts').querySelector('svg').style.transform = 'scaleX(-1)';
$('spring').innerHTML = icoon('springen');
$('wissel').innerHTML = icoon('volgende');
$('winkelKnop').innerHTML = icoon('goud');
$('klaar').innerHTML = icoon('wachten');
$('winkelDicht').innerHTML = icoon('sluiten');
document.querySelectorAll('.munt').forEach(m => m.innerHTML = icoon('goud'));
document.querySelectorAll('.schild').forEach(m => m.innerHTML = icoon('schild'));
document.querySelector('.windIc').innerHTML = icoon('wind');
$('versieKnop').textContent = $('versieKnop2').textContent = 'Versie ' + VERSIE;

// ---------- laden ----------
let portretten = [[], []];
(async () => {
  await beeld.laad(p => $('laden').firstElementChild.style.width = Math.round(p * 100) + '%');
  startDemo();
  $('laden').classList.add('verborgen'); $('beginKnoppen').classList.remove('verborgen');
  $('verder').classList.toggle('verborgen', !localStorage.getItem(OPSLAG));
  requestAnimationFrame(lus);
  for (const t of [0, 1]) for (const s of VOLGORDE) portretten[t].push(await beeld.portret(s, t));
  toonWijzigingenNaUpdate();
})();

function startDemo() {
  demo = true; spel = new Spel({ zaad: 20261218, modus: 'samen' }); spel.beurt.actie = true; spel.beurt.klaar = true; spel.rust = 1e9;
  beeld.koppel(spel); beeld.verbergWijzer = true; beeld.cam.doelZicht = beeld.standaardZicht * 1.25; beeld.cam.doelY = 470;
  $('boven').classList.add('verborgen'); $('onder').classList.add('verborgen');
}

function begin(o, bewaard = null) {
  geluid.start();
  opties = o; demo = false; stand.computer = false; stand.bezig = false; stand.richten = null; stand.plaatsMuur = false;
  spel = bewaard ? new Spel({}, bewaard) : new Spel(o);
  if (bewaard) opties = { modus: spel.modus, moeilijk: spel.moeilijk };
  beeld.koppel(spel); beeld.verbergWijzer = false;
  koppelGebeurtenissen();
  ['begin', 'menu', 'einde'].forEach(id => $(id).classList.add('verborgen'));
  $('boven').classList.remove('verborgen'); $('onder').classList.remove('verborgen');
  geluid.speel('hoorn', { volume: 0.55 });
  if (bewaard) { spel.zend('beurt', { team: spel.beurt.team, eenheid: spel.actief(), inkomen: 0, hervat: true }); }
  else beurtBegonnen({ team: spel.beurt.team, eenheid: spel.actief(), inkomen: 0 });
  werkHudBij();
}

// ---------- gebeurtenissen van het spel ----------
function koppelGebeurtenissen() {
  const s = spel, camX = () => beeld.cam.x;
  s.op('beurt', beurtBegonnen);
  s.op('gekozen', e => { stand.vrij = false; werkHudBij(); geluid.speel('doek', { volume: 0.5 }); });
  s.op('schot', ({ schot, eenheid }) => { stand.vrij = false; geluid.speel(schot.wapen === 'kruisboog' ? 'boog' : schot.wapen === 'toverbol' ? 'doek' : schot.wapen === 'vuurpot' ? 'pijl' : 'katapult', { x: eenheid.x, camX: camX() }); });
  s.op('ontploffing', d => {
    beeld.ontploffing(d);
    const groot = d.straal > 30;
    if (d.wapen === 'kruisboog') geluid.speel('pijlhout', { x: d.x, camX: camX() });
    else if (d.wapen === 'vuurpot') { geluid.speel('knal', { x: d.x, camX: camX() }); geluid.speel('vuur', { volume: 0.5, x: d.x, camX: camX() }); }
    else geluid.speel(groot ? 'inslag' : 'plof', { volume: groot ? 1 : 0.8, toon: d.wapen === 'blijde' ? 0.8 : 1, x: d.x, camX: camX() });
  });
  s.op('veld', vak => beeld.werkVeldBij(s.m, vak));
  s.op('geraakt', ({ eenheid, d }) => {
    const f = beeld.figuren.get(eenheid.id); if (f && d > 0) beeld.speel(f, d > 25 ? 'Hit_B' : 'Hit_A', { eenmaal: true, snel: 1.3 });
    if (d > 3) geluid.speel('au' + (1 + Math.floor(Math.random() * 3)), { volume: 0.7, toon: eenheid.soort === 'schutter' || eenheid.soort === 'magier' ? 1.15 : 0.95, x: eenheid.x, camX: camX() });
    werkHudBij();
  });
  s.op('dood', ({ eenheid, water }) => { if (!water) geluid.speel('val', { x: eenheid.x, camX: camX() }); werkHudBij(); });
  s.op('plons', d => { beeld.plons(d); geluid.speel('plons', { volume: d.groot ? 1 : 0.6, x: d.x, camX: camX() }); });
  s.op('goud', ({ team, d }) => { werkHudBij(); if (d > 0) { const g = document.querySelector(`#team${team} .goud`); g.classList.remove('plus'); void g.offsetWidth; g.classList.add('plus'); } });
  s.op('vlag', ({ team, vlag }) => { werkHudBij(); if (vlag <= 0) { geluid.speel('inslag', { toon: 0.7 }); geluid.speel('steen'); } });
  s.op('sprong', e => { const f = beeld.figuren.get(e.id); if (f) beeld.speel(f, 'Jump_Start', { eenmaal: true, terug: 'Jump_Idle', snel: 1.6 }); });
  s.op('slag', ({ eenheid, doel }) => { const f = beeld.figuren.get(eenheid.id); beeld.speel(f, '1H_Melee_Attack_Chop', { eenmaal: true, snel: 1.2 }); setTimeout(() => geluid.speel(doel.length ? 'klang' : 'doek', { x: eenheid.x, camX: camX() }), 280); });
  s.op('genees', ({ van, doel }) => { const f = beeld.figuren.get(van.id); beeld.speel(f, 'Spellcast_Raise', { eenmaal: true }); beeld.genezing(doel); geluid.speel('doek', { toon: 1.3 }); werkHudBij(); });
  s.op('gekocht', k => { geluid.speel('munten'); if (k === 'katapult' || k === 'blijde') { beeld.belegeringstuig(s.actief(), k); geluid.speel('kraak'); } werkHudBij(); });
  s.op('nieuw', e => { beeld.maakFiguur(e); geluid.speel('munten'); geluid.speel('hoorn', { volume: 0.35, toon: 1.2 }); werkHudBij(); stand.vrij = true; beeld.cam.doelX = e.x; beeld.cam.doelY = e.y + 40; setTimeout(() => stand.vrij = false, 1300); });
  s.op('geland', ({ eenheid, v }) => { if (v > 200) geluid.speel('plof', { volume: Math.min(1, v / 600), x: eenheid.x, camX: camX() }); });
  s.op('overslaan', () => werkHudBij());
  s.op('einde', ({ winnaar }) => {
    localStorage.removeItem(OPSLAG);
    setTimeout(() => { for (const f of beeld.figuren.values()) if (!f.e.dood && f.e.team === winnaar) beeld.speel(f, 'Cheer'); geluid.speel('juich', { volume: 0.8 }); }, 900);
    setTimeout(() => toonEinde(winnaar), 3200);
  });
}

function beurtBegonnen({ team, eenheid, inkomen, hervat }) {
  if (!spel || demo) return;
  beeld.belegeringstuig(null); stand.richten = null; stand.plaatsMuur = false; stand.lopen = 0; stand.vrij = false; stand.bezig = false;
  beeld.verbergRichten(); sluitWinkel();
  for (const f of beeld.figuren.values()) f.rust = null;
  if (inkomen) { const k = spel.teams[team].kamp; beeld.goudVonk(k.toren.x, k.toren.y + 100); }
  // opslaan aan het begin van elke beurt
  try { localStorage.setItem(OPSLAG, JSON.stringify(spel.bewaar())); } catch { }
  werkHudBij();
  const t = spel.teams[team];
  if (t.ai) { computerBeurt(); return; }
  if (spel.modus === 'samen' && !hervat) {
    stand.doorgeven = true; $('doorgeven').classList.remove('verborgen');
    $('doorgeven').querySelector('.groteSchild').innerHTML = icoon('schild'); $('doorgeven').querySelector('.groteSchild').style.color = KLEUR_CSS[team];
  }
}
$('doorgeven').addEventListener('click', () => { stand.doorgeven = false; $('doorgeven').classList.add('verborgen'); geluid.start(); });

// ---------- HUD ----------
const WAPEN_IC = { kruisboog: 'kruisboog', vuurpot: 'vuurpot', toverbol: 'toverbol', zwaard: 'zwaard', genezen: 'genezen', katapult: 'katapult', blijde: 'blijde' };
function mensAanZet() { return spel && !demo && spel.winnaar === null && spel.beurt && !spel.teams[spel.beurt.team].ai && !spel.beurt.actie && !stand.bezig; }
function werkHudBij() {
  if (!spel || demo) return;
  const b = spel.beurt;
  spel.teams.forEach((t, i) => {
    const el = $('team' + i); el.querySelector('.goud b').textContent = t.goud;
    const alle = spel.eenheden.filter(e => e.team === i), hp = alle.reduce((s, e) => s + Math.max(0, e.hp), 0), max = alle.reduce((s, e) => s + e.max, 0);
    el.querySelector('.hp').style.width = (100 * hp / max) + '%'; el.querySelector('.toren').style.width = (100 * t.vlag / VLAG) + '%';
    el.classList.toggle('beurt', b && b.team === i && spel.winnaar === null);
  });
  const w = Math.max(-1, Math.min(1, spel.wind)), wb = document.querySelector('.windBalk i');
  wb.style.left = (50 + Math.min(0, w) * 50) + '%'; wb.style.width = Math.abs(w) * 50 + '%';
  document.querySelector('.windIc').style.transform = w < 0 ? 'scaleX(-1)' : '';
  const mens = mensAanZet();
  $('onder').classList.toggle('wacht', !mens);
  const e = spel.actief(); if (!e) return;
  $('budget').firstElementChild.style.width = (100 * b.budget / LOOP_BUDGET) + '%';
  $('wissel').disabled = b.budget < LOOP_BUDGET || spel.levend(b.team).length < 2;
  $('spring').disabled = b.budget < 25;
  const wapens = spel.wapensVan(e);
  $('wapens').innerHTML = wapens.map(k => `<button class="rond ${k === b.wapen ? 'aan' : ''}" data-wapen="${k}" aria-label="${k}">${icoon(WAPEN_IC[k])}</button>`).join('');
  $('winkelKnop').disabled = !['katapult', 'blijde', 'muur', 'strijder'].some(k => spel.kanKopen(k));
  const f = beeld.figuren.get(e.id); if (f) f.rust = e.soort === 'schutter' && b.wapen === 'kruisboog' && mens ? '2H_Ranged_Aiming' : null;
}
$('wapens').addEventListener('click', ev => {
  const k = ev.target.closest('[data-wapen]')?.dataset.wapen; if (!k || !mensAanZet()) return;
  const b = spel.beurt;
  if (k === 'zwaard' && b.wapen === 'zwaard') { spel.slaan(); werkHudBij(); return; }
  b.wapen = k; stand.plaatsMuur = false; geluid.speel('doek', { volume: 0.4 }); werkHudBij();
});
$('wissel').addEventListener('click', () => { if (mensAanZet()) spel.volgendeEenheid(); });
$('klaar').addEventListener('click', () => { if (mensAanZet()) { spel.overslaan(); werkHudBij(); } });
$('spring').addEventListener('click', () => { if (mensAanZet()) { spel.spring(); werkHudBij(); } });
for (const [id, r] of [['links', -1], ['rechts', 1]]) {
  const k = $(id);
  k.addEventListener('pointerdown', ev => { ev.preventDefault(); if (mensAanZet()) { stand.lopen = r; geluid.start(); } });
  for (const t of ['pointerup', 'pointercancel', 'pointerleave']) k.addEventListener(t, () => { if (stand.lopen === r) stand.lopen = 0; });
}
window.addEventListener('keydown', ev => {
  if (!mensAanZet()) return;
  if (ev.key === 'ArrowLeft') stand.lopen = -1; else if (ev.key === 'ArrowRight') stand.lopen = 1; else if (ev.key === 'ArrowUp') spel.spring();
});
window.addEventListener('keyup', ev => { if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') stand.lopen = 0; });

// ---------- winkel ----------
const WAREN = { katapult: 'katapult', blijde: 'blijde', muur: 'muur', strijder: 'strijder' };
function openWinkel() {
  if (!mensAanZet()) return;
  const t = spel.teams[spel.beurt.team];
  $('winkelGoud').textContent = t.goud; $('werven').classList.add('verborgen'); $('waren').classList.remove('verborgen');
  $('waren').innerHTML = Object.keys(WAREN).map(k => `<button class="waar" data-waar="${k}" ${spel.kanKopen(k) ? '' : 'disabled'} aria-label="${k}"><span class="beeld">${icoon(WAREN[k])}</span><span class="prijs"><span class="munt">${icoon('goud')}</span>${WAPENS[k].prijs}</span></button>`).join('');
  $('winkel').classList.remove('verborgen');
}
function sluitWinkel() { $('winkel').classList.add('verborgen'); }
$('winkelKnop').addEventListener('click', () => $('winkel').classList.contains('verborgen') ? openWinkel() : sluitWinkel());
$('winkelDicht').addEventListener('click', sluitWinkel);
$('waren').addEventListener('click', ev => {
  const k = ev.target.closest('[data-waar]')?.dataset.waar; if (!k || !mensAanZet()) return;
  if (k === 'strijder') {
    const team = spel.beurt.team;
    $('werven').innerHTML = VOLGORDE.map((s, i) => `<button class="waar" data-soort="${s}" aria-label="${s}"><img src="${portretten[team][i] || ''}" alt=""><span class="prijs"><span class="munt">${icoon('goud')}</span>${WAPENS.strijder.prijs}</span></button>`).join('');
    $('waren').classList.add('verborgen'); $('werven').classList.remove('verborgen'); return;
  }
  if (k === 'muur') { stand.plaatsMuur = true; sluitWinkel(); return; }
  if (spel.koop(k)) sluitWinkel();
});
$('werven').addEventListener('click', ev => { const s = ev.target.closest('[data-soort]')?.dataset.soort; if (s && spel.koop('strijder', s)) sluitWinkel(); });

// ---------- aanraken: richten, kijken, zoomen ----------
const vingers = new Map(); let gebaar = null;
const canvas = beeld.renderer.domElement;
canvas.addEventListener('pointerdown', ev => {
  geluid.start(); canvas.setPointerCapture?.(ev.pointerId);
  vingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, t0: performance.now() });
  if (vingers.size === 2) { const [a, b] = [...vingers.values()]; gebaar = { soort: 'knijp', afstand: Math.hypot(a.x - b.x, a.y - b.y), zicht: beeld.cam.doelZicht }; stand.richten = null; beeld.verbergRichten(); return; }
  if (demo || !spel) { gebaar = { soort: 'schuif' }; return; }
  const e = spel.actief();
  if (mensAanZet() && e && WAPENS[spel.beurt.wapen].soort === 'schot' && !stand.plaatsMuur && !e.vliegt) {
    const p = beeld.naarScherm(e.x, e.y + 18);
    if (Math.hypot(p.x - ev.clientX, p.y - ev.clientY) < 70) { gebaar = { soort: 'richt' }; richt(ev.clientX, ev.clientY); return; }
  }
  gebaar = { soort: 'schuif' };
});
canvas.addEventListener('pointermove', ev => {
  const v = vingers.get(ev.pointerId); if (!v) return;
  const dx = ev.clientX - v.x, dy = ev.clientY - v.y; v.x = ev.clientX; v.y = ev.clientY;
  if (!gebaar) return;
  if (gebaar.soort === 'knijp' && vingers.size === 2) { const [a, b] = [...vingers.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); beeld.cam.doelZicht = Math.max(280, Math.min(1900, gebaar.zicht * gebaar.afstand / d)); stand.vrij = true; beeld.cam.doelX -= dx / beeld.b * beeld.cam.zicht / 2; beeld.cam.doelY += dy / beeld.b * beeld.cam.zicht / 2; return; }
  if (gebaar.soort === 'richt') { richt(ev.clientX, ev.clientY); return; }
  if (gebaar.soort === 'schuif' && Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) > 6) {
    stand.vrij = true; const f = beeld.cam.zicht / beeld.b, c = beeld.cam;
    c.doelX -= dx * f; c.doelY += dy * f; c.x -= dx * f; c.y += dy * f;
  }
});
const loslaten = ev => {
  const v = vingers.get(ev.pointerId); vingers.delete(ev.pointerId); if (!v) return;
  if (gebaar?.soort === 'richt' && stand.richten) { const r = stand.richten; stand.richten = null; beeld.verbergRichten(); if (r.kracht > 0.1) doeVuur(r.hoek, r.kracht); else werkHudBij(); }
  else if (gebaar?.soort === 'schuif' && Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) < 8 && performance.now() - v.t0 < 400) tik(ev.clientX, ev.clientY);
  if (vingers.size === 0) gebaar = null;
};
canvas.addEventListener('pointerup', loslaten); canvas.addEventListener('pointercancel', loslaten);
canvas.addEventListener('wheel', ev => { ev.preventDefault(); beeld.cam.doelZicht = Math.max(280, Math.min(1900, beeld.cam.doelZicht * (1 + ev.deltaY * 0.0012))); }, { passive: false });

function richt(px, py) {
  const e = spel.actief(); if (!e) return;
  const p = beeld.naarScherm(e.x, e.y + 18), dx = px - p.x, dy = p.y - py;
  const d = Math.hypot(dx, dy), kracht = Math.min(1, Math.max(0, (d - 12) / 130)), hoek = Math.atan2(dy, dx);
  if (d > 14) { e.kijk = dx >= 0 ? 1 : -1; }
  stand.richten = { hoek, kracht };
  const punten = [];
  if (kracht > 0.1) spel.baan(e.x + Math.cos(hoek) * 14, e.y + 18 + Math.sin(hoek) * 14, hoek, kracht, spel.beurt.wapen, 0.22, e.id, punten);
  beeld.toonRichten(e, hoek, kracht, punten);
}
const VERTRAGING = { kruisboog: 80, vuurpot: 420, toverbol: 380, katapult: 300, blijde: 380 };
const SCHIET_ANIM = { kruisboog: '2H_Ranged_Shoot', vuurpot: 'Throw', toverbol: 'Spellcast_Shoot', katapult: 'Interact', blijde: 'Interact' };
async function doeVuur(hoek, kracht) {
  const e = spel.actief(), wp = spel.beurt.wapen, f = beeld.figuren.get(e.id), s0 = spel;
  stand.bezig = true; werkHudBij(); e.kijk = Math.cos(hoek) >= 0 ? 1 : -1;
  if (f) { f.rust = null; beeld.speel(f, SCHIET_ANIM[wp], { eenmaal: true, snel: 1.2 }); }
  if ((wp === 'katapult' || wp === 'blijde') && beeld.belegering) { beeld.belegering.userData.schiet = 0.001; geluid.speel('kraak'); }
  await wacht(VERTRAGING[wp] || 100);
  if (spel !== s0) return;
  stand.bezig = false; spel.vuur(hoek, kracht); werkHudBij();
}

function tik(px, py) {
  if (!mensAanZet()) return;
  const p = beeld.naarWereld(px, py), b = spel.beurt;
  if (stand.plaatsMuur) {
    const y = grondOnder(spel.m, p.x, p.y + 30);
    if (y > 0 && spel.koop('muur', { x: p.x, y })) { stand.plaatsMuur = false; geluid.speel('steen'); }
    return;
  }
  const geraakt = spel.levend().filter(u => Math.abs(u.x - p.x) < 18 && p.y > u.y - 6 && p.y < u.y + LIJF + 10).sort((a, c) => Math.abs(a.x - p.x) - Math.abs(c.x - p.x))[0];
  if (!geraakt) return;
  if (b.wapen === 'genezen' && geraakt.team === b.team) { spel.genees(geraakt.id); werkHudBij(); return; }
  if (geraakt.team === b.team) spel.kiesEenheid(geraakt.id);
}

// ---------- de computer ----------
async function computerBeurt() {
  const s0 = spel; stand.computer = true; werkHudBij();
  const nog = () => spel === s0 && spel.winnaar === null;
  await wacht(900); if (!nog()) return;
  let plan = kiesZet(spel);
  if (plan.lopen) {
    spel.kiesEenheid(plan.eenheid); await wacht(500); if (!nog()) return;
    stand.aiLopen = { r: Math.sign(plan.lopen), tot: LOOP_BUDGET - Math.abs(plan.lopen) };
    while (nog() && stand.aiLopen) await wacht(50);
    while (nog() && spel.actief().vliegt) await wacht(50);
    await wacht(300); if (!nog()) return;
    plan = kiesZet(spel, { alleenEenheid: spel.beurt.eenheid });
  }
  spel.kiesEenheid(plan.eenheid); await wacht(700); if (!nog()) return;
  for (const k of plan.koop) { spel.koop(k, k === 'strijder' ? VOLGORDE[Math.floor(Math.random() * 4)] : undefined); await wacht(700); if (!nog()) return; }
  const a = plan.actie, e = spel.actief();
  if (a.soort === 'schot') {
    spel.beurt.wapen = a.wapen; werkHudBij();
    const start = e.kijk > 0 ? 0.5 : Math.PI - 0.5, t0 = performance.now();
    while (nog()) {
      const t = Math.min(1, (performance.now() - t0) / 1100), k = t * t * (3 - 2 * t);
      const hoek = start + (a.hoek - start) * k, kracht = 0.25 + (a.kracht - 0.25) * k;
      e.kijk = Math.cos(hoek) >= 0 ? 1 : -1;
      const punten = []; spel.baan(e.x + Math.cos(hoek) * 14, e.y + 18 + Math.sin(hoek) * 14, hoek, kracht, a.wapen, 0.22, e.id, punten);
      beeld.toonRichten(e, hoek, kracht, punten);
      if (t >= 1) break; await wacht(16);
    }
    await wacht(250); beeld.verbergRichten(); if (!nog()) return;
    await doeVuur(a.hoek, a.kracht);
  } else if (a.soort === 'slag') { e.kijk = a.kijk; await wacht(300); spel.slaan(); }
  else if (a.soort === 'genees') { spel.beurt.wapen = 'genezen'; spel.genees(a.doel); }
  else spel.overslaan();
  stand.computer = false;
}

// ---------- einde ----------
function toonEinde(winnaar) {
  $('eindSchild').innerHTML = icoon(winnaar >= 0 ? 'banier' : 'zwaarden'); $('eindSchild').style.color = winnaar >= 0 ? KLEUR_CSS[winnaar] : '#888';
  $('einde').classList.remove('verborgen');
}
$('nogEens').addEventListener('click', () => begin({ ...opties, zaad: undefined }));
$('naarBegin').addEventListener('click', () => { $('einde').classList.add('verborgen'); naarBegin(); });
function naarBegin() {
  startDemo(); $('begin').classList.remove('verborgen'); $('menu').classList.add('verborgen');
  $('verder').classList.toggle('verborgen', !localStorage.getItem(OPSLAG));
}

// ---------- begin en menu ----------
document.querySelectorAll('[data-niveau]').forEach(k => k.addEventListener('click', () => begin({ modus: 'computer', moeilijk: +k.dataset.niveau })));
$('samen').addEventListener('click', () => begin({ modus: 'samen', moeilijk: 2 }));
$('verder').addEventListener('click', () => { try { begin(null, JSON.parse(localStorage.getItem(OPSLAG))); } catch { localStorage.removeItem(OPSLAG); $('verder').classList.add('verborgen'); } });
$('menuKnop').addEventListener('click', () => { $('menuGeluid').textContent = geluid.aan ? 'Geluid uit' : 'Geluid aan'; $('menu').classList.remove('verborgen'); });
$('menuVerder').addEventListener('click', () => $('menu').classList.add('verborgen'));
$('menuNieuw').addEventListener('click', () => { naarBegin(); });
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
<p><b>Kasteel, torens, katapult en blijde:</b> Castle Kit en Fantasy Town Kit van Kenney (CC0).</p>
<p><b>Lucht en grond:</b> Poly Haven (CC0): Kloofendal Partly Cloudy, Brown Mud 03, Rocks Ground 05.</p>
<p><b>Geluid:</b> Freesound: Ali_6868, JoeDinesSound, egomassive, Atrius1, magnuswaker, mglennsound, StevenMyat_, MrFossy, klavo1985, felix.blume (CC0); cetsoundcrew (katapult), Artninja (inslag, knal), Hybrid_V (zwaardslag) (CC BY 4.0). Kenney RPG Audio en Impact Sounds (CC0).</p>
<p><b>Iconen:</b> game-icons.net (CC BY 3.0): Lorc, Delapouite, Carl Olsen, Heavenly Dog, Zeromancer, Willdabeast, Sbed.</p>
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
    rest += dt; let liep = false;
    while (rest >= DT) {
      rest -= DT;
      if (!demo) {
        if (stand.lopen && mensAanZet() && !stand.doorgeven) { if (spel.loop(stand.lopen, DT)) liep = true; }
        if (stand.aiLopen) { const a = stand.aiLopen; if (spel.beurt.budget > a.tot + 0.5 && !spel.actief().vliegt && spel.loop(a.r, DT)) liep = true; else stand.aiLopen = null; }
      }
      spel.stap(DT);
    }
    const e = spel.actief(), f = e && beeld.figuren.get(e.id);
    for (const g of beeld.figuren.values()) g.loopt = false;
    if (f) f.loopt = liep;
    if (liep) { stapTijd -= dt; if (stapTijd <= 0) { stapTijd = 0.3; geluid.speel(Math.random() < 0.5 ? 'stap1' : 'stap2', { volume: 0.35, x: e.x, camX: beeld.cam.x }); } $('budget').firstElementChild.style.width = (100 * spel.beurt.budget / LOOP_BUDGET) + '%'; }
    // camera volgt het schot, anders de actieve strijder
    const c = beeld.cam;
    if (demo) { c.doelX = W / 2 + Math.sin(nu / 9000) * 520; c.snel = 0.6; }
    else if (!stand.vrij) {
      const s = spel.schoten[0];
      if (s) { c.doelX = s.x + s.vx * 0.15; c.doelY = s.y; c.snel = 4; }
      else if (e && spel.winnaar === null) { c.doelX = e.x; c.doelY = e.y + 60; c.snel = 3; }
      else if (spel.winnaar !== null) { const t = spel.teams[spel.winnaar >= 0 ? spel.winnaar : 0]; c.doelX = t.kamp.x; c.doelY = t.kamp.y + 80; c.snel = 1.5; }
    }
    if (!demo && spel.beurt.actie && !stand.vrij) $('onder').classList.add('wacht');
  }
  beeld.teken(dt);
}
