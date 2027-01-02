// Stofwolkjes, brokjes en vonken voor de tv: dezelfde beweging als in src/beeld.js, maar zonder matrices.
import * as THREE from '../lib/three.module.js';
import { enc, inkt } from './teken.js';
export class Deeltjes {
  constructor(scene, max, soort, additief, z) {
    this.max = Math.round(max * 0.6); this.d = []; this.add = additief; this.brok = soort === 'brok'; const o = new THREE.Object3D(); o.renderOrder = z; o.position.z = z; o.teken = (T, cam) => this.teken(T, cam); scene.add(o);
  }
  zet(p) { if (this.d.length >= this.max) this.d.shift(); this.d.push({ t: 0, zw: 0, groei: 0, draai: 0, hoek: Math.random() * 6, ...p, R: enc(p.r), G: enc(p.g), B: enc(p.b) }); }
  stap(dt) {
    const D = this.d; let n = 0;
    for (let i = 0; i < D.length; i++) { const p = D[i]; p.t += dt; if (p.t >= p.duur) continue; p.vy -= p.zw * dt; if (p.wrijving) { const w = 1 - p.wrijving * dt; p.vx *= w; p.vy *= w; } p.x += p.vx * dt; p.y += p.vy * dt; p.hoek += p.draai * dt; D[n++] = p; }
    D.length = n;
  }
  teken(T, cam) {
    const D = this.d, q = T.vak[this.brok ? 'brok' : 'stof']; if (!D.length) return; T.zet(T.spul);
    for (let i = 0; i < D.length; i++) {
      const p = D[i], f = p.t / p.duur, s = p.maat * (1 + p.groei * f) * (p.krimp ? 1 - f : 1) * (p.vervaag ? Math.min(1, (1 - f) * 2.5) : 1) / 2; if (p.x + s < cam.left || p.x - s > cam.right || p.y + s < cam.bottom || p.y - s > cam.top) continue;
      const h = p.helder ? Math.pow(1 - f * 0.6, 0.4545) : 1, k = inkt(p.R * h, p.G * h, p.B * h, 1, this.add);
      if (!this.brok) { T.vierkant(p.x, p.y, s, q, k); continue; }
      T.ruim(4, 6); const c = Math.cos(p.hoek) * s, z = Math.sin(p.hoek) * s, n = T.nv; T.punt(p.x - c + z, p.y - z - c, q[0], q[3], k); T.punt(p.x + c + z, p.y + z - c, q[2], q[3], k); T.punt(p.x + c - z, p.y + z + c, q[2], q[1], k); T.punt(p.x - c - z, p.y - z + c, q[0], q[1], k); T.vier(n);
    }
  }
}
