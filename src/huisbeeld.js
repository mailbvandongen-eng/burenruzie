// Beeld van de huizen: onderdelen met echte texturen (ambientCG, CC0) en een donkere cartoonrand, barsten bij schade,
// brokstukken die precies het stukje van het onderdeel laten zien waar ze uit kwamen, kamers met behang waar gaten in komen,
// en "− € 3.200" bij elke klap.
import * as THREE from '../lib/three.module.js';
import { MAT } from './bouw.js';

// textuur per soort: [bestand, pixels per tegel, tint]
const TEX = {
  baksteen_a: ['./assets/beeld/baksteen_a.jpg', 46, 0xffffff], baksteen_b: ['./assets/beeld/baksteen_b.jpg', 46, 0xffffff],
  pannen_a: ['./assets/beeld/pannen_a.jpg', 42, 0xffffff], pannen_b: ['./assets/beeld/pannen_b.jpg', 42, 0xffffff],
  vloer: ['./assets/beeld/vloer.jpg', 70, 0xffffff], stuc: ['./assets/beeld/stuc.jpg', 80, 0xf4efe6],
  deur: ['./assets/beeld/planken.jpg', 40, 0x6f8f5a], planken: ['./assets/beeld/planken.jpg', 50, 0xffffff],
};
const MEUBELS = ['m_loungeSofa', 'm_cabinetTelevision', 'm_televisionModern', 'm_kitchenCabinet', 'm_kitchenStove', 'm_kitchenFridge', 'm_bedDouble', 'm_pottedPlant', 'm_desk', 'm_computerScreen', 'm_bookcaseClosed', 'm_cardboardBoxClosed', 'm_washer', 'm_lampRoundFloor', 'm_chair'];
// kleur van stof en brokjes per materiaal
const GRUIS = { baksteen: [0.62, 0.3, 0.22], kalkzandsteen: [0.85, 0.82, 0.76], hout: [0.58, 0.4, 0.24], pannen: [0.72, 0.34, 0.2], glas: [0.8, 0.93, 1], gips: [0.94, 0.92, 0.88], inboedel: [0.85, 0.7, 0.55] };

const laadT = (url) => new Promise(ok => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; ok(t); }));

const VERT = `attribute vec2 lok; attribute vec3 maat; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat;
  void main(){ vUv = uv; vLok = lok; vMaat = maat; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FRAG = `uniform sampler2D map; uniform vec3 tint; uniform float glas; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat;
  float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  void main(){
    vec3 kl = texture2D(map, vUv).rgb * tint;
    float rand = min(vMaat.x - abs(vLok.x), vMaat.y - abs(vLok.y));
    if (glas > 0.5) { // glas: lichtblauw, doorzichtig, met een schuine glimlijn
      float glim = smoothstep(0.9, 1.0, sin((vLok.x + vLok.y) * 0.35)) * 0.6;
      gl_FragColor = vec4(mix(vec3(0.7, 0.86, 0.95), vec3(1.0), glim), 0.42 + glim * 0.4);
      if (rand < 1.4) gl_FragColor = vec4(0.18, 0.2, 0.24, 1.0);
      #include <colorspace_fragment>
      return;
    }
    kl *= 0.92 + 0.12 * smoothstep(0.0, 3.0, rand);                    // rand iets donkerder: vorm
    float s = vMaat.z;                                                    // schade 0..1: donkerder en barsten
    if (s > 0.05) { vec2 c = floor(vLok / 3.0); float b = step(1.0 - s * 0.35, h(c)) * step(0.5, h(c + 3.1)); kl = mix(kl, kl * 0.35, b); kl *= 1.0 - s * 0.25; }
    kl = mix(kl, vec3(0.16, 0.1, 0.07), 1.0 - smoothstep(0.6, 1.5, rand));  // donkere cartoonrand
    gl_FragColor = vec4(kl, 1.0);
    #include <colorspace_fragment>
  }`;

export class HuisBeeld {
  constructor(beeld) { this.b = beeld; this.meshes = new Map(); this.kamerMesh = []; this.labels = []; }
  async laad() {
    this.tex = {};
    await Promise.all(Object.entries(TEX).map(async ([k, [url]]) => { const t = await laadT(url); t.wrapS = t.wrapT = THREE.RepeatWrapping; this.tex[k] = t; }));
    await Promise.all(MEUBELS.map(async k => { this.tex[k] = await laadT(`./assets/2d/${k}.png`); }));
    this.mat = {};
    for (const k of Object.keys(TEX)) this.mat[k] = new THREE.ShaderMaterial({ uniforms: { map: { value: this.tex[k] }, tint: { value: new THREE.Color(TEX[k][2]) }, glas: { value: 0 } }, vertexShader: VERT, fragmentShader: FRAG });
    this.mat.glas = new THREE.ShaderMaterial({ uniforms: { map: { value: this.tex.stuc }, tint: { value: new THREE.Color(1, 1, 1) }, glas: { value: 1 } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false });
    for (const k of MEUBELS) this.mat[k] = new THREE.MeshBasicMaterial({ map: this.tex[k], transparent: true, alphaTest: 0.3, depthWrite: false });
  }
  koppel(spel) {
    this.wis(); this.spel = spel; const bouw = spel.bouw;
    for (const k of bouw.kamers) this.maakKamer(k);
  }
  wis() {
    for (const m of this.meshes.values()) { this.b.scene.remove(m); m.geometry.dispose(); } this.meshes.clear();
    for (const m of this.kamerMesh) { this.b.scene.remove(m); m.geometry.dispose(); m.material.dispose(); } this.kamerMesh = [];
    for (const l of this.labels) this.b.scene.remove(l.mesh); this.labels = [];
  }

  // ---------- kamers (de zijgevel van binnen): behang, tegels of planken, met gaten na een klap ----------
  maakKamer(k) {
    const patroon = { 0xf3e3c4: 0, 0xdbe8e0: 1, 0xe3dcef: 0, 0xf1dccf: 2, 0xd9c3a5: 3 }[k.kleur] ?? 2;
    const uni = { kleur: { value: new THREE.Color(k.kleur) }, patroon: { value: patroon }, driehoek: { value: k.vorm === 'driehoek' ? 1 : 0 }, maat: { value: new THREE.Vector2(k.w, k.h) },
      gaten: { value: Array.from({ length: 24 }, () => new THREE.Vector3(0, 0, 0)) }, n: { value: 0 }, plank: { value: this.tex.planken }, midden: { value: new THREE.Vector2(k.x, k.y) } };
    const mat = new THREE.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false,
      vertexShader: `varying vec2 vP; varying vec2 vW; void main(){ vP = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform vec3 kleur; uniform float patroon, driehoek; uniform vec2 maat; uniform vec3 gaten[24]; uniform float n; uniform sampler2D plank; varying vec2 vP; varying vec2 vW;
        void main(){
          vec2 f = vP / maat + 0.5;
          if (driehoek > 0.5 && abs(f.x - 0.5) * 2.0 > 1.0 - f.y) discard;
          float rand = 1e3;
          for (int i = 0; i < 24; i++) { if (float(i) >= n) break; vec3 g = gaten[i]; float d = length(vW - g.xy) - g.z; if (d < 0.0) discard; rand = min(rand, d); }
          vec3 kl = kleur;
          if (patroon < 0.5) kl *= mix(1.0, 0.93, step(0.5, fract(vP.x / 9.0)));                                  // behang met strepen
          else if (patroon < 1.5) { vec2 t = fract(vP / 10.0); kl *= 1.0 - 0.18 * (1.0 - step(0.08, t.x) * step(0.08, t.y)); } // tegels
          else if (patroon < 2.5) kl *= 0.97 + 0.03 * sin(vP.y * 0.8);                                             // stuc
          else kl = texture2D(plank, vW / 60.0).rgb * vec3(1.15, 1.08, 1.0) + 0.06;                                   // zolder: lichte planken
          kl *= 0.78 + 0.22 * smoothstep(0.0, maat.y * 0.9, vP.y + maat.y * 0.5);                                  // onder iets donkerder
          if (driehoek < 0.5 && f.y * maat.y < 5.0) kl = vec3(0.45, 0.32, 0.22);                                   // plint
          kl = mix(vec3(0.12, 0.08, 0.05), kl, smoothstep(0.0, 5.0, rand));                                        // geschroeide rand rond een gat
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
    const sprite = d.mat === 'inboedel', T = TEX[d.tex]?.[1] || 50, c = Math.cos(d.a), s = Math.sin(d.a), langs = d.x * c + d.y * s, dwars = -d.x * s + d.y * c;
    for (const [fx, fy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      pos.push((fx - 0.5) * w, (fy - 0.5) * h, 0); lok.push((fx - 0.5) * w, (fy - 0.5) * h); maat.push(w / 2, h / 2, 0);
      const ex = ex0 + (ex1 - ex0) * fx, ey = ey0 + (ey1 - ey0) * fy;
      if (sprite) uv.push(q.u0 + (q.u1 - q.u0) * fx, q.v0 + (q.v1 - q.v0) * fy); else uv.push((langs + ex) / T, (dwars + ey) / T);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('lok', new THREE.Float32BufferAttribute(lok, 2)); g.setAttribute('maat', new THREE.Float32BufferAttribute(maat, 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    return g;
  }
  materiaalVan(d) { return d.mat === 'glas' ? this.mat.glas : this.mat[d.tex] || this.mat.stuc; }
  teken(dt) {
    const sp = this.spel; if (!sp) return; const bouw = sp.bouw, gezien = new Set();
    for (const q of bouw.delen()) {
      const d = bouw.el[q.id]; let m = this.meshes.get(q.sleutel);
      if (!m) { m = new THREE.Mesh(this.geometrie(d, q), this.materiaalVan(d)); m.renderOrder = d.mat === 'inboedel' ? 11 : d.mat === 'glas' ? 13 : 12; this.b.scene.add(m); this.meshes.set(q.sleutel, m); m.schade = -1; }
      m.position.set(q.x, q.y, d.mat === 'inboedel' ? -1 : 1); m.rotation.z = q.a; gezien.add(q.sleutel);
      const s = q.brok ? 0.5 : Math.min(1, d.schade / MAT[d.mat].sterkte);
      if (Math.abs(s - m.schade) > 0.02 && d.mat !== 'inboedel') { const a = m.geometry.getAttribute('maat'); for (let i = 0; i < 4; i++) a.setZ(i, s); a.needsUpdate = true; m.schade = s; }
    }
    for (const [k, m] of this.meshes) if (!gezien.has(k)) { this.b.scene.remove(m); m.geometry.dispose(); this.meshes.delete(k); }
    for (const m of this.kamerMesh) {
      const k = m.kamer; m.visible = k.weg < 1; if (k.gaten.length === m.nGaten) continue; m.nGaten = k.gaten.length;
      k.gaten.forEach((g, i) => m.material.uniforms.gaten.value[i].set(g.x, g.y, g.r)); m.material.uniforms.n.value = k.gaten.length;
    }
    // bedragen die omhoog zweven
    for (let i = this.labels.length - 1; i >= 0; i--) {
      const l = this.labels[i]; l.t += dt; if (l.t > 2) { this.b.scene.remove(l.mesh); l.mesh.material.map.dispose(); this.labels.splice(i, 1); continue; }
      l.mesh.position.y = l.y + 30 + l.t * 22; l.mesh.material.opacity = Math.min(1, (2 - l.t) * 1.6); const sc = 1 + Math.max(0, 0.25 - l.t) * 1.6; l.mesh.scale.set(sc * l.schaal, sc * l.schaal, 1);
    }
  }
  kamerWeg({ x, y, w, h }) { // de zijgevel stort in: een stofwolk
    for (let i = 0; i < 14; i++) this.b.stof.zet({ x: x + (Math.random() - 0.5) * w, y: y + (Math.random() - 0.5) * h, vx: (Math.random() - 0.5) * 30, vy: -10 - Math.random() * 20, maat: 14 + Math.random() * 14, groei: 1.4, vervaag: true, duur: 1.6 + Math.random(), r: 0.82, g: 0.78, b: 0.72 });
  }
  breek({ x, y, mat }) {
    const [r, g, b] = GRUIS[mat] || GRUIS.baksteen, glas = mat === 'glas';
    for (let i = 0; i < (glas ? 18 : 10); i++) { const h = Math.random() * Math.PI * 2, v = 40 + Math.random() * (glas ? 260 : 160); this.b.gruisD.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 60, zw: 760, maat: glas ? 2 + Math.random() * 3 : 2 + Math.random() * 4, duur: 0.9 + Math.random() * 0.7, draai: (Math.random() - 0.5) * 16, r, g, b }); }
    if (!glas) for (let i = 0; i < 4; i++) this.b.stof.zet({ x: x + (Math.random() - 0.5) * 14, y: y + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 30, vy: 10 + Math.random() * 20, maat: 10 + Math.random() * 10, groei: 1.6, vervaag: true, duur: 1.4 + Math.random(), r: r * 0.5 + 0.45, g: g * 0.5 + 0.42, b: b * 0.5 + 0.4 });
  }
  // "− € 3.200": klappen die vlak na elkaar en dichtbij vallen, tellen samen op in één bedrag
  euro(x, y, bedrag) {
    let l = this.labels.find(l => l.t < 0.6 && Math.abs(l.x - x) < 160 && Math.abs(l.y - y) < 160);
    if (!l) { const c = document.createElement('canvas'); c.width = 320; c.height = 80; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(110, 27.5), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); mesh.renderOrder = 62; mesh.position.set(x, y + 30, 14);
      l = { x, y, t: 0, som: 0, mesh, c, schaal: 1 }; this.b.scene.add(mesh); this.labels.push(l); }
    l.som += bedrag; l.t = Math.min(l.t, 0.15); l.schaal = Math.min(1.8, 0.85 + Math.log10(Math.max(10, l.som)) * 0.12);
    const g = l.c.getContext('2d'); g.clearRect(0, 0, 320, 80); g.font = '900 46px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const tekst = '− € ' + l.som.toLocaleString('nl-NL'); g.lineWidth = 9; g.strokeStyle = '#ffffff'; g.lineJoin = 'round'; g.strokeText(tekst, 160, 42); g.fillStyle = '#d42a1f'; g.fillText(tekst, 160, 42);
    l.mesh.material.map.needsUpdate = true;
  }
}
