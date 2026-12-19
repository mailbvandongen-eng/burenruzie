// Burenruzie: spelregels en natuurkunde. Puur rekenwerk: het beeld luistert naar gebeurtenissen (spel.op(naam, fn)).
// Om de beurt: één gezinslid, één minuut. Lopen (tik op de grond), dan één kaart spelen uit je hand van 3.
import { W, H, WATER, GROND, M, HUIS, maakVeld, vast, graaf, grondOnder, vulRechthoek, losseBrokken, BRANDBAAR, rng, inpakken, uitpakken } from './wereld.js';

export const ZWAARTE = 640;      // px/s²
export const WINDKRACHT = 150;   // px/s² bij wind 1
export const DT = 1 / 120;
export const BEURT_TIJD = 60;    // seconden per beurt
export const LIJF = 26;          // lengte van een figuur
export const HAND = 3;
export const STIJG_NA = 24;      // na 12 rondes zet het waterschap de sluizen open
export const STIJG = 12;
export const KNOKTIJD = 8;       // seconden dat de knokploeg blijft

// Het gezin: elk een eigen eigenschap
export const GEZIN = {
  vader:  { model: 'character-male-b',   hp: 100, snel: 80,  sprong: 330, duw: 1.35, worp: 1,    val: 1 },
  moeder: { model: 'character-female-b', hp: 100, snel: 80,  sprong: 330, duw: 1,    worp: 1.15, val: 1 },
  puber:  { model: 'character-male-e',   hp: 80,  snel: 115, sprong: 420, duw: 1,    worp: 1,    val: 1 },
  opa:    { model: 'character-male-f',   hp: 130, snel: 55,  sprong: 290, duw: 1,    worp: 1,    val: 0.5 },
};
export const VOLGORDE = ['vader', 'moeder', 'puber', 'opa'];

// Kaarten. soort: gooi (katapultband), tik (vijand naast je), plek (tik een plek), kant (tik links of rechts), lijn (trek een lijn).
export const KAARTEN = {
  kabouter:   { naam: 'Tuinkabouter', soort: 'gooi', model: 'kabouter', v: 700, zwaarte: 1, wind: 0, straal: 40, schade: 42, duw: 500, lont: 3, stuiter: 0.45, pijn: true },
  stoeptegel: { naam: 'Stoeptegel', soort: 'gooi', model: 'stoeptegel', v: 760, zwaarte: 1.25, wind: 0, straal: 16, schade: 30, voltreffer: 38, duw: 700, pijn: true },
  frikandel:  { naam: 'Frikandel speciaal', soort: 'gooi', model: 'frikandel-speciaal', v: 820, zwaarte: 0.8, wind: 1.3, straal: 10, schade: 14, voltreffer: 20, duw: 220, glad: true, pijn: true },
  vuurwerk:   { naam: 'Vuurwerk', soort: 'gooi', model: 'vuurwerk', v: 980, zwaarte: 0.45, wind: 1, straal: 30, schade: 30, duw: 380, vonken: 3, pijn: true },
  koekenpan:  { naam: 'Koekenpan', soort: 'tik', model: 'frying-pan', bereik: 40, schade: 28, duw: 560, pijn: true },
  verhuisdoos:{ naam: 'Verhuisdoos', soort: 'plek', model: 'cardboardBoxClosed', bereik: 170 },
  knokploeg:  { naam: 'Knokploeg', soort: 'kant', model: 'knokploeg', pijn: true },
  vliegtuig:  { naam: 'Sproeivliegtuigje', soort: 'lijn', model: 'vliegtuig', pijn: true },
  // geen kaart, wel een projectiel: brandende barbecueklodder
  klodder:    { v: 0, zwaarte: 1, wind: 0.4, straal: 0, schade: 8, duw: 60, vuur: true },
};
// Stapel van 20 per speler
export const STAPEL = { kabouter: 4, stoeptegel: 4, frikandel: 3, koekenpan: 3, verhuisdoos: 2, vuurwerk: 2, knokploeg: 1, vliegtuig: 1 };
export const WAPENS = KAARTEN; // de computer rekent met dezelfde lijst

export class Spel {
  constructor(opties = {}, bewaard = null) {
    this.luisteraars = {}; this.schoten = [];
    if (bewaard) {
      if (!bewaard.burenruzie) throw new Error('oud spel');
      Object.assign(this, bewaard, { m: uitpakken(bewaard.m) }); this.luisteraars = {}; this.schoten = []; this.brokken = []; this.vliegers = []; this.rust = 0;
      this.startBeurt(this.beurt.team, true); return;
    }
    this.burenruzie = 1;
    const zaad = opties.zaad ?? Math.floor(Math.random() * 1e9);
    const veld = maakVeld(zaad);
    this.zaad = zaad; this.m = veld.m; this.huizen = veld.huizen; this.schutting = veld.schutting; this.schuurtjes = veld.schuurtjes;
    this.modus = opties.modus || 'computer'; this.moeilijk = opties.moeilijk ?? 2;
    this.randZaad = zaad ^ 0x5bd1e995;
    this.teams = veld.huizen.map((h, i) => ({ nr: i, huis: h, ai: this.modus === 'computer' && i === 1, beurtIdx: 0, stapel: [], afleg: [], bordje: true }));
    for (const t of this.teams) for (const [k, n] of Object.entries(STAPEL)) for (let j = 0; j < n; j++) t.afleg.push(k);
    this.eenheden = []; this.volgId = 1;
    this.teams.forEach((t, i) => VOLGORDE.forEach((s, j) => this.nieuweEenheid(i, s, veld.spawns[i][j], [GROND, GROND + HUIS.etage, GROND + 2 * HUIS.etage, GROND][j])));
    this.vuren = []; this.gladde = []; this.brokken = []; this.vliegers = [];
    this.wind = 0; this.beurtNr = 0; this.winnaar = null; this.rust = 0; this.water = WATER;
    this.beurt = null; this.startBeurt(this.modus === 'computer' || Math.random() < 0.5 ? 0 : 1);
  }
  op(naam, fn) { (this.luisteraars[naam] ||= []).push(fn); }
  zend(naam, d) { for (const fn of this.luisteraars[naam] || []) fn(d); }
  toestand() { const { luisteraars, schoten, m, momentopname, voorAfronden, brokken, vliegers, ...rest } = this; return rest; }
  bewaar() { return JSON.parse(JSON.stringify({ ...this.toestand(), m: inpakken(this.m) })); }
  rnd() { const r = rng(this.randZaad); this.randZaad = Math.floor(r() * 4294967296); return r(); }

  nieuweEenheid(team, soort, x, yHint = H - 1) {
    const g = GEZIN[soort] || { hp: 30, snel: 95, sprong: 330 };
    const y = grondOnder(this.m, x, yHint + 30);
    const e = { id: this.volgId++, team, soort, x, y: Math.max(y, WATER + 2), vx: 0, vy: 0, hp: g.hp, max: g.hp, kijk: team === 0 ? 1 : -1, dood: false, vliegt: false, glij: 0 };
    this.eenheden.push(e); return e;
  }
  levend(team) { return this.eenheden.filter(e => !e.dood && (team === undefined || e.team === team)); }
  gezin(team) { return this.levend(team).filter(e => e.team >= 0); }
  actief() { return this.eenheden.find(e => e.id === this.beurt?.eenheid); }
  inActie() { return this.beurt?.fase === 'actie' && this.winnaar === null; }

  // ---------- kaarten ----------
  trek(team) {
    const t = this.teams[team], hand = [];
    for (let i = 0; i < HAND; i++) {
      if (!t.stapel.length) { t.stapel = t.afleg; t.afleg = []; for (let k = t.stapel.length - 1; k > 0; k--) { const j = Math.floor(this.rnd() * (k + 1)); [t.stapel[k], t.stapel[j]] = [t.stapel[j], t.stapel[k]]; } }
      hand.push(t.stapel.pop());
    }
    // altijd minstens één kaart die pijn doet
    if (!hand.some(k => KAARTEN[k].pijn)) { const i = t.stapel.findIndex(k => KAARTEN[k].pijn); if (i >= 0) { t.afleg.push(hand.pop()); hand.push(t.stapel.splice(i, 1)[0]); } else hand[2] = 'stoeptegel'; }
    return hand;
  }

  // ---------- beurten: 'wacht' → 'actie' (lopen, kaart kiezen en spelen) → 'na' (alles valt stil) ----------
  startBeurt(team, hervat = false) {
    if (!hervat) {
      this.beurtNr++; this.wind = Math.round((this.rnd() * 2 - 1) * 10) / 10;
      this.tijdVoorbij();
      if (this.beurtNr > STIJG_NA) { this.water += STIJG; this.zend('water', { water: this.water }); for (const e of this.levend()) if (e.y < this.water - 4) this.verdrink(e); }
      if (this.kijkWinnaar()) return;
    }
    if (!this.gezin(team).length) team = 1 - team;
    const t = this.teams[team], lev = this.gezin(team), e = lev[t.beurtIdx % lev.length]; if (!hervat) t.beurtIdx++;
    const hand = hervat && this.beurt?.hand && !this.beurt.gespeeld ? this.beurt.hand : this.trek(team);
    this.beurt = { team, eenheid: e.id, fase: 'wacht', tijd: BEURT_TIJD, hand, kaart: null, klaar: false, schade: 0, doden: 0 };
    this.zend('beurt', { team, eenheid: e, hervat });
  }
  begin() { const b = this.beurt; if (b?.fase !== 'wacht') return false; b.fase = 'actie'; this.zend('start', { eenheid: this.actief() }); return true; }
  kies(k) { if (!this.inActie() || !this.beurt.hand.includes(k)) return false; this.beurt.kaart = k; this.zend('kaart', k); return true; }
  stopBeurt() { const b = this.beurt; if (b?.fase === 'actie') { b.fase = 'na'; this.teams[b.team].afleg.push(...b.hand); b.gespeeld = '-'; this.zend('tijdOp', {}); } }

  // Wat elke beurt gebeurt: vuur brandt en slaat over, gladde plekken drogen op
  tijdVoorbij() {
    const nieuw = [];
    for (const v of this.vuren) {
      for (const e of this.levend()) if (Math.abs(e.x - v.x) < v.r + 8 && Math.abs(e.y - v.y) < 30) this.raak(e, 6, v.team);
      const vak = graaf(this.m, v.x, v.y + 4, 12, BRANDBAAR); if (vak.weg) { this.zend('veld', vak); this.instort(vak); }
      for (let k = 0; k < 6; k++) { const h = this.rnd() * Math.PI * 2, x = Math.round(v.x + Math.cos(h) * 22), y = Math.round(v.y + 6 + Math.sin(h) * 22); if (x > 0 && x < W && y > 0 && y < H && BRANDBAAR(this.m[y * W + x]) && this.rnd() < 0.5) { nieuw.push({ x, y: grondOnder(this.m, x, y + 2), r: 12, beurten: 2, team: v.team }); break; } }
      v.beurten--;
    }
    this.vuren = this.vuren.filter(v => v.beurten > 0).concat(nieuw.slice(0, 6));
    for (const g of this.gladde) g.beurten--; this.gladde = this.gladde.filter(g => g.beurten > 0);
    this.zend('vuren', this.vuren);
  }

  // ---------- lopen en springen ----------
  stapNaast(e, richting, dt, snelheid) {
    const nx = e.x + richting * snelheid * dt;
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
  loop(richting, dt) {
    const e = this.actief();
    if (!this.inActie() || !e || e.vliegt) return false;
    e.kijk = richting;
    const g = this.opGlad(e);
    const ok = this.stapNaast(e, richting, dt, GEZIN[e.soort].snel * (g ? 1.5 : 1));
    if (ok && g) e.glij = richting * 130;
    return ok;
  }
  spring() {
    const e = this.actief();
    if (!this.inActie() || !e || e.vliegt) return false;
    e.vliegt = true; e.vy = GEZIN[e.soort].sprong; e.vx = e.kijk * 120; e.y += 1; e.glij = 0;
    this.zend('sprong', e); return true;
  }
  opGlad(e) { return this.gladde.some(g => Math.abs(e.x - g.x) < g.r && Math.abs(e.y - g.y) < 14); }

  // ---------- een kaart spelen ----------
  // arg: gooi {hoek, kracht} · tik {doel} · plek {x, y} · kant {kant: -1|1} · lijn {x1, y1, x2, y2}
  kanSpelen(k, arg) {
    const e = this.actief(), kt = KAARTEN[k];
    if (!this.inActie() || !e || !this.beurt.hand.includes(k)) return null;
    if (kt.soort === 'tik') { const u = this.eenheden.find(x => x.id === arg.doel); if (!u || u.dood || u.team === e.team || Math.abs(u.x - e.x) > kt.bereik || Math.abs(u.y - e.y) > 26) return null; }
    if (kt.soort === 'plek') { if (Math.hypot(arg.x - e.x, arg.y - e.y) > kt.bereik) return null; const y = grondOnder(this.m, arg.x, arg.y + 20); if (y < this.water || this.levend().some(u => Math.abs(u.x - arg.x) < 24 && Math.abs(u.y - y) < 30)) return null; return { x: Math.round(arg.x), y }; }
    return arg;
  }
  speel(k, arg0) {
    const arg = this.kanSpelen(k, arg0); if (!arg) return false;
    const e = this.actief(), b = this.beurt, kt = KAARTEN[k];
    this.momentopname = this.maakMomentopname(k, arg);
    b.fase = 'na'; b.kaart = k; b.schade = 0; b.doden = 0;
    this.teams[b.team].afleg.push(...b.hand); b.gespeeld = k;
    if (kt.soort === 'gooi') {
      e.kijk = Math.cos(arg.hoek) >= 0 ? 1 : -1;
      this.lanceer(e.x, e.y + 18, arg.hoek, arg.kracht * GEZIN[e.soort].worp, k, e.id, e.team);
    } else if (kt.soort === 'tik') {
      const u = this.eenheden.find(x => x.id === arg.doel); e.kijk = Math.sign(u.x - e.x) || e.kijk;
      this.klap(e, u, kt.schade, kt.duw * GEZIN[e.soort].duw);
    } else if (kt.soort === 'plek') {
      vulRechthoek(this.m, arg.x - 14, arg.y - 2, 28, 28, M.KARTON);
      this.zend('veld', { x0: arg.x - 16, y0: arg.y - 4, x1: arg.x + 16, y1: arg.y + 28 });
    } else if (kt.soort === 'kant') {
      const x0 = arg.kant < 0 ? 150 : W - 150;
      for (let i = 0; i < 3; i++) { const u = this.nieuweEenheid(-1, 'knokker', x0 - arg.kant * i * 18, GROND); u.tijd = KNOKTIJD; u.cd = 0.3 * i; u.kijk = -arg.kant; u.van = b.team; this.zend('nieuw', u); }
    } else if (kt.soort === 'lijn') {
      let { x1, y1, x2, y2 } = arg; y1 = Math.max(y1, GROND + 70); y2 = Math.max(y2, GROND + 70);
      const l = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / l, uy = (y2 - y1) / l;
      this.vliegers.push({ x: x1 - ux * 260, y: y1 - uy * 260, ux, uy, v: 330, lengte: l, gevlogen: -260, gedropt: 0, team: b.team });
    }
    this.zend('gespeeld', { eenheid: e, kaart: k, arg });
    return true;
  }
  lanceer(x, y, hoek, kracht, k, van, team) {
    const w = KAARTEN[k]; kracht = Math.max(0.08, Math.min(1.15, kracht));
    const s = { wapen: k, x: x + Math.cos(hoek) * 16, y: y + Math.sin(hoek) * 16, vx: Math.cos(hoek) * w.v * kracht, vy: Math.sin(hoek) * w.v * kracht, t: 0, van, team, wacht: 0, stil: false };
    this.schoten.push(s); this.zend('schot', { schot: s }); return s;
  }

  klap(dader, u, schade, duw) {
    this.zend('klap', { dader, doel: u });
    this.raak(u, schade, dader.team);
    const r = Math.sign(u.x - dader.x) || dader.kijk;
    u.vliegt = true; u.vx = r * duw * 0.7; u.vy = duw * 0.55; u.y += 1; u.glij = 0;
  }
  raak(u, d, door) {
    if (u.dood || d <= 0) return;
    d = Math.round(d); const voor = u.hp; u.hp = Math.max(0, u.hp - d);
    if (this.beurt && u.team >= 0 && u.team !== this.beurt.team) this.beurt.schade += voor - u.hp;
    this.zend('geraakt', { eenheid: u, d: voor - u.hp });
    if (u.hp <= 0) this.sterf(u);
  }
  sterf(u) { if (u.dood) return; u.dood = true; if (this.beurt && u.team >= 0 && u.team !== this.beurt.team) this.beurt.doden++; this.zend('dood', { eenheid: u }); }

  ontplof(x, y, k, direct, s) {
    const w = KAARTEN[k];
    if (w.straal) {
      const vak = graaf(this.m, x, y, w.straal);
      this.zend('ontploffing', { x, y, wapen: k, straal: w.straal, vak });
      if (vak.weg) { this.zend('veld', vak); this.instort(vak); }
    } else this.zend('spetter', { x, y, wapen: k });
    const R = (w.straal || 8) * 1.45 + 12;
    for (const u of this.levend()) {
      const cx = u.x, cy = u.y + LIJF / 2, d = Math.hypot(cx - x, cy - y);
      const dmg = u === direct ? (w.voltreffer || w.schade) : d < R ? w.schade * Math.pow(1 - d / R, 0.7) : 0;
      if (dmg < 1) continue;
      this.raak(u, dmg, s?.team);
      const dx = (cx - x) / (d || 1), dy = (cy - y) / (d || 1) + 0.6, n = Math.hypot(dx, dy) || 1, kr = w.duw * (dmg / w.schade);
      u.vliegt = true; u.vx += dx / n * kr; u.vy += Math.max(80, dy / n * kr); u.y += 1; u.glij = 0;
    }
    if (w.glad) { const gy = grondOnder(this.m, x, y + 10); this.gladde.push({ x: Math.round(x), y: gy, r: 36, beurten: 3 }); this.zend('glad', { x, y: gy }); }
    if (w.vonken) for (let i = 0; i < w.vonken; i++) { const h = Math.PI * (0.2 + 0.6 * this.rnd()); this.schoten.push({ wapen: 'klodder', x, y: y + 4, vx: Math.cos(h) * 160, vy: Math.sin(h) * 260, t: 0, van: -1, team: s?.team, wacht: 0, stil: false }); }
    if (w.vuur) { const gy = grondOnder(this.m, x, y + 6); if (gy > this.water) { this.vuren.push({ x: Math.round(x), y: gy, r: 12, beurten: 2, team: s?.team }); this.zend('vuren', this.vuren); } }
    this.kijkBordjes();
  }

  // ---------- instorten ----------
  instort(vak) {
    const los = losseBrokken(this.m, vak.x0 - 270, GROND - 14, vak.x1 + 270, Math.min(H - 1, GROND + 2 * HUIS.etage + HUIS.dak + 40));
    for (const pix of los) {
      const n = pix.length / 3;
      for (let i = 0; i < pix.length; i += 3) this.m[pix[i + 1] * W + pix[i]] = 0;
      if (n < 40) { this.zend('gruis', { x: pix[0], y: pix[1], n }); this.zend('veld', { x0: pix[0] - 8, y0: pix[1] - 8, x1: pix[0] + 8, y1: pix[1] + 8 }); continue; }
      let minX = 1e9, maxX = -1, minY = 1e9, maxY = -1;
      for (let i = 0; i < pix.length; i += 3) { minX = Math.min(minX, pix[i]); maxX = Math.max(maxX, pix[i]); minY = Math.min(minY, pix[i + 1]); maxY = Math.max(maxY, pix[i + 1]); }
      const b = { pix, x: 0, y: 0, vy: 0, rest: 0, minX, maxX, minY, maxY, geraakt: [] };
      this.stempel(b, true); this.brokken.push(b);
      this.zend('brok', { x: (minX + maxX) / 2, y: (minY + maxY) / 2, n });
    }
    this.kijkBordjes();
  }
  stempel(b, aan) { for (let i = 0; i < b.pix.length; i += 3) { const x = b.pix[i] + b.x, y = b.pix[i + 1] + b.y; if (x >= 0 && x < W && y >= 0 && y < H) { const j = y * W + x; if (aan) { if (!this.m[j]) this.m[j] = b.pix[i + 2]; } else if (this.m[j] === b.pix[i + 2]) this.m[j] = 0; } } }
  stapBrokken(dt) {
    for (const b of [...this.brokken]) {
      this.stempel(b, false);
      b.vy = Math.min(900, b.vy + ZWAARTE * dt); b.rest += b.vy * dt;
      let geland = false;
      while (b.rest >= 1 && !geland) {
        for (let i = 0; i < b.pix.length; i += 3) { const x = b.pix[i] + b.x, y = b.pix[i + 1] + b.y - 1; if (y < 0 || (x >= 0 && x < W && this.m[y * W + x])) { geland = true; break; } }
        if (!geland) { b.y--; b.rest -= 1; }
      }
      for (const u of this.levend()) {
        if (b.geraakt.includes(u.id)) continue;
        if (u.x >= b.minX + b.x - 4 && u.x <= b.maxX + b.x + 4 && u.y + LIJF > b.minY + b.y && u.y < b.minY + b.y + 6) { b.geraakt.push(u.id); this.raak(u, 25, this.beurt?.team); u.vliegt = true; u.vx = (u.x < (b.minX + b.maxX) / 2 + b.x ? -1 : 1) * 160; u.vy = 60; u.glij = 0; }
      }
      const onder = b.minY + b.y;
      if (onder < this.water - 30) { this.brokken.splice(this.brokken.indexOf(b), 1); this.zend('plons', { x: (b.minX + b.maxX) / 2 + b.x, y: this.water, groot: true }); this.zend('veld', this.vakVan(b, 2)); continue; }
      this.stempel(b, true);
      this.zend('veld', this.vakVan(b, 3));
      if (geland) { this.brokken.splice(this.brokken.indexOf(b), 1); this.zend('dreun', { x: (b.minX + b.maxX) / 2 + b.x, y: onder, n: b.pix.length / 3 }); }
    }
  }
  vakVan(b, extra) { return { x0: b.minX + b.x - 2, y0: b.minY + b.y - 2, x1: b.maxX + b.x + 2, y1: b.maxY + b.y + extra + 2 }; }

  // Het naambordje hangt aan de voorgevel. Is de muur erachter grotendeels weg, dan valt het.
  kijkBordjes() {
    for (const t of this.teams) {
      if (!t.bordje) continue;
      const bd = t.huis.bordje, x0 = t.huis.spiegel ? t.huis.x0 + HUIS.b - HUIS.muur : t.huis.x0;
      let n = 0, tot = 0;
      for (let y = bd.y; y < bd.y + bd.h; y++) for (let x = x0; x < x0 + HUIS.muur; x++) { tot++; if (this.m[y * W + x]) n++; }
      if (n < tot * 0.25) { t.bordje = false; this.zend('bordje', { team: t.nr }); }
    }
  }
  kijkWinnaar() {
    const weg = this.teams.filter(t => !this.gezin(t.nr).length || !t.bordje);
    if (!weg.length) return false;
    this.winnaar = weg.length === 2 ? -1 : 1 - weg[0].nr; this.zend('einde', { winnaar: this.winnaar }); return true;
  }

  // ---------- natuurkunde ----------
  stap(dt = DT) {
    if (this.winnaar !== null) { this.stapEenheden(dt); this.stapBrokken(dt); return; }
    for (const s of [...this.schoten]) this.stapSchot(s, dt);
    this.stapVliegers(dt);
    this.stapBrokken(dt);
    this.stapKnokkers(dt);
    this.stapEenheden(dt);
    const b = this.beurt; if (!b) return;
    if (this.rust > 0) this.rust -= dt;
    if (b.fase === 'actie') {
      b.tijd -= dt;
      const e = this.actief();
      if (b.tijd <= 0 || !e || e.dood) this.stopBeurt();
    } else if (b.fase === 'na') {
      const stil = !this.schoten.length && !this.vliegers.length && !this.brokken.length && !this.levend(-1).length && this.eenheden.every(e => (!e.vliegt && !e.glij) || e.dood);
      if (!b.klaar && stil && this.rust <= 0) {
        if (this.voorAfronden && this.voorAfronden()) return; // ruimte voor een herhaling
        b.klaar = true; this.rust = 0.9; this.afronden();
      } else if (b.klaar && this.rust <= 0 && this.winnaar === null) this.startBeurt(this.gezin(1 - b.team).length ? 1 - b.team : b.team);
    }
  }

  // Eén stap van een projectiel. Gedeeld met baan() zodat de computer hetzelfde rekent.
  beweeg(s, dt, lev, echt) {
    const w = KAARTEN[s.wapen];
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
    else if (r.soort === 'knal') this.ontplof(r.x, r.y, s.wapen, r.eenheid, s);
  }

  // Het sproeivliegtuigje vliegt zijn lijn en laat onderweg barbecuevuur vallen
  stapVliegers(dt) {
    for (const v of [...this.vliegers]) {
      const d = v.v * dt; v.x += v.ux * d; v.y += v.uy * d; v.gevlogen += d;
      while (v.gevlogen > v.gedropt * 30 && v.gevlogen <= v.lengte && v.gedropt < 14) {
        v.gedropt++; this.schoten.push({ wapen: 'klodder', x: v.x, y: v.y - 8, vx: v.ux * v.v * 0.5, vy: v.uy * v.v * 0.5 - 20, t: 0, van: -1, team: v.team, wacht: 0, stil: false });
      }
      if (v.gevlogen > v.lengte + 400) this.vliegers.splice(this.vliegers.indexOf(v), 1);
    }
  }

  // De knokploeg: rent naar de dichtstbijzijnde mens en deelt klappen uit, aan iedereen
  stapKnokkers(dt) {
    for (const k of this.levend(-1)) {
      k.tijd -= dt; k.cd -= dt;
      if (k.tijd <= 0) { k.dood = true; k.weg = true; this.zend('weg', { eenheid: k }); continue; }
      if (k.vliegt) continue;
      const doel = this.gezin().sort((a, b) => Math.abs(a.x - k.x) + Math.abs(a.y - k.y) - Math.abs(b.x - k.x) - Math.abs(b.y - k.y))[0];
      if (!doel) continue;
      const dx = doel.x - k.x;
      if (Math.abs(dx) < 20 && Math.abs(doel.y - k.y) < 22) { if (k.cd <= 0) { k.cd = 0.75; k.kijk = Math.sign(dx) || k.kijk; this.klap(k, doel, 10, 330); } continue; }
      k.kijk = Math.sign(dx) || k.kijk;
      if (!this.stapNaast(k, k.kijk, dt, 95) && k.cd <= 0) {
        // tegen een muur of deur: eerst springen, anders de deur intrappen
        k.cd = 0.7; k.trap = (k.trap || 0) + 1;
        if (k.trap % 2) { k.vliegt = true; k.vy = 340; k.vx = k.kijk * 120; k.y += 1; }
        else { const vak = graaf(this.m, k.x + k.kijk * 9, k.y + 14, 9); this.zend('trap', { eenheid: k, x: k.x + k.kijk * 9, y: k.y + 14 }); if (vak.weg) { this.zend('veld', vak); this.instort(vak); } }
      }
    }
  }

  stapEenheden(dt) {
    for (const e of this.eenheden) {
      if (e.dood) continue;
      if (!e.vliegt) {
        if (!vast(this.m, e.x, e.y - 1) && !vast(this.m, e.x, e.y - 2)) { e.vliegt = true; e.vy = 0; e.vx = 0; }
        else if (e.glij) { // glijden over een gladde plek
          if (!this.stapNaast(e, Math.sign(e.glij), dt, Math.abs(e.glij))) e.glij = 0; else e.glij *= this.opGlad(e) ? 0.992 : 0.94;
          if (Math.abs(e.glij) < 12) e.glij = 0;
          continue;
        } else continue;
      }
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
      if (Math.abs(x - e.x) + Math.abs(y - e.y) < 0.6) e.stil = (e.stil || 0) + dt; else e.stil = 0;
      e.x = Math.max(2, Math.min(W - 2, x)); e.y = y;
      if (e.stil > 1.5) { e.vliegt = false; e.vx = 0; e.vy = 0; e.stil = 0; continue; }
      if (e.y < this.water - 4) { this.verdrink(e); continue; }
      if (geland) {
        const v = -e.vy;
        if (v > 430) this.raak(e, (v - 430) / 7 * (GEZIN[e.soort]?.val ?? 1));
        if (this.opGlad(e) && Math.abs(e.vx) > 30) { e.vliegt = false; e.glij = e.vx; e.vx = 0; e.vy = 0; continue; }
        if (v > 260 && Math.abs(e.vx) > 60) { e.vy = v * 0.22; e.vx *= 0.45; e.y += 1; }
        else { e.vliegt = false; e.vx = 0; e.vy = 0; this.zend('geland', { eenheid: e, v }); }
      }
    }
  }
  verdrink(e) { e.hp = 0; e.vliegt = false; e.verdronken = true; this.zend('plons', { x: e.x, y: this.water, groot: true }); this.sterf(e); }
  afronden() {
    for (const e of this.eenheden) if (!e.dood && e.hp <= 0) this.sterf(e);
    this.kijkBordjes(); this.kijkWinnaar();
  }

  // ---------- herhaling: de toestand vlak vóór de kaart ----------
  maakMomentopname(k, arg) { return { s: JSON.stringify(this.toestand()), m: this.m.slice(), k, arg }; }
  terugNaar(o) {
    const t = JSON.parse(o.s), oud = new Map(this.eenheden.map(e => [e.id, e]));
    this.m.set(o.m); this.schoten = []; this.brokken = []; this.vliegers = [];
    const { eenheden, ...rest } = t; Object.assign(this, rest);
    this.eenheden = eenheden.map(k => Object.assign(oud.get(k.id) || {}, k));
    this.zend('terug', {});
  }

  // Rekent een worp door zonder iets te veranderen (voor de computer en de richtlijn)
  baan(x, y, hoek, kracht, k, maxT = 6, vanId = -1, stappen = null) {
    const w = KAARTEN[k];
    const s = { wapen: k, x: x + Math.cos(hoek) * 16, y: y + Math.sin(hoek) * 16, vx: Math.cos(hoek) * w.v * kracht, vy: Math.sin(hoek) * w.v * kracht, t: 0, van: vanId, wacht: 0, stil: false };
    const lev = this.levend();
    for (let t = 0; t < maxT; t += DT) {
      const r = this.beweeg(s, DT, lev, false);
      if (stappen) stappen.push(s.x, s.y);
      if (r) return { x: r.x ?? s.x, y: r.y ?? s.y, eenheid: r.eenheid, water: r.soort === 'plons' || r.soort === 'weg', t };
    }
    return { x: s.x, y: s.y, lucht: !w.lont, t: maxT };
  }
}

export { W, H, WATER, GROND };
