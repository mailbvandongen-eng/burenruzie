// Beeld van alles wat op het veld staat: kleiplaatjes, met ronde gaten en geblakerde randen waar het vuurwerk insloeg,
// en losse spullen die wegvliegen, uit elkaar spatten en verdwijnen.
import * as THREE from '../lib/three.module.js';
import { MAT, HB, losMat } from './bouw.js';
import { VERSIE } from './versies.js';
import { W } from './wereld.js';

// plaatje per soort (gerenderd in Blender, tools/blender): 'heel' = één plaatje over het hele onderdeel, anders [breedte, hoogte] van een tegel in pixels
const TUIN = ['tuin_0', 'tuin_1', 'tuin_2', 'tuin_3', 'tuin_paal', 'tuin_schep', 'tuin_poort', 'straat_0', 'straat_1', 'straat_2'], GEVEL = [0, 1, 2, 3].flatMap(r => [`gevel_${r}_0`, `gevel_${r}_1`, `gevel_${r}_2`]);
const TEX = Object.fromEntries([...TUIN, ...GEVEL, 'kopdak_0', 'kopdak_1', 'over_dak', 'over_balk', 'over_paal', 'airco', 'kist', 'muurtje_onder', 'muurtje_boven', 'dwars_1_0', 'dwars_1_1', 'beton', 'speel_paal', 'speel_plank'].map(k => [k, 'heel']));
const MEUBELS = ['auto_a', 'auto_w', 'busje', 'zonnepaneel', 'ladder', 'trampoline', 'bbq', 'gasfles', 'tuinset', 'lantaarn', 'boom', 'speelauto', 'glijbaan', 'parkbank', 'waterkanon', 'haag', 'haag_b', 'grasrand', 'grasrand_b'].map(n => 's_' + n);
// wat ligt voor wat: haag en schutting achteraan, dan het spul in de tuin, dan de toestellen
const LAAG = d => /^s_haag/.test(d.tex) ? 9.3 : d.soort === 'tuinhek' ? 9.4 : /^s_grasrand/.test(d.tex) ? 9.5 : /^s_(boom|parkbank|lantaarn)$/.test(d.tex) ? 9.6 : d.tex === 's_schommel' ? 14 : d.soort === 'buiten' ? 15 : 12; // onder de 10 = achter de grond, zodat een bult ervoor ligt
// speeltoestellen die bewegen: twaalf standen van hetzelfde plaatje
const BEWEEGT = { s_schommel: 5, s_draaimolen: 9 };
// kleur van stof en splinters per materiaal
const GRUIS = { baksteen: [0.70, 0.36, 0.27], hout: [0.66, 0.44, 0.24], latten: [0.86, 0.62, 0.34], haag: [0.24, 0.46, 0.27], pannen: [0.28, 0.26, 0.32], beton: [0.8, 0.8, 0.84], los: [0.85, 0.7, 0.55], wagen: [0.25, 0.35, 0.65] };

const laadT = (url) => new Promise(ok => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; ok(t); }, undefined, () => { console.warn('ontbreekt', url); const c = document.createElement('canvas'); c.width = c.height = 2; ok(new THREE.CanvasTexture(c)); }));

const VERT = `attribute vec2 lok; attribute vec3 maat; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat; varying vec2 vWereld;
  void main(){ vUv = uv; vLok = lok; vMaat = maat; vec4 w = modelMatrix * vec4(position, 1.0); vWereld = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = `uniform sampler2D map; uniform sampler2D gaten; uniform float laag; uniform vec2 veld; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat; varying vec2 vWereld;
  float gat(vec2 p){ vec2 g = textureLod(gaten, p / veld, 0.0).rg; return laag > 1.5 ? g.g : g.r; } // rand en roet alleen uitrekenen als er een gat in de buurt is
  void main(){
    vec4 t = texture2D(map, vUv); vec3 kl = t.rgb; if (t.a < 0.05) discard;
    if (vMaat.z > 1.5) { // stuk dat wegvliegt: rafelige rand
      float r0 = min(vMaat.x - abs(vLok.x), vMaat.y - abs(vLok.y)), q = 0.5 + 0.25 * sin(vLok.x * 1.3 + vLok.y * 0.9 + vMaat.x) + 0.2 * sin(vLok.y * 2.1 - vLok.x * 1.1); if (r0 < q * min(3.0, min(vMaat.x, vMaat.y) * 0.5)) discard; kl *= 0.86;
    } else if (laag > 0.5) {
      if (gat(vWereld) > 0.5) discard;
      vec2 buurt = textureLod(gaten, vWereld / veld, 3.5).rg; if ((laag > 1.5 ? buurt.g : buurt.r) > 0.002) { float dicht = 0.0, ver = 0.0; for (int i = 0; i < 8; i++) { float h = float(i) * 0.7854; vec2 v = vec2(cos(h), sin(h)); dicht += gat(vWereld + v * 2.4); ver += gat(vWereld + v * 7.0); } // verkoolde rand, daarachter roet
      kl = mix(kl, kl * vec3(0.52, 0.45, 0.42), min(1.0, ver / 3.5) * 0.75); kl = mix(kl, vec3(0.10, 0.07, 0.07), min(1.0, dicht / 2.6) * 0.9); }
    } else if (vMaat.z > 0.05) kl *= 1.0 - vMaat.z * (0.34 + 0.16 * sin(vLok.x * 0.17 + 1.0) * sin(vLok.y * 0.23 + 0.6)); // geschroeid
    gl_FragColor = vec4(kl, t.a);
    #include <colorspace_fragment>
  }`;

export class HuisBeeld {
  constructor(beeld) { this.b = beeld; this.meshes = new Map(); this.vlucht = []; this.gatData = new Uint8Array(W * HB * 2); this.gatTex = new THREE.DataTexture(this.gatData, W, HB, THREE.RGFormat); this.gatTex.magFilter = THREE.LinearFilter; this.gatTex.minFilter = THREE.LinearMipmapLinearFilter; this.gatTex.generateMipmaps = true; this.vuil = true; }
  gatenVuil() { this.vuil = true; }
  async laad() {
    this.tex = {}; const haal = async (k) => { this.tex[k] = await laadT(`./assets/klei/${k}.webp?v=${VERSIE}`); };
    await Promise.all([...Object.keys(TEX), ...MEUBELS, ...Object.keys(BEWEEGT).flatMap(k => [...Array(12)].map((_, i) => `${k}_${i}`))].map(haal)); this.mat = {};
    for (const k of Object.keys(BEWEEGT)) this.tex[k] = this.tex[k + '_0'];
    for (const k of [...Object.keys(TEX), ...MEUBELS, ...Object.keys(BEWEEGT)]) this.mat[k] = new THREE.ShaderMaterial({ uniforms: { map: { value: this.tex[k] }, gaten: { value: this.gatTex }, laag: { value: 0 }, veld: { value: new THREE.Vector2(W, HB) } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false });
  }
  koppel(spel) { this.wis(); this.spel = spel; this.vuil = true; for (const d of spel.bouw.el) this.materiaalVan(d).uniforms.laag.value = losMat(d.mat) ? 0 : MAT[d.mat].hard ? 2 : 1; }
  wis() { for (const m of this.meshes.values()) { this.b.scene.remove(m); m.geometry.dispose(); } this.meshes.clear(); for (const v of this.vlucht) { this.b.scene.remove(v.m); v.m.geometry.dispose(); } this.vlucht = []; }

  // ---------- onderdelen ----------
  geometrie(d, q) { // vier hoeken van (een stukje van) een onderdeel, met textuurcoördinaten
    const w = q.w, h = q.h, g = new THREE.BufferGeometry(), pos = [], uv = [], lok = [], maat = [];
    const ex0 = -d.w / 2 + q.u0 * d.w, ey0 = -d.h / 2 + q.v0 * d.h, ex1 = -d.w / 2 + q.u1 * d.w, ey1 = -d.h / 2 + q.v1 * d.h; // deel van het onderdeel
    const T = TEX[d.tex], sprite = !T || T === 'heel', om = (u) => d.om && d.soort !== 'vloer' ? 1 - u : u, c = Math.cos(d.a), s = Math.sin(d.a), langs = d.x * c + d.y * s, dwars = -d.x * s + d.y * c;
    for (const [fx, fy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      pos.push((fx - 0.5) * w, (fy - 0.5) * h, 0); lok.push((fx - 0.5) * w, (fy - 0.5) * h); maat.push(w / 2, h / 2, 0);
      const ex = ex0 + (ex1 - ex0) * fx, ey = ey0 + (ey1 - ey0) * fy;
      if (sprite) uv.push(om(q.u0 + (q.u1 - q.u0) * fx), q.v0 + (q.v1 - q.v0) * fy); else uv.push(T[0] ? (langs + ex) / T[0] : om(ex / d.w + 0.5), T[1] ? (dwars + ey) / T[1] : ey / d.h + 0.5);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('lok', new THREE.Float32BufferAttribute(lok, 2)); g.setAttribute('maat', new THREE.Float32BufferAttribute(maat, 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    return g;
  }
  materiaalVan(d) { return this.mat[d.tex] || this.mat.beton; }
  teken(dt) {
    const sp = this.spel; if (!sp) return; this.klok = (this.klok || 0) + dt; // schommels zwaaien harder als het waait; na een klap draait de molen door
    this.vaart = Math.max(1, (this.vaart || 1) - dt * 1.2); for (const [k, v] of Object.entries(BEWEEGT)) { this.stand ||= {}; this.stand[k] = (this.stand[k] || 0) + dt * v * this.vaart * (k === 's_schommel' ? 0.7 + Math.abs(sp.wind || 0) : 1); this.mat[k].uniforms.map.value = this.tex[`${k}_${Math.floor(this.stand[k]) % 12}`]; } const bouw = sp.bouw, gezien = new Set();
    if (this.vuil) { this.vuil = false; const w = bouw.weg, g = this.gatData; for (let i = 0; i < w.length; i++) { g[i * 2] = w[i] & 1 ? 255 : 0; g[i * 2 + 1] = w[i] & 2 ? 255 : 0; } this.gatTex.needsUpdate = true; }
    for (const d of bouw.delen()) {
      let m = this.meshes.get(d.id); gezien.add(d.id);
      if (!m) { m = new THREE.Mesh(this.geometrie(d, { w: d.w, h: d.h, u0: 0, v0: 0, u1: 1, v1: 1 }), this.materiaalVan(d)); m.renderOrder = LAAG(d); m.position.set(d.x, d.y, losMat(d.mat) ? -1 : 1); this.b.scene.add(m); this.meshes.set(d.id, m); m.schade = 0; }
      const s = losMat(d.mat) ? Math.min(1, d.schade / d.sterkte) : 0;
      if (Math.abs(s - m.schade) > 0.02) { const a = m.geometry.getAttribute('maat'); for (let i = 0; i < 4; i++) a.setZ(i, s); a.needsUpdate = true; m.schade = s; }
    }
    for (const [k, m] of this.meshes) if (!gezien.has(k)) { this.b.scene.remove(m); m.geometry.dispose(); this.meshes.delete(k); }
    // wat wegvliegt: draait, valt, krimpt en is binnen twee tellen verdwenen
    this.vlucht = this.vlucht.filter(v => { v.t += dt; if (v.t >= v.duur) { this.b.scene.remove(v.m); v.m.geometry.dispose(); return false; } if (v.t > v.samen && v.uit) { v.vx += v.uit[0]; v.vy += v.uit[1]; v.w += v.uit[2]; v.uit = null; } v.vy -= 640 * dt; v.x += v.vx * dt; v.y += v.vy * dt; v.a += v.w * dt; v.m.position.set(v.x, v.y, 6); v.m.rotation.z = v.a; v.m.scale.setScalar(Math.min(1, (v.duur - v.t) / (v.duur * 0.4))); return true; });
  }
  stuk(d, q, x, y, vx, vy, w, duur, samen = 0, uit = null) {
    if (this.vlucht.length > 140) return; const m = new THREE.Mesh(this.geometrie(d, q), this.materiaalVan(d)), a = m.geometry.getAttribute('maat'); for (let i = 0; i < 4; i++) a.setZ(i, 2); m.renderOrder = 24; m.position.set(x, y, 6); this.b.scene.add(m); this.vlucht.push({ m, x, y, vx, vy, w, a: 0, t: 0, duur, samen, uit });
  }
  gruis(mat, x, y, n, kracht) {
    const [r, g, b] = GRUIS[mat]; for (let i = 0; i < n; i++) { const h = Math.random() * 6.283, v = 40 + Math.random() * kracht, k = 0.7 + Math.random() * 0.5; this.b.gruisD.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 70, zw: 700, maat: 2 + Math.random() * 4, duur: 0.8 + Math.random() * 0.7, draai: (Math.random() - 0.5) * 16, r: r * k, g: g * k, b: b * k }); }
  }
  wolkje(mat, x, y, n) { const [r, g, b] = GRUIS[mat]; for (let i = 0; i < n; i++) this.b.stof.zet({ x: x + (Math.random() - 0.5) * 24, y: y + (Math.random() - 0.5) * 16, vx: (Math.random() - 0.5) * 30, vy: 10 + Math.random() * 20, maat: 10 + Math.random() * 10, groei: 1.6, vervaag: true, duur: 1 + Math.random() * 0.6, r: r * 0.5 + 0.45, g: g * 0.5 + 0.42, b: b * 0.5 + 0.4 }); }
  // een gat: splinters van precies het hout, de steen of het blad dat er zat
  hap({ x, y, r, duw, delen }) {
    this.vuil = true; const tot = delen.reduce((a, q) => a + q.aantal, 0), n = Math.min(26, Math.round(tot / 70));
    for (const { id, aantal } of delen) {
      const d = this.spel.bouw.el[id], k = Math.round(n * aantal / tot); this.gruis(d.mat, x, y, Math.min(10, 2 + k), 150 + r * 3);
      for (let i = 0; i < k; i++) { const plank = d.mat === 'latten' || d.mat === 'hout', w = plank ? 4 + Math.random() * 3 : 7 + Math.random() * 4, h = plank ? 11 + Math.random() * 14 : w * 0.8, u = Math.random() * Math.max(0, 1 - w / d.w), v = Math.random() * Math.max(0, 1 - h / d.h), px = d.x + (Math.random() - 0.5) * d.w, py = Math.max(y - r, Math.min(y + r, d.y + (Math.random() - 0.5) * d.h)), hk = Math.atan2(py - y + 12, px - x), s = (0.35 + Math.random() * 0.65) * (110 + duw * 0.5);
        this.stuk(d, { w, h, u0: u, v0: v, u1: Math.min(1, u + w / d.w), v1: Math.min(1, v + h / d.h) }, px, py, Math.cos(hk) * s, Math.sin(hk) * s + 90, (Math.random() - 0.5) * 22, 0.8 + Math.random() * 0.8); }
    }
    if (r > 14) this.wolkje(this.spel.bouw.el[delen[0].id].mat, x, y, 3);
  }
  // wat nergens meer aan vastzat, komt als splinters naar beneden
  valt({ stukken }) {
    this.vuil = true; const stap = Math.max(1, Math.floor(stukken.length / 24));
    for (let i = 0; i < stukken.length; i += stap) { const { id, x, y } = stukken[i], d = this.spel.bouw.el[id], w = 6, h = d.mat === 'latten' || d.mat === 'hout' ? 15 : 7, u = Math.max(0, Math.min(1 - w / d.w, (x - d.x) / d.w + 0.5)), v = Math.max(0, Math.min(1 - h / d.h, (y - d.y) / d.h + 0.5)); this.stuk(d, { w, h, u0: u, v0: v, u1: u + w / d.w, v1: Math.min(1, v + h / d.h) }, x, y, (Math.random() - 0.5) * 60, Math.random() * 40, (Math.random() - 0.5) * 9, 0.8 + Math.random() * 0.5); }
  }
  // een los ding vliegt in één stuk weg, spat na een kwart tel uiteen en is verdwenen
  breek({ id, x, y, mat, vx, vy }) {
    const d = this.spel.bouw.el[id], nx = d.w > 60 ? 4 : d.w > 25 ? 3 : 2, ny = d.h > 60 ? 3 : 2, w0 = (Math.random() - 0.5) * 3;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const w = d.w / nx, h = d.h / ny, lx = (i + 0.5) * w - d.w / 2, ly = (j + 0.5) * h - d.h / 2; this.stuk(d, { w, h, u0: i / nx, v0: j / ny, u1: (i + 1) / nx, v1: (j + 1) / ny }, x + lx, y + ly, vx, vy, 0, 1.1 + Math.random() * 0.7, 0.16 + Math.random() * 0.08, [lx * 4 + (Math.random() - 0.5) * 120, ly * 3 + Math.random() * 90, w0 + (Math.random() - 0.5) * 16]); }
    if (d.tex === 's_boom') this.gruis('hout', x, y, 30, 220); this.gruis(mat, x, y, 12, 220); this.wolkje(mat, x, y, 4);
  }
}
