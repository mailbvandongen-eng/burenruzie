// Burenruzie: spelregels en natuurkunde, zoals een klassiek artilleriespel om de beurt.
// Puur rekenwerk: het beeld luistert naar gebeurtenissen (spel.op(naam, fn)). Computer en mens gebruiken precies dezelfde regels.
import { W, H, WATER, maakVeld, vast, graaf, grondOnder, oppervlak, rng, inpakken, uitpakken } from './wereld.js';
import { Bouw, WAARDE } from './bouw.js';

export const ZWAARTE = 640;       // px/s²
export const WINDKRACHT = 140;    // px/s² bij wind 1
export const DT = 1 / 120;
export const BEURT_TIJD = 45;     // seconden per beurt
export const TERUG_TIJD = 4;      // seconden om weg te lopen na het schieten
export const LIJF = 28;           // lengte van een figuur
export const HP = 100;
export const PER_TEAM = 4;
export const LOOPSNELHEID = 75;
export const SPRONG = { vy: 330, vx: 130 };
export const RONDES = 20;         // noodrem: duurt het zo lang, dan wint wie de volste balk heeft

// Wapens. soort: schiet (raket, wind), gooi (granaat, lont), schot (shotgun, recht), leg (dynamiet/mijn bij je voeten),
// doel (luchtaanval: klik een doel), voertuig (bestuurbare helikopter). aantal = per team per spel (leeg = onbeperkt).
export const WAPENS = {
  bazooka:     { naam: 'Bazooka', soort: 'schiet', v: 950, wind: 1, zwaarte: 1, straal: 42, schade: 48, duw: 520, beeld: 'w_bazooka' },
  granaat:     { naam: 'Handgranaat', soort: 'gooi', v: 830, wind: 0, zwaarte: 1, stuiter: 0.42, lont: 3, straal: 44, schade: 48, duw: 520, beeld: 'w_granaat' },
  shotgun:     { naam: 'Shotgun', soort: 'schot', schoten: 2, bereik: 700, straal: 9, schade: 25, duw: 320, beeld: 'w_shotgun' },
  homing:      { naam: 'Zoekraket', soort: 'schiet', doel: true, v: 700, wind: 0.6, zwaarte: 1, straal: 42, schade: 46, duw: 500, aantal: 2, beeld: 'raket_groen' },
  dynamiet:    { naam: 'Dynamiet', soort: 'leg', lont: 5, straal: 75, schade: 75, duw: 780, aantal: 2, beeld: 'w_dynamiet' },
  mijn:        { naam: 'Mijn', soort: 'leg', mijn: true, straal: 40, schade: 45, duw: 520, aantal: 2, beeld: 'mijn' },
  luchtaanval: { naam: 'Luchtaanval', soort: 'doel', bommen: 5, straal: 32, schade: 32, duw: 420, aantal: 1, beeld: 'vliegtuig1' },
  helikopter:  { naam: 'Helikopter', soort: 'voertuig', tijd: 12, straal: 46, schade: 48, duw: 520, aantal: 1, beeld: 'w_heli' },
  // burenwapens (7.2): vuur en knallen. na = wat er bij de inslag gebeurt (zie naKnal), barst = ontploft vanzelf na zoveel seconden
  vuurwerk:    { naam: 'Vuurwerk', soort: 'schiet', v: 900, wind: 0.6, zwaarte: 0.35, barst: 1.3, straal: 24, schade: 20, duw: 300, na: 'sterren', aantal: 2, beeld: 'w_vuurpijl' },
  brandbom:    { naam: 'Brandbom', soort: 'schiet', v: 880, wind: 0.4, zwaarte: 1, straal: 16, schade: 10, duw: 120, na: 'plas', aantal: 3, beeld: 'w_molotov' },
  brander:     { naam: 'Onkruidbrander', soort: 'straal', tijd: 1.8, bereik: 105, schade: 26, aantal: 3, beeld: 'w_brander' },
  gasfles:     { naam: 'Gasfles', soort: 'gooi', v: 680, wind: 0, zwaarte: 1.15, stuiter: 0.3, straal: 56, schade: 50, duw: 760, na: 'vuur', aantal: 2, beeld: 'w_gasfles' },
  knalmat:     { naam: 'Knalmat', soort: 'leg', ding: 'knalmat', aantal: 2, beeld: 'w_knalmat' },
  napalm:      { naam: 'Napalm', soort: 'doel', bommen: 7, bom: 'napalmbom', aantal: 1, beeld: 'w_napalm' },
  maaier:      { naam: 'Grasmaaier', soort: 'leg', ding: 'maaier', aantal: 2, beeld: 'w_maaier' },
  mestbom:     { naam: 'Mestbom', soort: 'schiet', v: 860, wind: 0.5, zwaarte: 1, straal: 14, schade: 8, duw: 130, na: 'mest', aantal: 2, beeld: 'w_mest' },
  // geen wapens om te kiezen, wel dingen die ontploffen
  ster:        { zwaarte: 0.8, wind: 0.5, straal: 10, schade: 7, duw: 100, na: 'vonk' },
  rotje:       { straal: 15, schade: 7, duw: 210, na: 'vonk' },
  napalmbom:   { zwaarte: 1, wind: 0.2, straal: 14, schade: 9, duw: 90, na: 'plas' },
  mestknal:    { straal: 52, schade: 44, duw: 560, na: 'vuur' },
  maaiknal:    { straal: 40, schade: 38, duw: 520, na: 'vuur' },
  autoknal:    { straal: 60, schade: 52, duw: 640, na: 'vuur' },
  bom:         { zwaarte: 1, wind: 0.3, straal: 32, schade: 32, duw: 420 },
  helibom:     { zwaarte: 1, wind: 0.2, straal: 46, schade: 48, duw: 520 },
  vat:         { straal: 55, schade: 50, duw: 600 },
};
export const ARSENAAL = ['bazooka', 'granaat', 'shotgun', 'brandbom', 'vuurwerk', 'brander', 'gasfles', 'knalmat', 'maaier', 'mestbom', 'homing', 'dynamiet', 'mijn', 'luchtaanval', 'napalm', 'helikopter'];
export const NAMEN = [['Bas', 'Ingrid', 'Henk', 'Fenna'], ['Ruud', 'Sanne', 'Kees', 'Mila']];
export { WAARDE };
export const FIGUUR = [['male1', 'female1', 'male2', 'female2'], ['male3', 'female3', 'male4', 'female4']];

export class Spel {
  constructor(opties = {}, bewaard = null) {
    this.luisteraars = {}; this.schoten = []; this.vliegers = [];
    if (bewaard) {
      if (bewaard.versie !== 8) throw new Error('oud spel');
      const { grond, bouw, ...rest } = bewaard;
      Object.assign(this, rest); this.zones ||= []; this.straks ||= []; this.luisteraars = {}; this.schoten = []; this.vliegers = []; this.rust = 0;
      this.maakBouw(maakVeld(this.zaad).huizen, uitpakken(grond)); this.bouw.zetToestand(bouw);
      this.startBeurt(this.beurt.team, true); return;
    }
    this.versie = 8; this.straks = []; this.zones = [];
    const zaad = opties.zaad ?? Math.floor(Math.random() * 1e9);
    const veld = maakVeld(zaad);
    this.zaad = zaad; this.water = WATER;
    this.maakBouw(veld.huizen, veld.m); this.bouw.n = zaad % 2147483647; this.bouw.bouwWereld();
    this.modus = opties.modus || 'computer'; this.moeilijk = opties.moeilijk ?? 2;
    this.randZaad = zaad ^ 0x5bd1e995;
    const gezin = (t) => opties.gezinnen?.[t]; // eigen gezin: { naam, leden: [{ fig, naam }] }
    this.teams = [0, 1].map(i => ({ nr: i, naam: gezin(i)?.naam || '', ai: this.modus === 'computer' && i === 1, beurtIdx: 0, munitie: Object.fromEntries(ARSENAAL.filter(k => WAPENS[k].aantal).map(k => [k, WAPENS[k].aantal])) }));
    // twee figuren in huis (woonkamer, slaapkamer), twee in de achtertuin
    this.eenheden = []; this.objecten = []; this.volgId = 1;
    for (const t of [0, 1]) {
      const binnen = this.bouw.plekken.filter(p => p.team === t), tuin = veld.plekken[t].slice();
      for (let j = 0; j < PER_TEAM; j++) { const p = j < binnen.length ? binnen[j] : { x: tuin.shift() }; const e = this.nieuweEenheid(t, j, p.x, p.y), lid = gezin(t)?.leden?.[j]; if (lid) Object.assign(e, { naam: lid.naam, fig: lid.fig }); }
    }
    this.wind = Math.round((this.rnd() * 1.4 - 0.7) * 10) / 10; this.beurtNr = 0; this.winnaar = null; this.rust = 0;
    this.beurt = null; this.startBeurt(this.modus === 'computer' || this.rnd() < 0.5 ? 0 : 1);
  }
  // grond = alleen aarde en steen; m = grond + huizen (waar alles tegenaan botst)
  maakBouw(huizen, grond) {
    this.grond = grond; this.m = grond.slice();
    this.bouw = new Bouw(huizen, grond, WATER); this.bouw.koppelMasker(this.m);
    this.bouw.op = (naam, d) => { if (naam === 'kosten' && this.beurt && d.team !== this.beurt.team) this.beurt.euro += d.euro;
      if (naam === 'breek') { const x = this.bouw.el[d.id].tex; if (x === 's_gasfles') this.straks.push({ t: 0.12, x: d.x, y: d.y, k: 'vat' }); else if (/^s_auto/.test(x)) { this.straks.push({ t: 0.9, x: d.x, y: d.y, k: 'autoknal' }); this.nieuwVuur(d.x, d.y); } else if (x === 's_bbq') this.nieuwVuur(d.x, d.y); } this.zend(naam, d); };
  }
  waarde(team) { return WAARDE - this.bouw.schadeTotaal(team); }
  op(naam, fn) { (this.luisteraars[naam] ||= []).push(fn); }
  zend(naam, d) { for (const fn of this.luisteraars[naam] || []) fn(d); }
  toestand() { const { luisteraars, schoten, vliegers, m, grond, bouw, momentopname, voorAfronden, volger, ...rest } = this; return rest; }
  bewaar() { return JSON.parse(JSON.stringify({ ...this.toestand(), grond: inpakken(this.grond), bouw: this.bouw.toestand() })); }
  rnd() { const r = rng(this.randZaad); this.randZaad = Math.floor(r() * 4294967296); return r(); }

  nieuweEenheid(team, j, x, y) {
    y ??= grondOnder(this.m, x, H - 1);
    const e = { id: this.volgId++, team, naam: NAMEN[team][j], fig: FIGUUR[team][j], x, y, vx: 0, vy: 0, hp: HP, max: HP, kijk: x < W / 2 ? 1 : -1, dood: false, vliegt: false };
    this.eenheden.push(e); return e;
  }
  nieuwObject(soort, x, gewapend = false, y = null) {
    const o = { id: this.volgId++, soort, x, y: y ?? grondOnder(this.m, x, H - 1), vx: 0, vy: 0, vliegt: false, weg: false, gewapend, wacht: gewapend ? 0 : 2, lont: -1, hp: 30 };
    this.objecten.push(o); return o;
  }
  levend(team) { return this.eenheden.filter(e => !e.dood && (team === undefined || e.team === team)); }
  actief() { return this.eenheden.find(e => e.id === this.beurt?.eenheid); }
  // ---------- vuur, rook en stank ----------
  // zones: { soort: 'vuur' | 'rook' | 'mest', x, y, leeft (beurten), r }
  opGrond(x, y) { let yy = Math.min(H - 1, Math.round(y)); if (this.vastF(x, yy)) { let n = 0; while (n++ < 40 && this.vastF(x, yy)) yy++; return yy; } let n = 0; while (n++ < 1000 && yy > 0 && !this.vastF(x, yy - 1)) yy--; return yy; }
  nieuwVuur(x, y, leeft = 3) {
    if (x < 5 || x > W - 5) return; const yy = this.opGrond(x, y + 4); if (yy < this.water) return;
    const z = this.zones.find(z => z.soort !== 'mest' && Math.abs(z.x - x) < 8 && Math.abs(z.y - yy) < 12); if (z) { z.soort = 'vuur'; z.leeft = Math.max(z.leeft, leeft); return; }
    if (this.zones.filter(z => z.soort === 'vuur').length >= 30) return; this.zones.push({ soort: 'vuur', x: Math.round(x), y: yy, leeft, r: 11 }); this.zend('vuur', { x, y: yy });
  }
  naKnal(soort, x, y) {
    if (soort === 'plas') for (let i = -4; i <= 4; i++) this.nieuwVuur(x + i * 11, y + 6);
    else if (soort === 'vuur') for (let i = -2; i <= 2; i++) this.nieuwVuur(x + i * 17 + (this.rnd() - 0.5) * 10, y + 8);
    else if (soort === 'vonk') { if (this.rnd() < 0.3) this.nieuwVuur(x, y + 3, 2); }
    else if (soort === 'mest') { this.zones.push({ soort: 'mest', x: Math.round(x), y: Math.round(y) + 14, leeft: 4, r: 62 }); this.zend('mest', { x, y }); }
    else if (soort === 'sterren') for (let i = 0; i < 12; i++) { const h = i / 12 * Math.PI * 2 + this.rnd() * 0.3, v = 150 + this.rnd() * 150; this.schoten.push({ wapen: 'ster', x: x + Math.cos(h) * 4, y: y + Math.sin(h) * 4, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 60, t: 0, van: -1, team: -1, stil: false, stuiter: 0, kleur: i % 4 }); }
  }
  stapZones(dt) {
    if (!this.zones.length) return; const vuur = this.zones.filter(z => z.soort === 'vuur');
    for (const m of this.zones.filter(z => z.soort === 'mest')) if (!m.aan && vuur.some(v => Math.hypot(v.x - m.x, v.y + 6 - m.y) < m.r)) { m.aan = 1; this.straks.push({ t: 0.25, x: m.x, y: m.y, k: 'mestknal' }); this.zones.splice(this.zones.indexOf(m), 1); } // gas plus vuur
    for (const e of this.levend()) { // in de vlammen: au, en een sprongetje
      if (e.brandT > 0) { e.brandT -= dt; continue; } const v = vuur.find(v => Math.abs(v.x - e.x) < 12 && e.y > v.y - 8 && e.y < v.y + 20); if (!v) continue;
      e.brandT = 0.7; this.raak(e, 9, -1); e.vliegt = true; e.vy = 190; e.vx = (e.x >= v.x ? 1 : -1) * 90; e.y += 1; this.zend('verbrand', { eenheid: e });
    }
  }
  zonesBeurt() { // één keer per beurt: vuur vreet aan spullen, slaat over en dooft; daarna nog even rook
    for (const z of [...this.zones]) {
      if (z.soort === 'vuur') { const buur = this.bouw.brand(z.x, z.y + 6); if (z.leeft > 1 && buur && this.rnd() < 0.55) this.nieuwVuur(buur.x, buur.y, z.leeft - 1); }
      if (z.soort === 'mest') for (const e of this.levend()) if (Math.hypot(e.x - z.x, e.y + 12 - z.y) < z.r) { this.raak(e, 9, -1); this.zend('ziek', { eenheid: e }); }
      if (--z.leeft <= 0) { if (z.soort === 'vuur') { z.soort = 'rook'; z.leeft = 3; } else this.zones.splice(this.zones.indexOf(z), 1); }
    }
    for (const e of this.eenheden) if (!e.dood && e.hp <= 0) this.sterf(e);
  }
  // Vlammenstraal (onkruidbrander): duurt even, je kunt blijven richten
  stapStraal(dt) {
    const b = this.beurt, q = b?.straal; if (!q) return; const e = this.actief(), w = WAPENS[q.k]; q.t -= dt; q.tik = (q.tik || 0) - dt;
    if (q.t <= 0 || !e || e.dood) { b.straal = null; if (!this.volger && b.fase === 'straal') this.naSchieten(); return; }
    e.kijk = Math.cos(q.hoek) >= 0 ? 1 : -1; const ox = e.x + Math.cos(q.hoek) * 20, oy = e.y + 20 + Math.sin(q.hoek) * 20; let d = 0, raak = null;
    for (; d < w.bereik; d += 3) { const x = ox + Math.cos(q.hoek) * d, y = oy + Math.sin(q.hoek) * d; raak = this.levend().find(u => u !== e && Math.abs(u.x - x) < 11 && y > u.y && y < u.y + LIJF + 6); if (raak) break; if (this.pixel(x, y) === 4) { const g = this.bouw.glasOp(x, y); if (g) this.bouw.breekGlas(g); } else if (vast(this.m, x, y)) break; }
    q.ver = d; if (q.tik > 0) return; q.tik = 0.2; const x = ox + Math.cos(q.hoek) * d, y = oy + Math.sin(q.hoek) * d;
    if (raak) { this.raak(raak, w.schade * 0.2, e.team); raak.vliegt = true; raak.y += 1; raak.vx += Math.cos(q.hoek) * 70; raak.vy = Math.max(raak.vy, 60); raak.brandT = 0.5; }
    this.bouw.brand(x, y, 0.35); if (raak || d < w.bereik) this.nieuwVuur(x, y, 2);
  }
  kanBewegen() { const f = this.beurt?.fase; return (f === 'actie' || f === 'terug') && this.winnaar === null; }
  inActie() { return this.beurt?.fase === 'actie' && this.winnaar === null; }
  heeft(k) { const t = this.teams[this.beurt.team], a = WAPENS[k].aantal; return !a || t.munitie[k] > 0; }

  // ---------- beurten: wacht → actie (lopen, richten, schieten) → terug (3 s weglopen) → na (alles komt tot rust) ----------
  startBeurt(team, hervat = false) {
    if (!hervat) {
      this.zonesBeurt(); this.beurtNr++; this.waai(); this.pakketje();
      if (this.kijkWinnaar()) return;
      if (this.beurtNr > RONDES * 2) { this.eindeOpLeven(); return; }
    }
    if (!this.levend(team).length) team = 1 - team;
    // Vaste volgorde van het gezin: de volgende die nog leeft. Bij hervatten (opgeslagen spel, online) blijft dezelfde aan de beurt.
    const t = this.teams[team], gezin = this.eenheden.filter(e => e.team === team), oud = this.beurt;
    let e = hervat && oud ? gezin.find(u => u.id === oud.eenheid && !u.dood) : null;
    if (!e) { let i = t.beurtIdx % gezin.length; while (gezin[i].dood) i = (i + 1) % gezin.length; e = gezin[i]; t.beurtIdx = i + 1; }
    this.beurt = { team, eenheid: e.id, fase: 'wacht', tijd: BEURT_TIJD, wapen: hervat && oud?.wapen && this.heeftVoor(team, oud.wapen) ? oud.wapen : 'bazooka', lont: 3, schoten: 0, doel: null, klaar: false, schade: 0, doden: 0, euro: 0, terug: 0, naTijd: 0 };
    this.zend('beurt', { team, eenheid: e, hervat });
  }
  // De wind verandert geleidelijk: wat je van je vorige schot leerde, blijft bruikbaar
  waai() { this.wind = Math.round(Math.max(-1, Math.min(1, this.wind + (this.rnd() * 2 - 1) * 0.35)) * 10) / 10; }
  // Vanaf de derde beurt valt er af en toe een kist of verbandkoffer aan een parachute. Wie er het eerst bij is, heeft hem.
  pakketje() {
    if (this.beurtNr < 3 || this.objecten.filter(o => o.soort === 'pakket' && !o.weg).length >= 2 || this.rnd() > 0.34) return;
    for (let i = 0; i < 12; i++) {
      const x = Math.round(500 + this.rnd() * (W - 1000)); if (Math.abs(x - W / 2) < 60 || this.eenheden.some(e => !e.dood && Math.abs(e.x - x) < 45)) continue;
      const soort = this.rnd() < 0.35 ? 'levens' : ['gasfles', 'dynamiet', 'luchtaanval', 'napalm', 'helikopter', 'homing', 'vuurwerk', 'brandbom'][Math.floor(this.rnd() * 8)];
      const o = this.nieuwObject('pakket', x, false, Math.min(H - 80, oppervlak(this.m, x) + 330)); Object.assign(o, { inhoud: soort, vliegt: true, parachute: true, sinds: this.beurtNr }); this.zend('pakket', o); return;
    }
  }
  pakOp(o, e) {
    o.weg = true; this.zend('weg', o);
    if (o.inhoud === 'levens') e.hp = Math.min(e.max, e.hp + 35); else this.teams[e.team].munitie[o.inhoud] = (this.teams[e.team].munitie[o.inhoud] || 0) + 1;
    this.zend('gepakt', { eenheid: e, inhoud: o.inhoud, x: o.x, y: o.y });
  }
  heeftVoor(team, k) { const a = WAPENS[k].aantal; return !a || this.teams[team].munitie[k] > 0; }
  begin() { const b = this.beurt; if (b?.fase !== 'wacht') return false; b.fase = 'actie'; this.zend('start', { eenheid: this.actief() }); return true; }
  kiesWapen(k) { const b = this.beurt; if (!this.inActie() || !WAPENS[k]?.soort || !this.heeft(k) || b.schoten > 0) return false; b.wapen = k; b.doel = null; this.zend('wapen', k); return true; }
  zetLont(s) { if (this.inActie()) { this.beurt.lont = Math.max(1, Math.min(5, Math.round(s))); this.zend('lont', this.beurt.lont); } }
  zetDoel(x, y) { if (!this.inActie() || !WAPENS[this.beurt.wapen].doel && WAPENS[this.beurt.wapen].soort !== 'doel') return false; this.beurt.doel = { x: Math.max(30, Math.min(W - 30, x)), y }; this.zend('doel', this.beurt.doel); return true; }
  naSchieten() { const b = this.beurt; b.fase = 'terug'; b.terug = TERUG_TIJD; this.zend('terug', {}); }
  stopBeurt() { const b = this.beurt; if (b && (b.fase === 'actie' || b.fase === 'terug' || b.fase === 'rijden' || b.fase === 'straal')) { b.fase = 'na'; b.straal = null; this.zend('tijdOp', {}); } }

  // ---------- lopen en springen (alleen wat de speler vraagt) ----------
  stapNaast(e, richting, dt, snelheid = LOOPSNELHEID) {
    const nx = e.x + richting * snelheid * dt;
    if (nx < 4 || nx > W - 4) return false;
    let ny = null;
    for (let d = 7; d >= -3; d--) if (this.vastF(nx, e.y + d - 1) && !this.vastF(nx, e.y + d)) { ny = e.y + d; break; }
    if (ny === null) {
      if (!this.vastF(nx, e.y) && !this.vastF(nx, e.y - 1)) { e.x = nx; e.vliegt = true; e.vx = richting * 30; e.vy = 0; return true; }
      return false; // wand
    }
    for (let k = 4; k < LIJF; k += 4) if (this.vastF(nx, ny + k)) return false; // te laag
    e.x = nx; e.y = ny; return true;
  }
  loop(richting, dt) {
    const e = this.actief(); if (!this.kanBewegen() || !e || e.vliegt) return false;
    e.kijk = richting; if (this.stapNaast(e, richting, dt)) { e.duwt = 0; return true; }
    e.duwt = (e.duwt || 0) + dt; // tegen puin: even duwen en je werkt je erdoorheen (nooit door een muur die nog staat)
    if (e.duwt > 0.45) { e.duwt = 0; this.bouw.maakDoorgang(e.x + Math.min(-6, richting * 14), e.x + Math.max(6, richting * 14), e.y, e.y + LIJF + 4); }
    return false;
  }
  draai(kijk) { const e = this.actief(); if (e && this.kanBewegen() && !e.vliegt) e.kijk = kijk; }
  spring(achterover = false) {
    const e = this.actief(); if (!this.kanBewegen() || !e || e.vliegt) return false;
    e.vliegt = e.springt = true; e.vy = SPRONG.vy * (achterover ? 1.3 : 1); e.vx = e.kijk * (achterover ? -50 : SPRONG.vx); e.y += 1;
    this.zend('sprong', e); return true;
  }

  // ---------- schieten ----------
  // arg: { hoek, kracht } (kracht 0..1) voor schiet/gooi/schot; leg: niets; doel: { x, y } (of het gezette doel)
  vuur(arg = {}) {
    const e = this.actief(), b = this.beurt;
    if (!this.inActie() || !e) return false;
    const k = b.wapen, w = WAPENS[k]; if (!this.heeft(k)) return false;
    if (w.doel && !b.doel) return false;
    if (w.soort === 'doel' && !(arg.x !== undefined || b.doel)) return false;
    if (b.schoten === 0) { b.schade = 0; b.doden = 0; b.euro = 0; }
    this.momentopname = this.maakMomentopname(arg); this.bouw.zetToestand(this.momentopname.bouw); // elk schot: de herhaling laat het laatste zien (shotgun heeft er twee)
    b.gevuurd = true;
    if (w.aantal) this.teams[b.team].munitie[k]--;
    const hoek = arg.hoek ?? (e.kijk > 0 ? 0.3 : Math.PI - 0.3), kracht = Math.max(0.05, Math.min(1, arg.kracht ?? 1));
    if (Math.cos(hoek) !== 0) e.kijk = Math.cos(hoek) >= 0 ? 1 : -1;
    if (w.soort === 'schiet' || w.soort === 'gooi') {
      const s = this.lanceer(e.x, e.y + 16, hoek, kracht, k, e.id, e.team);
      if (w.barst) s.barst = w.barst;
      if (w.soort === 'gooi') s.lont = b.lont;
      if (w.doel) { s.doelX = b.doel.x; s.doelY = b.doel.y; }
      this.naSchieten();
    } else if (w.soort === 'schot') {
      b.schoten++; this.hagel(e, hoek, w);
      if (b.schoten >= w.schoten) this.naSchieten(); else this.zend('nogEens', {});
    } else if (w.soort === 'leg') {
      if (w.ding) { const o = this.nieuwObject(w.ding, Math.round(e.x + e.kijk * 16), false, e.y + 4); Object.assign(o, { vliegt: true, kijk: e.kijk, lont: 1, t: w.ding === 'maaier' ? 6 : 0.7, n: 14, van: e.id }); }
      else if (w.mijn) { const o = this.nieuwObject('mijn', Math.round(e.x + e.kijk * 10), false, e.y + 2); o.vliegt = true; }
      else { const s = this.lanceer(e.x + e.kijk * 6, e.y + 6, e.kijk > 0 ? 0.3 : Math.PI - 0.3, 0.05, 'dynamiet', e.id, e.team); s.lont = w.lont; s.stuiter = 0; }
      this.naSchieten();
    } else if (w.soort === 'straal') {
      b.straal = { k, t: w.tijd, hoek }; b.fase = 'straal'; this.momentopname = null;
    } else if (w.soort === 'doel') {
      const d = arg.x !== undefined ? { x: arg.x, y: arg.y } : b.doel, van = e.kijk > 0 ? -1 : 1; // het vliegtuig vliegt in je kijkrichting
      this.vliegers.push({ soort: 'vliegtuig', x: d.x + van * 900, y: Math.min(H - 60, Math.max(d.y + 300, 620)), richting: -van, v: 420, doelX: d.x, wapen: k, gedropt: 0, team: b.team, wacht: 0.8 });
      this.naSchieten(); b.fase = 'na';
    } else if (w.soort === 'voertuig') {
      let hy = e.y + 60; for (let dx = -30; dx <= 30; dx += 6) for (let dy = 34; dy <= 170; dy += 6) if (this.pixel(e.x + dx, e.y + dy)) hy = Math.max(hy, Math.min(H - 60, oppervlak(this.m, Math.round(e.x + dx)) + 45)); // binnen of onder een boom: boven het dak beginnen
      this.vliegers.push({ soort: 'heli', x: e.x, y: hy, vx: 0, vy: 0, kijk: e.kijk, draai: e.kijk, kantel: 0, tijd: w.tijd, bom: true, team: b.team, van: e.id });
      b.fase = 'rijden'; this.zend('instappen', {});
    }
    if (['schiet', 'gooi', 'schot'].includes(w.soort)) e.vorig = { hoek: Math.atan2(Math.sin(hoek), Math.abs(Math.cos(hoek))), kracht: w.soort === 'schot' ? 0 : kracht, k };
    this.zend('schot', { eenheid: e, wapen: k, hoek, kracht });
    return true;
  }
  lanceer(x, y, hoek, kracht, k, van, team) {
    const w = WAPENS[k];
    const s = { wapen: k, x: x + Math.cos(hoek) * 18, y: y + Math.sin(hoek) * 18, vx: Math.cos(hoek) * (w.v || 0) * kracht, vy: Math.sin(hoek) * (w.v || 0) * kracht, t: 0, van, team, stil: false, stuiter: w.stuiter ?? 0 };
    this.schoten.push(s); return s;
  }
  // Shotgun: rechte lijn, raakt het eerste wat hij tegenkomt
  hagel(e, hoek, w) {
    const sx = e.x + Math.cos(hoek) * 14, sy = e.y + 16 + Math.sin(hoek) * 14, dx = Math.cos(hoek), dy = Math.sin(hoek);
    let x = sx, y = sy, raak = null;
    for (let d = 0; d < w.bereik; d += 2) {
      x = sx + dx * d; y = sy + dy * d;
      if (y < this.water || x < 0 || x > W) break;
      raak = this.levend().find(u => u !== e && Math.abs(u.x - x) < 10 && y > u.y && y < u.y + LIJF);
      if (raak) break;
      if (this.pixel(x, y) === 4) { const g = this.bouw.glasOp(x, y); if (g) this.bouw.breekGlas(g); continue; }
      if (vast(this.m, x, y)) break;
      const o = this.objecten.find(o => !o.weg && Math.abs(o.x - x) < 10 && Math.abs(o.y + 8 - y) < 12); if (o) { this.raakObject(o, 40); break; }
    }
    this.zend('hagel', { x0: sx, y0: sy, x1: x, y1: y });
    if (raak) { this.raak(raak, w.schade, e.team); raak.vliegt = true; raak.vx += dx * w.duw; raak.vy += Math.max(80, dy * w.duw + 120); raak.y += 1; }
    this.ontplof(x, y, 'shotgun', null, { team: e.team }, !raak);
  }

  raak(u, d, door) {
    if (u.dood || d <= 0) return;
    d = Math.round(d); const voor = u.hp; u.hp = Math.max(0, u.hp - d);
    if (this.beurt && u.team !== this.beurt.team) this.beurt.schade += voor - u.hp; else if (this.beurt) this.beurt.eigen = (this.beurt.eigen || 0) + voor - u.hp;
    if (!this.eersteBloed && voor > u.hp) { this.eersteBloed = true; this.zend('eersteBloed', u); }
    this.zend('geraakt', { eenheid: u, d: voor - u.hp });
  }
  sterf(u) { if (u.dood) return; u.dood = true; if (this.beurt && u.team !== this.beurt.team) this.beurt.doden++; this.zend('dood', { eenheid: u }); }

  // Dekking: staat er een muurtje, muur of vloer die nog vast zit tussen de klap en het figuur?
  gedekt(x, y, u) {
    const tx = u.x, ty = u.y + 12, n = Math.ceil(Math.hypot(tx - x, ty - y) / 3); let dik = 0;
    for (let i = 1; i < n; i++) { const v = this.pixel(x + (tx - x) * i / n, y + (ty - y) * i / n); if (v === 3 || v === 1 || v === 2) dik++; }
    return dik >= 3;
  }
  // stil naast iets waar je achter kunt duiken (muurtje, puin, bult): kant waar de dekking staat, of 0
  dekking(e) {
    if (e.dood || e.vliegt) return 0; const zicht = e.team ? -1 : 1; // de buren
    for (const r of [zicht, -zicht]) for (let d = 7; d <= 20; d += 3) if (this.pixel(e.x + r * d, e.y + 10) === 3 && this.pixel(e.x + r * d, e.y + 18) === 3) return r;
    return 0;
  }
  ontplof(x, y, k, direct, s, kraterAlleen = false) {
    const w = WAPENS[k], achter = new Set(this.levend().filter(u => u !== direct && this.gedekt(x, y, u))); // vóór de muur breekt
    const vak = graaf(this.grond, x, y, w.straal < 20 ? 0 : w.straal * 0.6); // de grond krijgt een kleine kuil; huizen breken in brokken
    if (vak.weg) { for (let yy = vak.y0; yy <= vak.y1; yy++) for (let xx = vak.x0; xx <= vak.x1; xx++) this.bouw.zetPixel(yy * W + xx); this.bouw.grondVeranderd(); }
    this.zend('ontploffing', { x, y, wapen: k, straal: w.straal });
    if (vak.weg) this.zend('veld', vak);
    this.bouw.ontplof(x, y, w.straal, w.schade, w.duw);
    if (kraterAlleen && k === 'shotgun') return;
    if (w.na) this.naKnal(w.na, x, y);
    const R = w.straal * 1.5 + 10;
    if (k !== 'mestbom') for (const m of [...this.zones]) if (m.soort === 'mest' && Math.hypot(m.x - x, m.y - y) < m.r + w.straal) { this.zones.splice(this.zones.indexOf(m), 1); this.straks.push({ t: 0.2, x: m.x, y: m.y, k: 'mestknal' }); }
    for (const u of this.levend()) {
      const cx = u.x, cy = u.y + LIJF / 2, d = Math.hypot(cx - x, cy - y);
      const dmg = u === direct ? w.schade * 1.1 : d < R ? w.schade * Math.pow(1 - d / R, 0.65) * (achter.has(u) ? 0.35 : 1) : 0;
      if (dmg < 1) continue;
      this.raak(u, dmg, s?.team);
      const dx = (cx - x) / (d || 1), dy = (cy - y) / (d || 1) + 0.6, n = Math.hypot(dx, dy) || 1, kr = w.duw * Math.min(1, dmg / w.schade + 0.2);
      u.vliegt = true; u.springt = false; u.vx += dx / n * kr; u.vy += Math.max(90, dy / n * kr); u.y += 1;
    }
    for (const o of this.objecten) {
      if (o.weg) continue; const d = Math.hypot(o.x - x, o.y + 8 - y);
      if (d < R) { if (o.soort === 'mijn') { if (o.lont < 0) o.lont = 0.15; } else this.raakObject(o, w.schade * (1 - d / R) * 1.5); o.vliegt = true; o.vx += (o.x - x) / (d || 1) * w.duw * 0.6; o.vy += 200 * (1 - d / R); o.y += 1; }
    }
  }
  vastF(x, y) { const v = this.pixel(x, y); return v !== 0 && v !== 5; } // voor figuren: deuren zijn open
  pixel(x, y) { x = Math.round(x); y = Math.round(y); return x >= 0 && x < W && y >= 0 && y < H ? this.m[y * W + x] : 0; }
  raakObject(o, d) { if (!['vat', 'pakket'].includes(o.soort) || o.weg) return; if (o.parachute && d > 8) o.parachute = false; // kapotgeschoten: valt als een baksteen
    o.hp -= d; if (o.hp <= 0) { o.weg = true; this.zend('weg', o); this.ontplof(o.x, o.y + 10, 'vat', null, {}); } }

  // ---------- elke stap ----------
  stap(dt = DT) {
    if (this.winnaar !== null) { this.stapEenheden(dt); return; }
    for (const s of [...this.schoten]) this.stapSchot(s, dt);
    this.stapVliegers(dt);
    this.stapObjecten(dt);
    if (this.straks.length) for (const k of [...this.straks]) if ((k.t -= dt) <= 0) { this.straks.splice(this.straks.indexOf(k), 1); this.ontplof(k.x, k.y, k.k || 'vat', null, {}); }
    this.stapZones(dt); this.stapStraal(dt);
    for (const k of this.bouw.stap(dt, this.levend(), this.water)) { // vallend puin
      const e = k.eenheid; this.raak(e, k.d, -1); e.vliegt = true; e.vx += k.vx; e.vy = Math.max(e.vy, k.vy * 0.2); this.zend('puinRaak', k);
    }
    this.stapEenheden(dt);
    const b = this.beurt; if (!b) return;
    if (this.volger) { // online meekijken: alleen de klok; het verloop van de beurt komt van de speler zelf
      if (b.fase === 'actie' || b.fase === 'rijden') b.tijd = Math.max(0, b.tijd - dt); else if (b.fase === 'terug') b.terug = Math.max(0, b.terug - dt);
      return;
    }
    if (this.rust > 0) this.rust -= dt;
    if (b.fase === 'actie' || b.fase === 'rijden') { b.tijd -= dt; const e = this.actief(); if (b.tijd <= 0 || !e || e.dood) this.stopBeurt(); }
    else if (b.fase === 'terug') { if (!this.schoten.some(s => !s.lont)) b.terug -= dt; b.tijd -= dt; const e = this.actief(); if (b.terug <= 0 || !e || e.dood) { b.fase = 'na'; } }
    else if (b.fase === 'na') {
      b.naTijd += dt;
      const stil = !this.straks.length && !this.schoten.length && !this.vliegers.length && this.eenheden.every(e => !e.vliegt || e.dood) && this.objecten.every(o => o.weg || !o.vliegt && o.lont < 0) && (this.bouw.rustig() || b.naTijd > 7);
      if (!b.klaar && stil && this.rust <= 0) {
        if (this.voorAfronden && this.voorAfronden()) return; // ruimte voor een herhaling
        b.klaar = true; this.rust = 0.8; this.afronden(); this.zend('klaar', b);
      } else if (b.klaar && this.rust <= 0 && this.winnaar === null) this.startBeurt(this.levend(1 - b.team).length ? 1 - b.team : b.team);
    }
  }

  // Eén stap van een projectiel; gedeeld met baan() zodat de computer precies hetzelfde rekent
  beweeg(s, dt, lev, echt) {
    const w = WAPENS[s.wapen];
    s.t += dt;
    if (s.lont && s.t >= s.lont || s.barst && s.t >= s.barst) return { soort: 'knal', x: s.x, y: s.y };
    if (s.stil) { if (!vast(this.m, s.x, s.y - 2)) s.stil = false; else return null; }
    if (s.doelX !== undefined && s.t > 0.45) { // zoekraket: draait naar het doel, zonder zwaartekracht
      const gewenst = Math.atan2(s.doelY - s.y, s.doelX - s.x), nu = Math.atan2(s.vy, s.vx);
      let d = gewenst - nu; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const h = nu + Math.max(-3 * dt, Math.min(3 * dt, d)), v = Math.min(650, Math.hypot(s.vx, s.vy) + 500 * dt);
      s.vx = Math.cos(h) * v; s.vy = Math.sin(h) * v;
    } else { s.vx += this.wind * WINDKRACHT * (w.wind || 0) * dt; s.vy -= ZWAARTE * (w.zwaarte ?? 1) * dt; }
    const nx = s.x + s.vx * dt, ny = s.y + s.vy * dt;
    const n = Math.max(1, Math.ceil(Math.hypot(nx - s.x, ny - s.y) / 2));
    for (let i = 1; i <= n; i++) {
      const x = s.x + (nx - s.x) * i / n, y = s.y + (ny - s.y) * i / n;
      if (x < -400 || x > W + 400 || y > H * 3) return { soort: 'weg', x, y };
      if (y < this.water - 6) return { soort: 'plons', x, y: this.water };
      const u = s.lont ? null : lev.find(u => (u.id !== s.van || s.t > 0.3) && Math.abs(u.x - x) < 11 && y > u.y - 2 && y < u.y + LIJF);
      if (u) return { soort: 'knal', x, y, eenheid: u };
      if (this.pixel(x, y) === 4) { // glas: vliegt erdoorheen (en breekt het, als het echt is)
        if (echt) { const g = this.bouw.glasOp(x, y); if (g) { this.bouw.breekGlas(g); s.vx *= 0.85; s.vy *= 0.85; } }
        continue;
      }
      if (vast(this.m, x, y)) {
        if (!s.lont) return { soort: 'knal', x, y };
        // stuiteren (granaat) of blijven liggen (dynamiet)
        let gx = 0, gy = 0;
        for (let a = 0; a < 8; a++) { const hk = a * Math.PI / 4; if (!vast(this.m, x + Math.cos(hk) * 4, y + Math.sin(hk) * 4)) { gx += Math.cos(hk); gy += Math.sin(hk); } }
        const nl = Math.hypot(gx, gy); if (nl) { gx /= nl; gy /= nl; } else { gx = 0; gy = 1; }
        const dot = s.vx * gx + s.vy * gy, st = s.stuiter || 0;
        if (dot < 0) { s.vx = (s.vx - 2 * dot * gx) * st; s.vy = (s.vy - 2 * dot * gy) * st; }
        s.x = s.x + (nx - s.x) * (i - 1) / n + gx; s.y = s.y + (ny - s.y) * (i - 1) / n + gy;
        if (Math.hypot(s.vx, s.vy) < 40) { s.stil = true; s.vx = s.vy = 0; }
        if (echt && Math.abs(dot) > 110) this.zend('stuiter', s);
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

  // Vliegtuig (luchtaanval): vliegt altijd met de neus vooruit en laat boven het doel bommen vallen.
  // Helikopter (voertuig): de speler stuurt (stuur), hij draait netjes om en kantelt in de vliegrichting.
  stapVliegers(dt) {
    for (const v of [...this.vliegers]) {
      if (v.soort === 'vliegtuig') {
        if (v.wacht > 0) { v.wacht -= dt; continue; }
        v.x += v.richting * v.v * dt;
        const w = WAPENS[v.wapen] || WAPENS.luchtaanval, val = (Math.sqrt(1600 + 1280 * Math.max(20, v.y - 10 - this.opGrond(v.doelX, v.y - 60))) - 40) / 640; v.start ??= v.doelX - v.richting * ((w.bommen - 1) * 15 + v.v * 0.35 * val); // zo vroeg loslaten dat de rij midden op het doel valt
        while (v.gedropt < w.bommen && (v.x - (v.start + v.richting * v.gedropt * 30)) * v.richting >= 0) { this.schoten.push({ wapen: w.bom || 'bom', x: v.x, y: v.y - 10, vx: v.richting * v.v * 0.35, vy: -40, t: 0, van: -1, team: v.team, stil: false }); v.gedropt++; this.zend('bomLos', { x: v.x, y: v.y }); }
        if ((v.x - v.doelX) * v.richting > 1100) this.vliegers.splice(this.vliegers.indexOf(v), 1);
      } else if (v.soort === 'heli') {
        v.tijd -= dt;
        const st = v.stuur || { x: 0, y: 0 };
        // stuwkracht: horizontaal via kantelen, verticaal via de rotor; zonder sturen blijft hij hangen (zweven)
        v.vx += (st.x * 320 - v.vx * 1.6) * dt; v.vy += (st.y * 260 - v.vy * 2.2) * dt;
        if (st.x) v.kijk = st.x > 0 ? 1 : -1;
        v.draai += (v.kijk - v.draai) * Math.min(1, dt * 5); // netjes omdraaien
        v.kantel += (-(v.vx / 320) * 0.35 - v.kantel) * Math.min(1, dt * 6);
        const nx = v.x + v.vx * dt, ny = v.y + v.vy * dt;
        if (vast(this.m, nx, ny - 8) || vast(this.m, nx + 22 * v.kijk, ny) || ny < this.water || nx < 10 || nx > W - 10 || v.tijd <= 0) {
          // neergestort of accu leeg: ontploft
          const reden = v.tijd <= 0 ? 'tijd' : ny < this.water ? 'water' : nx < 10 || nx > W - 10 ? 'rand' : vast(this.m, nx, ny - 8) ? 'onder:' + this.pixel(nx, ny - 8) : 'voor:' + this.pixel(nx + 22 * v.kijk, ny);
          this.zend('neergestort', { x: v.x, y: v.y, reden });
this.vliegers.splice(this.vliegers.indexOf(v), 1); this.ontplof(v.x, v.y, 'helibom', null, { team: v.team }); this.beurt.fase = 'na'; continue;
        }
        v.x = nx; v.y = Math.min(H - 40, ny);
      }
    }
  }
  stuur(x, y) { const v = this.vliegers.find(v => v.soort === 'heli'); if (v) v.stuur = { x, y }; }
  bomLos() {
    const v = this.vliegers.find(v => v.soort === 'heli'); if (!v || !v.bom) return false;
    v.bom = false; this.schoten.push({ wapen: 'helibom', x: v.x, y: v.y - 14, vx: v.vx * 0.8, vy: v.vy * 0.5 - 30, t: 0, van: -1, team: v.team, stil: false });
    this.zend('bomLos', { x: v.x, y: v.y }); v.tijd = Math.min(v.tijd, 1.2); // de helikopter vertrekt
    return true;
  }

  // Mijnen en vaten: vallen als de grond weg is; mijnen gaan af als iemand te dichtbij komt
  stapObjecten(dt) {
    for (const o of this.objecten) {
      if (o.weg) continue;
      if (!o.vliegt && !this.vastF(o.x, o.y - 1)) { o.vliegt = true; o.vx = 0; o.vy = 0; }
      if (o.vliegt) {
        if (o.parachute) { o.vy = -95; o.vx = this.wind * 12; } else o.vy -= ZWAARTE * dt; const nx = o.x + o.vx * dt, ny = o.y + o.vy * dt;
        if (ny < this.water - 4) { o.weg = true; this.zend('plons', { x: o.x, y: this.water }); continue; }
        if (this.vastF(nx, ny)) { o.vliegt = o.parachute = false; o.vx = 0; o.vy = 0; let up = 0; while (up < 10 && this.vastF(nx, ny + up)) up++; o.x = nx; o.y = ny + up; }
        else { o.x = Math.max(2, Math.min(W - 2, nx)); o.y = ny; }
      }
      if (!o.vliegt && o.soort === 'maaier') { this.rijd(o, dt); if (o.weg) continue; }
      if (o.soort === 'knalmat' && !o.vliegt && (o.t -= dt) <= 0) { // ratelt en springt heen en weer
        o.t = 0.16 + this.rnd() * 0.08; this.ontplof(o.x + (this.rnd() - 0.5) * 34, o.y + 5 + this.rnd() * 12, 'rotje', null, {}); if (--o.n <= 0) { o.weg = true; this.zend('weg', o); continue; } o.vliegt = true; o.vx = (this.rnd() - 0.35) * 190 * o.kijk; o.vy = 90 + this.rnd() * 80; o.y += 1; }
      if (o.soort === 'pakket') { const e = this.levend().find(u => u.hp > 0 && Math.abs(u.x - o.x) < 20 && u.y < o.y + 22 && u.y + LIJF > o.y - 4); if (e) this.pakOp(o, e); continue; }
      if (o.soort === 'mijn') {
        if (!o.gewapend) { o.wacht -= dt; if (o.wacht <= 0) o.gewapend = true; }
        if (o.lont < 0 && o.gewapend && this.levend().some(u => Math.abs(u.x - o.x) < 30 && Math.abs(u.y - o.y) < 26)) { o.lont = 1.2; this.zend('piep', o); }
        if (o.lont >= 0) { o.lont -= dt; if (o.lont <= 0) { o.weg = true; this.zend('weg', o); this.ontplof(o.x, o.y + 4, 'mijn', null, {}); } }
      }
    }
  }

  // Grasmaaier: rijdt zelf vooruit, keert één keer om tegen een muur, lanceert wie hij raakt en ontploft
  rijd(o, dt) {
    o.t -= dt; const nx = o.x + o.kijk * 125 * dt; let ny = null; for (let d = 10; d >= -8; d--) if (this.vastF(nx, o.y + d - 1) && !this.vastF(nx, o.y + d)) { ny = o.y + d; break; }
    if (nx < 6 || nx > W - 6 || o.t <= 0) return this.maaiKnal(o);
    if (ny === null) { if (this.vastF(nx, o.y + 6)) { if (o.gekeerd) return this.maaiKnal(o); o.gekeerd = true; o.kijk = -o.kijk; } else { o.x = nx; o.vliegt = true; o.vx = o.kijk * 110; o.vy = 0; } }
    else { o.x = nx; o.y = ny; }
    for (const u of this.levend()) if (!(u.id === o.van && o.t > 5) && Math.abs(u.x - o.x) < 17 && Math.abs(u.y - o.y) < 24) { this.raak(u, 14, -1); u.vliegt = true; u.vx = o.kijk * 200; u.vy = 330; u.y += 2; this.zend('gemaaid', { eenheid: u }); return this.maaiKnal(o); }
  }
  maaiKnal(o) { o.weg = true; this.zend('weg', o); this.ontplof(o.x, o.y + 8, 'maaiknal', null, {}); }
  stapEenheden(dt) {
    for (const e of this.eenheden) {
      if (e.dood) continue;
      if (!e.vliegt) { if (!this.vastF(e.x, e.y - 1) && !this.vastF(e.x, e.y - 2)) { e.vliegt = true; e.vy = 0; e.vx = 0; } else continue; }
      e.vy = Math.max(-1100, e.vy - ZWAARTE * dt);
      if (this.vastF(e.x, e.y + 2) && this.vastF(e.x, e.y + 8) && this.vastF(e.x, e.y + 16)) { let up = 1; while (up < 80 && this.vastF(e.x, e.y + 2 + up)) up++; e.y += up + 1; e.vx = 0; e.vy = Math.max(0, e.vy); continue; }
      const nx = e.x + e.vx * dt, ny = e.y + e.vy * dt;
      const n = Math.max(1, Math.ceil(Math.hypot(nx - e.x, ny - e.y) / 1.5));
      let x = e.x, y = e.y, geland = false, botsZij = false;
      for (let i = 1; i <= n; i++) {
        let tx = botsZij ? x : e.x + (nx - e.x) * i / n; const ty = e.y + (ny - e.y) * i / n;
        if (!botsZij && tx !== x && (this.vastF(tx, y + 8) || this.vastF(tx, y + 18)) && !(this.vastF(x, y + 8) || this.vastF(x, y + 18))) { botsZij = true; if (!e.springt || e.vy < -200) e.vx = -e.vx * 0.3; tx = x; } // springen: langs de muur omhoog en eroverheen
        if (e.vy > 0 && this.vastF(tx, ty + LIJF)) { e.vy = 0; x = tx; break; }
        if (this.vastF(tx, ty)) { let up = 0; while (up < 8 && this.vastF(tx, ty + up)) up++; x = tx; y = ty + up; if (e.springt && e.vy > 0 && up < 8) break; geland = true; break; }
        x = tx; y = ty;
      }
      if (Math.abs(x - e.x) + Math.abs(y - e.y) < 0.6) e.stil = (e.stil || 0) + dt; else e.stil = 0;
      e.x = Math.max(2, Math.min(W - 2, x)); e.y = y;
      if (e.stil > 1.5) { e.vliegt = e.springt = false; e.vx = 0; e.vy = 0; e.stil = 0; continue; }
      if (e.y < this.water - 4) { this.verdrink(e); continue; }
      if (geland) {
        const v = -e.vy; e.springt = false;
        if (v > 440) this.raak(e, (v - 440) / 7);
        if (v > 260 && Math.abs(e.vx) > 60) { e.vy = v * 0.22; e.vx *= 0.45; e.y += 1; }
        else { e.vliegt = false; e.vx = 0; e.vy = 0; this.zend('geland', { eenheid: e, v }); }
      }
    }
  }
  verdrink(e) { e.hp = 0; e.vliegt = false; e.verdronken = true; this.zend('plons', { x: e.x, y: this.water, groot: true }); this.sterf(e); }
  afronden() { for (const e of this.eenheden) if (!e.dood && e.hp <= 0) this.sterf(e); this.kijkWinnaar(); }
  // De balk van een gezin: 100 = iedereen gezond, 0 = iedereen weg. Alleen deze balk telt (Bob 26-12: geen euro's meer).
  leven(team) { let hp = 0, max = 0; for (const e of this.eenheden) if (e.team === team) { max += e.max; if (!e.dood) hp += Math.max(0, e.hp); } return max ? Math.ceil(100 * hp / max) : 0; }
  eindeOpLeven() {
    const l0 = this.leven(0), l1 = this.leven(1);
    this.winnaar = l0 === l1 ? -1 : l0 > l1 ? 0 : 1; this.zend('einde', { winnaar: this.winnaar, opLeven: true });
  }
  kijkWinnaar() {
    const leeg = this.teams.filter(t => !this.levend(t.nr).length);
    if (!leeg.length) return false;
    this.winnaar = leeg.length === 2 ? -1 : 1 - leeg[0].nr; this.zend('einde', { winnaar: this.winnaar }); return true;
  }

  // ---------- herhaling ----------
  maakMomentopname(arg) { return { s: JSON.stringify(this.toestand()), grond: this.grond.slice(), bouw: this.bouw.toestand(), arg }; }
  terugNaar(o) {
    const t = JSON.parse(o.s), oud = new Map(this.eenheden.map(e => [e.id, e]));
    this.grond.set(o.grond); this.bouw.herstart(o.bouw); this.zend('veld', { x0: 0, y0: 0, x1: W - 1, y1: H - 1 }); this.schoten = []; this.vliegers = [];
    const { eenheden, ...rest } = t; Object.assign(this, rest);
    this.eenheden = eenheden.map(k => Object.assign(oud.get(k.id) || {}, k));
    this.zend('terug', {});
  }

  // Rekent een schot door zonder iets te veranderen (voor de computer; dezelfde regels)
  baan(x, y, hoek, kracht, k, maxT = 6, vanId = -1, opties = {}) {
    const w = WAPENS[k];
    const s = { wapen: k, x: x + Math.cos(hoek) * 18, y: y + Math.sin(hoek) * 18, vx: Math.cos(hoek) * (w.v || 0) * kracht, vy: Math.sin(hoek) * (w.v || 0) * kracht, t: 0, van: vanId, stil: false, stuiter: w.stuiter ?? 0, barst: w.barst, lont: opties.lont, doelX: opties.doelX, doelY: opties.doelY };
    const lev = this.levend();
    for (let t = 0; t < maxT; t += DT) {
      const r = this.beweeg(s, DT, lev, false);
      if (r) return { x: r.x ?? s.x, y: r.y ?? s.y, eenheid: r.eenheid, water: r.soort === 'plons' || r.soort === 'weg', t };
    }
    return { x: s.x, y: s.y, lucht: !s.lont, t: maxT };
  }
}

export { W, H, WATER };
