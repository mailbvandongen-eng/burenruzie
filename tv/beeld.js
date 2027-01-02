// Het beeld op de tv: figuren, schoten en effecten komen uit src/beeld.js; de wereld, de lucht en het tekenen zelf gaan anders.
import * as THREE from '../lib/three.module.js';
import { Beeld as Oud, KLEUR, KLEUR_CSS, RAND, ruisTextuur, laad } from '../src/beeld.js';
import { W } from '../src/wereld.js';
import { HB } from '../src/bouw.js';
import { Bak } from './bak.js';
import { inkt } from './teken.js';
export { KLEUR, KLEUR_CSS };
const los = (orde, f) => { const o = new THREE.Object3D(); o.renderOrder = orde; o.teken = f; return o; };
export class Beeld extends Oud {
  async laad(voortgang) {
    const T = this.renderer; this.bak = new Bak(T); [this.dag, this.nachtT] = await Promise.all(['lucht_1', 'lucht_2'].map((n) => laad(`./assets/klei/${n}.jpg`))); await super.laad(voortgang);
    for (const k in this.tex) T.plaat(this.tex[k]); T.plaat(this.dag); T.plaat(this.nachtT);
    const gl = T.gl, B = this.bak; B.bodem = T.plaat(this.tex.grond); const r = ruisTextuur(); B.ruis = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, B.ruis); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, r.image.data); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    // de lucht: schemer en nacht over elkaar, schermvullend; daarna de wereld als één plaatje
    this.scene.add(los(-100, (T, c) => { const b = c.right - c.left, h = c.top - c.bottom, v = Math.min(1, (h / b) / (1100 / 2048)), o = 0.3 * (1 - v); for (const [t, a] of [[this.dag, 1], [this.nachtT, this.laat || 0]]) if (a > 0.01) T.rechthoek(T.plaat(t), c.left, c.bottom, c.right, c.top, 0, o, 1, o + v, inkt(1, 1, 1, a)); if (c.bottom < 0) { const e = T.vak.effen; T.rechthoek(T.spul, c.left, c.bottom, c.right, 0, e[0], e[1], e[0], e[1], inkt(0.3, 0.27, 0.4, 1)); } }));
    this.wereldO = los(15, (T, c) => { if (!this.spel) return; const x0 = Math.max(0, c.left), x1 = Math.min(W, c.right), y0 = Math.max(0, c.bottom), y1 = Math.min(HB, c.top); if (x1 > x0 && y1 > y0) T.rechthoek(B.tex, x0, y0, x1, y1, x0 / W, y0 / HB, x1 / W, y1 / HB, 0xffffffff); }); this.scene.add(this.wereldO);
  }
  async laadFiguren(ids) { await super.laadFiguren(ids); for (const k in this.tex) this.renderer.plaat(this.tex[k]); }
  maakRand() { }
  ontkoppel() { const w = this.veldMesh; this.veldMesh = null; for (const f of this.figuren.values()) this.renderer.vergeet(f.label.material.map); super.ontkoppel(); this.veldMesh = w; this.spel = null; }
  vulVeld(m, x0, y0, x1, y1) {
    const d = this.veldData, RW = RAND.map(([dx, dy]) => dy * W + dx); x0 = Math.max(0, x0); x1 = Math.min(W - 1, x1); y0 = Math.max(0, y0); y1 = Math.min(HB - 1, y1); const top = Math.min(HB - 1, y1 + 31);
    for (let x = x0; x <= x1; x++) {
      const randje = x < 3 || x > W - 4; let diep = 0;
      for (let y = top; y >= y0; y--) {
        const i = y * W + x, v = m[i]; diep = v ? (diep < 31 ? diep + 1 : 31) : 0; if (y > y1) continue; let l = 0;
        if (v) { if (randje || y < 3) { for (const [dx, dy] of RAND) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < W && yy >= 0 && !m[yy * W + xx]) l++; } } else for (let k = 0; k < 12; k++) if (!m[i + RW[k]]) l++; }
        const o = i * 4; d[o] = v ? 255 : 0; d[o + 1] = v * 100; d[o + 2] = diep * 8; d[o + 3] = l * 21.25;
      }
    }
    const gl = this.renderer.gl; this.bak.stuur(this.bak.masker, d, gl.RGBA, gl.UNSIGNED_BYTE, x0, y0, x1, y1);
  }
  maakVeld(m, hoogte) {
    this.hoogte = hoogte; this.veldData = this.veldData || new Uint8Array(W * HB * 4); this.vulVeld(m, 0, 0, W - 1, HB - 1); this.veldMesh = null;
    const gl = this.renderer.gl, B = this.bak; B.stuur(B.hoogte, Float32Array.from(hoogte), gl.RED, gl.FLOAT, 0, 0, W - 1, 0);
    // achterwand: waar grond was; ingesloten holtes alleen nodig waar al gaten zijn (bij een bewaard spel)
    const org = new Uint8Array(W * HB); for (let x = 0; x < W; x++) for (let y = 0; y < hoogte[x]; y++) org[y * W + x] = 255; B.stuur(B.org, org, gl.RED, gl.UNSIGNED_BYTE, 0, 0, W - 1, HB - 1);
  }
  warm(s) { this.veldData = this.veldData || new Uint8Array(W * HB * 4); this.vulVeld(s.grond, 300, 60, 430, 210); }
  spoelVeld() { if (!this.vuil || !this.spel) return; const v = this.vuil; this.vuil = null; this.vulVeld(this.spel.grond, v.x0, v.y0, v.x1, v.y1); this.bak.raak(v.x0, v.y0, v.x1, v.y1); this.maakGras(); }
  maakGras() { super.maakGras(); this.grasMesh.vast = true; }
  // vuurwerk in de verte: lichtjes uit het vormpjesplaatje in plaats van losse schijfjes
  stapLucht(dt) {
    const sp = this.spel, laat = Math.min(1, ((sp && sp.beurtNr || 1) - 1) / 14); this.laat = this.laat === undefined ? laat : this.laat + (laat - this.laat) * Math.min(1, dt * 0.6); const L = this.laat; for (const l of this.lagen || []) l.m.material.color.setRGB(0.80 - L * 0.30, 0.70 - L * 0.26, 0.84 - L * 0.20);
    this.verre = this.verre || []; const c = this.camera;
    if (this.verre.length < 4 && Math.random() < dt * (0.25 + L * 1.9)) { const b = c.right - c.left, h = c.top - c.bottom; this.verre.push({ x: c.left + Math.random() * b, y0: 250, y: c.top - h * (0.1 + Math.random() * 0.3), t: 0, k: [[1, 0.63, 0.58], [1, 0.91, 0.62], [0.66, 0.98, 0.76], [0.73, 0.85, 1], [1, 0.73, 0.93]][Math.floor(Math.random() * 5)], r: b * (0.045 + Math.random() * 0.05) }); }
    for (const v of this.verre) v.t += dt; if (this.verre.length && this.verre[0].t > 2.1) this.verre.shift();
    if (!this.verreObj) { this.verreObj = los(-37, (T) => { T.zet(T.spul); const q = T.vak.schijf; for (const v of this.verre) { const k = inkt(v.k[0], v.k[1], v.k[2], 0.95); if (v.t < 0.6) { const f = v.t / 0.6; for (let s = 0; s < 5; s++) T.vierkant(v.x, v.y0 + (v.y - v.y0) * (f - s * 0.03), v.r * 0.03 * (1 - s * 0.15), q, k); continue; } const p = (v.t - 0.6) / 1.5, f = 1 - (1 - p) * (1 - p) * (1 - p); if (p < 0.92) for (let a = 0; a < 26; a++) { const co = Math.cos(a / 26 * 6.283), si = Math.sin(a / 26 * 6.283); for (let s = 0; s < 4; s++) { const w = v.r * f * (1 - s * 0.16 * (1 - p)); T.vierkant(v.x + co * w, v.y + si * w - v.r * 0.25 * p * p, v.r * (s ? 0.014 : 0.03) * (1 - p * 0.8), q, k); } } } }); this.scene.add(this.verreObj); }
  }
  teken(dt) { if (this.spel) this.bak.werkBij(this.huis, performance.now(), this.meteen); this.meteen = false; super.teken(dt); }
  koppel(spel) { super.koppel(spel); this.meteen = true; }
}
