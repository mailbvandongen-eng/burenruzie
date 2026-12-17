// Spelregels en natuurkunde. Puur rekenwerk: het beeld luistert naar gebeurtenissen (spel.op(naam, fn)).
import { W, H, WATER, maakVeld, vast, graaf, grondOnder, vulRechthoek, TOREN, rng, inpakken, uitpakken } from './wereld.js';

export const ZWAARTE = 640;      // px/s²
export const WINDKRACHT = 150;   // px/s² bij wind 1
export const DT = 1 / 120;
export const LOOP_BUDGET = 230;  // px lopen per beurt
export const LOOPSNELHEID = 72;
export const MAX_FIGUREN = 6;
export const LIJF = 26;          // lengte van een figuur
export const START_GOUD = 40;
export const VLAG = 250;         // stevigheid van de toren met de vlag
export const TOREN_SCHADE = 0.5;

export const SOORTEN = {
  ridder:   { model: 'knight',    wapens: ['zwaard'],              hp: 110 },
  schutter: { model: 'rogue',     wapens: ['kruisboog'],           hp: 90 },
  barbaar:  { model: 'barbarian', wapens: ['vuurpot'],             hp: 100 },
  magier:   { model: 'mage',      wapens: ['toverbol', 'genezen'], hp: 85 },
};
export const VOLGORDE = ['ridder', 'schutter', 'barbaar', 'magier'];

export const WAPENS = {
  kruisboog: { soort: 'schot', v: 980, wind: 0.25, zwaarte: 0.8, straal: 9,  schade: 26, voltreffer: 34, duw: 140 },
  vuurpot:   { soort: 'schot', v: 700, wind: 1.0,  zwaarte: 1,   straal: 40, schade: 46, duw: 520, vuur: true },
  toverbol:  { soort: 'schot', v: 560, wind: 0.45, zwaarte: 0.4, straal: 20, schade: 24, duw: 300 },
  katapult:  { soort: 'schot', v: 780, wind: 0.7,  zwaarte: 1,   straal: 54, schade: 56, duw: 640, prijs: 40, koop: true },
  blijde:    { soort: 'schot', v: 1000, wind: 0.7, zwaarte: 1,   straal: 80, schade: 74, duw: 760, prijs: 75, koop: true },
  zwaard:    { soort: 'slag', bereik: 34, schade: 38, duw: 430 },
  genezen:   { soort: 'genees', bereik: 170, heel: 32 },
  muur:      { soort: 'bouw', prijs: 25, b: 16, h: 54, bereik: 170, koop: true },
  strijder:  { soort: 'werf', prijs: 60, koop: true },
};

export class Spel {
  constructor(opties = {}, bewaard = null) {
    this.luisteraars = {};
    this.schoten = []; this.effecten = [];
    if (bewaard) { Object.assign(this, bewaard, { m: uitpakken(bewaard.m) }); this.luisteraars = {}; this.schoten = []; this.effecten = []; this.rust = 0; return; }
    const zaad = opties.zaad ?? Math.floor(Math.random() * 1e9);
    const veld = maakVeld(zaad);
    this.zaad = zaad; this.m = veld.m; this.bron = veld.bron;
    this.modus = opties.modus || 'computer'; this.moeilijk = opties.moeilijk ?? 2;
    this.teams = veld.kampen.map((k, i) => ({ nr: i, kamp: k, goud: START_GOUD, vlag: VLAG, ai: this.modus === 'computer' && i === 1, beurtIdx: 0 }));
    this.eenheden = []; this.volgId = 1;
    // Verspreid over de eigen helft: één bij de toren, de rest verder het veld in
    const r0 = rng(zaad ^ 0x9e3779b9);
    this.teams.forEach((t, i) => VOLGORDE.forEach((s, j) => {
      const richting = i === 0 ? 1 : -1;
      const x = j === 0 ? t.kamp.x + richting * 20 : t.kamp.x + richting * (90 + j * 150 + r0() * 90);
      this.nieuweEenheid(i, s, x);
    }));
    this.wind = 0; this.beurtNr = 0; this.winnaar = null; this.rust = 0;
    this.randZaad = zaad ^ 0x5bd1e995;
    this.beurt = null; this.startBeurt(Math.random() < 0.5 || this.modus === 'computer' ? 0 : 1);
  }
  op(naam, fn) { (this.luisteraars[naam] ||= []).push(fn); }
  zend(naam, d) { for (const fn of this.luisteraars[naam] || []) fn(d); }

  bewaar() {
    const { luisteraars, schoten, effecten, m, ...rest } = this;
    return JSON.parse(JSON.stringify({ ...rest, m: inpakken(m) }));
  }
  rnd() { const r = rng(this.randZaad); this.randZaad = Math.floor(r() * 4294967296); return r(); }

  nieuweEenheid(team, soort, x) {
    const y = grondOnder(this.m, x, H - 1);
    const e = { id: this.volgId++, team, soort, x, y: Math.max(y, WATER + 2), vx: 0, vy: 0, hp: SOORTEN[soort].hp, max: SOORTEN[soort].hp, kijk: team === 0 ? 1 : -1, dood: false, vliegt: false, gevallen: 0 };
    this.eenheden.push(e); return e;
  }
  levend(team) { return this.eenheden.filter(e => !e.dood && (team === undefined || e.team === team)); }
  actief() { return this.eenheden.find(e => e.id === this.beurt?.eenheid); }

  // ---------- beurten ----------
  startBeurt(team) {
    const t = this.teams[team];
    this.beurtNr++;
    this.wind = Math.round((this.rnd() * 2 - 1) * 10) / 10;
    let inkomen = 10;
    const bijBron = this.levend(team).some(e => Math.abs(e.x - this.bron.x) < 75 && Math.abs(e.y - this.bron.y) < 50);
    if (bijBron) inkomen += 15;
    if (this.beurtNr > 1) t.goud += inkomen;
    const lev = this.levend(team);
    const e = lev[t.beurtIdx % lev.length]; t.beurtIdx++;
    this.beurt = { team, eenheid: e.id, budget: LOOP_BUDGET, actie: false, wapen: SOORTEN[e.soort].wapens[0], gekocht: {}, klaar: false };
    this.zend('beurt', { team, eenheid: e, inkomen: this.beurtNr > 1 ? inkomen : 0, bijBron, wind: this.wind });
  }
  kiesEenheid(id) {
    const b = this.beurt, e = this.eenheden.find(x => x.id === id);
    if (!b || b.actie || !e || e.dood || e.team !== b.team) return false;
    if (b.budget < LOOP_BUDGET) return false; // na lopen niet meer wisselen
    b.eenheid = id; b.wapen = SOORTEN[e.soort].wapens[0];
    this.zend('gekozen', e); return true;
  }
  volgendeEenheid() {
    const lev = this.levend(this.beurt.team); const i = lev.findIndex(e => e.id === this.beurt.eenheid);
    return this.kiesEenheid(lev[(i + 1) % lev.length].id);
  }
  wapensVan(e) {
    const b = this.beurt, w = [...SOORTEN[e.soort].wapens];
    for (const k of ['katapult', 'blijde']) if (b.gekocht[k]) w.push(k);
    return w;
  }
  kanKopen(k) {
    const b = this.beurt, t = this.teams[b.team], p = WAPENS[k].prijs;
    if (b.actie || t.goud < p) return false;
    if (k === 'strijder') return !b.gekocht.strijder && this.levend(b.team).length < MAX_FIGUREN;
    if (k === 'muur') return (b.gekocht.muur || 0) < 2;
    return !b.gekocht[k];
  }
  koop(k, arg) {
    if (!this.kanKopen(k)) return false;
    const b = this.beurt, t = this.teams[b.team];
    if (k === 'muur') {
      const e = this.actief(), { x, y } = arg; const w = WAPENS.muur;
      if (Math.hypot(x - e.x, y - e.y) > w.bereik) return false;
      // niet op een figuur bouwen
      if (this.levend().some(u => Math.abs(u.x - x) < w.b / 2 + 8 && u.y < y + w.h && u.y + LIJF > y)) return false;
      vulRechthoek(this.m, x - w.b / 2, y - 4, w.b, w.h + 4, 2);
      b.gekocht.muur = (b.gekocht.muur || 0) + 1; t.goud -= w.prijs;
      this.zend('veld', { x0: x - w.b / 2 - 2, y0: y - 6, x1: x + w.b / 2 + 2, y1: y + w.h + 2, muur: true });
      this.zend('goud', { team: b.team, d: -w.prijs }); return true;
    }
    if (k === 'strijder') {
      const soort = arg || 'ridder', kamp = t.kamp;
      const e = this.nieuweEenheid(b.team, soort, kamp.x + (b.team === 0 ? 1 : -1) * (this.rnd() * 60 - 20));
      b.gekocht.strijder = true; t.goud -= WAPENS.strijder.prijs;
      this.zend('nieuw', e); this.zend('goud', { team: b.team, d: -WAPENS.strijder.prijs }); return true;
    }
    b.gekocht[k] = true; t.goud -= WAPENS[k].prijs; b.wapen = k;
    this.zend('goud', { team: b.team, d: -WAPENS[k].prijs }); this.zend('gekocht', k); return true;
  }
  overslaan() { if (this.beurt && !this.beurt.actie) { this.beurt.actie = true; this.zend('overslaan', {}); } }

  // ---------- lopen en springen ----------
  loop(richting, dt) {
    const b = this.beurt, e = this.actief();
    if (!b || b.actie || !e || e.vliegt || b.budget <= 0) return false;
    e.kijk = richting;
    const stap = Math.min(LOOPSNELHEID * dt, b.budget);
    const nx = e.x + richting * stap;
    if (nx < 4 || nx > W - 4) return false;
    let ny = null;
    for (let d = 7; d >= -2; d--) { if (vast(this.m, nx, e.y + d - 1) && !vast(this.m, nx, e.y + d)) { ny = e.y + d; break; } }
    if (ny === null) {
      if (!vast(this.m, nx, e.y) && !vast(this.m, nx, e.y - 1)) { e.x = nx; e.vliegt = true; e.vx = richting * 30; e.vy = 0; b.budget -= stap; return true; } // valt van een rand
      return false; // muur
    }
    for (let k = 4; k < LIJF; k += 4) if (vast(this.m, nx, ny + k)) return false; // te laag
    e.x = nx; e.y = ny; b.budget -= stap; return true;
  }
  spring(achterwaarts = false) {
    const b = this.beurt, e = this.actief();
    if (!b || b.actie || !e || e.vliegt || b.budget < 25) return false;
    b.budget -= 25; e.vliegt = true; e.vy = achterwaarts ? 380 : 300; e.vx = e.kijk * (achterwaarts ? -60 : 150); e.y += 1;
    this.zend('sprong', e); return true;
  }

  // ---------- aanvallen ----------
  vuur(hoek, kracht) { // hoek in radialen (0 = rechts, pi/2 = omhoog), kracht 0..1
    const b = this.beurt, e = this.actief();
    if (!b || b.actie || !e || e.vliegt) return false;
    const w = WAPENS[b.wapen]; if (w.soort !== 'schot') return false;
    kracht = Math.max(0.08, Math.min(1, kracht));
    b.actie = true; e.kijk = Math.cos(hoek) >= 0 ? 1 : -1;
    if (w.koop) b.gekocht[b.wapen] = false;
    const sx = e.x + Math.cos(hoek) * 14, sy = e.y + 18 + Math.sin(hoek) * 14;
    const s = { wapen: b.wapen, x: sx, y: sy, vx: Math.cos(hoek) * w.v * kracht, vy: Math.sin(hoek) * w.v * kracht, t: 0, van: e.id, team: e.team, hoek };
    this.schoten.push(s); this.zend('schot', { schot: s, eenheid: e });
    return true;
  }
  slaan() {
    const b = this.beurt, e = this.actief();
    if (!b || b.actie || !e || e.vliegt) return false;
    const w = WAPENS.zwaard; b.actie = true;
    const doel = this.levend().filter(u => u !== e && Math.sign(u.x - e.x || e.kijk) === e.kijk && Math.abs(u.x - e.x) < w.bereik && Math.abs(u.y - e.y) < 24);
    this.zend('slag', { eenheid: e, doel });
    for (const u of doel) {
      this.raak(u, w.schade, e.team);
      u.vliegt = true; u.vx = e.kijk * w.duw * 0.75; u.vy = w.duw * 0.6; u.y += 1;
    }
    // toren raken met het zwaard
    const vt = this.teams[1 - e.team].kamp.toren;
    if (Math.abs(vt.x - e.x) < w.bereik + TOREN.b / 2 && Math.sign(vt.x - e.x) === e.kijk && e.y < vt.y + TOREN.h) this.raakVlag(1 - e.team, w.schade * 0.5, e.team);
    this.rust = 0.6; return true;
  }
  genees(doelId) {
    const b = this.beurt, e = this.actief(), u = this.eenheden.find(x => x.id === doelId);
    if (!b || b.actie || !e || !u || u.dood || u.team !== e.team) return false;
    if (Math.hypot(u.x - e.x, u.y - e.y) > WAPENS.genezen.bereik) return false;
    b.actie = true; const voor = u.hp; u.hp = Math.min(u.max, u.hp + WAPENS.genezen.heel);
    this.zend('genees', { van: e, doel: u, d: u.hp - voor }); this.rust = 0.9; return true;
  }

  raak(u, d, doorTeam) {
    if (u.dood || d <= 0) return;
    d = Math.round(d); const voor = u.hp; u.hp = Math.max(0, u.hp - d);
    if (doorTeam !== undefined && doorTeam !== u.team) { const g = Math.floor((voor - u.hp) / 2); this.teams[doorTeam].goud += g; if (g) this.zend('goud', { team: doorTeam, d: g }); }
    u.laatsteDader = doorTeam;
    this.zend('geraakt', { eenheid: u, d: voor - u.hp });
  }
  raakVlag(team, d, doorTeam) {
    const t = this.teams[team]; if (t.vlag <= 0) return;
    d = Math.round(d); t.vlag = Math.max(0, t.vlag - d);
    this.zend('vlag', { team, d, vlag: t.vlag });
    if (doorTeam !== undefined && doorTeam !== team) { const g = Math.floor(d / 2); this.teams[doorTeam].goud += g; if (g) this.zend('goud', { team: doorTeam, d: g }); }
  }

  ontplof(x, y, wapen, s, direct) {
    const w = WAPENS[wapen];
    const vak = graaf(this.m, x, y, w.straal);
    this.zend('ontploffing', { x, y, wapen, straal: w.straal, vak });
    if (vak.weg) this.zend('veld', vak);
    const R = w.straal * 1.45 + 12;
    for (const u of this.levend()) {
      const cx = u.x, cy = u.y + LIJF / 2, d = Math.hypot(cx - x, cy - y);
      let dmg = 0;
      if (u === direct) dmg = w.voltreffer || w.schade;
      else if (d < R) dmg = w.schade * Math.pow(1 - d / R, 0.7);
      if (dmg < 1) continue;
      this.raak(u, dmg, s.team);
      const dx = (cx - x) / (d || 1), dy = (cy - y) / (d || 1) + 0.6, n = Math.hypot(dx, dy) || 1;
      const kr = w.duw * (dmg / w.schade);
      u.vliegt = true; u.vx += dx / n * kr; u.vy += Math.max(80, dy / n * kr); u.y += 1;
    }
    for (const t of this.teams) {
      const tw = t.kamp.toren, cx = tw.x, cy = tw.y + TOREN.h / 2;
      const dx = Math.max(0, Math.abs(x - cx) - TOREN.b / 2), dy = Math.max(0, Math.abs(y - cy) - TOREN.h / 2), d = Math.hypot(dx, dy);
      if (d < R) this.raakVlag(t.nr, w.schade * TOREN_SCHADE * Math.pow(1 - d / R, 0.6), s.team);
    }
  }

  // ---------- natuurkunde ----------
  stap(dt = DT) {
    if (this.winnaar !== null) { this.stapEenheden(dt); return; }
    for (const s of [...this.schoten]) this.stapSchot(s, dt);
    this.stapEenheden(dt);
    if (this.rust > 0) this.rust -= dt;
    const b = this.beurt;
    if (b && b.actie && !b.klaar && this.schoten.length === 0 && this.rust <= 0 && this.eenheden.every(e => !e.vliegt)) {
      b.klaar = true; this.rust = 0.5; this.afronden();
    } else if (b && b.klaar && this.rust <= 0 && this.winnaar === null) {
      const volgende = this.levend(1 - b.team).length ? 1 - b.team : b.team;
      this.startBeurt(volgende);
    }
  }
  stapSchot(s, dt) {
    const w = WAPENS[s.wapen];
    s.vx += this.wind * WINDKRACHT * w.wind * dt; s.vy -= ZWAARTE * w.zwaarte * dt;
    const nx = s.x + s.vx * dt, ny = s.y + s.vy * dt; s.t += dt;
    // fijn stappen om niet door dunne muren te schieten
    const n = Math.max(1, Math.ceil(Math.hypot(nx - s.x, ny - s.y) / 2));
    for (let i = 1; i <= n; i++) {
      const x = s.x + (nx - s.x) * i / n, y = s.y + (ny - s.y) * i / n;
      if (x < -300 || x > W + 300 || y > H * 3) { this.weg(s); return; }
      if (y < WATER - 6) { this.weg(s); this.zend('plons', { x, y: WATER, groot: w.straal > 30 }); return; }
      const geraakt = this.levend().find(u => (u.id !== s.van || s.t > 0.25) && Math.hypot(u.x - x, u.y + LIJF / 2 - y) < 12);
      if (geraakt || vast(this.m, x, y)) { this.weg(s); this.ontplof(x, y, s.wapen, s, geraakt); return; }
    }
    s.x = nx; s.y = ny;
  }
  weg(s) { this.schoten.splice(this.schoten.indexOf(s), 1); }

  stapEenheden(dt) {
    for (const e of this.eenheden) {
      if (e.dood) continue;
      if (!e.vliegt) { if (!vast(this.m, e.x, e.y - 1) && !vast(this.m, e.x, e.y - 2)) { e.vliegt = true; e.vy = 0; e.vx = 0; } else continue; }
      e.vy = Math.max(-1100, e.vy - ZWAARTE * dt);
      // zit hij vast in de grond (bv. na een muur of een val)? dan omhoog duwen
      if (vast(this.m, e.x, e.y + 2) && vast(this.m, e.x, e.y + 8) && vast(this.m, e.x, e.y + 16)) { let up = 1; while (up < 80 && vast(this.m, e.x, e.y + 2 + up)) up++; e.y += up + 1; e.vx = 0; e.vy = Math.max(0, e.vy); continue; }
      const nx = e.x + e.vx * dt, ny = e.y + e.vy * dt;
      const n = Math.max(1, Math.ceil(Math.hypot(nx - e.x, ny - e.y) / 1.5));
      let x = e.x, y = e.y, geland = false;
      let botsZij = false;
      for (let i = 1; i <= n; i++) {
        let tx = botsZij ? x : e.x + (nx - e.x) * i / n; const ty = e.y + (ny - e.y) * i / n;
        // zijwaarts tegen een wand: dan alleen nog recht vallen
        if (!botsZij && tx !== x && (vast(this.m, tx, y + 8) || vast(this.m, tx, y + 18)) && !(vast(this.m, x, y + 8) || vast(this.m, x, y + 18))) { botsZij = true; e.vx = -e.vx * 0.3; tx = x; }
        // hoofd stoten
        if (e.vy > 0 && vast(this.m, tx, ty + LIJF)) { e.vy = 0; x = tx; break; }
        if (vast(this.m, tx, ty)) {
          // landen (of een helling op)
          let up = 0; while (up < 8 && vast(this.m, tx, ty + up)) up++;
          x = tx; y = ty + up; geland = true; break;
        }
        x = tx; y = ty;
      }
      // vangnet: wie anderhalve seconde 'vliegt' zonder te bewegen, staat gewoon
      if (Math.abs(x - e.x) + Math.abs(y - e.y) < 0.6) e.stil = (e.stil || 0) + dt; else e.stil = 0;
      e.x = Math.max(2, Math.min(W - 2, x)); e.y = y;
      if (e.stil > 1.5) { e.vliegt = false; e.vx = 0; e.vy = 0; e.stil = 0; continue; }
      if (e.y < WATER - 4) { this.verdrink(e); continue; }
      if (e.y < -50 || e.x <= 2 || e.x >= W - 2) { if (e.y < WATER + 10) this.verdrink(e); }
      if (geland) {
        const v = -e.vy;
        if (v > 430) this.raak(e, (v - 430) / 7, e.laatsteDader);
        if (v > 260 && Math.abs(e.vx) > 60) { e.vy = v * 0.22; e.vx *= 0.45; e.y += 1; }
        else { e.vliegt = false; e.vx = 0; e.vy = 0; this.zend('geland', { eenheid: e, v }); }
      }
    }
  }
  verdrink(e) {
    e.dood = true; e.hp = 0; e.vliegt = false; e.verdronken = true;
    this.zend('plons', { x: e.x, y: WATER, groot: true }); this.zend('dood', { eenheid: e, water: true });
  }

  afronden() {
    for (const e of this.eenheden) if (!e.dood && e.hp <= 0) {
      e.dood = true; this.zend('dood', { eenheid: e });
      if (e.laatsteDader !== undefined && e.laatsteDader !== e.team) { this.teams[e.laatsteDader].goud += 20; this.zend('goud', { team: e.laatsteDader, d: 20 }); }
    }
    const verloren = this.teams.filter(t => t.vlag <= 0 || this.levend(t.nr).length === 0);
    if (verloren.length) {
      this.winnaar = verloren.length === 2 ? -1 : 1 - verloren[0].nr;
      this.zend('einde', { winnaar: this.winnaar, vlag: verloren.some(t => t.vlag <= 0) });
    }
  }

  // Simuleer een schot zonder iets te veranderen (voor de computer en de richtlijn)
  baan(x, y, hoek, kracht, wapen, maxT = 6, vanId = -1, stappen = null) {
    const w = WAPENS[wapen];
    let vx = Math.cos(hoek) * w.v * kracht, vy = Math.sin(hoek) * w.v * kracht, t = 0; const lev = this.levend();
    while (t < maxT) {
      vx += this.wind * WINDKRACHT * w.wind * DT; vy -= ZWAARTE * w.zwaarte * DT; t += DT;
      const nx = x + vx * DT, ny = y + vy * DT;
      const n = Math.max(1, Math.ceil(Math.hypot(nx - x, ny - y) / 2));
      for (let i = 1; i <= n; i++) {
        const px = x + (nx - x) * i / n, py = y + (ny - y) * i / n;
        if (px < -300 || px > W + 300 || py < WATER - 6) return { x: px, y: py, water: true, t };
        const u = lev.find(u => (u.id !== vanId || t > 0.25) && Math.abs(u.x - px) < 12 && Math.hypot(u.x - px, u.y + LIJF / 2 - py) < 12);
        if (u || vast(this.m, px, py)) return { x: px, y: py, eenheid: u, t };
      }
      x = nx; y = ny; if (stappen) stappen.push(x, y);
    }
    return { x, y, lucht: true, t };
  }
}

export { W, H, WATER, TOREN };
