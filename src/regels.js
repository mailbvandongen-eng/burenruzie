// Spelregels en natuurkunde. Puur rekenwerk: het beeld luistert naar gebeurtenissen (spel.op(naam, fn)).
import { W, H, WATER, maakVeld, vast, graaf, grondOnder, vulRechthoek, TOREN, rng, inpakken, uitpakken } from './wereld.js';

export const ZWAARTE = 640;      // px/s²
export const WINDKRACHT = 150;   // px/s² bij wind 1
export const DT = 1 / 120;
export const BEURT_TIJD = 15;    // seconden actie per beurt
export const LOOPSNELHEID = 105;
export const MAX_FIGUREN = 6;
export const LIJF = 26;          // lengte van een figuur
export const START_GOUD = 40;
export const VLAG = 250;         // stevigheid van de toren met de vlag
export const TOREN_SCHADE = 0.5;
export const TOREN_BEREIK = 300; // torens schieten op vijanden die dichterbij komen
export const MAX_VOORRAAD = 2;

export const SOORTEN = {
  ridder:   { model: 'knight',    wapens: ['zwaard'],              hp: 110 },
  schutter: { model: 'rogue',     wapens: ['kruisboog'],           hp: 90 },
  barbaar:  { model: 'barbarian', wapens: ['vuurpot'],             hp: 100 },
  magier:   { model: 'mage',      wapens: ['toverbol', 'genezen'], hp: 85 },
};
export const VOLGORDE = ['ridder', 'schutter', 'barbaar', 'magier'];

// wacht = seconden tussen twee keer, munitie = keer per beurt
export const WAPENS = {
  kruisboog: { soort: 'schot', v: 980, wind: 0.25, zwaarte: 0.8, straal: 9,  schade: 17, voltreffer: 24, duw: 160, wacht: 0.75, munitie: 5 },
  vuurpot:   { soort: 'schot', v: 700, wind: 1.0,  zwaarte: 1,   straal: 38, schade: 36, duw: 480, wacht: 1.2, munitie: 3, vuur: true },
  toverbol:  { soort: 'schot', v: 600, wind: 0.45, zwaarte: 0.4, straal: 20, schade: 20, duw: 300, wacht: 0.9, munitie: 4 },
  katapult:  { soort: 'schot', v: 800, wind: 0.7,  zwaarte: 1,   straal: 54, schade: 52, duw: 620, wacht: 1, prijs: 40, voorraad: true },
  blijde:    { soort: 'schot', v: 1000, wind: 0.7, zwaarte: 1,   straal: 80, schade: 70, duw: 740, wacht: 1, prijs: 75, voorraad: true },
  torenpijl: { soort: 'schot', v: 900, wind: 0.2,  zwaarte: 0.8, straal: 6,  schade: 8,  voltreffer: 11, duw: 110 },
  zwaard:    { soort: 'slag', bereik: 34, schade: 19, duw: 360, wacht: 0.5, munitie: 99 },
  genezen:   { soort: 'genees', bereik: 150, heel: 25, wacht: 1.2, munitie: 2 },
  muur:      { soort: 'bouw', prijs: 20, b: 16, h: 50, voorraad: true },
  strijder:  { soort: 'werf', prijs: 60 },
};
export const KANS_BLOK = 0.35;
export const KANS_ONTWIJK = { 1: 0.15, 2: 0.3, 3: 0.45 };

export class Spel {
  constructor(opties = {}, bewaard = null) {
    this.luisteraars = {};
    this.schoten = []; this.effecten = [];
    if (bewaard) {
      Object.assign(this, bewaard, { m: uitpakken(bewaard.m) }); this.luisteraars = {}; this.schoten = []; this.effecten = []; this.rust = 0;
      // spel uit een oudere versie (1.0.0 had geen voorraad en geen fasen): aanvullen, niets weggooien
      for (const t of this.teams) { t.voorraad ||= { katapult: 0, blijde: 0, muur: 0 }; t.cd ||= 0; }
      for (const e of this.eenheden) { e.cd ||= 0; e.ontwijkCd ||= 0; }
      if (this.beurt?.fase !== 'kies') this.startBeurt(this.beurt.team, true);
      return;
    }
    const zaad = opties.zaad ?? Math.floor(Math.random() * 1e9);
    const veld = maakVeld(zaad);
    this.zaad = zaad; this.m = veld.m; this.bron = veld.bron;
    this.modus = opties.modus || 'computer'; this.moeilijk = opties.moeilijk ?? 2;
    this.teams = veld.kampen.map((k, i) => ({ nr: i, kamp: k, goud: START_GOUD, vlag: VLAG, ai: this.modus === 'computer' && i === 1, beurtIdx: 0, voorraad: { katapult: 0, blijde: 0, muur: 0 }, cd: 0 }));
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
    const e = { id: this.volgId++, team, soort, x, y: Math.max(y, WATER + 2), vx: 0, vy: 0, hp: SOORTEN[soort].hp, max: SOORTEN[soort].hp, kijk: team === 0 ? 1 : -1, dood: false, vliegt: false, cd: 0, ontwijkCd: 0 };
    this.eenheden.push(e); return e;
  }
  levend(team) { return this.eenheden.filter(e => !e.dood && (team === undefined || e.team === team)); }
  actief() { return this.eenheden.find(e => e.id === this.beurt?.eenheid); }
  inActie() { return this.beurt?.fase === 'actie' && this.winnaar === null; }

  // ---------- beurten: kiezen (kamp) → 15 s actie → na (alles valt stil) ----------
  startBeurt(team, hervat = false) {
    const t = this.teams[team];
    let inkomen = 0, bijBron = false;
    if (!hervat) {
      this.beurtNr++;
      this.wind = Math.round((this.rnd() * 2 - 1) * 10) / 10;
      inkomen = 10;
      bijBron = this.levend(team).some(e => Math.abs(e.x - this.bron.x) < 75 && Math.abs(e.y - this.bron.y) < 50);
      if (bijBron) inkomen += 15;
      if (this.beurtNr > 1) t.goud += inkomen; else inkomen = 0;
    }
    const lev = this.levend(team);
    const e = lev[t.beurtIdx % lev.length]; if (!hervat) t.beurtIdx++;
    this.beurt = { team, eenheid: e.id, fase: 'kies', tijd: BEURT_TIJD, wacht: {}, munitie: {}, gekocht: {}, klaar: false };
    this.zend('beurt', { team, eenheid: e, inkomen, bijBron, wind: this.wind, hervat });
  }
  kiesEenheid(id) {
    const b = this.beurt, e = this.eenheden.find(x => x.id === id);
    if (!b || b.fase !== 'kies' || !e || e.dood || e.team !== b.team) return false;
    b.eenheid = id; this.zend('gekozen', e); return true;
  }
  begin(id) {
    const b = this.beurt; if (!b || b.fase !== 'kies') return false;
    if (id !== undefined && !this.kiesEenheid(id)) return false;
    const e = this.actief();
    b.fase = 'actie'; b.tijd = BEURT_TIJD; b.munitie = {};
    for (const w of SOORTEN[e.soort].wapens) b.munitie[w] = WAPENS[w].munitie;
    this.zend('start', { eenheid: e }); return true;
  }
  stopBeurt() { const b = this.beurt; if (b && b.fase === 'actie') { b.fase = 'na'; this.zend('tijdOp', {}); } }

  kanKopen(k) {
    const b = this.beurt, t = this.teams[b.team], p = WAPENS[k].prijs;
    if (b.fase !== 'kies' || t.goud < p) return false;
    if (k === 'strijder') return !b.gekocht.strijder && this.levend(b.team).length < MAX_FIGUREN;
    return t.voorraad[k] < MAX_VOORRAAD;
  }
  koop(k, soort) {
    if (!this.kanKopen(k)) return false;
    const b = this.beurt, t = this.teams[b.team];
    t.goud -= WAPENS[k].prijs;
    if (k === 'strijder') {
      const e = this.nieuweEenheid(b.team, soort || 'ridder', t.kamp.x + (b.team === 0 ? 1 : -1) * (this.rnd() * 60 - 20));
      b.gekocht.strijder = true; this.zend('nieuw', e);
    } else { t.voorraad[k]++; this.zend('gekocht', k); }
    this.zend('goud', { team: b.team, d: -WAPENS[k].prijs }); return true;
  }

  // Kan de actieve strijder dit wapen nu gebruiken? Geeft 0..1 terug: 1 = klaar, minder = nog aan het wachten
  klaarVoor(w) {
    const b = this.beurt, e = this.actief();
    if (!this.inActie() || !e || e.dood) return -1;
    const W_ = WAPENS[w];
    if (W_.voorraad) { if (!this.teams[b.team].voorraad[w]) return -1; }
    else if (!(b.munitie[w] > 0)) return -1;
    const wacht = b.wacht[w] || 0; return wacht > 0 ? 1 - wacht / (W_.wacht || 1) : 1;
  }
  gebruikt(w) { const b = this.beurt; b.wacht[w] = WAPENS[w].wacht || 0.5; if (WAPENS[w].voorraad) this.teams[b.team].voorraad[w]--; else b.munitie[w]--; }

  // ---------- lopen en springen ----------
  loop(richting, dt) {
    const e = this.actief();
    if (!this.inActie() || !e || e.dood || e.vliegt) return false;
    e.kijk = richting;
    const nx = e.x + richting * LOOPSNELHEID * dt;
    if (nx < 4 || nx > W - 4) return false;
    let ny = null;
    for (let d = 7; d >= -2; d--) { if (vast(this.m, nx, e.y + d - 1) && !vast(this.m, nx, e.y + d)) { ny = e.y + d; break; } }
    if (ny === null) {
      if (!vast(this.m, nx, e.y) && !vast(this.m, nx, e.y - 1)) { e.x = nx; e.vliegt = true; e.vx = richting * 40; e.vy = 0; return true; } // valt van een rand
      return false; // muur
    }
    for (let k = 4; k < LIJF; k += 4) if (vast(this.m, nx, ny + k)) return false; // te laag
    e.x = nx; e.y = ny; return true;
  }
  spring() {
    const e = this.actief();
    if (!this.inActie() || !e || e.dood || e.vliegt) return false;
    e.vliegt = true; e.vy = 320; e.vx = e.kijk * 170; e.y += 1;
    this.zend('sprong', e); return true;
  }

  // ---------- aanvallen ----------
  vuur(hoek, kracht, wapen) { // hoek in radialen (0 = rechts, pi/2 = omhoog), kracht 0..1
    const e = this.actief(); wapen ||= SOORTEN[e?.soort]?.wapens[0];
    if (!e || this.klaarVoor(wapen) < 1 || WAPENS[wapen].soort !== 'schot') return false;
    this.gebruikt(wapen); e.kijk = Math.cos(hoek) >= 0 ? 1 : -1;
    this.lanceer(e.x, e.y + 18, hoek, kracht, wapen, e.id, e.team);
    this.zend('schot', { schot: this.schoten[this.schoten.length - 1], eenheid: e }); return true;
  }
  lanceer(x, y, hoek, kracht, wapen, van, team) {
    const w = WAPENS[wapen]; kracht = Math.max(0.08, Math.min(1, kracht));
    const s = { wapen, x: x + Math.cos(hoek) * 14, y: y + Math.sin(hoek) * 14, vx: Math.cos(hoek) * w.v * kracht, vy: Math.sin(hoek) * w.v * kracht, t: 0, van, team, hoek };
    this.schoten.push(s); return s;
  }
  slaan() {
    const e = this.actief();
    if (!e || this.klaarVoor('zwaard') < 1) return false;
    this.gebruikt('zwaard'); this.slag(e, WAPENS.zwaard.schade, WAPENS.zwaard.duw); return true;
  }
  // Een klap van strijder e (ook voor terugslaan door verdedigers)
  slag(e, schade, duw) {
    const w = WAPENS.zwaard;
    const doel = this.levend().filter(u => u !== e && u.team !== e.team && Math.sign(u.x - e.x || e.kijk) === e.kijk && Math.abs(u.x - e.x) < w.bereik && Math.abs(u.y - e.y) < 24);
    this.zend('slag', { eenheid: e, doel });
    for (const u of doel) {
      const blok = !u.vliegt && u.kijk === -e.kijk && this.rnd() < KANS_BLOK;
      if (blok) { this.raak(u, schade * 0.3, e.team); this.zend('blok', { eenheid: u }); u.vliegt = true; u.vx = e.kijk * duw * 0.3; u.vy = 90; u.y += 1; continue; }
      this.raak(u, schade, e.team);
      u.vliegt = true; u.vx = e.kijk * duw * 0.75; u.vy = duw * 0.55; u.y += 1;
    }
    const vt = this.teams[1 - e.team].kamp.toren;
    if (Math.abs(vt.x - e.x) < w.bereik + TOREN.b / 2 && Math.sign(vt.x - e.x) === e.kijk && e.y < vt.y + TOREN.h) this.raakVlag(1 - e.team, schade * 0.6, e.team);
  }
  genees() {
    const e = this.actief();
    if (!e || this.klaarVoor('genezen') < 1) return false;
    const u = this.levend(e.team).filter(u => u.hp < u.max && Math.hypot(u.x - e.x, u.y - e.y) <= WAPENS.genezen.bereik).sort((a, b) => a.hp / a.max - b.hp / b.max)[0];
    if (!u) return false;
    this.gebruikt('genezen'); const voor = u.hp; u.hp = Math.min(u.max, u.hp + WAPENS.genezen.heel);
    this.zend('genees', { van: e, doel: u, d: u.hp - voor }); return true;
  }
  bouwMuur() {
    const e = this.actief(), w = WAPENS.muur;
    if (!e || this.klaarVoor('muur') < 1 || e.vliegt) return false;
    const x = e.x + e.kijk * 24, y = grondOnder(this.m, x, e.y + 20);
    if (y < 0 || Math.abs(y - e.y) > 30) return false;
    if (this.levend().some(u => u !== e && Math.abs(u.x - x) < w.b / 2 + 8 && u.y < y + w.h && u.y + LIJF > y)) return false;
    this.gebruikt('muur');
    vulRechthoek(this.m, x - w.b / 2, y - 4, w.b, w.h + 4, 2);
    this.zend('veld', { x0: x - w.b / 2 - 2, y0: y - 6, x1: x + w.b / 2 + 2, y1: y + w.h + 2, muur: true });
    this.zend('muur', { x, y }); return true;
  }

  raak(u, d, doorTeam) {
    if (u.dood || d <= 0) return;
    d = Math.round(d); const voor = u.hp; u.hp = Math.max(0, u.hp - d);
    if (doorTeam !== undefined && doorTeam !== u.team) { const g = Math.floor((voor - u.hp) / 2); this.teams[doorTeam].goud += g; if (g) this.zend('goud', { team: doorTeam, d: g }); }
    u.laatsteDader = doorTeam;
    this.zend('geraakt', { eenheid: u, d: voor - u.hp });
    if (u.hp <= 0) this.sterf(u);
  }
  sterf(u) {
    if (u.dood) return;
    u.dood = true; this.zend('dood', { eenheid: u });
    if (u.laatsteDader !== undefined && u.laatsteDader !== u.team) { this.teams[u.laatsteDader].goud += 20; this.zend('goud', { team: u.laatsteDader, d: 20 }); }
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
      if (d < R && wapen !== 'torenpijl') this.raakVlag(t.nr, w.schade * TOREN_SCHADE * Math.pow(1 - d / R, 0.6), s.team);
    }
  }

  // Verdedigers slaan terug of duiken weg; torens schieten op wie te dichtbij komt
  reacties(dt) {
    const b = this.beurt, aan = b.team;
    for (const e of this.levend()) { e.cd = Math.max(0, (e.cd || 0) - dt); e.ontwijkCd = Math.max(0, (e.ontwijkCd || 0) - dt); }
    for (const w in b.wacht) b.wacht[w] = Math.max(0, b.wacht[w] - dt);
    if (b.fase !== 'actie') return;
    const kans = this.teams[1 - aan].ai ? KANS_ONTWIJK[this.moeilijk] || 0.3 : 0.3;
    for (const d of this.levend(1 - aan)) {
      if (d.vliegt) continue;
      if ((d.soort === 'ridder' || d.soort === 'barbaar') && d.cd <= 0) {
        const a = this.levend(aan).find(u => Math.abs(u.x - d.x) < 30 && Math.abs(u.y - d.y) < 24);
        if (a) { d.kijk = Math.sign(a.x - d.x) || d.kijk; d.cd = 1.1; this.slag(d, 13, 260); continue; }
      }
      if (d.ontwijkCd <= 0) for (const s of this.schoten) {
        if (s.team !== aan) continue;
        const dx = d.x - s.x, dy = d.y + 13 - s.y, dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 18 && s.vx * dx + s.vy * dy > 0) {
          d.ontwijkCd = 2.5;
          if (this.rnd() < kans) { d.vliegt = true; d.vy = 280; d.vx = Math.sign(dx || 1) * 150; d.y += 1; this.zend('ontwijk', { eenheid: d }); }
          break;
        }
      }
    }
    for (const t of this.teams) {
      if (t.vlag <= 0) continue;
      t.cd = Math.max(0, (t.cd || 0) - dt); if (t.cd > 0) continue;
      const tw = t.kamp.toren, sx = tw.x, sy = tw.y + TOREN.h + 6;
      const doel = this.levend(1 - t.nr).filter(u => Math.abs(u.x - tw.x) < TOREN_BEREIK && u.y > WATER).sort((a, c) => Math.abs(a.x - tw.x) - Math.abs(c.x - tw.x))[0];
      if (!doel) continue;
      t.cd = 1.8;
      const m = this.mik(sx, sy, doel, 'torenpijl', -1);
      if (m && m.d < 30) { const s = this.lanceer(sx, sy, m.hoek, m.kracht, 'torenpijl', -1, t.nr); this.zend('torenschot', { schot: s, team: t.nr }); }
    }
  }

  // Zoek hoek en kracht om doel (een strijder of {x, y}) te raken
  mik(x, y, doel, wapen, vanId, grof = false) {
    const tx = doel.x, ty = doel.y + (doel.hp !== undefined ? LIJF / 2 : 0), kant = tx >= x ? 1 : -1;
    let beste = null;
    const probeer = (h, k) => {
      const p = this.baan(x + Math.cos(h) * 14, y + Math.sin(h) * 14, h, k, wapen, 4, vanId);
      const d = p.eenheid === doel ? 0 : Math.hypot(p.x - tx, p.y - ty);
      if (!beste || d < beste.d) beste = { d, hoek: h, kracht: k, p };
    };
    for (let a = -0.6; a <= 1.45; a += grof ? 0.14 : 0.1) for (let k = 0.2; k <= 1.001; k += grof ? 0.1 : 0.07) probeer(kant > 0 ? a : Math.PI - a, k);
    if (beste && beste.d > 0 && !grof) { const b0 = { ...beste }; for (let dh = -0.06; dh <= 0.061; dh += 0.02) for (let dk = -0.05; dk <= 0.051; dk += 0.0125) { const k = b0.kracht + dk; if (k > 0.1 && k <= 1) probeer(b0.hoek + dh, k); } }
    return beste;
  }

  // ---------- natuurkunde ----------
  stap(dt = DT) {
    if (this.winnaar !== null) { this.stapEenheden(dt); return; }
    for (const s of [...this.schoten]) this.stapSchot(s, dt);
    this.stapEenheden(dt);
    const b = this.beurt; if (!b) return;
    this.reacties(dt);
    if (this.rust > 0) this.rust -= dt;
    if (b.fase === 'actie') {
      b.tijd -= dt;
      const e = this.actief();
      const voorbij = this.teams.some(t => t.vlag <= 0 || this.levend(t.nr).length === 0);
      if (b.tijd <= 0 || !e || e.dood || voorbij) this.stopBeurt();
    } else if (b.fase === 'na') {
      if (!b.klaar && this.schoten.length === 0 && this.rust <= 0 && this.eenheden.every(e => !e.vliegt || e.dood)) { b.klaar = true; this.rust = 0.7; this.afronden(); }
      else if (b.klaar && this.rust <= 0 && this.winnaar === null) this.startBeurt(this.levend(1 - b.team).length ? 1 - b.team : b.team);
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
      const geraakt = this.levend().find(u => (u.id !== s.van || s.t > 0.25) && !(s.wapen === 'torenpijl' && u.team === s.team) && Math.abs(u.x - x) < 12 && Math.hypot(u.x - x, u.y + LIJF / 2 - y) < 12);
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
    for (const e of this.eenheden) if (!e.dood && e.hp <= 0) this.sterf(e);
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
