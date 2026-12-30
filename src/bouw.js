// Huizen van onderdelen. Elk onderdeel heeft een materiaal, een sterkte en een prijs (herstel in euro's).
// Alles staat vast tot het geraakt wordt. Wat geen verbinding meer heeft met de fundering, valt als één brok (Planck.js)
// en breekt bij een harde klap verder. Brokstukken blijven liggen als puin. Puur rekenwerk: geen beeld.
import * as pl from '../lib/planck.mjs';
import { W, H, SCHUTTING_X } from './wereld.js';

export const PX = 20;            // pixels per meter
export const DIEPTE = 9;         // de doorsnede is 9 m diep: een stuk muur van 1 m hoog is 9 m² gevel
export const AFWERKING = 1.8;    // bij dragende delen komen stuc, schilderwerk, leidingen en elektra erbij
export const HUIS_B = 200;       // breedte van een huis in pixels (10 m)
export const WAARDE = 400000;    // waarde van een perceel bij de start

// Prijzen (materiaal + arbeid), afgerond op middenwaarden uit Nederlandse prijsgidsen (Werkspot, Homedeal, Slimster, Bobex):
// spouwmuur ± € 195/m² (buitenblad € 85–125 + binnenblad kalkzandsteen € 60–120), pannendak met folie € 80–120/m²,
// kunststof raam met HR++ € 600–1.100, verdiepingsvloer ± € 160/m² (balklaag € 5–8k per vloer + afwerking),
// binnenwand metal stud € 50–70/m², houten trap gem. € 2.700. Inboedel: gemiddelde winkelprijs.
export const PRIJS = { trap: 2700, gevel: 195, dak: 120, raam: 900, vloer: 160, binnenwand: 60, voordeur: 2500, schoorsteen: 1500, zijgevel: 195 };

// materiaal: dichtheid (kg per m² doorsnede, schaal), sterkte (schadepunten tot het breekt), wrijving
export const MAT = {
  baksteen: { dichtheid: 2.0, sterkte: 42, wrijving: 0.9, brokken: true },
  kalkzandsteen: { dichtheid: 1.8, sterkte: 34, wrijving: 0.9, brokken: true },
  hout: { dichtheid: 0.7, sterkte: 26, wrijving: 0.7, brokken: true },
  pannen: { dichtheid: 1.4, sterkte: 22, wrijving: 0.6, brokken: true },
  glas: { dichtheid: 1.0, sterkte: 3, wrijving: 0.4, brokken: false },
  gips: { dichtheid: 0.8, sterkte: 14, wrijving: 0.7, brokken: true },
  inboedel: { dichtheid: 0.5, sterkte: 10, wrijving: 0.6, brokken: true },
  wagen: { dichtheid: 1.2, sterkte: 85, wrijving: 0.7, brokken: true }, // bus en waterkanon: houden geen kogels tegen, maar gaan pas na een paar klappen stuk
  beton: { dichtheid: 2.4, sterkte: 60, wrijving: 0.9, brokken: true },
};

export const losMat = (mat) => mat === 'inboedel' || mat === 'wagen'; // staat er alleen voor de sier: je loopt en schiet erdoorheen

// Inboedel: [plaatje, breedte, hoogte (px), prijs]
const MEUBEL = {
  bank: ['s_bank', 50, 21, 900], tvmeubel: ['s_tvmeubel', 28, 9, 250], tv: ['s_tv', 27, 18, 700], koelkast: ['s_koelkast', 16, 35, 650],
  bed: ['s_bed', 46, 27, 600], plant: ['s_plant', 12, 27, 40], bureau: ['s_bureau', 34, 14, 250], scherm: ['s_scherm', 12, 10, 200],
  boekenkast: ['s_boekenkast', 25, 37, 200], doos: ['s_doos', 15, 13, 50], wasmachine: ['s_wasmachine', 19, 24, 550], lamp: ['s_lamp', 6, 26, 90], stoel: ['s_stoel', 19, 22, 60],
  // buiten: auto en caravan naar gemiddelde tweedehandsprijs, de rest winkelprijs (schatting)
  auto_a: ['s_auto_a', 68, 25, 18000], auto_b: ['s_auto_b', 68, 25, 18000], caravan: ['s_caravan', 105, 51, 9500], trampoline: ['s_trampoline', 61, 20, 300], bbq: ['s_bbq', 21, 27, 250], gasfles: ['s_gasfles', 11, 16, 60],
  kruiwagen: ['s_kruiwagen', 58, 19, 90], schotel: ['s_schotel', 30, 24, 150], kliko: ['s_kliko', 22, 23, 50], tuinset: ['s_tuinset', 50, 23, 350], lantaarn: ['s_lantaarn', 22, 100, 1200], boom: ['s_boom', 93, 144, 750],
  bloembak: ['s_bloembak', 60, 23, 120], schutting: ['s_schutting', 37, 40, 95], schuur: ['s_schuur', 71, 51, 2500],
  kerstboom: ['s_kerstboom', 28, 50, 60], speelauto: ['s_speelauto', 30, 14, 250], schommel: ['s_schommel', 140, 92, 900], draaimolen: ['s_draaimolen', 112, 76, 4000], wipkip: ['s_wipkip', 46, 50, 300], klimrek: ['s_klimrek', 84, 54, 600], zandbak: ['s_zandbak', 64, 20, 200], parkbank: ['s_parkbank', 34, 20, 600], hek: ['s_hek', 34, 24, 90], mebus: ['s_mebus', 118, 52, 60000], waterkanon: ['s_waterkanon', 150, 74, 400000],
};

// ---------- het ontwerp van een huis (doorsnede), in pixels vanaf linksonder; spiegel = voordeur rechts ----------
function huisPlan(team, x0, gy, spiegel, hoogte) {
  const T = 12, delen = [], kamers = [], plekken = [];
  const stijl = team === 0 ? { steen: 'muur_a', pan: 'dak_a', pijp: 'schoorsteen_a' } : { steen: 'muur_b', pan: 'dak_b', pijp: 'schoorsteen_b' };
  const zet = (lx, ly, w, h, soort, mat, prijs, extra = {}) => {
    const cx = spiegel ? x0 + HUIS_B - (lx + w / 2) : x0 + lx + w / 2;
    delen.push({ soort, mat, x: cx, y: gy + ly + h / 2, w, h, a: spiegel ? -(extra.a || 0) : (extra.a || 0), prijs: Math.round(prijs), team, tex: extra.tex, om: spiegel !== !!extra.om, dragend: !!extra.dragend });
  };
  const gevel = (lx, ly, h) => zet(lx, ly, T, h, 'muur', 'baksteen', (h / PX) * DIEPTE * PRIJS.gevel * AFWERKING, { tex: stijl.steen, dragend: true, om: lx > 50 });
  const raam = (lx, ly, h) => zet(lx, ly, T, h, 'raam', 'glas', PRIJS.raam * 3, { tex: 'raam' }); // 3 ramen naast elkaar over 9 m
  const vloerStuk = (lx, ly, w) => zet(lx, ly, w, 8, 'vloer', 'hout', (w / PX) * DIEPTE * PRIJS.vloer * AFWERKING, { tex: 'vloer', dragend: true });
  const vloer = (ly, trapgat) => { // in stukken van ± 2,5 m; boven de trap een gat
    const stukken = trapgat ? [[0, 50], [50, 50], [150, 50]] : [[0, 50], [50, 50], [100, 50], [150, 50]];
    for (const [lx, w] of stukken) vloerStuk(lx, ly, w);
  };
  // voorgevel (lx 0) en achtergevel (lx 188)
  zet(0, 0, T, 44, 'deur', 'hout', PRIJS.voordeur, { tex: 'deur' }); gevel(0, 44, 20);
  zet(HUIS_B - T, 0, T, 44, 'deur', 'hout', PRIJS.voordeur, { tex: 'deur' }); gevel(HUIS_B - T, 44, 20); // achterdeur naar de tuin
  vloer(64, true);
  // trap: vanuit de keuken (bij de achterdeur) naar links omhoog, 10 treden van 7 px (een figuur stapt hooguit 7 px op);
  // boven komt hij uit naast de vloer van de verdieping, de weg van de achterdeur naar de tuin blijft vrij
  for (let i = 0; i < 10; i++) zet(145 - i * 5, 7 * i, 5, 7, 'trap', 'hout', PRIJS.trap / 10, { tex: 'trap', dragend: false });
  for (const lx of [0, HUIS_B - T]) { gevel(lx, 72, 16); raam(lx, 88, 32); gevel(lx, 120, 16); }
  vloer(136);
  // binnenmuren boven de doorgang
  zet(96, 44, 8, 20, 'binnenmuur', 'gips', (20 / PX) * DIEPTE * PRIJS.binnenwand * AFWERKING, { tex: 'binnenmuur' });
  zet(96, 116, 8, 20, 'binnenmuur', 'gips', (20 / PX) * DIEPTE * PRIJS.binnenwand * AFWERKING, { tex: 'binnenmuur' });
  // plat dak, met een schoorsteenpijp
  for (let i = 0; i < 5; i++) zet(-10 + i * 44, 144, 44, 12, 'dak', 'pannen', 44 / PX * DIEPTE * PRIJS.dak * AFWERKING, { tex: 'dak_a', dragend: true });
  zet(140, 154, 14, 24, 'schoorsteen', 'baksteen', PRIJS.schoorsteen, { tex: 'schoorsteen_a', dragend: false });
  // inboedel per kamer
  const meubel = (k, lx, ly) => { const [tex, w, h, prijs] = MEUBEL[k]; zet(lx, ly, w, h, 'meubel', 'inboedel', prijs, { tex }); };
  meubel('bank', 14, 0); meubel('kerstboom', 67, 0); meubel('koelkast', 170, 0);
  meubel('bed', 14, 72); meubel('tvmeubel', 66, 72); meubel('tv', 66, 81);
  meubel('bureau', 108, 72); meubel('scherm', 118, 86); meubel('stoel', 143, 72); meubel('boekenkast', 162, 72); meubel('schotel', 18, 153);
  // straat aan de voorkant; achtertuin tot de schutting
  const buiten = (k, lx) => { const [tex, w, h, prijs] = MEUBEL[k], mx = Math.round(x0 + lx + w / 2); zet(lx, hoogte[mx] - gy - 1, w, h, 'buiten', 'inboedel', prijs, { tex }); };
  buiten('lantaarn', -126); buiten('auto_a', -100); buiten('kliko', -28);
  buiten('gasfles', 212); buiten('bbq', 226); buiten('tuinset', 250); buiten('boom', 300); buiten('speelauto', 322); buiten('trampoline', 352); buiten('schuur', 418);
  // de schutting: vuren planken op elkaar, twee rijen dik
  const sx = SCHUTTING_X - x0; for (const [k, dx] of [[0, 0], [1, 18]]) for (let v = 0; v < 2; v++) zet(sx + dx, hoogte[SCHUTTING_X + 20] - gy - 1 + v * 30, 18, 30, 'schutting', 'hout', 95, { tex: v ? 'schut_c' : k ? 'schut_b' : 'schut_a', dragend: true });
  // tuinmuurtjes: dekking voor wie erachter staat; je springt eroverheen
  for (const lx of [290, 410]) { const mx = Math.round(x0 + lx + 7), ly = hoogte[mx] - gy - 2;
    zet(lx, ly, 14, 13, 'muurtje', 'baksteen', 140, { tex: 'muurtje_onder' }); zet(lx, ly + 13, 14, 13, 'muurtje', 'baksteen', 160, { tex: 'muurtje_boven' }); }
  // kamers: de zijgevel achter de kamer (zie je van binnen), krijgt gaten bij een ontploffing
  const kamer = (lx, ly, w, h, beeld, vorm = 'recht') => {
    const cx = spiegel ? x0 + HUIS_B - (lx + w / 2) : x0 + lx + w / 2;
    kamers.push({ x: cx, y: gy + ly + h / 2, w, h, beeld, vorm, team, prijs: Math.round((vorm === 'driehoek' ? 0.5 : 1) * (w / PX) * (h / PX) * PRIJS.zijgevel), gaten: [], weg: 0 });
  };
  kamer(T, 0, 88, 72, 0); kamer(100, 0, 88, 72, 1); kamer(T, 72, 88, 64, 2); kamer(100, 72, 88, 64, 3);
  // startplekken binnen (woonkamer, slaapkamer)
  const px = (lx) => spiegel ? x0 + HUIS_B - lx : x0 + lx;
  plekken.push({ x: px(172), y: gy + 1 }, { x: px(50), y: gy + 73 });
  return { delen, kamers, plekken, x0, gy, spiegel, team };
}

const pnt = (x, y) => pl.Vec2(x / PX, y / PX);

// ---------- de overkant: speeltuin en plein met de ME (x is gewoon de plek in het veld) ----------
function pleinPlan(team, x0, gy, hoogte) {
  const delen = [], zet = (x, y, w, h, soort, mat, tex, dragend = false) => delen.push({ soort, mat, x: x + w / 2, y: y + h / 2, w, h, a: 0, prijs: 500, team, tex, om: false, dragend });
  const grond = (x, w) => hoogte[Math.round(x + w / 2)] - 1, ding = (k, x, mat = 'inboedel') => { const [tex, w, h] = MEUBEL[k]; zet(x, grond(x, w), w, h, 'buiten', mat, tex); };
  // speeltuin, vlak achter de schutting: groot, want hier wordt gevochten
  ding('boom', 838); ding('schommel', 668); ding('wipkip', 818); ding('zandbak', 911); ding('lantaarn', 872);
  // klimtoren: twee palen, een vloer waar je op kunt staan, een dak en de glijbaan
  const y = Math.max(grond(900, 10), grond(976, 10)); zet(900, y, 10, 62, 'paal', 'hout', 'speel_paal', true); zet(976, y, 10, 62, 'paal', 'hout', 'speel_paal', true); zet(900, y + 62, 85, 10, 'plank', 'hout', 'speel_plank', true); zet(980, y + 8, 86, 60, 'buiten', 'inboedel', 's_glijbaan');
  ding('draaimolen', 1062);
  // het plein met de ME
  for (const x of [1186, 1316]) zet(x, grond(x, 44), 44, 22, 'blok', 'beton', 'beton', true); ding('hek', 1232); ding('hek', 1268);
  ding('mebus', 1228, 'wagen'); ding('waterkanon', 1346, 'wagen');
  return { delen, kamers: [], plekken: [] };
}

export class Bouw {
  // huizen: [{ team, x0, gy, spiegel }]
  constructor(huizen, grond, water) {
    this.grond = grond; this.water = water; this.n = 0;
    this.el = []; this.kamers = []; this.plekken = [];
    for (const h of huizen) {
      const p = h.plein ? pleinPlan(h.team, h.x0, h.gy, h.hoogte) : huisPlan(h.team, h.x0, h.gy, h.spiegel, h.hoogte);
      for (const d of p.delen) { d.id = this.el.length; d.staat = 'vast'; d.schade = 0; d.kost = 0; this.el.push(d); }
      for (const k of p.kamers) { k.id = this.kamers.length; this.kamers.push(k); }
      this.plekken.push(...p.plekken.map(q => ({ ...q, team: h.team })));
    }
    this.buren = this.maakBuren();
    // wat draagt een kamer (vloer, muren, dak eromheen)? Is het meeste weg, dan stort de zijgevel van die kamer ook in
    for (const k of this.kamers) k.dragers = this.el.filter(d => d.team === k.team && !losMat(d.mat) && d.mat !== 'glas' && d.soort !== 'schoorsteen' && Math.abs(d.x - k.x) < k.w / 2 + d.w / 2 + 8 && Math.abs(d.y - k.y) < k.h / 2 + d.h / 2 + 8).map(d => d.id);
    this.lichamen = [];      // vallende brokken en losse stukken: { sleutel, delen: [{ id, lx, ly, la, u0, v0, u1, v1, w, h }] }
    this.volg = 1;
    this.bouwTel = new Uint16Array(W * H); this.glasTel = new Uint16Array(W * H); this.deurTel = new Uint16Array(W * H);
    this.op = () => {};      // gebeurtenissen (door het spel gezet)
  }

  // Welke delen raken elkaar (iets ruimer dan de rechthoek): voor de vraag "staat het nog ergens op?"
  maakBuren() {
    const box = (d) => { const c = Math.abs(Math.cos(d.a)), s = Math.abs(Math.sin(d.a)), hw = (d.w * c + d.h * s) / 2 + 2, hh = (d.w * s + d.h * c) / 2 + 2; return [d.x - hw, d.y - hh, d.x + hw, d.y + hh]; };
    const b = this.el.map(box), buren = this.el.map(() => []);
    for (let i = 0; i < this.el.length; i++) for (let j = i + 1; j < this.el.length; j++) {
      if (b[i][0] <= b[j][2] && b[j][0] <= b[i][2] && b[i][1] <= b[j][3] && b[j][1] <= b[i][3]) { buren[i].push(j); buren[j].push(i); }
    }
    return buren;
  }

  // ---------- de natuurkunde (opnieuw op te bouwen uit de toestand: zo speelt de herhaling precies hetzelfde) ----------
  bouwWereld() {
    if (this.wereld) this.wisMaskers();
    const w = this.wereld = new pl.World({ gravity: pl.Vec2(0, -640 / PX), continuousPhysics: false });
    this.grondLijf = w.createBody(); this.grondFix = null; this.maakGrondLijn();
    this.lijf = new Map(); // sleutel → planck-lichaam
    for (const d of this.el) if (d.staat === 'vast') this.maakVast(d);
    for (const l of this.lichamen) this.maakLijf(l);
    w.on('post-solve', (c, imp) => {
      let n = 0; for (const v of imp.normalImpulses) n += v;
      for (const f of [c.getFixtureA(), c.getFixtureB()]) { const b = f.getBody(), l = b.getUserData(); if (l && n > (l.klap || 0)) l.klap = n; }
    });
    this.tekenMaskers();
  }
  maakGrondLijn() {
    if (this.grondFix) this.grondLijf.destroyFixture(this.grondFix);
    const p = [];
    for (let x = 0; x <= W; x += 4) { const xx = Math.min(W - 1, x); let y = H - 1; while (y > 0 && !this.grond[y * W + xx]) y--; p.push([x, y + 1]); }
    // vereenvoudigen: punten op een (bijna) rechte lijn weglaten, dan raakt een brok maar een paar stukjes grond
    const v = [pnt(...p[0])]; let a = 0;
    for (let i = 2; i < p.length; i++) {
      const [ax, ay] = p[a], [bx, by] = p[i]; let ok = true;
      for (let j = a + 1; j < i && ok; j++) { const [cx, cy] = p[j]; const d = Math.abs((by - ay) * cx - (bx - ax) * cy + bx * ay - by * ax) / Math.hypot(bx - ax, by - ay); if (d > 0.7) ok = false; }
      if (!ok || i - a > 40) { a = i - 1; v.push(pnt(...p[a])); }
    }
    v.push(pnt(...p[p.length - 1]));
    this.grondFix = this.grondLijf.createFixture(pl.Chain(v, false), { friction: 0.9 });
  }
  vorm(d, lx = 0, ly = 0, la = 0, w = d.w, h = d.h) { return pl.Box(w / 2 / PX, h / 2 / PX, pl.Vec2(lx / PX, ly / PX), la); }
  maakVast(d) {
    if (losMat(d.mat)) return; // meubels: alleen een plaatje tot ze vallen
    const b = this.wereld.createBody({ type: 'static', position: pnt(d.x, d.y), angle: d.a });
    b.createFixture(this.vorm(d), { friction: MAT[d.mat].wrijving });
    b.setUserData({ vast: d.id }); this.lijf.set('v' + d.id, b);
  }
  maakLijf(l) {
    const b = this.wereld.createBody({ type: l.statisch ? 'static' : 'dynamic', position: pl.Vec2(l.x, l.y), angle: l.a, linearVelocity: pl.Vec2(l.vx, l.vy), angularVelocity: l.w, allowSleep: true, awake: l.wakker !== false });
    for (const p of l.delen) { const d = this.el[p.id]; b.createFixture(this.vorm(d, p.lx, p.ly, p.la, p.w, p.h), { density: MAT[d.mat].dichtheid, friction: MAT[d.mat].wrijving, restitution: 0.08 }); }
    b.setUserData(l); this.lijf.set(l.sleutel, b); return b;
  }
  // toestand voor opslaan/herhaling (zonder het planck-object)
  toestand() {
    this.leesLichamen();
    return { el: this.el.map(d => [d.staat, d.schade, d.kost, d.verplaatst ? 1 : 0]), kamers: this.kamers.map(k => ({ gaten: k.gaten, weg: k.weg })), lichamen: JSON.parse(JSON.stringify(this.lichamen.map(({ klap, raakt, ...r }) => r))), volg: this.volg, n: this.n };
  }
  zetToestand(t) {
    t.el.forEach(([staat, schade, kost, v], i) => Object.assign(this.el[i], { staat, schade, kost, verplaatst: !!v }));
    t.kamers.forEach((k, i) => Object.assign(this.kamers[i], { gaten: k.gaten.map(g => ({ ...g })), weg: k.weg }));
    this.lichamen = t.lichamen.map(l => ({ ...l, delen: l.delen.map(p => ({ ...p })) })); this.volg = t.volg; this.n = t.n || 0;
    this.bouwWereld();
  }
  leesLichamen() {
    for (const l of this.lichamen) { const b = this.lijf?.get(l.sleutel); if (!b) continue; const p = b.getPosition(), v = b.getLinearVelocity(); Object.assign(l, { x: p.x, y: p.y, a: b.getAngle(), vx: v.x, vy: v.y, w: b.getAngularVelocity(), wakker: b.isAwake() }); }
  }

  // ---------- maskers: waar de figuren en projectielen tegenaan botsen ----------
  // m[i] = grond, anders 3 (bouw) of 4 (glas; projectielen gaan erdoorheen en breken het)
  koppelMasker(m) { this.m = m; }
  zetPixel(i) { const g = this.grond[i]; this.m[i] = g ? g : this.bouwTel[i] ? 3 : this.glasTel[i] ? 4 : this.deurTel[i] ? 5 : 0; }
  voetafdruk(b) { // pixels onder de vormen van een lichaam
    const uit = [], xf = b.getTransform(), c = xf.q.c, sn = xf.q.s, ox = xf.p.x, oy = xf.p.y, vx = [0, 0, 0, 0, 0, 0, 0, 0], vy = [0, 0, 0, 0, 0, 0, 0, 0];
    for (let f = b.getFixtureList(); f; f = f.getNext()) {
      const vs = f.getShape().m_vertices, n = vs.length;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (let i = 0; i < n; i++) { const v = vs[i], x = (ox + c * v.x - sn * v.y) * PX, y = (oy + sn * v.x + c * v.y) * PX; vx[i] = x; vy[i] = y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      x0 = Math.max(0, Math.ceil(x0 - 0.5)); y0 = Math.max(0, Math.ceil(y0 - 0.5)); x1 = Math.min(W - 1, Math.floor(x1 - 0.5)); y1 = Math.min(H - 1, Math.floor(y1 - 0.5));
      for (let y = y0; y <= y1; y++) {
        const py = y + 0.5;
        for (let x = x0; x <= x1; x++) {
          const px = x + 0.5; let binnen = true;
          for (let i = 0, j = n - 1; i < n; j = i++) { if ((vx[i] - vx[j]) * (py - vy[j]) - (vy[i] - vy[j]) * (px - vx[j]) < 0) { binnen = false; break; } }
          if (binnen) uit.push(y * W + x);
        }
      }
    }
    return uit;
  }
  // welk masker: glas (projectielen erdoor), deur (figuren erdoor, als hij nog in de sponning zit), of gewoon bouw
  // Losse spullen, takken en kleine brokken houden niemand tegen; zwaar puin wel, tot je je erdoorheen werkt (regressie Bob 26-12: Henk zat vast)
  telVan(b) { const u = b.getUserData(); if (u.vast === undefined) return u.open || u.delen.every(q => losMat(this.el[q.id].mat) || (q.w <= 13 && q.h <= 13)) ? null : this.bouwTel; const d = this.el[u.vast]; return d.mat === 'glas' ? this.glasTel : d.soort === 'deur' ? this.deurTel : this.bouwTel; }
  teken(b) {
    const u = b.getUserData(); if (u.vast !== undefined && losMat(this.el[u.vast].mat)) return;
    const tel = this.telVan(b); if (!tel) return; const af = this.voetafdruk(b);
    for (const i of af) { tel[i]++; this.zetPixel(i); }
    b.afdruk = af; b.afdrukTel = tel;
  }
  // puin in dit vak laat voortaan door (het blijft wel liggen)
  maakDoorgang(x0, x1, y0, y1) {
    let n = 0; for (const b of this.lijf.values()) { const l = b.getUserData(); if (!l.delen || l.open || !b.afdruk) continue;
      if (b.afdruk.some(i => { const x = i % W, y = (i / W) | 0; return x >= x0 && x <= x1 && y >= y0 && y <= y1; })) { this.wis(b); l.open = true; n++; } }
    return n;
  }
  wis(b) { if (!b.afdruk) return; const tel = b.afdrukTel; for (const i of b.afdruk) { if (tel[i]) tel[i]--; this.zetPixel(i); } b.afdruk = null; }
  tekenMaskers() { for (const b of this.lijf.values()) this.teken(b); }
  wisMaskers() { if (!this.lijf) return; for (const b of this.lijf.values()) this.wis(b); }

  // ---------- schade ----------
  // afstand van een punt tot de rand van een (gedraaid) deel
  afstand(d, x, y) {
    const c = Math.cos(-d.a), s = Math.sin(-d.a), lx = (x - d.x) * c - (y - d.y) * s, ly = (x - d.x) * s + (y - d.y) * c;
    return Math.hypot(Math.max(0, Math.abs(lx) - d.w / 2), Math.max(0, Math.abs(ly) - d.h / 2));
  }
  plekVan(d) { // waar een deel nu is (vast of in een lichaam)
    if (d.staat === 'vast') return { x: d.x, y: d.y, a: d.a };
    for (const [k, b] of this.lijf) { const l = b.getUserData(); if (!l.delen) continue; const p = l.delen.find(q => q.id === d.id); if (p) { const w = b.getWorldPoint(pl.Vec2(p.lx / PX, p.ly / PX)); return { x: w.x * PX, y: w.y * PX, a: b.getAngle() + p.la, b, p }; } }
    return null;
  }
  kostVan(d) {
    if (d.staat === 'kapot' || d.staat === 'weg' || d.verplaatst) return d.prijs;
    return Math.round(d.prijs * Math.min(1, d.schade / MAT[d.mat].sterkte));
  }
  boek(d, team) { // werk de kosten van een deel bij, geeft het verschil
    const nieuw = this.kostVan(d), v = nieuw - d.kost; d.kost = nieuw; if (v > 0) this.op('kosten', { team: d.team, euro: v, x: d.x, y: d.y }); return v;
  }
  schadeTotaal(team) { let s = 0; for (const d of this.el) if (d.team === team) s += d.kost; for (const k of this.kamers) if (k.team === team) s += Math.round(k.prijs * k.weg); return s; }

  // Ontploffing: delen in de buurt krijgen schade, breken of schieten los; daarna: wat hangt er nog?
  ontplof(x, y, straal, kracht, duw) {
    const R = straal * 1.5 + 10, geraakt = [];
    let euro = 0;
    // vaste delen en delen in lichamen
    for (const d of this.el) {
      if (d.staat === 'kapot' || d.staat === 'weg') continue;
      const p = d.staat === 'vast' ? d : this.plekVan(d); if (!p) continue;
      const afst = this.afstand({ ...d, x: p.x, y: p.y, a: p.a }, x, y); if (afst > R) continue;
      const dmg = kracht * Math.pow(1 - afst / R, 0.65); d.schade += dmg; geraakt.push({ d, p, afst, dmg });
    }
    const losSet = [];
    const eerste = this.volg;
    for (const { d, afst } of geraakt) {
      const st = MAT[d.mat].sterkte;
      if (d.staat === 'kapot' || d.staat === 'weg') continue;
      if (d.schade >= st) { const p = d.staat === 'vast' ? d : this.plekVan(d); if (p) this.breek(d, p, x, y, R, duw); }
      else if (d.staat === 'vast' && (d.schade >= st * 0.55 || d.mat === 'inboedel') && afst < R * 0.85) losSet.push(d);
    }
    for (const d of losSet) if (d.staat === 'vast') this.maakLos([d.id], x, y, R, duw);
    this.kijkSteun(x, y, R, duw);
    // duw alle lichamen in de buurt weg
    for (const b of this.lijf.values()) {
      const ud = b.getUserData(); if (!ud.delen || +ud.sleutel.slice(1) >= eerste) continue;
      if (ud.statisch) { const c0 = b.getWorldCenter(); if (Math.hypot(c0.x * PX - x, c0.y * PX - y) > R * 1.2) continue; this.maakWakker(b); }
      const c = b.getWorldCenter(), dx = c.x * PX - x, dy = c.y * PX - y, d = Math.hypot(dx, dy); if (d > R * 1.2) continue;
      const f = (1 - d / (R * 1.2)), dv = duw / PX * f * 0.9;
      b.setAwake(true); b.applyLinearImpulse(pl.Vec2(dx / (d || 1) * dv * b.getMass(), (dy / (d || 1) + 0.35) * dv * b.getMass()), c, true);
      b.applyAngularImpulse((this.rnd() - 0.5) * dv * b.getInertia() * 0.8, true);
    }
    // gaten in de zijgevel achter de kamers
    for (const k of this.kamers) {
      if (Math.abs(x - k.x) > k.w / 2 + straal || Math.abs(y - k.y) > k.h / 2 + straal) continue;
      k.gaten.push({ x: Math.round(x), y: Math.round(y), r: Math.round(straal * 0.9) }); if (k.gaten.length > 24) k.gaten.shift();
      const voor = k.weg; k.weg = this.gatDeel(k); const v = Math.round((k.weg - voor) * k.prijs); if (v > 0) { euro += v; this.op('kosten', { team: k.team, euro: v, x, y }); }
    }
    this.kijkKamers();
    for (const d of this.el) euro += this.boek(d);
    return euro;
  }
  kijkKamers() {
    for (const k of this.kamers) {
      if (k.weg >= 1 || !k.dragers.length) continue;
      const nog = k.dragers.filter(i => this.el[i].staat === 'vast').length / k.dragers.length;
      if (nog < 0.5) { const v = Math.round((1 - k.weg) * k.prijs); k.weg = 1; this.op('kamerWeg', { id: k.id, x: k.x, y: k.y, w: k.w, h: k.h }); if (v > 0) this.op('kosten', { team: k.team, euro: v, x: k.x, y: k.y }); }
    }
  }
  gatDeel(k) { // welk deel van de zijgevel is weg (steekproef op een raster)
    let n = 0, weg = 0;
    for (let i = 0; i < 14; i++) for (let j = 0; j < 10; j++) {
      const fx = (i + 0.5) / 14, fy = (j + 0.5) / 10;
      if (k.vorm === 'driehoek' && Math.abs(fx - 0.5) * 2 > 1 - fy) continue;
      const x = k.x - k.w / 2 + fx * k.w, y = k.y - k.h / 2 + fy * k.h; n++;
      if (k.gaten.some(g => (x - g.x) ** 2 + (y - g.y) ** 2 < g.r * g.r)) weg++;
    }
    return n ? weg / n : 0;
  }
  rnd() { this.n = (this.n * 1103515245 + 12345) % 2147483648; return this.n / 2147483648; }

  // Een deel breekt: brokstukken (glas: alleen scherven in beeld)
  breek(d, p, ex, ey, R, duw) {
    const was = d.staat; d.staat = 'kapot';
    let vx = 0, vy = 0, va = 0;
    if (was === 'vast') { const b = this.lijf.get('v' + d.id); if (b) { this.wekRond(b); this.wis(b); this.wereld.destroyBody(b); this.lijf.delete('v' + d.id); } }
    else if (p.b) { const v = p.b.getLinearVelocity(); vx = v.x; vy = v.y; va = p.b.getAngularVelocity(); this.haalUitLijf(p.b, d.id); }
    this.op('breek', { id: d.id, x: p.x, y: p.y, a: p.a, mat: d.mat });
    if (!MAT[d.mat].brokken) return;
    if (d.tex === 's_boom') { // een boom: de stam breekt in tweeën, het blad waait weg (in het beeld)
      for (const [v0, v1] of [[0, 0.24], [0.24, 0.5]]) { const h = (v1 - v0) * d.h, ly = ((v0 + v1) / 2 - 0.5) * d.h, sp = duw / PX * (0.3 + this.rnd() * 0.3), k = Math.sign(p.x - ex) || 1;
        this.nieuwLijf([{ id: d.id, lx: 0, ly: 0, la: 0, w: d.w * 0.3, h, u0: d.om ? 0.26 : 0.44, v0, u1: d.om ? 0.56 : 0.74, v1, brok: true }], p.x, p.y + ly, p.a, k * sp * 0.5, sp * 0.3, -k * (0.6 + v1 * 2)); }
      return;
    }
    // in stukken: langs de lange kant 2–4, bij dikke delen ook dwars
    const lang = Math.max(d.w, d.h), nl = Math.max(2, Math.min(3, Math.round(lang / 16))), nk = Math.min(d.w, d.h) > 16 ? 2 : 1;
    const nx = d.w >= d.h ? nl : nk, ny = d.w >= d.h ? nk : nl, c = Math.cos(p.a), s = Math.sin(p.a);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const w = d.w / nx, h = d.h / ny; if (w * h < 40 && this.rnd() < 0.6) continue; // de kleinste stukjes worden stof
      const lx = -d.w / 2 + (i + 0.5) * w, ly = -d.h / 2 + (j + 0.5) * h, wx = p.x + lx * c - ly * s, wy = p.y + lx * s + ly * c;
      const dx = wx - ex, dy = wy - ey, dd = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - dd / R), sp = duw / PX * (0.35 + f) * (0.6 + this.rnd() * 0.6);
      this.nieuwLijf([{ id: d.id, lx: 0, ly: 0, la: 0, w: w * 0.92, h: h * 0.92, u0: i / nx, v0: j / ny, u1: (i + 1) / nx, v1: (j + 1) / ny, brok: true }],
        wx, wy, p.a, vx + dx / dd * sp, vy + dy / dd * sp + sp * 0.3, va + (this.rnd() - 0.5) * 14);
    }
  }
  nieuwLijf(delen, x, y, a, vx, vy, w) {
    const l = { sleutel: 'l' + this.volg++, delen, x: x / PX, y: y / PX, a, vx, vy, w, wakker: true };
    this.lichamen.push(l); const b = this.maakLijf(l); this.teken(b); return b;
  }
  haalUitLijf(b, id) { // één deel uit een lichaam halen (de rest blijft samen)
    const l = b.getUserData(), rest = l.delen.filter(p => p.id !== id);
    this.wekRond(b); this.wis(b); const pos = b.getPosition(), v = b.getLinearVelocity(), a = b.getAngle(), w = b.getAngularVelocity();
    this.wereld.destroyBody(b); this.lijf.delete(l.sleutel); this.lichamen.splice(this.lichamen.indexOf(l), 1);
    if (rest.length) { const nl = { ...l, delen: rest, x: pos.x, y: pos.y, a, vx: v.x, vy: v.y, w, wakker: true }; this.lichamen.push(nl); this.teken(this.maakLijf(nl)); }
  }
  // Vuur op deze plek: hout, inboedel en gips branden weg. Geeft een brandbaar deel in de buurt terug (daar kan het vuur heen).
  brand(x, y, mate = 0.6) {
    let buur = null, af = 60; const op = [];
    for (const d of this.el) { if (d.staat === 'kapot' || d.staat === 'weg' || !['hout', 'inboedel', 'gips'].includes(d.mat)) continue; if (Math.abs(d.x - x) > 110 || Math.abs(d.y - y) > 110) continue; const p = d.staat === 'vast' ? d : this.plekVan(d); if (!p) continue;
      const a = this.afstand({ ...d, x: p.x, y: p.y, a: p.a }, x, y); if (a < 12) op.push(d); else if (a < af) { af = a; buur = { x: p.x + Math.sign(x - p.x) * Math.min(d.w / 3, Math.abs(x - p.x)), y: p.y }; } }
    for (const d of op) { d.schade += MAT[d.mat].sterkte * mate; if (d.schade >= MAT[d.mat].sterkte) { const p = d.staat === 'vast' ? d : this.plekVan(d); if (p) this.breek(d, p, x, y - 12, 30, 90); } this.boek(d); }
    if (op.length) { this.kijkSteun(); this.kijkKamers(); } return buur;
  }
  // Vaste delen worden één vallend brok (los = per deel een eigen lichaam)
  maakLos(ids, ex, ey, R, duw, samen = false) {
    const groep = ids.map(i => this.el[i]).filter(d => d.staat === 'vast'); if (!groep.length) return;
    for (const d of groep) { d.staat = 'los'; const b = this.lijf.get('v' + d.id); if (b) { this.wekRond(b); this.wis(b); this.wereld.destroyBody(b); this.lijf.delete('v' + d.id); } }
    if (samen) {
      let cx = 0, cy = 0, m = 0; for (const d of groep) { const a = d.w * d.h; cx += d.x * a; cy += d.y * a; m += a; } cx /= m; cy /= m;
      this.nieuwLijf(groep.map(d => ({ id: d.id, lx: d.x - cx, ly: d.y - cy, la: d.a, w: d.w, h: d.h, u0: 0, v0: 0, u1: 1, v1: 1 })), cx, cy, 0, 0, 0, 0);
    } else for (const d of groep) {
      const dx = d.x - ex, dy = d.y - ey, dd = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - dd / R), sp = duw / PX * f * 0.7;
      this.nieuwLijf([{ id: d.id, lx: 0, ly: 0, la: 0, w: d.w, h: d.h, u0: 0, v0: 0, u1: 1, v1: 1 }], d.x, d.y, d.a, dx / dd * sp, dy / dd * sp + sp * 0.3, (this.rnd() - 0.5) * 3);
    }
  }
  // Wat staat er nog op de fundering? Dragende delen houden elkaar vast; inboedel, glas en deuren hangen aan hun buren.
  kijkSteun() {
    const vast = this.el.map(d => d.staat === 'vast'), steunt = d => vast[d.id] && !losMat(d.mat);
    const opGrond = d => { const c = Math.abs(Math.cos(d.a)), s = Math.abs(Math.sin(d.a)), hh = (d.w * s + d.h * c) / 2; const y = Math.round(d.y - hh - 2), x0 = Math.round(d.x - d.w / 2 + 2), x1 = Math.round(d.x + d.w / 2 - 2); for (let x = x0; x <= x1; x += 2) if (this.grond[y * W + x]) return true; return false; };
    const gezien = new Uint8Array(this.el.length), rij = [];
    for (const d of this.el) if (steunt(d) && opGrond(d)) { gezien[d.id] = 1; rij.push(d.id); }
    while (rij.length) { const i = rij.pop(); for (const j of this.buren[i]) if (!gezien[j] && steunt(this.el[j])) { gezien[j] = 1; rij.push(j); } }
    // niet-dragende delen: vast als een vaste buur ze draagt
    // (ook inboedel op inboedel: de tv op het tv-meubel, dozen op elkaar; herhalen tot er niets meer bij komt)
    for (let ronde = 0, nieuw = true; nieuw && ronde < 6; ronde++) {
      nieuw = false;
      for (const d of this.el) if (vast[d.id] && !gezien[d.id] && !steunt(d)) { if (this.buren[d.id].some(j => gezien[j] && (!losMat(this.el[j].mat) || this.el[j].y < d.y)) || opGrond(d)) { gezien[d.id] = 2; nieuw = true; } }
    }
    const los = this.el.filter(d => vast[d.id] && !gezien[d.id]).map(d => d.id); if (!los.length) return;
    // groepen die aan elkaar vast zitten vallen samen
    const groep = new Map(); let g = 0;
    for (const i of los) { if (groep.has(i)) continue; g++; const r = [i]; groep.set(i, g); while (r.length) { const k = r.pop(); for (const j of this.buren[k]) if (los.includes(j) && !groep.has(j) && !losMat(this.el[j].mat) && !losMat(this.el[k].mat)) { groep.set(j, g); r.push(j); } } }
    const per = new Map(); for (const [i, n] of groep) { if (!per.has(n)) per.set(n, []); per.get(n).push(i); }
    for (const ids of per.values()) this.maakLos(ids, 0, 0, 1, 0, true);
    this.op('instort', { n: los.length });
  }

  // ---------- elke stap ----------
  // eenheden: om schade door vallend puin te geven; geeft { klappen: [{ eenheid, d, vx, vy }] }
  stap(dt, eenheden, water) {
    if (!this.lijf) return [];
    // de natuurkunde loopt op 60 Hz (om de stap), dat is ruim genoeg voor brokken en scheelt de helft rekenwerk
    this.tik = (this.tik || 0) + 1; if (this.tik % 2) return [];
    for (const b of this.lijf.values()) { const l = b.getUserData(); if (l.delen) l.klap = 0; }
    this.wereld.step(dt * 2, 6, 2);
    const klappen = [], weg = [];
    for (const b of [...this.lijf.values()]) {
      if (b.isStatic()) continue; const l = b.getUserData(); if (this.lijf.get(l.sleutel) !== b) continue;
      // stil (of bijna stil, trillend) → ligt vast als puin; precies opnieuw in het masker
      { const v = b.getLinearVelocity(); if (v.length() < 0.25 && Math.abs(b.getAngularVelocity()) < 0.3) l.stil = (l.stil || 0) + dt * 2; else l.stil = 0; }
      if (!b.isAwake() || l.stil > 0.8) { l.statisch = true; l.stil = 0; b.setStatic(); this.wis(b); this.teken(b); b.laatst = null; continue; }
      { const v = b.getLinearVelocity(), sn = v.length(); if (sn > 18) b.setLinearVelocity(pl.Vec2(v.x * 18 / sn, v.y * 18 / sn)); }
      if (b.isAwake()) { const p = b.getPosition(), a = b.getAngle(); if (!b.laatst || Math.abs(p.x - b.laatst[0]) * PX > 0.4 || Math.abs(p.y - b.laatst[1]) * PX > 0.4 || Math.abs(a - b.laatst[2]) > 0.015) { this.wis(b); this.teken(b); b.laatst = [p.x, p.y, a]; } }
      const p = b.getPosition();
      if (p.y * PX < water - 14 || p.x < -2 || p.x * PX > W + 40) { weg.push(b); continue; }
      // harde klap: een brok uit meerdere delen valt uit elkaar, losse delen krijgen schade
      const m = b.getMass() || 1, dv = (l.klap || 0) / m;
      if (dv > 7) {
        if (l.delen.length > 1) { this.splits(b); continue; }
        const d = this.el[l.delen[0].id]; if (!l.delen[0].brok && d.staat === 'los') { d.schade += (dv - 7) * 2.2; if (d.schade >= MAT[d.mat].sterkte) { const pp = this.plekVan(d); if (pp) this.breek(d, pp, pp.x, pp.y - 10, 30, 60); } }
      }
      // verplaatst = moet opnieuw gebouwd worden
      if (!l.verplaatst && l.delen.some(q => !q.brok)) {
        for (const q of l.delen) { const d = this.el[q.id]; if (q.brok || d.verplaatst) continue; const w = b.getWorldPoint(pl.Vec2(q.lx / PX, q.ly / PX)); if (Math.hypot(w.x * PX - d.x, w.y * PX - d.y) > 6 || Math.abs(b.getAngle() + q.la - d.a) > 0.2) d.verplaatst = true; }
      }
      // vallend puin raakt figuren
      const v = b.getLinearVelocity(), sn = Math.hypot(v.x, v.y);
      if (sn > 5 && eenheden) {
        const c = b.getWorldCenter(), cx = c.x * PX, cy = c.y * PX, r = Math.sqrt(l.delen.reduce((s, q) => s + q.w * q.h, 0)) * 0.6 + 6;
        for (const e of eenheden) {
          if (Math.abs(e.x - cx) > r + 8 || e.y > cy + r || e.y + 28 < cy - r) continue;
          (l.raakt ||= {}); if (l.raakt[e.id]) continue; l.raakt[e.id] = 1;
          if (m < 0.25) continue; klappen.push({ eenheid: e, d: Math.min(14, (sn - 5) * Math.sqrt(m) * 2.5), vx: v.x * PX * 0.35, vy: Math.max(60, v.y * PX * 0.25) });
        }
      }
    }
    for (const b of weg) { const l = b.getUserData(); if (this.lijf.get(l.sleutel) !== b) continue; const px = b.getPosition().x * PX, inWater = b.getPosition().y * PX < water; this.wis(b); this.wereld.destroyBody(b); this.lijf.delete(l.sleutel); this.lichamen.splice(this.lichamen.indexOf(l), 1); for (const q of l.delen) { const d = this.el[q.id]; if (!q.brok && d.staat !== 'kapot') d.staat = 'weg'; } if (inWater) this.op('plons', { x: px, y: water }); }
    if (this.tik % 30 === 0) this.kijkKamers();
    for (const d of this.el) this.boek(d);
    return klappen;
  }
  splits(b) {
    const l = b.getUserData(); this.wekRond(b); this.wis(b);
    const pos = b.getPosition(), v = b.getLinearVelocity(), a = b.getAngle(), w = b.getAngularVelocity();
    this.wereld.destroyBody(b); this.lijf.delete(l.sleutel); this.lichamen.splice(this.lichamen.indexOf(l), 1);
    for (const q of l.delen) {
      const wp = pl.Vec2(pos.x + (q.lx * Math.cos(a) - q.ly * Math.sin(a)) / PX, pos.y + (q.lx * Math.sin(a) + q.ly * Math.cos(a)) / PX);
      const d = this.el[q.id]; if (!q.brok) { d.verplaatst = true; d.schade += 6; }
      this.nieuwLijf([{ ...q, lx: 0, ly: 0, la: 0 }], wp.x * PX, wp.y * PX, a + q.la, v.x + (this.rnd() - 0.5) * 2, v.y, w + (this.rnd() - 0.5) * 2);
    }
    this.op('kraak', { x: pos.x * PX, y: pos.y * PX });
  }
  // puin dat tot rust is gekomen ligt vast (kost dan bijna geen rekenwerk); wordt weer los als er iets naast gebeurt
  wekBuren(x0, y0, x1, y1) {
    const lijst = [];
    this.wereld.queryAABB(pl.AABB(pl.Vec2(x0 / PX, y0 / PX), pl.Vec2(x1 / PX, y1 / PX)), f => { const b = f.getBody(), l = b.getUserData(); if (l?.statisch && !lijst.includes(b)) lijst.push(b); return true; });
    for (const b of lijst) this.maakWakker(b);
  }
  maakWakker(b) { const l = b.getUserData(); if (!l.statisch) return; l.statisch = false; b.setDynamic(); b.setAwake(true); b.laatst = null; }
  wekRond(b) { const a = b.getFixtureList()?.getAABB(0); if (!a) return; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let f = b.getFixtureList(); f; f = f.getNext()) { const q = f.getAABB(0); x0 = Math.min(x0, q.lowerBound.x); y0 = Math.min(y0, q.lowerBound.y); x1 = Math.max(x1, q.upperBound.x); y1 = Math.max(y1, q.upperBound.y); } this.wekBuren(x0 * PX - 3, y0 * PX - 3, x1 * PX + 3, (y1 + 0.2) * PX + 3); }
  rustig() { for (const b of this.lijf?.values() || []) if (!b.isStatic()) return false; return true; }
  herstart(t) { // alles opnieuw vanuit een toestand (na het terugzetten van de grond)
    this.wereld = null; this.lijf = null; this.bouwTel.fill(0); this.glasTel.fill(0); this.deurTel.fill(0); this.m.set(this.grond); this.zetToestand(t);
  }
  grondVeranderd() { if (this.wereld) this.maakGrondLijn(); }
  // Een glazen deel op deze plek (voor projectielen die erdoorheen vliegen)
  glasOp(x, y) {
    for (const d of this.el) if (d.mat === 'glas' && d.staat === 'vast' && this.afstand(d, x, y) < 1.5) return d;
    return null;
  }
  breekGlas(d) { d.schade = MAT.glas.sterkte; this.breek(d, d, d.x, d.y, 20, 0); this.boek(d); }
  // wat het beeld moet tekenen
  delen() {
    const uit = [];
    for (const d of this.el) if (d.staat === 'vast') uit.push({ sleutel: 'v' + d.id, id: d.id, x: d.x, y: d.y, a: d.a, w: d.w, h: d.h, u0: 0, v0: 0, u1: 1, v1: 1 });
    for (const [k, b] of this.lijf || []) {
      const l = b.getUserData(); if (!l.delen) continue; const pos = b.getPosition(), a = b.getAngle(), c = Math.cos(a), s = Math.sin(a);
      l.delen.forEach((q, i) => uit.push({ sleutel: k + ':' + i, id: q.id, x: pos.x * PX + q.lx * c - q.ly * s, y: pos.y * PX + q.lx * s + q.ly * c, a: a + q.la, w: q.w, h: q.h, u0: q.u0, v0: q.v0, u1: q.u1, v1: q.v1, brok: q.brok }));
    }
    return uit;
  }
}
