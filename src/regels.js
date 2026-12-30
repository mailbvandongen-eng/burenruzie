// Burenruzie: spelregels en natuurkunde, zoals een klassiek artilleriespel om de beurt.
// Puur rekenwerk: het beeld luistert naar gebeurtenissen (spel.op(naam, fn)). Computer en mens gebruiken precies dezelfde regels.
import { W, H, WATER, SCHUTTING_X, maakVeld, vast, graaf, grondOnder, oppervlak, rng, inpakken, uitpakken } from './wereld.js';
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
  // ---- familie: illegaal vuurwerk ----
  cobra:       { naam: 'Cobra 6', soort: 'gooi', v: 800, wind: 0, zwaarte: 1, stuiter: 0.38, lont: 3, straal: 46, schade: 50, duw: 560, beeld: 'w_cobra', arm: 'gooi' },
  kaars:       { naam: 'Romeinse kaars', soort: 'straal', bal: 'kaarsbal', keer: 10, tussen: 0.42, tijd: 4.3, v: 608, wind: 0.5, zwaarte: 0.62, straal: 16, schade: 13, duw: 170, beeld: 'w_kaars1', arm: 'kaars1' },
  kaars3:      { naam: 'Driedubbele kaars', soort: 'straal', bal: 'kaarsbal', keer: 10, tegelijk: 3, tussen: 0.42, tijd: 4.3, v: 608, wind: 0.5, zwaarte: 0.62, straal: 16, schade: 13, duw: 170, aantal: 2, beeld: 'w_kaars3', arm: 'kaars' },
  vuurpijl:    { naam: 'Vuurpijl uit de hand', soort: 'schiet', direct: true, v: 760, wind: 0.25, zwaarte: 0.5, barst: 3.2, straal: 38, schade: 34, duw: 420, na: 'bol', aantal: 3, beeld: 'w_vuurpijl', arm: 'houd' },
  shell:       { naam: 'Shell', soort: 'schiet', top: true, v: 920, wind: 0.5, zwaarte: 1, straal: 22, schade: 16, duw: 200, aantal: 4, beeld: 'w_knetter', arm: 'gooi' }, // welk effect erin zit weet je pas als hij barst
  reus:        { naam: 'Reuzenshell', soort: 'gooi', v: 560, wind: 0, zwaarte: 1.1, stuiter: 0.15, lont: 3, straal: 60, schade: 32, duw: 420, na: 'waaier', aantal: 1, beeld: 'w_reus', arm: 'houd' },
  fontein:     { naam: 'Fontein', soort: 'gooi', v: 800, wind: 0, zwaarte: 1, stuiter: 0.2, vastLont: 1.7, ding: 'fontein', straal: 10, schade: 6, duw: 60, aantal: 2, beeld: 'w_fontein', arm: 'gooi' },
  random:      { naam: 'Random', soort: 'gooi', v: 830, wind: 0, zwaarte: 1, stuiter: 0.3, vastLont: 2, straal: 30, schade: 40, duw: 400, beeld: 'w_random', arm: 'gooi' },
  // ---- kan uit Random komen ----
  keukenmeid:  { naam: 'Gillende keukenmeid', soort: 'schiet', gil: true, v: 640, wind: 0.2, zwaarte: 0.35, barst: 3.2, straal: 34, schade: 36, duw: 460, na: 'vonk', beeld: 'w_keukenmeid' },
  ratelband:   { naam: 'Ratelband', soort: 'gooi', v: 830, wind: 0, zwaarte: 1, stuiter: 0.25, vastLont: 1.5, ding: 'rol', straal: 10, schade: 6, duw: 60, beeld: 'w_rol' },
  kerstboom:   { naam: 'Brandende kerstboom', soort: 'schiet', v: 880, wind: 0.4, zwaarte: 1, straal: 16, schade: 10, duw: 120, na: 'plas', beeld: 'w_kerstboom' },
  melkbus:     { naam: 'Melkbus', soort: 'gooi', v: 760, wind: 0, zwaarte: 1.15, stuiter: 0.3, vastLont: 2.4, straal: 56, schade: 50, duw: 760, na: 'vuur', beeld: 'w_melkbus' },
  taart:       { naam: 'Vuurwerktaart', soort: 'gooi', v: 700, wind: 0, zwaarte: 1.1, stuiter: 0.2, vastLont: 2.6, straal: 75, schade: 66, duw: 780, na: 'sterren', beeld: 'w_taart' },
  stinkbom:    { naam: 'Stinkbom', soort: 'schiet', v: 860, wind: 0.5, zwaarte: 1, straal: 14, schade: 8, duw: 130, na: 'mest', aantal: 2, beeld: 'w_stink', arm: 'gooi' },
  drone:       { naam: 'Drone', soort: 'voertuig', tijd: 12, straal: 46, schade: 48, duw: 520, aantal: 1, beeld: 'w_drone', arm: 'houd' },
  // ---- kinderen: alles behalve vuurwerk ----
  katapult:    { naam: 'Katapult', soort: 'schiet', v: 980, wind: 0.8, zwaarte: 1, straal: 34, schade: 44, duw: 430, beeld: 'w_katapult', arm: 'katapult' },
  ballon:      { naam: 'Waterballon', soort: 'schiet', v: 860, wind: 0.5, zwaarte: 1, straal: 46, schade: 34, duw: 720, na: 'nat', beeld: 'w_ballon', arm: 'gooi' },
  eieren:      { naam: 'Eieren', soort: 'salvo', bal: 'ei', keer: 6, tussen: 0.16, spreiding: 0.09, v: 860, wind: 0.4, zwaarte: 1, straal: 15, schade: 11, duw: 150, beeld: 'w_ei', arm: 'gooi' },
  superspuit:  { naam: 'Superspuit', soort: 'straal', nat: true, tijd: 1.8, bereik: 150, schade: 30, aantal: 3, beeld: 'w_superspuit', arm: 'waterspuit' },
  // ---- ME ----
  traangas:    { naam: 'Traangas', soort: 'schiet', v: 940, wind: 1, zwaarte: 1, straal: 30, schade: 30, duw: 240, na: 'gas', beeld: 'w_gas', arm: 'gas' },
  rubber:      { naam: 'Rubberkogels', soort: 'schot', schoten: 2, bereik: 800, straal: 9, schade: 25, duw: 320, beeld: 'w_rubber', arm: 'gas' },
  flits:       { naam: 'Flitsgranaat', soort: 'gooi', v: 830, wind: 0, zwaarte: 1, stuiter: 0.42, lont: 3, straal: 44, schade: 48, duw: 520, beeld: 'w_flits', arm: 'gooi' },
  waterkanon:  { naam: 'Waterkanon', soort: 'doel', jet: true, tijd: 1.7, schade: 40, aantal: 3, beeld: 'w_waterkanon', arm: 'houd' },
  charge:      { naam: 'Charge', soort: 'leg', ding: 'charge', aantal: 2, beeld: 'w_charge', arm: 'knuppel' },
  politieheli: { naam: 'Politiehelikopter', soort: 'doel', bommen: 4, bom: 'gasbus', aantal: 1, beeld: 'w_heli', arm: 'houd' },
  worst:       { naam: 'Worst voor DAX', soort: 'worst', aantal: 2, beeld: 'w_worst', arm: 'houd' },
  // ---- geen wapens om te kiezen, wel dingen die ontploffen of vliegen ----
  kaarsbal:    { zwaarte: 0.62, wind: 0.5, straal: 16, schade: 13, duw: 170, na: 'vonk' },
  goud:        { naam: 'Shell', soort: 'schiet', top: true, v: 920, wind: 0.5, zwaarte: 1, straal: 22, schade: 16, duw: 200, na: 'goud', beeld: 'w_knetter' },
  knetter:     { naam: 'Shell', soort: 'schiet', top: true, v: 920, wind: 0.5, zwaarte: 1, straal: 22, schade: 16, duw: 200, na: 'knetter', beeld: 'w_knetter' },
  vlinder:     { naam: 'Shell', soort: 'schiet', top: true, v: 920, wind: 0.5, zwaarte: 1, straal: 22, schade: 16, duw: 200, na: 'vlinder', beeld: 'w_knetter' },
  palm:        { naam: 'Shell', soort: 'schiet', top: true, v: 920, wind: 0.5, zwaarte: 1, straal: 22, schade: 16, duw: 200, na: 'palm', beeld: 'w_knetter' },
  splitter:    { naam: 'Shell', soort: 'schiet', top: true, v: 920, wind: 0.5, zwaarte: 1, straal: 22, schade: 16, duw: 200, na: 'splitter', beeld: 'w_knetter' },
  // wat uit een shell dwarrelt: zweeft langzaam omlaag en drijft mee met de wind
  gloei:       { zweef: 210, val: 88, straal: 13, schade: 9, duw: 50, na: 'smeul' },
  knet:        { zweef: 190, val: 100, barst: 2.6, straal: 24, schade: 10, duw: 150, na: 'vonk' },
  fladder:     { zweef: 260, val: 66, wiebel: 95, straal: 18, schade: 11, duw: 120 },
  palmster:    { zwaarte: 0.42, wind: 0.8, straal: 18, schade: 12, duw: 130, na: 'smeul' },
  split:       { zwaarte: 0.3, wind: 0.6, barst: 0.6, straal: 12, schade: 6, duw: 80, na: 'spetter' },
  bol:         { straal: 44, schade: 14, duw: 240, na: 'bolsterren' }, // na de inslag van de vuurpijl: de grote bol
  bolster:     { los: 0.18, zwaarte: 0.4, wind: 0.6, straal: 14, schade: 6, duw: 80, na: 'smeul' },
  waaierster:  { los: 0.28, zwaarte: 0.7, wind: 0.2, straal: 18, schade: 5, duw: 80, na: 'vonk' },
  eindknal:    { straal: 44, schade: 38, duw: 560, na: 'vonk' },
  ei:          { zwaarte: 1, wind: 0.4, straal: 15, schade: 11, duw: 150, na: 'struif' },
  gasbus:      { zwaarte: 1, wind: 0.3, straal: 18, schade: 14, duw: 160, na: 'gas' },
  ster:        { zwaarte: 0.8, wind: 0.5, straal: 10, schade: 7, duw: 100, na: 'vonk' },
  rotje:       { straal: 15, schade: 7, duw: 210, na: 'vonk' },
  mestknal:    { straal: 52, schade: 44, duw: 560, na: 'vuur' },
  autoknal:    { straal: 60, schade: 52, duw: 640, na: 'vuur' },
  dronebom:    { zwaarte: 1, wind: 0.2, straal: 46, schade: 48, duw: 520 },
  vat:         { straal: 55, schade: 50, duw: 600 },
};
// Elke soort team heeft zijn eigen spullen. Kinderen hebben ook DAX (los knopje, één keer per beurt).
export const ARSENAAL = {
  familie: ['cobra', 'kaars', 'kaars3', 'vuurpijl', 'shell', 'reus', 'fontein', 'random'],
  kinderen: ['katapult', 'ballon', 'eieren', 'superspuit', 'stinkbom', 'drone'],
  me: ['traangas', 'rubber', 'flits', 'waterkanon', 'charge', 'politieheli', 'worst'],
};
export const IN_PAKJE = { familie: ['kaars3', 'vuurpijl', 'shell', 'reus', 'fontein'], kinderen: ['superspuit', 'stinkbom', 'drone'], me: ['waterkanon', 'charge', 'politieheli'] };
export const RANDOM = ['keukenmeid', 'keukenmeid', 'ratelband', 'ratelband', 'fontein', 'fontein', 'kerstboom', 'melkbus', 'stinkbom', 'taart', 'goud', 'knetter', 'vlinder', 'palm', 'splitter'];
export const SHELLS = ['goud', 'knetter', 'vlinder', 'palm', 'splitter'];
// Figuren: volwassenen f01-f06, kinderen f07-f11, onbekende buren b1-b4, ME m1-m4
export const TEAMS = {
  buren: { soort: 'familie', naam: 'De buren', figuren: ['b1', 'b2', 'b3', 'b4'] },
  grote: { soort: 'familie', naam: 'De familie', figuren: ['f01', 'f02', 'f03', 'f04', 'f05', 'f06'] },
  kleine: { soort: 'kinderen', naam: 'De kinderen', figuren: ['f07', 'f08', 'f09', 'f10', 'f11'] },
  me: { soort: 'me', naam: 'ME', figuren: ['m1', 'm2', 'm3', 'm4'] },
};
export const EIGEN_NAAM = { b1: 'Truus', b2: 'Greet', b3: 'Appie', b4: 'Sjonnie', f01: 'Opa', f02: 'Oma', f03: 'Pet', f04: 'Stekel', f05: 'Staart', f06: 'Krul', f07: 'Bobbie', f08: 'Tover', f09: 'Vlecht', f10: 'Snel', f11: 'Kuif', m1: 'Brul', m2: 'Bibber', m3: 'Snor', m4: 'Vlecht' };
export { WAARDE };
export const standaardTeam = (t) => ({ team: t ? 'me' : 'buren', naam: '', leden: TEAMS[t ? 'me' : 'buren'].figuren.slice(0, 4).map(fig => ({ fig, naam: EIGEN_NAAM[fig] })) });

export class Spel {
  constructor(opties = {}, bewaard = null) {
    this.luisteraars = {}; this.schoten = []; this.vliegers = [];
    if (bewaard) {
      if (bewaard.versie !== 10) throw new Error('oud spel');
      const { grond, bouw, ...rest } = bewaard;
      Object.assign(this, rest); this.zones ||= []; this.straks ||= []; this.luisteraars = {}; this.schoten = []; this.vliegers = []; this.rust = 0;
      this.maakBouw(maakVeld(this.zaad).huizen, uitpakken(grond)); this.bouw.zetToestand(bouw);
      this.startBeurt(this.beurt.team, true); return;
    }
    this.versie = 10; this.straks = []; this.zones = [];
    const zaad = opties.zaad ?? Math.floor(Math.random() * 1e9);
    const veld = maakVeld(zaad);
    this.zaad = zaad; this.water = WATER;
    this.maakBouw(veld.huizen, veld.m); this.bouw.n = zaad % 2147483647; this.bouw.bouwWereld();
    this.modus = opties.modus || 'computer'; this.moeilijk = opties.moeilijk ?? 2;
    this.randZaad = zaad ^ 0x5bd1e995;
    const gezin = [0, 1].map(t => opties.gezinnen?.[t] || standaardTeam(t)); // { team, naam, leden: [{ fig, naam }] }
    this.teams = [0, 1].map(i => ({ nr: i, naam: gezin[i].naam || '', ai: this.modus === 'computer' && i === 1, beurtIdx: 0, soort: TEAMS[gezin[i].team].soort, dax: TEAMS[gezin[i].team].soort === 'kinderen', daxRust: 0, munitie: Object.fromEntries(ARSENAAL[TEAMS[gezin[i].team].soort].filter(k => WAPENS[k].aantal).map(k => [k, WAPENS[k].aantal])) }));
    // twee figuren in huis (woonkamer, slaapkamer), twee in de achtertuin
    this.eenheden = []; this.objecten = []; this.volgId = 1;
    for (const t of [0, 1]) {
      const binnen = this.bouw.plekken.filter(p => p.team === t), tuin = veld.plekken[t].slice();
      for (let j = 0; j < PER_TEAM; j++) { const p = j < binnen.length ? binnen[j] : { x: tuin.shift() }; const e = this.nieuweEenheid(t, j, p.x, p.y), lid = gezin[t].leden[j]; Object.assign(e, { naam: lid.naam, fig: lid.fig }); }
    }
    this.wind = Math.round((this.rnd() * 1.4 - 0.7) * 10) / 10; this.beurtNr = 0; this.winnaar = null; this.rust = 0;
    this.beurt = null; this.startBeurt(this.modus === 'computer' || this.rnd() < 0.5 ? 0 : 1);
  }
  // grond = alleen aarde en steen; m = grond + huizen (waar alles tegenaan botst)
  maakBouw(huizen, grond) {
    this.grond = grond; this.m = grond.slice();
    this.bouw = new Bouw(huizen, grond, WATER); this.bouw.koppelMasker(this.m);
    this.bouw.op = (naam, d) => { if (naam === 'kosten' && this.beurt && d.team !== this.beurt.team) this.beurt.euro += d.euro;
      if (naam === 'breek') { const x = this.bouw.el[d.id].tex; if (x === 's_gasfles') this.straks.push({ t: 0.12, x: d.x, y: d.y, k: 'vat' }); else if (/^s_(auto|mebus|waterkanon)/.test(x)) { this.straks.push({ t: 0.9, x: d.x, y: d.y, k: 'autoknal' }); this.nieuwVuur(d.x, d.y); } else if (x === 's_bbq') this.nieuwVuur(d.x, d.y); } this.zend(naam, d); };
  }
  waarde(team) { return WAARDE - this.bouw.schadeTotaal(team); }
  op(naam, fn) { (this.luisteraars[naam] ||= []).push(fn); }
  zend(naam, d) { for (const fn of this.luisteraars[naam] || []) fn(d); }
  toestand() { const { luisteraars, schoten, vliegers, m, grond, bouw, momentopname, voorAfronden, volger, ...rest } = this; return rest; }
  bewaar() { return JSON.parse(JSON.stringify({ ...this.toestand(), grond: inpakken(this.grond), bouw: this.bouw.toestand() })); }
  rnd() { const r = rng(this.randZaad); this.randZaad = Math.floor(r() * 4294967296); return r(); }

  nieuweEenheid(team, j, x, y) {
    y ??= grondOnder(this.m, x, H - 1);
    const e = { id: this.volgId++, team, naam: '', fig: '', x, y, vx: 0, vy: 0, hp: HP, max: HP, kijk: x < W / 2 ? 1 : -1, dood: false, vliegt: false };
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
  spat(wapen, n, x, y, v0, v1, omhoog, kleur) { // n sterren rondom, met een zetje omhoog
    for (let i = 0; i < n; i++) { const h = i / n * Math.PI * 2 + this.rnd() * 0.25, v = v0 + this.rnd() * v1; this.schoten.push({ wapen, x: x + Math.cos(h) * 4, y: y + Math.sin(h) * 4, vx: Math.cos(h) * v, vy: Math.sin(h) * v + omhoog, t: 0, van: -1, team: -1, stil: false, stuiter: 0, kleur: kleur ?? i % 4, barst: WAPENS[wapen].barst }); }
  }
  naKnal(soort, x, y) {
    if (soort === 'plas') for (let i = -4; i <= 4; i++) this.nieuwVuur(x + i * 11, y + 6);
    else if (soort === 'vuur') for (let i = -2; i <= 2; i++) this.nieuwVuur(x + i * 17 + (this.rnd() - 0.5) * 10, y + 8);
    else if (soort === 'vonk') { if (this.rnd() < 0.3) this.nieuwVuur(x, y + 3, 2); }
    else if (soort === 'mest') { this.zones.push({ soort: 'mest', x: Math.round(x), y: Math.round(y) + 14, leeft: 4, r: 62 }); this.zend('mest', { x, y }); }
    else if (soort === 'goud' || soort === 'knetter' || soort === 'vlinder') { const k = { goud: 'gloei', knetter: 'knet', vlinder: 'fladder' }[soort], n = { goud: 18, knetter: 14, vlinder: 11 }[soort]; for (let i = 0; i < n; i++) { const h = i / n * Math.PI * 2 + this.rnd() * 0.3, v = 90 + this.rnd() * 190; this.schoten.push({ wapen: k, x: x + Math.cos(h) * 4, y: y + Math.sin(h) * 4, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 70, t: 0, van: -1, team: -1, stil: false, stuiter: 0, kleur: i % 4, fase: this.rnd() * 6.28, barst: k === 'knet' ? 1.1 + this.rnd() * 2.2 : undefined }); } }
    else if (soort === 'palm') this.spat('palmster', 10, x, y, 150, 120, 190);
    else if (soort === 'splitter') this.spat('split', 7, x, y, 210, 60, 90);
    else if (soort === 'spetter') this.spat('ster', 5, x, y, 110, 60, 30);
    else if (soort === 'bol') this.straks.push({ t: 0.38, x, y: y + 52, k: 'bol' }); // eerst de klap, dan pas de bol
    else if (soort === 'bolsterren') { const kleur = Math.floor(this.rnd() * 4); this.spat('bolster', 26, x, y, 250, 190, 50, kleur); }
    else if (soort === 'waaier') for (let i = 0; i < 26; i++) { const kant = i % 2 ? 1 : -1, h = 0.12 + (i >> 1) / 13 * 0.85, v = 330 + this.rnd() * 200; this.schoten.push({ wapen: 'waaierster', x, y: y + 6, vx: Math.cos(h) * v * kant, vy: Math.sin(h) * v + 60, t: 0, van: -1, team: -1, stil: false, stuiter: 0, kleur: (i >> 1) % 4 }); }
    else if (soort === 'smeul') { if (this.rnd() < 0.16) this.nieuwVuur(x, y + 3, 1); }
    else if (soort === 'gas') { this.zones.push({ soort: 'gas', x: Math.round(x), y: Math.round(y) + 14, leeft: 3, r: 58 }); this.zend('gas', { x, y }); }
    else if (soort === 'nat') { this.blus(x, y, 70); this.zend('nat', { x, y }); }
    else if (soort === 'struif') this.zend('struif', { x, y });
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
  blus(x, y, r) { for (const z of this.zones) if (z.soort === 'vuur' && Math.hypot(z.x - x, z.y - y) < r) { z.soort = 'rook'; z.leeft = 2; } }
  zonesBeurt() { // één keer per beurt: vuur vreet aan spullen, slaat over en dooft; daarna nog even rook
    for (const z of [...this.zones]) {
      if (z.soort === 'vuur') { const buur = this.bouw.brand(z.x, z.y + 6); if (z.leeft > 1 && buur && this.rnd() < 0.55) this.nieuwVuur(buur.x, buur.y, z.leeft - 1); }
      if (z.soort === 'mest' || z.soort === 'gas') for (const e of this.levend()) if (Math.hypot(e.x - z.x, e.y + 12 - z.y) < z.r) { this.raak(e, 9, -1); this.zend('ziek', { eenheid: e }); }
      if (--z.leeft <= 0) { if (z.soort === 'vuur') { z.soort = 'rook'; z.leeft = 3; } else this.zones.splice(this.zones.indexOf(z), 1); }
    }
    for (const e of this.eenheden) if (!e.dood && e.hp <= 0) this.sterf(e);
  }
  // Vlammenstraal (onkruidbrander): duurt even, je kunt blijven richten
  stapStraal(dt) {
    const b = this.beurt, q = b?.straal; if (!q) return; const e = this.actief(), w = WAPENS[q.k]; q.t -= dt; q.tik = (q.tik || 0) - dt;
    if (q.t <= 0 || !e || e.dood) { b.straal = null; if (!this.volger && b.fase === 'straal') this.naSchieten(); return; }
    e.kijk = Math.cos(q.hoek) >= 0 ? 1 : -1;
    if (w.bal) { // Romeinse kaars: je houdt hem vast, stuurt omhoog of omlaag, en elke bal vliegt waar je op dat moment wijst
      if (q.tik > 0 || q.over <= 0) return; q.tik = w.tussen; q.over--; const m = w.tegelijk || 1;
      for (let i = 0; i < m; i++) { const h = q.hoek + (i - (m - 1) / 2) * 0.085; this.schoten.push({ wapen: w.bal, x: e.x + Math.cos(h) * 24, y: e.y + 24 + Math.sin(h) * 24, vx: Math.cos(h) * w.v, vy: Math.sin(h) * w.v, t: 0, van: e.id, team: e.team, stil: false, stuiter: 0, kleur: (q.over + i) % 4 }); }
      e.vorig = { hoek: Math.atan2(Math.sin(q.hoek), Math.abs(Math.cos(q.hoek))), kracht: 0, k: q.k }; this.zend('salvo', { eenheid: e, k: w.bal }); return;
    }
    const ox = e.x + Math.cos(q.hoek) * 20, oy = e.y + 20 + Math.sin(q.hoek) * 20; let d = 0, raak = null;
    for (; d < w.bereik; d += 3) { const x = ox + Math.cos(q.hoek) * d, y = oy + Math.sin(q.hoek) * d; raak = this.levend().find(u => u !== e && Math.abs(u.x - x) < 11 && y > u.y && y < u.y + LIJF + 6); if (raak) break; if (this.pixel(x, y) === 4) { const g = this.bouw.glasOp(x, y); if (g) this.bouw.breekGlas(g); } else if (vast(this.m, x, y)) break; }
    q.ver = d; if (q.tik > 0) return; q.tik = 0.2; const x = ox + Math.cos(q.hoek) * d, y = oy + Math.sin(q.hoek) * d;
    if (raak) { this.raak(raak, w.schade * 0.2, e.team); raak.vliegt = true; raak.y += 1; raak.vx += Math.cos(q.hoek) * 70; raak.vy = Math.max(raak.vy, 60); raak.brandT = 0.5; }
    if (w.nat) { this.blus(x, y, 30); this.zend('nat', { x, y, klein: true }); if (raak) raak.vx += Math.cos(q.hoek) * 60; return; }
    this.bouw.brand(x, y, 0.35); if (raak || d < w.bereik) this.nieuwVuur(x, y, 2);
  }
  kanBewegen() { const f = this.beurt?.fase; return (f === 'actie' || f === 'terug') && this.winnaar === null; }
  inActie() { return this.beurt?.fase === 'actie' && this.winnaar === null; }
  heeft(k) { return this.heeftVoor(this.beurt.team, k); }
  kanon() { return this.bouw.el.find(d => d.tex === 's_waterkanon' && d.staat === 'vast'); }

  // ---------- beurten: wacht → actie (lopen, richten, schieten) → terug (3 s weglopen) → na (alles komt tot rust) ----------
  startBeurt(team, hervat = false) {
    if (!hervat) {
      for (const e of this.eenheden) e.puin = 0; this.zonesBeurt(); this.beurtNr++; this.waai(); this.pakketje();
      if (this.kijkWinnaar()) return;
      if (this.beurtNr > RONDES * 2) { this.eindeOpLeven(); return; }
    }
    if (!this.levend(team).length) team = 1 - team;
    // Vaste volgorde van het gezin: de volgende die nog leeft. Bij hervatten (opgeslagen spel, online) blijft dezelfde aan de beurt.
    const t = this.teams[team], gezin = this.eenheden.filter(e => e.team === team), oud = this.beurt;
    let e = hervat && oud ? gezin.find(u => u.id === oud.eenheid && !u.dood) : null;
    if (!e) { let i = t.beurtIdx % gezin.length; while (gezin[i].dood) i = (i + 1) % gezin.length; e = gezin[i]; t.beurtIdx = i + 1; }
    this.beurt = { team, eenheid: e.id, fase: 'wacht', tijd: BEURT_TIJD, wapen: hervat && oud?.wapen && this.heeftVoor(team, oud.wapen) ? oud.wapen : this.arsenaal(team)[0], lont: 3, dax: false, schoten: 0, doel: null, klaar: false, schade: 0, doden: 0, euro: 0, terug: 0, naTijd: 0 };
    this.zend('beurt', { team, eenheid: e, hervat });
  }
  // De wind verandert geleidelijk: wat je van je vorige schot leerde, blijft bruikbaar
  waai() { this.wind = Math.round(Math.max(-1, Math.min(1, this.wind + (this.rnd() * 2 - 1) * 0.35)) * 10) / 10; }
  // Vanaf de derde beurt valt er af en toe een kist of verbandkoffer aan een parachute. Wie er het eerst bij is, heeft hem.
  pakketje() {
    if (this.beurtNr < 3 || this.objecten.filter(o => o.soort === 'pakket' && !o.weg).length >= 2 || this.rnd() > 0.34) return;
    for (let i = 0; i < 12; i++) {
      const x = Math.round(350 + this.rnd() * (W - 480)); if (Math.abs(x - SCHUTTING_X - 18) < 60 || this.eenheden.some(e => !e.dood && Math.abs(e.x - x) < 45)) continue;
      const soort = this.rnd() < 0.4 ? 'levens' : 'wapen'; // oliebollen of een pakje; wat erin zit hangt af van wie hem pakt
      const o = this.nieuwObject('pakket', x, false, Math.min(H - 80, oppervlak(this.m, x) + 330)); Object.assign(o, { inhoud: soort, vliegt: true, parachute: true, sinds: this.beurtNr }); this.zend('pakket', o); return;
    }
  }
  pakOp(o, e) {
    o.weg = true; this.zend('weg', o);
    if (o.inhoud === 'levens') e.hp = Math.min(e.max, e.hp + 35); else { const l = IN_PAKJE[this.teams[e.team].soort], k = l[Math.floor(this.rnd() * l.length)], m = this.teams[e.team].munitie; m[k] = (m[k] || 0) + 1; o.inhoud = k; }
    this.zend('gepakt', { eenheid: e, inhoud: o.inhoud, x: o.x, y: o.y });
  }
  arsenaal(team) { return ARSENAAL[this.teams[team].soort]; }
  heeftVoor(team, k) { const a = WAPENS[k].aantal; if (!this.arsenaal(team).includes(k)) return false; if (k === 'waterkanon' && !this.kanon()) return false; if (k === 'worst' && !this.teams[1 - team].dax) return false; return !a || this.teams[team].munitie[k] > 0; }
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
    b.gevuurd = true; let kk = k, ww = w; if (k === 'random') { kk = RANDOM[Math.floor(this.rnd() * RANDOM.length)]; ww = WAPENS[kk]; this.zend('random', { eenheid: e, k: kk }); } else if (k === 'shell') { kk = SHELLS[Math.floor(this.rnd() * SHELLS.length)]; ww = WAPENS[kk]; }
    if (w.aantal) this.teams[b.team].munitie[k]--;
    const hoek = arg.hoek ?? (e.kijk > 0 ? 0.3 : Math.PI - 0.3), kracht = Math.max(0.05, Math.min(1, arg.kracht ?? 1));
    if (Math.cos(hoek) !== 0) e.kijk = Math.cos(hoek) >= 0 ? 1 : -1;
    if (w.soort === 'schiet' || w.soort === 'gooi') {
      const s = this.lanceer(e.x, e.y + 16, hoek, kracht, kk, e.id, e.team);
      if (ww.barst) s.barst = ww.barst;
      if (ww.soort === 'gooi') s.lont = ww.vastLont || b.lont;
      if (w.doel) { s.doelX = b.doel.x; s.doelY = b.doel.y; }
      this.naSchieten();
    } else if (w.soort === 'salvo') {
      this.salvo = { k: w.bal, n: w.keer, t: 0, tussen: w.tussen, sp: w.spreiding, v: w.v, hoek, kracht, van: e.id, team: e.team }; this.naSchieten();
    } else if (w.soort === 'worst') {
      const o = this.teams[1 - b.team]; o.daxRust = this.beurtNr + 4; this.zend('worst', { eenheid: e }); this.naSchieten(); b.fase = 'na';
    } else if (w.jet) {
      const d = arg.x !== undefined ? { x: arg.x, y: arg.y } : b.doel, t = this.kanon(); this.jet = { x0: t.x - 40, y0: t.y + 36, x: d.x, y: d.y, t: w.tijd, tik: 0, wacht: 0.5 }; this.naSchieten(); b.fase = 'na';
    } else if (w.soort === 'schot') {
      b.schoten++; this.hagel(e, hoek, w);
      if (b.schoten >= w.schoten) this.naSchieten(); else this.zend('nogEens', {});
    } else if (w.soort === 'leg') {
      if (w.ding) { const o = this.nieuwObject(w.ding, Math.round(e.x + e.kijk * 16), false, e.y + 4); Object.assign(o, { vliegt: true, kijk: e.kijk, lont: 1, t: w.ding === 'charge' ? 5 : 0.7, n: 14, van: e.id, team: e.team }); }
      else { const s = this.lanceer(e.x + e.kijk * 6, e.y + 6, e.kijk > 0 ? 0.3 : Math.PI - 0.3, 0.05, k, e.id, e.team); s.lont = w.lont; s.stuiter = 0; }
      this.naSchieten();
    } else if (w.soort === 'straal') {
      b.straal = { k, t: w.tijd, hoek, n: 0, over: (w.keer || 0) }; b.fase = 'straal'; this.momentopname = null;
    } else if (w.soort === 'doel') {
      const d = arg.x !== undefined ? { x: arg.x, y: arg.y } : b.doel, van = e.kijk > 0 ? -1 : 1; // het vliegtuig vliegt in je kijkrichting
      this.vliegers.push({ soort: 'vliegtuig', x: d.x + van * 900, y: Math.min(H - 60, Math.max(d.y + 300, 620)), richting: -van, v: 420, doelX: d.x, wapen: k, gedropt: 0, team: b.team, wacht: 0.8 });
      this.naSchieten(); b.fase = 'na';
    } else if (w.soort === 'voertuig') {
      let hy = e.y + 60; for (let dx = -30; dx <= 30; dx += 6) for (let dy = 34; dy <= 170; dy += 6) if (this.pixel(e.x + dx, e.y + dy)) hy = Math.max(hy, Math.min(H - 60, oppervlak(this.m, Math.round(e.x + dx)) + 45)); // binnen of onder een boom: boven het dak beginnen
      this.vliegers.push({ soort: 'drone', x: e.x, y: hy, vx: 0, vy: 0, kijk: e.kijk, draai: e.kijk, kantel: 0, tijd: w.tijd, bom: true, team: b.team, van: e.id });
      b.fase = 'rijden'; this.zend('instappen', {});
    }
    if (['schiet', 'gooi', 'schot', 'salvo'].includes(w.soort)) e.vorig = { hoek: Math.atan2(Math.sin(hoek), Math.abs(Math.cos(hoek))), kracht: w.soort === 'schot' ? 0 : kracht, k };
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
    this.ontplof(x, y, 'rubber', null, { team: e.team }, !raak);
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
    if (kraterAlleen && k === 'rubber') return;
    if (w.na) this.naKnal(w.na, x, y);
    const R = w.straal * 1.5 + 10;
    if (k !== 'stinkbom' && w.na !== 'nat' && k !== 'traangas' && k !== 'gasbus') for (const m of [...this.zones]) if (m.soort === 'mest' && Math.hypot(m.x - x, m.y - y) < m.r + w.straal) { this.zones.splice(this.zones.indexOf(m), 1); this.straks.push({ t: 0.2, x: m.x, y: m.y, k: 'mestknal' }); }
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
      if (d < R) { this.raakObject(o, w.schade * (1 - d / R) * 1.5); o.vliegt = true; o.vx += (o.x - x) / (d || 1) * w.duw * 0.6; o.vy += 200 * (1 - d / R); o.y += 1; }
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
    this.stapVliegers(dt); this.stapSalvo(dt); this.stapJet(dt);
    this.stapObjecten(dt);
    if (this.straks.length) for (const k of [...this.straks]) if ((k.t -= dt) <= 0) { this.straks.splice(this.straks.indexOf(k), 1); this.ontplof(k.x, k.y, k.k || 'vat', null, {}); }
    this.stapZones(dt); this.stapStraal(dt);
    for (const k of this.bouw.stap(dt, this.levend(), this.water)) { // vallend puin
      const e = k.eenheid, d = Math.min(k.d, 22 - (e.puin || 0)); if (d > 0) { e.puin = (e.puin || 0) + d; this.raak(e, d, -1); } // puin doet hooguit 22 per beurt e.vliegt = true; e.vx += k.vx; e.vy = Math.max(e.vy, k.vy * 0.2); this.zend('puinRaak', k);
    }
    this.stapEenheden(dt);
    const b = this.beurt; if (!b) return;
    if (this.volger) { // online meekijken: alleen de klok; het verloop van de beurt komt van de speler zelf
      if (b.fase === 'actie' || b.fase === 'rijden') b.tijd = Math.max(0, b.tijd - dt); else if (b.fase === 'terug') b.terug = Math.max(0, b.terug - dt);
      return;
    }
    if (this.rust > 0) this.rust -= dt;
    if (b.fase === 'actie' || b.fase === 'rijden') { b.tijd -= dt; const e = this.actief(); if (b.tijd <= 0 || !e || e.dood) this.stopBeurt(); }
    else if (b.fase === 'terug') { if (!this.salvo && !this.schoten.some(s => !s.lont)) b.terug -= dt; b.tijd -= dt; const e = this.actief(); if (b.terug <= 0 || !e || e.dood) { b.fase = 'na'; } }
    else if (b.fase === 'na') {
      b.naTijd += dt;
      const stil = !this.salvo && !this.jet && !this.straks.length && !this.schoten.length && !this.vliegers.length && this.eenheden.every(e => !e.vliegt || e.dood) && this.objecten.every(o => o.weg || !o.vliegt && o.lont < 0) && (this.bouw.rustig() || b.naTijd > 7);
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
    if (s.lont && s.t >= s.lont || s.barst && s.t >= s.barst || w.top && s.t > 0.35 && s.vy < -45) return { soort: 'knal', x: s.x, y: s.y };
    if (s.stil) { if (!vast(this.m, s.x, s.y - 2)) s.stil = false; else return null; }
    if (s.doelX !== undefined && s.t > 0.45) { // zoekraket: draait naar het doel, zonder zwaartekracht
      const gewenst = Math.atan2(s.doelY - s.y, s.doelX - s.x), nu = Math.atan2(s.vy, s.vx);
      let d = gewenst - nu; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const h = nu + Math.max(-3 * dt, Math.min(3 * dt, d)), v = Math.min(650, Math.hypot(s.vx, s.vy) + 500 * dt);
      s.vx = Math.cos(h) * v; s.vy = Math.sin(h) * v;
    } else if (w.zweef) { // dwarrelen: de wind neemt het mee
      s.vx += (this.wind * w.zweef + (w.wiebel ? Math.sin(s.t * 3.4 + (s.fase || 0)) * w.wiebel : 0) - s.vx) * Math.min(1, dt * 1.7); s.vy += (-w.val - s.vy) * Math.min(1, dt * 1.9);
    } else { s.vx += this.wind * WINDKRACHT * (w.wind || 0) * dt; s.vy -= ZWAARTE * (w.zwaarte ?? 1) * dt; if (w.gil) { const v = Math.hypot(s.vx, s.vy), h = Math.atan2(s.vy, s.vx) + (Math.sin(s.t * 5.1) * 4.2 + Math.sin(s.t * 11.3) * 3) * dt; s.vx = Math.cos(h) * Math.max(330, v); s.vy = Math.sin(h) * Math.max(330, v); } }
    const nx = s.x + s.vx * dt, ny = s.y + s.vy * dt;
    const n = Math.max(1, Math.ceil(Math.hypot(nx - s.x, ny - s.y) / 2));
    for (let i = 1; i <= n; i++) {
      const x = s.x + (nx - s.x) * i / n, y = s.y + (ny - s.y) * i / n;
      if (x < -400 || x > W + 400 || y > H * 3) return { soort: 'weg', x, y };
      if (y < this.water - 6) return { soort: 'plons', x, y: this.water };
      const u = s.lont ? null : lev.find(u => (u.id !== s.van || s.t > 0.3) && !(s.t < (w.los || 0)) && Math.abs(u.x - x) < 11 && y > u.y - 2 && y < u.y + LIJF);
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
    else if (r.soort === 'knal' && WAPENS[s.wapen].ding) { const o = this.nieuwObject(WAPENS[s.wapen].ding, r.x, false, r.y + 2); Object.assign(o, { vliegt: true, lont: 1, t: o.soort === 'rol' ? 0.2 : 5, n: 14, kijk: s.vx < 0 ? -1 : 1, van: s.van, team: s.team, kleur: Math.floor(this.rnd() * 3), knettert: this.rnd() < 0.5, eind: this.rnd() < 0.4 }); this.zend('ding', o); }
    else if (r.soort === 'knal') this.ontplof(r.x, r.y, s.wapen, r.eenheid, s);
  }

  // Vliegtuig (luchtaanval): vliegt altijd met de neus vooruit en laat boven het doel bommen vallen.
  // Helikopter (voertuig): de speler stuurt (stuur), hij draait netjes om en kantelt in de vliegrichting.
  stapVliegers(dt) {
    for (const v of [...this.vliegers]) {
      if (v.soort === 'vliegtuig') {
        if (v.wacht > 0) { v.wacht -= dt; continue; }
        v.x += v.richting * v.v * dt;
        const w = WAPENS[v.wapen], val = (Math.sqrt(1600 + 1280 * Math.max(20, v.y - 10 - this.opGrond(v.doelX, v.y - 60))) - 40) / 640; v.start ??= v.doelX - v.richting * ((w.bommen - 1) * 15 + v.v * 0.35 * val); // zo vroeg loslaten dat de rij midden op het doel valt
        while (v.gedropt < w.bommen && (v.x - (v.start + v.richting * v.gedropt * 30)) * v.richting >= 0) { this.schoten.push({ wapen: w.bom, x: v.x, y: v.y - 10, vx: v.richting * v.v * 0.35, vy: -40, t: 0, van: -1, team: v.team, stil: false }); v.gedropt++; this.zend('bomLos', { x: v.x, y: v.y }); }
        if ((v.x - v.doelX) * v.richting > 1100) this.vliegers.splice(this.vliegers.indexOf(v), 1);
      } else if (v.soort === 'drone') {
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
this.vliegers.splice(this.vliegers.indexOf(v), 1); this.ontplof(v.x, v.y, 'dronebom', null, { team: v.team }); this.beurt.fase = 'na'; continue;
        }
        v.x = nx; v.y = Math.min(H - 40, ny);
      }
    }
  }
  stapSalvo(dt) { // kogel na kogel uit dezelfde bundel, elk net een andere kant op
    const q = this.salvo; if (!q || (q.t -= dt) > 0) return; const e = this.eenheden.find(u => u.id === q.van); if (!e || e.dood) { this.salvo = null; return; }
    const h = q.hoek + (this.rnd() * 2 - 1) * q.sp, kr = q.kracht * (1 + (this.rnd() * 2 - 1) * q.sp * 0.8);
    this.schoten.push({ wapen: q.k, x: e.x + Math.cos(h) * 20, y: e.y + 18 + Math.sin(h) * 20, vx: Math.cos(h) * q.v * kr, vy: Math.sin(h) * q.v * kr, t: 0, van: e.id, team: e.team, stil: false, stuiter: 0, kleur: q.n % 4 }); this.zend('salvo', { eenheid: e, k: q.k });
    q.t = q.tussen; if (--q.n <= 0) this.salvo = null;
  }
  stapJet(dt) { // waterkanon: een boog van de wagen naar het doel; duwt, dooft vuur en slaat hout kapot
    const j = this.jet; if (!j) return; if (j.wacht > 0) { j.wacht -= dt; return; } j.t -= dt; j.tik -= dt; if (j.t <= 0) { this.jet = null; return; } if (j.tik > 0) return; j.tik = 0.17;
    const y = this.opGrond(j.x, j.y + 6) + 10, r = Math.sign(j.x - j.x0) || -1; this.blus(j.x, y, 60); this.zend('nat', { x: j.x, y });
    for (const u of this.levend()) { const a = Math.hypot(u.x - j.x, u.y + 12 - y); if (a > 40) continue; this.raak(u, 6 * (1 - a / 60), -1); u.vliegt = true; u.springt = false; u.y += 1; u.vx = r * (150 + 90 * (1 - a / 40)); u.vy = Math.max(u.vy, 120); }
    for (const d of this.bouw.el) if (d.staat === 'vast' && d.mat === 'hout' && this.bouw.afstand(d, j.x, y) < 14) { d.schade += 5; if (d.schade >= 26) { this.bouw.breek(d, d, j.x - r * 20, y, 40, 260); this.bouw.kijkSteun(); } }
  }
  // DAX: één keer per beurt, naast je gewone wapen. Hij rent zelf naar de dichtstbijzijnde tegenstander.
  daxKan() { const b = this.beurt, t = this.teams[b?.team]; return !!t?.dax && !b.dax && this.inActie() && this.beurtNr >= t.daxRust; }
  laatDax() { if (!this.daxKan()) return false; const e = this.actief(), o = this.nieuwObject('dax', Math.round(e.x), false, e.y + 2); const v = this.levend(1 - e.team).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; Object.assign(o, { vliegt: true, kijk: v ? Math.sign(v.x - e.x) || 1 : e.kijk, lont: 1, t: 9, van: e.id, team: e.team }); this.beurt.dax = true; this.zend('dax', { eenheid: e }); return true; }
  stuur(x, y) { const v = this.vliegers.find(v => v.soort === 'drone'); if (v) v.stuur = { x, y }; }
  bomLos() {
    const v = this.vliegers.find(v => v.soort === 'drone'); if (!v || !v.bom) return false;
    v.bom = false; this.schoten.push({ wapen: 'dronebom', x: v.x, y: v.y - 14, vx: v.vx * 0.8, vy: v.vy * 0.5 - 30, t: 0, van: -1, team: v.team, stil: false });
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
        if ((o.soort === 'dax' || o.soort === 'charge') && o.vy > -60 && this.vastF(nx, ny)) { o.y = this.vastF(o.x, ny) ? o.y : ny; }
        else if (this.vastF(nx, ny)) { o.vliegt = o.parachute = false; o.vx = 0; o.vy = 0; let up = 0; while (up < 10 && this.vastF(nx, ny + up)) up++; o.x = nx; o.y = ny + up; }
        else { o.x = Math.max(2, Math.min(W - 2, nx)); o.y = ny; }
      }
      if (!o.vliegt && (o.soort === 'charge' || o.soort === 'dax')) { this.ren(o, dt); if (o.weg) continue; }
      if (o.soort === 'fontein' && !o.vliegt) { // sproeit vijf tellen gekleurde vonken; soms met knetters, soms met een eindknal
        o.t -= dt; if ((o.tik = (o.tik || 0) - dt) <= 0) { o.tik = 0.25; for (const u of this.levend()) if (Math.abs(u.x - o.x) < 46 && u.y > o.y - 20 && u.y < o.y + 80) { this.raak(u, 7, -1); u.vliegt = true; u.springt = false; u.y += 1; u.vx = (Math.sign(u.x - o.x) || o.kijk) * 120; u.vy = 170; } if (o.knettert && this.rnd() < 0.5) this.ontplof(o.x + (this.rnd() - 0.5) * 90, o.y + 30 + this.rnd() * 50, 'rotje', null, {}); }
        if (o.t <= 0) { o.weg = true; this.zend('weg', o); if (o.eind) this.ontplof(o.x, o.y + 10, 'eindknal', null, {}); } continue; }
      if (o.soort === 'rol' && !o.vliegt && (o.t -= dt) <= 0) { // ratelt en springt heen en weer
        o.t = 0.16 + this.rnd() * 0.08; this.ontplof(o.x + (this.rnd() - 0.5) * 34, o.y + 5 + this.rnd() * 12, 'rotje', null, {}); if (--o.n <= 0) { o.weg = true; this.zend('weg', o); continue; } o.vliegt = true; o.vx = (this.rnd() - 0.35) * 190 * o.kijk; o.vy = 90 + this.rnd() * 80; o.y += 1; }
      if (o.soort === 'pakket') { const e = this.levend().find(u => u.hp > 0 && Math.abs(u.x - o.x) < 20 && u.y < o.y + 22 && u.y + LIJF > o.y - 4); if (e) this.pakOp(o, e); continue; }
    }
  }

  // Rennen: DAX (springt over muurtjes) of een ME'er met schild. Rent naar de vijand, raakt er één en is dan klaar.
  ren(o, dt) {
    o.t -= dt; const dax = o.soort === 'dax', v = dax ? 190 : 150, nx = o.x + o.kijk * v * dt; if (nx < 6 || nx > W - 6 || o.t <= 0) return this.klaarRennen(o, null);
    const u = this.levend().find(u => u.team !== o.team && u.hp > 0 && Math.abs(u.x - o.x) < 19 && Math.abs(u.y - o.y) < 30);
    if (u) { this.raak(u, dax ? 16 : 26, o.team); u.vliegt = true; u.springt = false; u.y += 2; u.vx = o.kijk * (dax ? 190 : 260); u.vy = dax ? 230 : 280; return this.klaarRennen(o, u); }
    let ny = null; for (let d = 10; d >= -8; d--) if (this.vastF(nx, o.y + d - 1) && !this.vastF(nx, o.y + d)) { ny = o.y + d; break; }
    if (ny !== null) { o.x = nx; o.y = ny; o.sprong = 0; return; }
    if (this.vastF(nx, o.y + 6)) { // muur: eroverheen als het kan, anders houdt het op
      let h = 0; while (h < 100 && this.vastF(nx, o.y + h)) h++; const kan = dax ? 74 : 30; if (h > kan || (o.sprong = (o.sprong || 0) + 1) > 2) return this.klaarRennen(o, null);
      o.vliegt = true; o.vy = Math.sqrt(2 * ZWAARTE * (h + 14)); o.vx = o.kijk * 95; o.y += 1; return; }
    o.x = nx; o.vliegt = true; o.vx = o.kijk * v * 0.8; o.vy = 0;
  }
  klaarRennen(o, u) { o.weg = true; this.zend('uitgerend', { x: o.x, y: o.y, soort: o.soort, kijk: o.kijk, eenheid: u }); }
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
