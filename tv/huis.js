// Huis, schuttingen en losse spullen op de tv: wat stilstaat zit in het geverfde plaatje (bak.js); alleen de schommel, de
// draaimolen en wat wegvliegt zijn losse vlakken.
import * as THREE from '../lib/three.module.js';
import { HuisBeeld as Oud, LAAG, BEWEEGT, TEX, MEUBELS } from '../src/huisbeeld.js';
import { losMat } from '../src/bouw.js';
export class HuisBeeld extends Oud {
  async laad() { await super.laad(); for (const k in this.mat) this.mat[k] = new THREE.MeshBasicMaterial({ map: this.tex[k], transparent: true }); for (const k in this.tex) this.b.renderer.plaat(this.tex[k]); }
  materiaalVan(d) { return this.mat[d.tex] || this.mat.beton; }
  koppel(spel) { this.wis(); this.spel = spel; this.schades = new Map(); this.b.bak.alles(); }
  /** Alles wat vaststaat, van achter naar voren. */
  stil() { return this.spel.bouw.delen().filter((d) => !BEWEEGT[d.tex]).map((d, i) => ({ d, i, laag: LAAG(d), tex: this.tex[d.tex] || this.tex.beton, om: d.om && d.soort !== 'vloer', schade: losMat(d.mat) ? Math.min(1, d.schade / d.sterkte) : 0 })).sort((a, b) => a.laag - b.laag || (losMat(a.d.mat) ? 0 : 1) - (losMat(b.d.mat) ? 0 : 1) || a.i - b.i); }
  raak(d, ruim = 2) { this.b.bak.raak(d.x - d.w / 2 - ruim, d.y - d.h / 2 - ruim, d.x + d.w / 2 + ruim, d.y + d.h / 2 + ruim); }
  gatenVuil() { this.b.bak.alles(); }
  hap(o) { super.hap(o); this.b.bak.raak(o.x - o.r - 9, o.y - o.r - 9, o.x + o.r + 9, o.y + o.r + 9); }
  valt(o) { super.valt(o); for (const id of new Set(o.stukken.map((s) => s.id))) this.raak(this.spel.bouw.el[id]); }
  breek(o) { super.breek(o); this.raak(this.spel.bouw.el[o.id]); }
  stuk(d, q, x, y, vx, vy, w, duur, samen = 0, uit = null) {
    if (this.vlucht.length > 70) return; const m = new THREE.Mesh(this.geometrie(d, q), this.materiaalVan(d)); m.renderOrder = 24; m.position.set(x, y, 6); this.b.scene.add(m); this.vlucht.push({ m, x, y, vx, vy, w, a: 0, t: 0, duur, samen, uit });
  }
  teken(dt) {
    const sp = this.spel; if (!sp) return; this.vaart = Math.max(1, (this.vaart || 1) - dt * 1.2); this.stand = this.stand || {};
    for (const k in BEWEEGT) { this.stand[k] = (this.stand[k] || 0) + dt * BEWEEGT[k] * this.vaart * (k === 's_schommel' ? 0.7 + Math.abs(sp.wind || 0) : 1); this.mat[k].map = this.tex[`${k}_${Math.floor(this.stand[k]) % 12}`]; }
    for (const d of sp.bouw.el) {
      if (!losMat(d.mat)) continue; const s = d.staat === 'vast' ? Math.min(1, d.schade / d.sterkte) : -1, was = this.schades.get(d.id);
      if (BEWEEGT[d.tex]) { let m = this.meshes.get(d.id); if (s < 0) { if (m) { this.b.scene.remove(m); this.meshes.delete(d.id); } continue; } if (!m) { m = new THREE.Mesh(this.geometrie(d, { w: d.w, h: d.h, u0: 0, v0: 0, u1: 1, v1: 1 }), this.materiaalVan(d)); m.renderOrder = 15.5; m.position.set(d.x, d.y, 0); this.b.scene.add(m); this.meshes.set(d.id, m); } if (s !== was) m.material.color.setScalar(1 - s * 0.34); }
      else if (was !== undefined && Math.abs(s - was) > 0.02) this.raak(d); else if (was !== undefined) continue;
      this.schades.set(d.id, s);
    }
    const V = this.vlucht; let n = 0;
    for (let i = 0; i < V.length; i++) { const v = V[i]; v.t += dt; if (v.t >= v.duur) { this.b.scene.remove(v.m); continue; } if (v.t > v.samen && v.uit) { v.vx += v.uit[0]; v.vy += v.uit[1]; v.w += v.uit[2]; v.uit = null; } v.vy -= 640 * dt; v.x += v.vx * dt; v.y += v.vy * dt; v.a += v.w * dt; v.m.position.set(v.x, v.y, 6); v.m.rotation.z = v.a; v.m.scale.setScalar(Math.min(1, (v.duur - v.t) / (v.duur * 0.4))); V[n++] = v; } V.length = n;
  }
}
