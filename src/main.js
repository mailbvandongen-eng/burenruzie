// Beleg: alles aan elkaar geknoopt (beginscherm, kamp, actiebeurt, bediening, computer, opslaan, updates).
import { Spel, WAPENS, SOORTEN, DT, LIJF, VOLGORDE, VLAG, BEURT_TIJD, MAX_VOORRAAD } from './regels.js';
import { W } from './wereld.js';
import { Computer } from './ai.js';
import { Beeld, KLEUR_CSS } from './beeld.js';
import { Geluid } from './geluid.js';
import { icoon } from './iconen.js';
import { VERSIE, VERSIES } from './versies.js';

const $ = (id) => document.getElementById(id);
const OPSLAG = 'beleg-spel';
const beeld = new Beeld($('spel')), geluid = new Geluid();
let spel = null, opties = null, demo = true, computer = null;
const stand = { lopen: 0, richten: null, vrij: false, vrijTot: 0, toetsen: {} };
window.__beleg = { get spel() { return spel; }, beeld, stand, get computer() { return computer; }, get plaatjes() { return PLAATJE; } };

$('menuKnop').innerHTML = icoon('menu');
document.querySelectorAll('.munt').forEach(m => m.innerHTML = icoon('goud'));
$('versieKnop').textContent = $('versieKnop2').textContent = 'Versie ' + VERSIE;

// ---------- laden ----------
const PLAATJE = {};       // knop- en winkelplaatjes van de echte modellen
let portretten = [[], []];
(async () => {
  await beeld.laad(p => $('laden').firstElementChild.style.width = Math.round(p * 100) + '%');
  startDemo();
  requestAnimationFrame(lus);
  PLAATJE.zwaard = beeld.plaatje('sword_1handed', { draai: [0, 0, -0.8] });
  PLAATJE.kruisboog = beeld.plaatje('crossbow_2handed', { draai: [0.4, 1.57, 0.3] });
  PLAATJE.vuurpot = beeld.plaatje('smokebomb', { draai: [0.3, 0.4, 0] });
  PLAATJE.toverbol = beeld.plaatje('staff', { draai: [0, 0, -0.7] });
  PLAATJE.genezen = PLAATJE.toverbol;
  for (const t of [0, 1]) {
    PLAATJE['katapult' + t] = beeld.plaatje('siege-catapult', { draai: [0.3, -0.8, 0], team: t });
    PLAATJE['blijde' + t] = beeld.plaatje('siege-trebuchet', { draai: [0.3, -0.8, 0], team: t });
  }
  PLAATJE.muur = beeld.plaatje('wall-half', { draai: [0.3, -0.5, 0] });
  for (const t of [0, 1]) for (const s of VOLGORDE) portretten[t].push(await beeld.portret(s, t));
  $('laden').classList.add('verborgen'); $('beginKnoppen').classList.remove('verborgen');
  $('verder').classList.toggle('verborgen', !localStorage.getItem(OPSLAG));
  toonWijzigingenNaUpdate();
})();
const portret = (team, soort) => portretten[team][VOLGORDE.indexOf(soort)];

function startDemo() {
  demo = true; computer = null; spel = new Spel({ zaad: 20261218, modus: 'samen' }); spel.rust = 1e9;
  beeld.koppel(spel); beeld.verbergWijzer = true; beeld.cam.doelZicht = beeld.standaardZicht * 1.25; beeld.cam.doelY = 470;
  for (const id of ['boven', 'tijd', 'stuurVlak', 'knoppen', 'kamp']) $(id).classList.add('verborgen');
}

function begin(o, bewaard = null) {
  geluid.start();
  opties = o; demo = false; stand.richten = null; stand.lopen = 0;
  spel = bewaard ? new Spel({}, bewaard) : new Spel(o);
  if (bewaard) opties = { modus: spel.modus, moeilijk: spel.moeilijk };
  computer = new Computer(spel);
  beeld.koppel(spel); beeld.verbergWijzer = false;
  koppelGebeurtenissen();
  ['begin', 'menu', 'einde'].forEach(id => $(id).classList.add('verborgen'));
  $('boven').classList.remove('verborgen');
  geluid.speel('hoorn', { volume: 0.55 });
  beurtBegonnen({ team: spel.beurt.team, eenheid: spel.actief(), inkomen: 0 });
}

// ---------- gebeurtenissen van het spel ----------
function koppelGebeurtenissen() {
  const s = spel, camX = () => beeld.cam.x;
  s.op('beurt', beurtBegonnen);
  s.op('start', () => { actieBegonnen(); });
  s.op('tijdOp', () => { toonBediening(false); stand.lopen = 0; stand.richten = null; beeld.verbergRichten(); geluid.speel('hoorn', { volume: 0.25, toon: 1.4 }); });
  s.op('schot', ({ schot, eenheid }) => {
    const anim = { kruisboog: '2H_Ranged_Shoot', vuurpot: 'Throw', toverbol: 'Spellcast_Shoot', katapult: 'Interact', blijde: 'Interact' }[schot.wapen];
    const f = beeld.figuren.get(eenheid.id); if (f && anim) beeld.speel(f, anim, { eenmaal: true, snel: 1.5 });
    if (schot.wapen === 'katapult' || schot.wapen === 'blijde') { beeld.belegeringstuig(eenheid, schot.wapen); beeld.belegering.userData.schiet = 0.001; beeld.belegering.userData.weg = 1.6; }
    geluid.speel(schot.wapen === 'kruisboog' ? 'boog' : schot.wapen === 'toverbol' ? 'doek' : schot.wapen === 'vuurpot' ? 'pijl' : 'katapult', { x: eenheid.x, camX: camX() });
  });
  s.op('torenschot', ({ schot }) => geluid.speel('boog', { volume: 0.5, x: schot.x, camX: camX() }));
  s.op('ontploffing', d => {
    beeld.ontploffing(d);
    const groot = d.straal > 30;
    if (d.wapen === 'kruisboog' || d.wapen === 'torenpijl') geluid.speel('pijlhout', { volume: 0.7, x: d.x, camX: camX() });
    else if (d.wapen === 'vuurpot') { geluid.speel('knal', { x: d.x, camX: camX() }); geluid.speel('vuur', { volume: 0.5, x: d.x, camX: camX() }); }
    else geluid.speel(groot ? 'inslag' : 'plof', { volume: groot ? 1 : 0.8, toon: d.wapen === 'blijde' ? 0.8 : 1, x: d.x, camX: camX() });
  });
  s.op('veld', vak => beeld.werkVeldBij(s.m, vak));
  s.op('geraakt', ({ eenheid, d }) => {
    const f = beeld.figuren.get(eenheid.id); if (f && d > 0 && !eenheid.dood) beeld.speel(f, d > 20 ? 'Hit_B' : 'Hit_A', { eenmaal: true, snel: 1.4 });
    if (d > 3) geluid.speel('au' + (1 + Math.floor(Math.random() * 3)), { volume: 0.7, toon: eenheid.soort === 'schutter' || eenheid.soort === 'magier' ? 1.15 : 0.95, x: eenheid.x, camX: camX() });
    werkHudBij();
  });
  s.op('blok', ({ eenheid }) => { const f = beeld.figuren.get(eenheid.id); if (f) beeld.speel(f, 'Block_Hit', { eenmaal: true, snel: 1.3 }); geluid.speel('klang', { toon: 1.2, x: eenheid.x, camX: camX() }); });
  s.op('ontwijk', ({ eenheid }) => { const f = beeld.figuren.get(eenheid.id); if (f) beeld.speel(f, 'Dodge_Backward', { eenmaal: true, snel: 1.4 }); geluid.speel('doek', { volume: 0.5, x: eenheid.x, camX: camX() }); });
  s.op('dood', ({ eenheid, water }) => { if (!water) geluid.speel('val', { x: eenheid.x, camX: camX() }); werkHudBij(); });
  s.op('plons', d => { beeld.plons(d); geluid.speel('plons', { volume: d.groot ? 1 : 0.6, x: d.x, camX: camX() }); });
  s.op('goud', ({ team, d }) => { werkHudBij(); if (d > 0) { const g = document.querySelector(`#team${team} .goud`); g.classList.remove('plus'); void g.offsetWidth; g.classList.add('plus'); } });
  s.op('vlag', ({ vlag }) => { werkHudBij(); if (vlag <= 0) { geluid.speel('inslag', { toon: 0.7 }); geluid.speel('steen'); } });
  s.op('sprong', e => { const f = beeld.figuren.get(e.id); if (f) beeld.speel(f, 'Jump_Start', { eenmaal: true, terug: 'Jump_Idle', snel: 1.8 }); });
  s.op('slag', ({ eenheid, doel }) => { const f = beeld.figuren.get(eenheid.id); if (f) beeld.speel(f, '1H_Melee_Attack_Chop', { eenmaal: true, snel: 1.8 }); setTimeout(() => geluid.speel(doel.length ? 'klang' : 'doek', { volume: doel.length ? 1 : 0.4, x: eenheid.x, camX: camX() }), 150); });
  s.op('genees', ({ van, doel }) => { const f = beeld.figuren.get(van.id); if (f) beeld.speel(f, 'Spellcast_Raise', { eenmaal: true, snel: 1.4 }); beeld.genezing(doel); geluid.speel('doek', { toon: 1.3 }); werkHudBij(); });
  s.op('muur', () => geluid.speel('steen'));
  s.op('gekocht', () => { geluid.speel('munten'); werkHudBij(); vulKamp(); bewaar(); });
  s.op('nieuw', e => { beeld.maakFiguur(e); geluid.speel('munten'); geluid.speel('hoorn', { volume: 0.35, toon: 1.2 }); werkHudBij(); vulKamp(); bewaar(); });
  s.op('geland', ({ eenheid, v }) => { if (v > 200) geluid.speel('plof', { volume: Math.min(1, v / 600), x: eenheid.x, camX: camX() }); });
  s.op('einde', ({ winnaar }) => {
    localStorage.removeItem(OPSLAG); toonBediening(false);
    setTimeout(() => { for (const f of beeld.figuren.values()) if (!f.e.dood && f.e.team === winnaar) beeld.speel(f, 'Cheer'); geluid.speel('juich', { volume: 0.8 }); }, 900);
    setTimeout(() => toonEinde(winnaar), 3200);
  });
}

function beurtBegonnen({ team }) {
  if (!spel || demo) return;
  stand.richten = null; stand.lopen = 0; stand.vrij = false; beeld.verbergRichten(); toonBediening(false);
  for (const f of beeld.figuren.values()) f.rust = null;
  bewaar();
  werkHudBij();
  if (spel.teams[team].ai) { $('kamp').classList.add('verborgen'); setTimeout(() => { if (spel?.beurt.team === team && spel.beurt.fase === 'kies') { computer.denk = 0.6; spel.begin(computer.kamp()); } }, 700); return; }
  vulKamp(); $('kamp').classList.remove('verborgen');
}
function bewaar() { try { if (spel && !demo && spel.beurt.fase === 'kies') localStorage.setItem(OPSLAG, JSON.stringify(spel.bewaar())); } catch { } }
function actieBegonnen() {
  $('kamp').classList.add('verborgen'); werkHudBij();
  if (!spel.teams[spel.beurt.team].ai) { toonBediening(true); vulKnoppen(); }
  geluid.speel('doek', { volume: 0.5 });
}
function toonBediening(aan) { for (const id of ['stuurVlak', 'knoppen']) $(id).classList.toggle('verborgen', !aan); $('tijd').classList.toggle('verborgen', !aan && !(spel?.inActie())); }

// ---------- kamp: strijder kiezen en kopen ----------
function vulKamp() {
  if (!spel || demo || spel.beurt.fase !== 'kies' || spel.teams[spel.beurt.team].ai) return;
  const team = spel.beurt.team, t = spel.teams[team];
  $('kamp').querySelector('.stip').style.background = KLEUR_CSS[team];
  $('kampGoud').textContent = t.goud;
  $('kampStrijders').innerHTML = spel.levend(team).map(e => `<button class="strijder ${e.id === spel.beurt.eenheid ? 'voorstel' : ''}" data-id="${e.id}" aria-label="${e.soort}"><img src="${portret(team, e.soort)}" alt=""><span class="hpBalk"><i style="width:${100 * e.hp / e.max}%;background:${KLEUR_CSS[team]}"></i></span></button>`).join('');
  const waar = (k, img) => `<button class="waar" data-waar="${k}" ${spel.kanKopen(k) ? '' : 'disabled'} aria-label="${k}"><img src="${img}" alt=""><span class="prijs"><span class="munt">${icoon('goud')}</span>${WAPENS[k].prijs}</span>${t.voorraad[k] ? `<span class="aantal">${t.voorraad[k]}</span>` : ''}</button>`;
  $('kampWinkel').innerHTML = waar('katapult', PLAATJE['katapult' + team]) + waar('blijde', PLAATJE['blijde' + team]) + waar('muur', PLAATJE.muur) + waar('strijder', portret(team, 'ridder'));
  $('kampWerven').classList.add('verborgen');
}
$('kampStrijders').addEventListener('click', ev => { const id = +ev.target.closest('[data-id]')?.dataset.id; if (id && spel?.beurt.fase === 'kies') { geluid.start(); spel.begin(id); } });
$('kampWinkel').addEventListener('click', ev => {
  const k = ev.target.closest('[data-waar]')?.dataset.waar; if (!k) return;
  if (k === 'strijder') {
    const team = spel.beurt.team;
    $('kampWerven').innerHTML = VOLGORDE.map(s => `<button class="waar" data-soort="${s}" aria-label="${s}"><img src="${portret(team, s)}" alt=""><span class="prijs"><span class="munt">${icoon('goud')}</span>${WAPENS.strijder.prijs}</span></button>`).join('');
    $('kampWerven').classList.toggle('verborgen'); return;
  }
  spel.koop(k);
});
$('kampWerven').addEventListener('click', ev => { const s = ev.target.closest('[data-soort]')?.dataset.soort; if (s) spel.koop('strijder', s); });

// ---------- knoppen tijdens de actie ----------
function vulKnoppen() {
  const e = spel.actief(), team = e.team, t = spel.teams[team], hoofd = SOORTEN[e.soort].wapens[0];
  $('aanval').dataset.wapen = hoofd; $('aanval').querySelector('img').src = PLAATJE[hoofd];
  const extra = [];
  if (e.soort === 'magier') extra.push(['genezen', 'groen', PLAATJE.genezen]);
  for (const k of ['katapult', 'blijde']) if (t.voorraad[k]) extra.push([k, '', PLAATJE[k + team]]);
  if (t.voorraad.muur) extra.push(['muur', 'grijs', PLAATJE.muur]);
  $('extra').innerHTML = extra.map(([k, kl, img]) => `<button class="extraKnop ${kl}" data-wapen="${k}" aria-label="${k}"><img src="${img}" alt=""><span class="laden"></span><span class="aantal"></span></button>`).join('');
  werkKnoppenBij();
}
function werkKnoppenBij() {
  if (!spel?.inActie()) return;
  const b = spel.beurt, t = spel.teams[b.team];
  for (const k of document.querySelectorAll('#knoppen [data-wapen]')) {
    const w = k.dataset.wapen, klaar = spel.klaarVoor(w);
    k.classList.toggle('op', klaar < 0);
    k.querySelector('.laden').style.background = klaar >= 0 && klaar < 1 ? `conic-gradient(rgba(0,0,0,0.45) ${(1 - klaar) * 360}deg, transparent 0)` : '';
    const n = WAPENS[w].voorraad ? t.voorraad[w] : b.munitie[w];
    k.querySelector('.aantal').textContent = n !== undefined && n < 50 ? n : '';
  }
  const tijd = $('tijd'); tijd.firstElementChild.style.width = Math.max(0, 100 * b.tijd / BEURT_TIJD) + '%'; tijd.firstElementChild.style.background = KLEUR_CSS[b.team];
  tijd.classList.toggle('bijna', b.tijd < 4);
}
const mensAanZet = () => spel && !demo && spel.inActie() && !spel.teams[spel.beurt.team].ai;

// Automatisch mikken: dichtstbijzijnde vijand voor je, anders de dichtstbijzijnde, anders de toren
function zoekDoel(e) {
  const vijanden = spel.levend(1 - e.team).filter(u => Math.abs(u.x - e.x) < 750);
  const voor = vijanden.filter(u => Math.sign(u.x - e.x) === e.kijk);
  const kies = (l) => l.sort((a, c) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(c.x - e.x, c.y - e.y))[0];
  const d = kies(voor) || kies(vijanden);
  if (d) return d;
  const tw = spel.teams[1 - e.team].kamp.toren; return { x: tw.x, y: tw.y + 50 };
}
function autoVuur(wapen) {
  const e = spel.actief(); if (spel.klaarVoor(wapen) < 1) return;
  const doel = zoekDoel(e), m = spel.mik(e.x, e.y + 18, doel, wapen, e.id);
  if (!m) return;
  const ruis = () => (Math.random() - 0.5) * 0.03;
  spel.vuur(m.hoek + ruis(), Math.min(1, m.kracht + ruis()), wapen);
}
function gebruik(wapen) {
  if (!mensAanZet()) return;
  const w = WAPENS[wapen];
  if (w.soort === 'slag') spel.slaan();
  else if (w.soort === 'genees') spel.genees();
  else if (w.soort === 'bouw') { if (spel.bouwMuur()) vulKnoppen(); }
  else autoVuur(wapen);
  if (w.voorraad && !spel.teams[spel.beurt.team].voorraad[wapen]) setTimeout(vulKnoppen, 50);
}

// Aanvalsknoppen: tikken = aanvallen (vanzelf mikken). Vasthouden en schuiven = zelf mikken (richting en kracht).
const knopVinger = new Map();
$('knoppen').addEventListener('pointerdown', ev => {
  const k = ev.target.closest('[data-wapen]'); if (!k || !mensAanZet()) return;
  ev.preventDefault(); geluid.start(); k.setPointerCapture?.(ev.pointerId);
  const w = k.dataset.wapen, r = k.getBoundingClientRect();
  knopVinger.set(ev.pointerId, { w, x0: r.left + r.width / 2, y0: r.top + r.height / 2, sx: ev.clientX, sy: ev.clientY, zelf: false });
  if (WAPENS[w].soort === 'slag') { gebruik(w); knopVinger.get(ev.pointerId).herhaal = setInterval(() => gebruik(w), 120); }
});
$('knoppen').addEventListener('pointermove', ev => {
  const v = knopVinger.get(ev.pointerId); if (!v || WAPENS[v.w].soort !== 'schot' || !mensAanZet()) return;
  const dx = ev.clientX - v.sx, dy = ev.clientY - v.sy, d = Math.hypot(dx, dy);
  if (d > 14) v.zelf = true;
  if (!v.zelf) return;
  const e = spel.actief(), hoek = Math.atan2(-dy, dx), kracht = Math.min(1, Math.max(0.1, (d - 10) / 110));
  e.kijk = dx >= 0 ? 1 : -1; stand.richten = { hoek, kracht, w: v.w };
  const punten = []; spel.baan(e.x + Math.cos(hoek) * 14, e.y + 18 + Math.sin(hoek) * 14, hoek, kracht, v.w, 0.3, e.id, punten);
  beeld.toonRichten(e, hoek, kracht, punten);
});
const knopLos = ev => {
  const v = knopVinger.get(ev.pointerId); if (!v) return; knopVinger.delete(ev.pointerId);
  if (v.herhaal) clearInterval(v.herhaal);
  if (WAPENS[v.w].soort === 'slag' || !mensAanZet()) return;
  if (v.zelf && stand.richten) { const r = stand.richten; stand.richten = null; beeld.verbergRichten(); spel.vuur(r.hoek, r.kracht, r.w); }
  else if (!v.zelf) gebruik(v.w);
};
$('knoppen').addEventListener('pointerup', knopLos); $('knoppen').addEventListener('pointercancel', knopLos);

// Stuurknop: schuiven = lopen, omhoog duwen = springen
const stuur = { id: null, x0: 0, y0: 0, sprong: false };
$('stuurVlak').addEventListener('pointerdown', ev => {
  if (!mensAanZet() || stuur.id !== null) return; ev.preventDefault(); geluid.start();
  stuur.id = ev.pointerId; $('stuurVlak').setPointerCapture?.(ev.pointerId);
  const r = $('stuur').getBoundingClientRect(); stuur.x0 = r.left + r.width / 2; stuur.y0 = r.top + r.height / 2;
  // de stuurknop springt naar je duim als je ernaast begint
  if (Math.hypot(ev.clientX - stuur.x0, ev.clientY - stuur.y0) > r.width / 2) { const s = $('stuur'); s.style.left = (ev.clientX - r.width / 2) + 'px'; s.style.bottom = (innerHeight - ev.clientY - r.height / 2) + 'px'; stuur.x0 = ev.clientX; stuur.y0 = ev.clientY; }
  stuurNaar(ev.clientX, ev.clientY);
});
$('stuurVlak').addEventListener('pointermove', ev => { if (ev.pointerId === stuur.id) stuurNaar(ev.clientX, ev.clientY); });
const stuurLos = ev => { if (ev.pointerId !== stuur.id) return; stuur.id = null; stand.lopen = 0; stuur.sprong = false; const s = $('stuur'); s.style.left = ''; s.style.bottom = ''; $('knop').style.transform = ''; };
$('stuurVlak').addEventListener('pointerup', stuurLos); $('stuurVlak').addEventListener('pointercancel', stuurLos);
function stuurNaar(x, y) {
  let dx = x - stuur.x0, dy = y - stuur.y0; const d = Math.hypot(dx, dy), max = 46;
  if (d > max) { dx *= max / d; dy *= max / d; }
  $('knop').style.transform = `translate(${dx}px, ${dy}px)`;
  stand.lopen = Math.abs(dx) > 12 ? Math.sign(dx) : 0;
  if (dy < -30 && !stuur.sprong) { stuur.sprong = true; spel.spring(); } else if (dy > -15) stuur.sprong = false;
}
// Toetsenbord (computer): pijltjes lopen, omhoog springen, spatie aanvallen
window.addEventListener('keydown', ev => {
  if (!mensAanZet() || ev.repeat) return;
  if (ev.key === 'ArrowLeft') stand.lopen = -1; else if (ev.key === 'ArrowRight') stand.lopen = 1; else if (ev.key === 'ArrowUp') spel.spring();
  else if (ev.key === ' ') gebruik(SOORTEN[spel.actief().soort].wapens[0]);
});
window.addEventListener('keyup', ev => { if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') stand.lopen = 0; });

// Camera: met twee vingers zoomen, met één vinger even rondkijken (gaat daarna vanzelf terug)
const vingers = new Map(); let knijp = null;
const canvas = beeld.renderer.domElement;
canvas.addEventListener('pointerdown', ev => {
  geluid.start(); vingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, t0: performance.now() });
  if (vingers.size === 2) { const [a, b] = [...vingers.values()]; knijp = { afstand: Math.hypot(a.x - b.x, a.y - b.y), zicht: beeld.cam.doelZicht }; }
});
canvas.addEventListener('pointermove', ev => {
  const v = vingers.get(ev.pointerId); if (!v) return;
  const dx = ev.clientX - v.x, dy = ev.clientY - v.y; v.x = ev.clientX; v.y = ev.clientY;
  if (knijp && vingers.size === 2) { const [a, b] = [...vingers.values()]; beeld.cam.doelZicht = Math.max(280, Math.min(1900, knijp.zicht * knijp.afstand / Math.hypot(a.x - b.x, a.y - b.y))); return; }
  if (Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) > 6) {
    stand.vrij = true; stand.vrijTot = performance.now() + 2500; const f = beeld.cam.zicht / beeld.b, c = beeld.cam;
    c.doelX -= dx * f; c.doelY += dy * f; c.x -= dx * f; c.y += dy * f;
  }
});
const canvasLos = ev => {
  const v = vingers.get(ev.pointerId); vingers.delete(ev.pointerId); if (vingers.size < 2) knijp = null;
  // in het kamp: tik op een eigen strijder in het veld = met hem beginnen
  if (v && spel && !demo && spel.beurt.fase === 'kies' && !spel.teams[spel.beurt.team].ai && Math.hypot(ev.clientX - v.x0, ev.clientY - v.y0) < 8) {
    const p = beeld.naarWereld(ev.clientX, ev.clientY);
    const u = spel.levend(spel.beurt.team).find(u => Math.abs(u.x - p.x) < 18 && p.y > u.y - 6 && p.y < u.y + LIJF + 10);
    if (u) spel.begin(u.id);
  }
};
canvas.addEventListener('pointerup', canvasLos); canvas.addEventListener('pointercancel', canvasLos);
canvas.addEventListener('wheel', ev => { ev.preventDefault(); beeld.cam.doelZicht = Math.max(280, Math.min(1900, beeld.cam.doelZicht * (1 + ev.deltaY * 0.0012))); }, { passive: false });

// ---------- HUD ----------
function werkHudBij() {
  if (!spel || demo) return;
  const b = spel.beurt;
  spel.teams.forEach((t, i) => {
    const el = $('team' + i); el.querySelector('.goud b').textContent = t.goud;
    const alle = spel.eenheden.filter(e => e.team === i), hp = alle.reduce((s, e) => s + Math.max(0, e.hp), 0), max = alle.reduce((s, e) => s + e.max, 0);
    el.querySelector('.hp').style.width = (100 * hp / max) + '%'; el.querySelector('.toren').style.width = (100 * t.vlag / VLAG) + '%';
    el.classList.toggle('beurt', b && b.team === i && spel.winnaar === null);
  });
  if (b.fase === 'kies') vulKamp();
}

// ---------- einde ----------
function toonEinde(winnaar) {
  $('eindSchild').innerHTML = winnaar >= 0 ? `<img src="${portret(winnaar, 'ridder')}" alt="" style="width:100%;height:100%;object-fit:contain">` : '';
  $('eindSchild').style.background = winnaar >= 0 ? KLEUR_CSS[winnaar] : '#888'; $('eindSchild').style.borderRadius = '50%';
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
<p><b>Strijders en wapens:</b> KayKit Adventurers van Kay Lousberg (CC0).</p>
<p><b>Kasteel, torens, katapult, blijde en muur:</b> Castle Kit en Fantasy Town Kit van Kenney (CC0).</p>
<p><b>Lucht en grond:</b> Poly Haven (CC0): Kloofendal Partly Cloudy, Brown Mud 03, Rocks Ground 05.</p>
<p><b>Geluid:</b> Freesound: Ali_6868, JoeDinesSound, egomassive, Atrius1, magnuswaker, mglennsound, StevenMyat_, MrFossy, klavo1985, felix.blume (CC0); cetsoundcrew (katapult), Artninja (inslag, knal), Hybrid_V (zwaardslag) (CC BY 4.0). Kenney RPG Audio en Impact Sounds (CC0).</p>
<p><b>Iconen (menu, munt):</b> game-icons.net (CC BY 3.0): Delapouite.</p>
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
      if (!demo && spel.inActie()) {
        if (spel.teams[spel.beurt.team].ai) { const r = computer.stap(DT); if (r.lopen && spel.loop(r.lopen, DT)) liep = true; }
        else if (stand.lopen && spel.loop(stand.lopen, DT)) liep = true;
      }
      spel.stap(DT);
    }
    werkKnoppenBij();
    const e = spel.actief(), f = e && beeld.figuren.get(e.id);
    for (const g of beeld.figuren.values()) g.loopt = false;
    if (f) f.loopt = liep;
    if (liep) { stapTijd -= dt; if (stapTijd <= 0) { stapTijd = 0.24; geluid.speel(Math.random() < 0.5 ? 'stap1' : 'stap2', { volume: 0.35, x: e.x, camX: beeld.cam.x }); } }
    // camera: de actieve strijder, en als er een schot vliegt ook dat schot in beeld
    const c = beeld.cam;
    if (stand.vrij && performance.now() > stand.vrijTot && vingers.size === 0) stand.vrij = false;
    if (demo) { c.doelX = W / 2 + Math.sin(nu / 9000) * 520; c.snel = 0.6; }
    else if (!stand.vrij) {
      const s = spel.schoten.filter(s => s.wapen !== 'torenpijl' || Math.abs(s.x - (e?.x ?? s.x)) < 400).slice(-1)[0];
      if (spel.winnaar !== null) { const t = spel.teams[spel.winnaar >= 0 ? spel.winnaar : 0]; c.doelX = t.kamp.x; c.doelY = t.kamp.y + 80; c.snel = 1.5; }
      else if (e && s) {
        const mx = (e.x + s.x) / 2, my = (e.y + s.y) / 2 + 30, nodig = Math.max(Math.abs(e.x - s.x) * 1.35 + 160, (Math.abs(e.y - s.y) + 160) * beeld.camera.aspect);
        c.doelX = mx; c.doelY = my; c.doelZicht = Math.max(beeld.standaardZicht, Math.min(1600, nodig)); c.snel = 3;
      } else if (e) { c.doelX = e.x + e.kijk * 40; c.doelY = e.y + 60; c.doelZicht += (beeld.standaardZicht - c.doelZicht) * Math.min(1, dt * 1.5); c.snel = 3; }
    }
  }
  beeld.teken(dt);
}
