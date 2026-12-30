// Beeld van de huizen: onderdelen met echte texturen (ambientCG, CC0) en een donkere cartoonrand, barsten bij schade,
// brokstukken die precies het stukje van het onderdeel laten zien waar ze uit kwamen, kamers met behang waar gaten in komen.
import * as THREE from '../lib/three.module.js';
import { MAT } from './bouw.js';
import { VERSIE } from './versies.js';

// plaatje per soort (gerenderd in Blender, tools/blender): 'heel' = één plaatje over het hele onderdeel, anders [breedte, hoogte] van een tegel in pixels
const TEX = { muur_a: [0, 128], vloer: [200, 0], ...Object.fromEntries(['dak_a', 'schoorsteen_a', 'deur', 'raam', 'trap', 'binnenmuur', 'muurtje_onder', 'muurtje_boven', 'schut_a', 'schut_b', 'schut_c', 'beton', 'speel_paal', 'speel_plank'].map(k => [k, 'heel'])) };
const MEUBELS = ['bank', 'tvmeubel', 'tv', 'koelkast', 'bed', 'bureau', 'scherm', 'boekenkast', 'stoel', 'kerstboom', 'auto_a', 'auto_b', 'trampoline', 'bbq', 'gasfles', 'kruiwagen', 'schotel', 'kliko', 'tuinset', 'lantaarn', 'boom', 'bloembak', 'schuur', 'speelauto', 'glijbaan', 'wipkip', 'klimrek', 'zandbak', 'parkbank', 'hek', 'mebus', 'waterkanon'].map(n => 's_' + n);
// speeltoestellen die bewegen: twaalf standen van hetzelfde plaatje
const BEWEEGT = { s_schommel: 5, s_draaimolen: 9 };
const KAMERS = ['kamer_a0', 'kamer_a1', 'kamer_a2', 'kamer_a3'];
// kleur van stof en brokjes per materiaal
const GRUIS = { baksteen: [0.62, 0.3, 0.22], kalkzandsteen: [0.85, 0.82, 0.76], hout: [0.58, 0.4, 0.24], pannen: [0.72, 0.34, 0.2], glas: [0.8, 0.93, 1], gips: [0.94, 0.92, 0.88], inboedel: [0.85, 0.7, 0.55], wagen: [0.25, 0.35, 0.65], beton: [0.8, 0.8, 0.84] };

const laadT = (url) => new Promise(ok => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; ok(t); }, undefined, () => { console.warn('ontbreekt', url); const c = document.createElement('canvas'); c.width = c.height = 2; ok(new THREE.CanvasTexture(c)); }));

const VERT = `attribute vec2 lok; attribute vec3 maat; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat;
  void main(){ vUv = uv; vLok = lok; vMaat = maat; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FRAG = `uniform sampler2D map; uniform float glas; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat;
  float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  void main(){
    vec4 t = texture2D(map, vUv); vec3 kl = t.rgb; float a = t.a;
    if (glas > 0.5 && a < 0.6) { float glim = smoothstep(0.93, 1.0, sin((vLok.x + vLok.y) * 0.35)) * 0.5; kl = mix(vec3(0.55, 0.78, 0.92), vec3(1.0), glim); a = 0.34 + glim * 0.4; }
    if (a < 0.05) discard;
    bool brok = vMaat.z > 1.5; if (brok) { float z0 = vUv.x * 3.0 + vMaat.x; float r0 = min(vMaat.x - abs(vLok.x), vMaat.y - abs(vLok.y)), q = 0.5 + 0.22 * sin(vLok.x * 1.3 + vLok.y * 0.9 + z0) + 0.18 * sin(vLok.y * 2.1 - vLok.x * 1.1 + z0 * 2.0) + 0.1 * sin((vLok.x + vLok.y) * 4.3); if (r0 < q * min(3.6, min(vMaat.x, vMaat.y) * 0.5)) discard; }
    float s = brok ? 0.3 : vMaat.z;                                                    // schade 0..1: roet en barsten
    if (s > 0.05) { float v = 0.5 + 0.25 * sin(vLok.x * 0.8 + vLok.y * 1.7) + 0.25 * sin(vLok.x * 1.9 - vLok.y * 0.7); float barst = 1.0 - smoothstep(0.0, 0.10, abs(sin(vLok.x * 0.55 + sin(vLok.y * 0.9) * 1.3))); kl = mix(kl, kl * 0.3, barst * step(0.25, s) * 0.8); kl *= 1.0 - s * (0.25 + 0.35 * v); // roet en een barst
      float rand = min(vMaat.x - abs(vLok.x), vMaat.y - abs(vLok.y)); kl *= 0.55 + 0.45 * smoothstep(0.0, 1.6, rand); }
    gl_FragColor = vec4(kl, a);
    #include <colorspace_fragment>
  }`;

export class HuisBeeld {
  constructor(beeld) { this.b = beeld; this.meshes = new Map(); this.kamerMesh = []; }
  async laad() {
    this.tex = {}; const haal = async (k) => { this.tex[k] = await laadT(`./assets/klei/${k}.webp?v=${VERSIE}`); };
    await Promise.all([...Object.keys(TEX), ...MEUBELS, ...KAMERS, ...Object.keys(BEWEEGT).flatMap(k => [...Array(12)].map((_, i) => `${k}_${i}`))].map(haal)); this.mat = {};
    for (const k of Object.keys(TEX)) { if (TEX[k] !== 'heel') this.tex[k].wrapS = this.tex[k].wrapT = THREE.RepeatWrapping; this.mat[k] = new THREE.ShaderMaterial({ uniforms: { map: { value: this.tex[k] }, glas: { value: k === 'raam' ? 1 : 0 } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false }); }
    for (const k of Object.keys(BEWEEGT)) this.tex[k] = this.tex[k + '_0'];
    for (const k of [...MEUBELS, ...Object.keys(BEWEEGT)]) this.mat[k] = new THREE.ShaderMaterial({ uniforms: { map: { value: this.tex[k] }, glas: { value: 0 } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false });
  }
  koppel(spel) {
    this.wis(); this.spel = spel; const bouw = spel.bouw;
    for (const k of bouw.kamers) this.maakKamer(k);
  }
  wis() {
    for (const m of this.meshes.values()) { this.b.scene.remove(m); m.geometry.dispose(); } this.meshes.clear();
    for (const m of this.kamerMesh) { this.b.scene.remove(m); m.geometry.dispose(); m.material.dispose(); } this.kamerMesh = [];
   
  }

  // ---------- kamers (de zijgevel van binnen): behang, tegels of planken, met gaten na een klap ----------
  maakKamer(k) {
    const uni = { map: { value: this.tex[k.beeld === 'zolder' ? 'kamer_zolder' : 'kamer_' + 'a' + k.beeld] }, driehoek: { value: k.vorm === 'driehoek' ? 1 : 0 }, maat: { value: new THREE.Vector2(k.w, k.h) }, gaten: { value: Array.from({ length: 24 }, () => new THREE.Vector3(0, 0, 0)) }, n: { value: 0 } };
    const mat = new THREE.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false,
      vertexShader: `varying vec2 vP; varying vec2 vW; void main(){ vP = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform sampler2D map; uniform float driehoek; uniform vec2 maat; uniform vec3 gaten[24]; uniform float n; varying vec2 vP; varying vec2 vW;
        void main(){
          vec2 f = vP / maat + 0.5;
          if (driehoek > 0.5 && abs(f.x - 0.5) * 2.0 > 1.0 - f.y) discard;
          float rand = 1e3;
          for (int i = 0; i < 24; i++) { if (float(i) >= n) break; vec3 g = gaten[i]; vec2 v = vW - g.xy; float hk = atan(v.y, v.x); float d = length(v) - g.z * (0.9 + 0.07 * sin(hk * 7.0 + g.x) + 0.05 * sin(hk * 13.0 + g.y)); if (d < 0.0) discard; rand = min(rand, d); }
          vec3 kl = texture2D(map, f).rgb;
          kl *= mix(vec3(0.10, 0.07, 0.05), vec3(1.0), smoothstep(0.0, 9.0, rand)); // geschroeide rand rond een gat
          gl_FragColor = vec4(kl, 1.0);
          #include <colorspace_fragment>
        }` });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(k.w, k.h), mat); m.position.set(k.x, k.y, -3); m.renderOrder = 8; m.kamer = k; m.nGaten = -1;
    this.b.scene.add(m); this.kamerMesh.push(m);
  }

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
  materiaalVan(d) { return this.mat[d.tex] || this.mat.binnenmuur; }
  teken(dt) {
    const sp = this.spel; if (!sp) return; this.klok = (this.klok || 0) + dt; // schommels zwaaien harder als het waait; na een klap draait de molen door
    this.vaart = Math.max(1, (this.vaart || 1) - dt * 1.2); for (const [k, v] of Object.entries(BEWEEGT)) { this.stand ||= {}; this.stand[k] = (this.stand[k] || 0) + dt * v * this.vaart * (k === 's_schommel' ? 0.7 + Math.abs(sp.wind || 0) : 1); this.mat[k].uniforms.map.value = this.tex[`${k}_${Math.floor(this.stand[k]) % 12}`]; } const bouw = sp.bouw, gezien = new Set();
    for (const q of bouw.delen()) {
      const d = bouw.el[q.id]; let m = this.meshes.get(q.sleutel);
      if (!m) { m = new THREE.Mesh(this.geometrie(d, q), this.materiaalVan(d)); m.renderOrder = d.soort === 'buiten' ? (d.tex === 's_boom' || d.tex === 's_schommel' ? 14 : 15) : (d.mat === 'inboedel') ? 11 : d.mat === 'glas' ? 13 : 12; this.b.scene.add(m); this.meshes.set(q.sleutel, m); m.schade = -1; }
      m.position.set(q.x, q.y, d.mat === 'inboedel' || d.mat === 'wagen' ? -1 : 1); m.rotation.z = q.a; gezien.add(q.sleutel);
      const s = q.brok ? 2 : Math.min(1, d.schade / MAT[d.mat].sterkte);
      if (Math.abs(s - m.schade) > 0.02) { const a = m.geometry.getAttribute('maat'); for (let i = 0; i < 4; i++) a.setZ(i, s); a.needsUpdate = true; m.schade = s; }
    }
    for (const [k, m] of this.meshes) if (!gezien.has(k)) { this.b.scene.remove(m); m.geometry.dispose(); this.meshes.delete(k); }
    for (const m of this.kamerMesh) {
      const k = m.kamer; m.visible = k.weg < 1; if (k.gaten.length === m.nGaten) continue; m.nGaten = k.gaten.length;
      k.gaten.forEach((g, i) => m.material.uniforms.gaten.value[i].set(g.x, g.y, g.r)); m.material.uniforms.n.value = k.gaten.length;
    }
  }
  kamerWeg({ x, y, w, h }) { // de zijgevel stort in: een stofwolk
    for (let i = 0; i < 14; i++) this.b.stof.zet({ x: x + (Math.random() - 0.5) * w, y: y + (Math.random() - 0.5) * h, vx: (Math.random() - 0.5) * 30, vy: -10 - Math.random() * 20, maat: 14 + Math.random() * 14, groei: 1.4, vervaag: true, duur: 1.6 + Math.random(), r: 0.82, g: 0.78, b: 0.72 });
  }
  breek({ id, x, y, mat }) {
    const el = this.spel?.bouw.el[id];
    if (el?.tex === 's_boom') for (let i = 0; i < 70; i++) { const k = 0.55 + Math.random() * 0.6; this.b.gruisD.zet({ x: x + (Math.random() - 0.5) * 80, y: y + Math.random() * 65, vx: (Math.random() - 0.5) * 120, vy: 20 + Math.random() * 90, zw: 90, wrijving: 1.6, maat: 2.5 + Math.random() * 3.5, duur: 2.2 + Math.random() * 1.6, draai: (Math.random() - 0.5) * 9, r: 0.13 * k, g: 0.30 * k, b: 0.06 * k }); }
    const [r, g, b] = GRUIS[mat] || GRUIS.baksteen, glas = mat === 'glas';
    for (let i = 0; i < (glas ? 18 : 10); i++) { const h = Math.random() * Math.PI * 2, v = 40 + Math.random() * (glas ? 260 : 160); this.b.gruisD.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 60, zw: 760, maat: glas ? 2 + Math.random() * 3 : 2 + Math.random() * 4, duur: 0.9 + Math.random() * 0.7, draai: (Math.random() - 0.5) * 16, r, g, b }); }
    if (!glas) for (let i = 0; i < 4; i++) this.b.stof.zet({ x: x + (Math.random() - 0.5) * 14, y: y + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 30, vy: 10 + Math.random() * 20, maat: 10 + Math.random() * 10, groei: 1.6, vervaag: true, duur: 1.4 + Math.random(), r: r * 0.5 + 0.45, g: g * 0.5 + 0.42, b: b * 0.5 + 0.4 });
  }
}
