// Spelregels en natuurkunde. Puur rekenwerk: het beeld luistert naar gebeurtenissen (spel.op(naam, fn)).
// Om de beurt: één strijder, één minuut. Lopen (tik op de grond), dan één keer aanvallen. Na de inslag is de ander.
import { W, H, WATER, maakVeld, vast, graaf, grondOnder, TOREN, rng, inpakken, uitpakken } from './wereld.js';

export const ZWAARTE = 640;      // px/s²
export const WINDKRACHT = 150;   // px/s² bij wind 1
export const DT = 1 / 120;
export const BEURT_TIJD = 60;    // seconden per beurt
export const LOOPSNELHEID = 80;
export const LIJF = 26;          // lengte van een figuur
export const HP = 100;
export const STIJG_NA = 30;     // na zoveel beurten stijgt het water elke beurt (zodat elk potje een einde heeft)
export const STIJG = 12;

export const SOORTEN = { ridder: { model: 'knight' }, schutter: { model: 'rogue' }, barbaar: { model: 'barbarian' }, magier: { model: 'mage' } };
export const VOLGORDE = ['ridder', 'schutter', 'barbaar', 'magier'];

// Wapens. 'later' = nog niet te kiezen (uitgegrijsd).
export const WAPENS = {
  pistool: { naam: 'Pistool', model: 'blaster-a', v: 1500, zwaarte: 0.06, wind: 0, straal: 8, schade: 14, voltreffer: 18, duw: 150, kogels: 3, tussen: 0.14, vast: true },
  granaat: { naam: 'Granaat', model: 'grenade-b', v: 720, zwaarte: 1, wind: 0, straal: 46, schade: 48, duw: 520, lont: 3, stuiter: 0.42 },
  bazooka: { naam: 'Bazooka', model: 'blaster-h', v: 950, zwaarte: 1, wind: 1, straal: 42, schade: 50, duw: 540 },
  kanon:   { naam: 'Kanon', model: 'piraat-cannon-mobile', v: 1050, zwaarte: 1.15, wind: 0.3, straal: 66, schade: 68, duw: 700 },
  kruisboog: { naam: 'Kruisboog', model: 'crossbow_2handed', later: true },
  vuurpot:   { naam: 'Vuurpot', model: 'smokebomb', later: true },
  geweer:    { naam: 'Geweer', model: 'blaster-p', later: true },
  kruitvat:  { naam: 'Kruitvat', model: 'piraat-barrel', later: true },
};
export const KIESBAAR = Object.keys(WAPENS).filter(k => !WAPENS[k].vast && !WAPENS[k].later);
export const MAX_EXTRA = 2; // naast het pistool

export class Spel {
  constructor(opties = {}, bewaard = null) {
    this.luisteraars = {}; this.schoten = [];
    if (bewaard) {
      if (!bewaard.wapens || bewaard.beurt?.fase === undefined || bewaard.beurt.tijd > BEURT_TIJD) throw new Error('oud spel');
      Object.assign(this, bewaard, { m: uitpakken(bewaard.m) }); this.luisteraars = {}; this.schoten = []; this.rust = 0; this.water ??= WATER;
      this.startBeurt(this.beurt.team, true); return;
    }
    const zaad = opties.zaad ?? Math.floor(Math.random() * 1e9);
    const veld = maakVeld(zaad);
    this.zaad = zaad; this.m = veld.m; this.bron = veld.bron;
    this.modus = opties.modus || 'computer'; this.moeilijk = opties.moeilijk ?? 2;
    const extra = (opties.wapens || []).filter(k => KIESBAAR.includes(k)).slice(0, MAX_EXTRA);
    this.wapens = ['pistool', ...(extra.length ? extra : ['granaat', 'bazooka'])]; // minstens één wapen naast het pistool
    this.teams = veld.kampen.map((k, i) => ({ nr: i, kamp: k, ai: this.modus === 'computer' && i === 1, beurtIdx: 0 }));
    this.eenheden = []; this.volgId = 1;
    const r0 = rng(zaad ^ 0x9e3779b9);
    this.teams.forEach((t, i) => VOLGORDE.forEach((s, j) => {
      const richting = i === 0 ? 1 : -1;
      this.nieuweEenheid(i, s, j === 0 ? t.kamp.x + richting * 20 : t.kamp.x + richting * (90 + j * 150 + r0() * 90));
    }));
    this.wind = 0; this.beurtNr = 0; this.winnaar = null; this.rust = 0; this.water = WATER;
    this.randZaad = zaad ^ 0x5bd1e995;
    this.beurt = null; this.startBeurt(this.modus === 'computer' || Math.random() < 0.5 ? 0 : 1);
  }
  op(naam, fn) { (this.luisteraars[naam] ||= []).push(fn); }
  zend(naam, d) { for (const fn of this.luisteraars[naam] || []) fn(d); }
  bewaar() { const { luisteraars, schoten, m, momentopname, voorAfronden, ...rest } = this; return JSON.parse(JSON.stringify({ ...rest, m: inpakken(m) })); }
  rnd() { const r = rng(this.randZaad); this.randZaad = Math.floor(r() * 4294967296); return r(); }

  nieuweEenheid(team, soort, x) {
    const y = grondOnder(this.m, x, H - 1);
    const e = { id: this.volgId++, team, soort, x, y: Math.max(y, WATER + 2), vx: 0, vy: 0, hp: HP, max: HP, kijk: team === 0 ? 1 : -1, dood: false, vliegt: false };
    this.eenheden.push(e); return e;
  }
  levend(team) { return this.eenheden.filter(e => !e.dood && (team === undefined || e.team === team)); }
  actief() { return this.eenheden.find(e => e.id === this.beurt?.eenheid); }
  inActie() { return this.beurt?.fase === 'actie' && this.winnaar === null; }

  // ---------- beurten: 'wacht' (nog niet begonnen) → 'actie' (lopen, mikken) → 'na' (schot vliegt, alles valt stil) ----------
  startBeurt(team, hervat = false) {
    const t = this.teams[team];
    if (!hervat) {
      this.beurtNr++; this.wind = Math.round((this.rnd() * 2 - 1) * 10) / 10;
      if (this.beurtNr > STIJG_NA) { this.water += STIJG; this.zend('water', { water: this.water }); for (const e of this.levend()) if (e.y < this.water - 4) this.verdrink(e); }
      const leeg = this.teams.filter(t => this.levend(t.nr).length === 0);
      if (leeg.length) { this.winnaar = leeg.length === 2 ? -1 : 1 - leeg[0].nr; this.zend('einde', { winnaar: this.winnaar }); return; }
    }
    if (!this.levend(team).length) team = 1 - team;
    const lev = this.levend(team), e = lev[this.teams[team].beurtIdx % lev.length]; if (!hervat) this.teams[team].beurtIdx++;
    this.beurt = { team, eenheid: e.id, fase: 'wacht', tijd: BEURT_TIJD, wapen: 'pistool', klaar: false, schade: 0, doden: 0 };
    this.zend('beurt', { team, eenheid: e, hervat });
  }
  begin() { const b = this.beurt; if (b?.fase !== 'wacht') return false; b.fase = 'actie'; this.zend('start', { eenheid: this.actief() }); return true; }
  kiesWapen(k) { if (!this.inActie() || !this.wapens.includes(k)) return false; this.beurt.wapen = k; this.zend('wapen', k); return true; }
  stopBeurt() { const b = this.beurt; if (b?.fase === 'actie') { b.fase = 'na'; this.zend('tijdOp', {}); } }

  // ---------- lopen en springen ----------
  loop(richting, dt) {
    const e = this.actief();
    if (!this.inActie() || !e || e.vliegt) return false;
    e.kijk = richting;
    const nx = e.x + richting * LOOPSNELHEID * dt;
    if (nx < 4 || nx > W - 4) return false;
    let ny = null;
    for (let d = 7; d >= -2; d--) if (vast(this.m, nx, e.y + d - 1) && !vast(this.m, nx, e.y + d)) { ny = e.y + d; break; }
    if (ny === null) {
      if (!vast(this.m, nx, e.y) && !vast(this.m, nx, e.y - 1)) { e.x = nx; e.vliegt = true; e.vx = richting * 40; e.vy = 0; return true; }
      return false; // wand
    }
    for (let k = 4; k < LIJF; k += 4) if (vast(this.m, nx, ny + k)) return false;
    e.x = nx; e.y = ny; return true;
  }
  spring() {
    const e = this.actief();
    if (!this.inActie() || !e || e.vliegt) return false;
    e.vliegt = true; e.vy = 330; e.vx = e.kijk * 120; e.y += 1;
    this.zend('sprong', e); return true;
  }

  // ---------- aanvallen: één keer per beurt ----------
  vuur(hoek, kracht) { // hoek in radialen (0 = rechts, pi/2 = omhoog), kracht 0..1
    const e = this.actief(), b = this.beurt;
    if (!this.inActie() || !e) return false;
    const wp = b.wapen, w = WAPENS[wp];
    this.momentopname = this.maakMomentopname(hoek, kracht);
    b.fase = 'na'; b.schade = 0; b.doden = 0; e.kijk = Math.cos(hoek) >= 0 ? 1 : -1;
    kracht = Math.max(0.08, Math.min(1, w.kogels ? 1 : kracht));
    for (let i = 0; i < (w.kogels || 1); i++) {
      this.schoten.push({ wapen: wp, x: e.x + Math.cos(hoek) * 16, y: e.y + 18 + Math.sin(hoek) * 16, vx: Math.cos(hoek) * w.v * kracht, vy: Math.sin(hoek) * w.v * kracht, t: 0, van: e.id, team: e.team, hoek, wacht: i * (w.tussen || 0), stil: false });
    }
    this.zend('schot', { eenheid: e, wapen: wp, hoek, kracht });
    return true;
  }

  raak(u, d) {
    if (u.dood || d <= 0) return;
    d = Math.round(d); const voor = u.hp; u.hp = Math.max(0, u.hp - d);
    if (this.beurt && u.team !== this.beurt.team) this.beurt.schade += voor - u.hp;
    this.zend('geraakt', { eenheid: u, d: voor - u.hp });
  }
  sterf(u) { if (u.dood) return; u.dood = true; if (this.beurt && u.team !== this.beurt.team) this.beurt.doden++; this.zend('dood', { eenheid: u }); }

  ontplof(x, y, wapen, direct) {
    const w = WAPENS[wapen];
    const vak = graaf(this.m, x, y, w.straal);
    this.zend('ontploffing', { x, y, wapen, straal: w.straal, vak });
    if (vak.weg) this.zend('veld', vak);
    const R = w.straal * 1.45 + 12;
    for (const u of this.levend()) {
      const cx = u.x, cy = u.y + LIJF / 2, d = Math.hypot(cx - x, cy - y);
      const dmg = u === direct ? (w.voltreffer || w.schade) : d < R ? w.schade * Math.pow(1 - d / R, 0.7) : 0;
      if (dmg < 1) continue;
      this.raak(u, dmg);
      const dx = (cx - x) / (d || 1), dy = (cy - y) / (d || 1) + 0.6, n = Math.hypot(dx, dy) || 1, kr = w.duw * (dmg / w.schade);
      u.vliegt = true; u.vx += dx / n * kr; u.vy += Math.max(80, dy / n * kr); u.y += 1;
    }
  }

  // ---------- natuurkunde ----------
  stap(dt = DT) {
    if (this.winnaar !== null) { this.stapEenheden(dt); return; }
    for (const s of [...this.schoten]) this.stapSchot(s, dt);
    this.stapEenheden(dt);
    const b = this.beurt; if (!b) return;
    if (this.rust > 0) this.rust -= dt;
    if (b.fase === 'actie') {
      b.tijd -= dt;
      const e = this.actief();
      if (b.tijd <= 0 || !e || e.dood || e.hp <= 0) this.stopBeurt();
    } else if (b.fase === 'na') {
      if (!b.klaar && this.schoten.length === 0 && this.rust <= 0 && this.eenheden.every(e => !e.vliegt || e.dood)) {
        if (this.voorAfronden && this.voorAfronden()) return; // ruimte voor een herhaling
        b.klaar = true; this.rust = 0.9; this.afronden();
      } else if (b.klaar && this.rust <= 0 && this.winnaar === null) this.startBeurt(this.levend(1 - b.team).length ? 1 - b.team : b.team);
    }
  }

  // Eén stap van een schot. Granaten stuiteren en ontploffen na de lont. Gedeeld met baan() zodat de computer hetzelfde rekent.
  beweeg(s, dt, lev, echt) {
    const w = WAPENS[s.wapen];
    if (s.wacht > 0) { s.wacht -= dt; if (s.wacht <= 0 && echt) this.zend('kogel', s); return null; }
    s.t += dt;
    if (w.lont && s.t >= w.lont) return { soort: 'knal', x: s.x, y: s.y };
    if (s.stil) return null;
    s.vx += this.wind * WINDKRACHT * w.wind * dt; s.vy -= ZWAARTE * w.zwaarte * dt;
    const nx = s.x + s.vx * dt, ny = s.y + s.vy * dt;
    const n = Math.max(1, Math.ceil(Math.hypot(nx - s.x, ny - s.y) / 2));
    for (let i = 1; i <= n; i++) {
      const x = s.x + (nx - s.x) * i / n, y = s.y + (ny - s.y) * i / n;
      if (x < -300 || x > W + 300 || y > H * 3) return { soort: 'weg', x, y };
      if (y < this.water - 6) return { soort: 'plons', x, y: this.water, groot: w.straal > 30 };
      const u = w.stuiter ? null : lev.find(u => (u.id !== s.van || s.t > 0.25) && Math.abs(u.x - x) < 12 && Math.hypot(u.x - x, u.y + LIJF / 2 - y) < 12);
      if (u) return { soort: 'knal', x, y, eenheid: u };
      if (vast(this.m, x, y)) {
        if (!w.stuiter) return { soort: 'knal', x, y };
        // stuiteren: de richting van de grond schatten uit de lucht eromheen
        let gx = 0, gy = 0;
        for (let a = 0; a < 8; a++) { const h = a * Math.PI / 4; if (!vast(this.m, x + Math.cos(h) * 4, y + Math.sin(h) * 4)) { gx += Math.cos(h); gy += Math.sin(h); } }
        const nl = Math.hypot(gx, gy); if (nl) { gx /= nl; gy /= nl; } else { gx = 0; gy = 1; }
        const dot = s.vx * gx + s.vy * gy;
        if (dot < 0) { s.vx = (s.vx - 2 * dot * gx) * w.stuiter; s.vy = (s.vy - 2 * dot * gy) * w.stuiter; }
        s.x = s.x + (nx - s.x) * (i - 1) / n + gx; s.y = s.y + (ny - s.y) * (i - 1) / n + gy;
        if (Math.hypot(s.vx, s.vy) < 45) { s.stil = true; s.vx = s.vy = 0; }
        if (echt && Math.abs(dot) > 120) this.zend('stuiter', s);
        return null;
      }
    }
    s.x = nx; s.y = ny; return null;
  }
  stapSchot(s, dt) {
    const r = this.beweeg(s, dt, this.levend(), true);
    if (!r) return;
    this.schoten.splice(this.schoten.indexOf(s), 1);
    if (r.soort === 'plons') this.zend('plons', r);
    else if (r.soort === 'knal') this.ontplof(r.x, r.y, s.wapen, r.eenheid);
  }

  stapEenheden(dt) {
    for (const e of this.eenheden) {
      if (e.dood) continue;
      if (!e.vliegt) { if (!vast(this.m, e.x, e.y - 1) && !vast(this.m, e.x, e.y - 2)) { e.vliegt = true; e.vy = 0; e.vx = 0; } else continue; }
      e.vy = Math.max(-1100, e.vy - ZWAARTE * dt);
      if (vast(this.m, e.x, e.y + 2) && vast(this.m, e.x, e.y + 8) && vast(this.m, e.x, e.y + 16)) { let up = 1; while (up < 80 && vast(this.m, e.x, e.y + 2 + up)) up++; e.y += up + 1; e.vx = 0; e.vy = Math.max(0, e.vy); continue; }
      const nx = e.x + e.vx * dt, ny = e.y + e.vy * dt;
      const n = Math.max(1, Math.ceil(Math.hypot(nx - e.x, ny - e.y) / 1.5));
      let x = e.x, y = e.y, geland = false, botsZij = false;
      for (let i = 1; i <= n; i++) {
        let tx = botsZij ? x : e.x + (nx - e.x) * i / n; const ty = e.y + (ny - e.y) * i / n;
        if (!botsZij && tx !== x && (vast(this.m, tx, y + 8) || vast(this.m, tx, y + 18)) && !(vast(this.m, x, y + 8) || vast(this.m, x, y + 18))) { botsZij = true; e.vx = -e.vx * 0.3; tx = x; }
        if (e.vy > 0 && vast(this.m, tx, ty + LIJF)) { e.vy = 0; x = tx; break; }
        if (vast(this.m, tx, ty)) { let up = 0; while (up < 8 && vast(this.m, tx, ty + up)) up++; x = tx; y = ty + up; geland = true; break; }
        x = tx; y = ty;
      }
      // vangnet: wie anderhalve seconde 'vliegt' zonder te bewegen, staat gewoon
      if (Math.abs(x - e.x) + Math.abs(y - e.y) < 0.6) e.stil = (e.stil || 0) + dt; else e.stil = 0;
      e.x = Math.max(2, Math.min(W - 2, x)); e.y = y;
      if (e.stil > 1.5) { e.vliegt = false; e.vx = 0; e.vy = 0; e.stil = 0; continue; }
      if (e.y < this.water - 4) { this.verdrink(e); continue; }
      if (geland) {
        const v = -e.vy;
        if (v > 430) this.raak(e, (v - 430) / 7);
        if (v > 260 && Math.abs(e.vx) > 60) { e.vy = v * 0.22; e.vx *= 0.45; e.y += 1; }
        else { e.vliegt = false; e.vx = 0; e.vy = 0; this.zend('geland', { eenheid: e, v }); }
      }
    }
  }
  verdrink(e) { e.hp = 0; e.vliegt = false; e.verdronken = true; this.zend('plons', { x: e.x, y: this.water, groot: true }); this.sterf(e); }
  afronden() {
    for (const e of this.eenheden) if (!e.dood && e.hp <= 0) this.sterf(e);
    const leeg = this.teams.filter(t => this.levend(t.nr).length === 0);
    if (leeg.length) { this.winnaar = leeg.length === 2 ? -1 : 1 - leeg[0].nr; this.zend('einde', { winnaar: this.winnaar }); }
  }

  // ---------- herhaling: de toestand vlak vóór het schot ----------
  maakMomentopname(hoek, kracht) {
    return { m: this.m.slice(), eenheden: JSON.parse(JSON.stringify(this.eenheden)), beurt: JSON.parse(JSON.stringify(this.beurt)), randZaad: this.randZaad, wind: this.wind, hoek, kracht };
  }
  terugNaar(o) {
    this.m.set(o.m); this.randZaad = o.randZaad; this.wind = o.wind; this.schoten = [];
    for (const k of o.eenheden) Object.assign(this.eenheden.find(e => e.id === k.id), k);
    this.beurt = JSON.parse(JSON.stringify(o.beurt));
  }

  // Rekent een schot door zonder iets te veranderen (voor de computer en de richtlijn)
  baan(x, y, hoek, kracht, wapen, maxT = 6, vanId = -1, stappen = null) {
    const w = WAPENS[wapen]; if (w.kogels) kracht = 1;
    const s = { wapen, x: x + Math.cos(hoek) * 16, y: y + Math.sin(hoek) * 16, vx: Math.cos(hoek) * w.v * kracht, vy: Math.sin(hoek) * w.v * kracht, t: 0, van: vanId, wacht: 0, stil: false };
    const lev = this.levend();
    for (let t = 0; t < maxT; t += DT) {
      const r = this.beweeg(s, DT, lev, false);
      if (stappen) stappen.push(s.x, s.y);
      if (r) return { x: r.x ?? s.x, y: r.y ?? s.y, eenheid: r.eenheid, water: r.soort === 'plons' || r.soort === 'weg', t };
    }
    return { x: s.x, y: s.y, lucht: !w.lont, t: maxT };
  }
}

export { W, H, WATER, TOREN };
