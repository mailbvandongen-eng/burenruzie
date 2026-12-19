// Alles wat je ziet: de wijk in doorsnede, lucht, gezinnen, meubels, kaarten in de lucht, vuur, stof (three.js).
import * as THREE from '../lib/three.module.js';
import { GLTFLoader, SkeletonUtils } from '../lib/three-addons.js';
import { MeshoptDecoder } from '../lib/meshopt_decoder.mjs';
import { W, H, WATER, GROND, M, HUIS, HUIS_X } from './wereld.js';
import { LIJF } from './regels.js';

export const KLEUR = [0x2f6fd6, 0xd23c32];          // Blauw, Rood
export const KLEUR_CSS = ['#2f6fd6', '#d23c32'];
// Twee gezinnen uit Kenney Mini Characters: [vader, moeder, puber, opa/oma]
export const FAMILIE = [
  { vader: 'character-male-d', moeder: 'character-female-d', puber: 'character-female-f', opa: 'character-male-b' },
  { vader: 'character-male-a', moeder: 'character-female-c', puber: 'character-male-f', opa: 'character-female-e' },
];
const KNOKKERS = ['character-worker', 'character-female-b', 'character-female-a'];
const KAART_AANTAL = { afvalheli: 3, pakketdrone: 4, wasmachine: 1 };
const SCHAAL_FIGUUR = 40;                            // Mini Character (0,67 hoog) → ca. 27
const MAT_G = 25;                                    // materiaal → groen kanaal
const RAND = [[2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, 2], [2, -2], [-2, -2], [3, 0], [-3, 0], [0, 3], [0, -3]];

const laadModel = (() => {
  const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder); const cache = {};
  return (naam) => cache[naam] ||= l.loadAsync(`./assets/modellen/${naam}.glb`);
})();
const laadTex = (url) => new Promise(ok => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; ok(t); }));
function rondjeTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,0.75)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

class Deeltjes {
  constructor(scene, max, additief) {
    this.max = max; this.d = [];
    this.mat = new THREE.MeshBasicMaterial({ map: rondjeTex(), transparent: true, depthWrite: false, blending: additief ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), this.mat, max); this.mesh.frustumCulled = false; this.mesh.count = 0;
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    this.mesh.renderOrder = additief ? 6 : 5; scene.add(this.mesh); this.m4 = new THREE.Matrix4(); this.kl = new THREE.Color();
  }
  zet(p) { if (this.d.length >= this.max) this.d.shift(); this.d.push({ t: 0, z: 2, zw: 0, groei: 0, ...p }); }
  stap(dt) {
    for (let i = this.d.length - 1; i >= 0; i--) {
      const p = this.d[i]; p.t += dt; if (p.t >= p.duur) { this.d.splice(i, 1); continue; }
      p.vy -= p.zw * dt; const w = 1 - (p.wrijving || 0) * dt; p.vx *= w; p.vy *= w; p.x += p.vx * dt; p.y += p.vy * dt;
    }
    let n = 0;
    for (const p of this.d) {
      const f = p.t / p.duur, s = p.maat * (1 + p.groei * f) * (p.krimp ? 1 - f : 1) * (p.vervaag ? Math.min(1, (1 - f) * 2.2) : 1);
      this.m4.makeScale(s, s, 1).setPosition(p.x, p.y, p.z); this.mesh.setMatrixAt(n, this.m4);
      this.kl.setRGB(p.r, p.g, p.b); if (p.helder) this.kl.multiplyScalar(1 - f * 0.7); this.mesh.setColorAt(n, this.kl); n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

export class Beeld {
  constructor(houder) {
    this.houder = houder;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace; this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.05;
    this.renderer.setClearColor(0x000000, 0);
    houder.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 10, 6000);
    this.cam = { x: W / 2, y: 260, zicht: 700, doelX: W / 2, doelY: 260, doelZicht: 700, schud: 0 };
    this.klok = 0; this.figuren = new Map(); this.schoten = new Map(); this.losse = []; this.vuurVlakken = []; this.vies = null;
    const zon = new THREE.DirectionalLight(0xfff3dd, 2.3); zon.position.set(-300, 600, 500); this.scene.add(zon);
    this.scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x6a5a3a, 1.4));
    this.stof = new Deeltjes(this.scene, 900, false); this.gloed = new Deeltjes(this.scene, 700, true);
    window.addEventListener('resize', () => this.maat()); this.maat();
  }

  async laad(voortgang = () => {}) {
    const namen = [...new Set([...FAMILIE.flatMap(f => Object.values(f)), ...KNOKKERS, 'vliegtuig', 'vuurwerk', 'heli', 'drone', 'vuilnisbak', 'gasfles', 'stofzuiger', 'walkie', 'wasmachine', 'vuilniszak', 'frikandel-speciaal', 'frying-pan', 'cardboardBoxClosed', 'ambulance', 'garbage-truck', 'sedan', 'suv',
      'loungeSofa', 'kitchenFridge', 'kitchenStove', 'televisionModern', 'cabinetTelevision', 'bedDouble', 'bedSingle', 'bookcaseClosed', 'tableCoffee', 'lampRoundFloor', 'cardboardBoxOpen', 'washer', 'pottedPlant', 'desk', 'computerScreen', 'kitchenCabinet',
      'building-type-a', 'building-type-c', 'building-type-e', 'building-type-g', 'building-type-k', 'building-type-o', 'tree-large', 'tree-small', 'fence-low', 'planter', 'barrel'])];
    let klaar = 0; const tel = (p) => p.then(x => { voortgang(++klaar / (namen.length + 2)); return x; });
    const [mods, aarde, rots] = await Promise.all([Promise.all(namen.map(n => tel(laadModel(n)))), tel(laadTex('./assets/beeld/aarde.jpg')), tel(laadTex('./assets/beeld/rots.jpg'))]);
    this.mod = Object.fromEntries(namen.map((n, i) => [n, mods[i]]));
    this.tex = { aarde, rots };
    this.maakAchtergrond();
    this.maakWater();
  }

  maat() {
    const b = this.houder.clientWidth || window.innerWidth, h = this.houder.clientHeight || window.innerHeight;
    this.renderer.setSize(b, h, false); this.renderer.domElement.style.width = b + 'px'; this.renderer.domElement.style.height = h + 'px';
    this.camera.aspect = b / h; this.camera.updateProjectionMatrix(); this.b = b; this.h = h;
    this.standaardZicht = b < h ? 360 : 620;
  }

  koppel(spel) {
    this.ontkoppel(); this.spel = spel;
    this.maakVeld(spel.m); this.maakWijk(spel);
    for (const e of spel.eenheden) if (!e.dood) this.maakFiguur(e);
    this.werkVurenBij(spel.vuren); this.werkGladBij(spel.gladde);
    this.cam.doelZicht = this.standaardZicht;
  }
  ontkoppel() {
    for (const f of this.figuren.values()) this.scene.remove(f.groep);
    for (const o of this.losse) this.scene.remove(o);
    for (const s of this.schoten.values()) this.scene.remove(s);
    for (const v of this.vuurVlakken) this.scene.remove(v);
    this.figuren.clear(); this.schoten.clear(); this.losse = []; this.vuurVlakken = [];
    if (this.toestellen) { for (const g of this.toestellen.values()) this.scene.remove(g); this.toestellen.clear(); }
    if (this.veldMesh) { this.scene.remove(this.veldMesh, this.schaduwMesh, this.achterMesh); this.veldTex.dispose(); this.achterTex.dispose(); }
    if (this.vies) { this.scene.remove(this.vies); this.vies = null; }
    this.richtlijn && this.scene.remove(this.richtlijn.g); this.richtlijn = null; this.lijnObj && this.scene.remove(this.lijnObj); this.lijnObj = null;
    this.bordjes = []; this.ambulances = [];
  }
  voegToe(o) { this.scene.add(o); this.losse.push(o); return o; }

  // ---------- het veld ----------
  // RGBA: R = vast, G = materiaal × 25, B = diepte onder de lucht erboven (× 8), A = rand naast lucht
  vulVeld(m, x0, y0, x1, y1) {
    const d = this.veldData;
    for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) {
      let diep = 0;
      for (let y = H - 1; y >= Math.max(0, y0); y--) {
        const i = y * W + x, v = m[i];
        diep = v ? Math.min(31, diep + 1) : 0;
        if (y > y1) continue;
        d[i * 4] = v ? 255 : 0; d[i * 4 + 1] = v * MAT_G; d[i * 4 + 2] = diep * 8;
        let lucht = 0;
        if (v) for (const [dx, dy] of RAND) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < W && yy >= 0 && yy < H && !m[yy * W + xx]) lucht++; }
        d[i * 4 + 3] = lucht * 255 / RAND.length;
      }
    }
  }
  maakVeld(m) {
    this.veldData = new Uint8Array(W * H * 4); this.vulVeld(m, 0, 0, W - 1, H - 1);
    const tex = new THREE.DataTexture(this.veldData, W, H, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.needsUpdate = true; this.veldTex = tex;
    // Achterwand: R = er is iets, G = soort (1 aarde, 2 behang beneden, 3 behang boven, 4 zolder, 5 schuur), B = diepte onder het oude maaiveld (× 8)
    const org = new Uint8Array(W * H * 4);
    for (let x = 0; x < W; x++) { let top = 0; for (let y = H - 1; y >= 0; y--) { const v = m[y * W + x]; if (v === M.AARDE || v === M.TEGEL) { top = y; break; } } for (let y = 0; y <= top; y++) { const i = (y * W + x) * 4; org[i] = 255; org[i + 1] = 1; org[i + 2] = Math.min(31, top - y) * 8; } }
    for (const [i, x0] of HUIS_X.entries()) {
      const top = GROND + 2 * HUIS.etage;
      for (let x = x0; x < x0 + HUIS.b; x++) {
        const d = x - x0, dak = Math.round((1 - Math.abs((d - HUIS.b / 2) / (HUIS.b / 2 + 6))) * HUIS.dak) - HUIS.pan;
        for (let y = GROND - 10; y < top + dak; y++) { const j = (y * W + x) * 4; org[j] = 255; org[j + 1] = y < GROND + HUIS.etage ? 2 : y < top ? 3 : 4; org[j + 2] = 0; }
      }
      void i;
    }
    for (const s of this.spel.schuurtjes) for (let x = s.x; x < s.x + s.b; x++) for (let y = s.y; y < s.y + s.h; y++) { const j = (y * W + x) * 4; org[j] = 255; org[j + 1] = 5; }
    const atex = new THREE.DataTexture(org, W, H, THREE.RGBAFormat, THREE.UnsignedByteType); atex.magFilter = atex.minFilter = THREE.LinearFilter; atex.generateMipmaps = false; atex.needsUpdate = true;
    const uni = { origineel: { value: atex }, masker: { value: tex }, aarde: { value: this.tex.aarde }, rots: { value: this.tex.rots }, maat: { value: new THREE.Vector2(W, H) } };
    const vert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
    const frag = `
      uniform sampler2D masker, aarde, rots, origineel; uniform vec2 maat; varying vec2 vUv;
      float m1(vec2 p){ return texture2D(masker, p / maat).r; }
      float ruis(float x){ return fract(sin(x * 12.9898) * 43758.5453); }
      float ruis2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float golf(float x){ float i = floor(x), f = fract(x); return mix(ruis(i), ruis(i + 1.0), f * f * (3.0 - 2.0 * f)); }
      float voeg(vec2 p, float rij, float steen){ float r = floor(p.y / rij); vec2 q = vec2(p.x + mod(r, 2.0) * steen * 0.5, p.y); return max(1.0 - smoothstep(0.0, 1.0, mod(q.y, rij)), 1.0 - smoothstep(0.0, 1.0, mod(q.x, steen))); }
      void main(){
        vec2 p = vUv * maat;
        vec4 inf = texture2D(masker, vUv);
        float v = 0.25 * (m1(p + vec2(0.55, 0.55)) + m1(p + vec2(-0.55, 0.55)) + m1(p + vec2(0.55, -0.55)) + m1(p + vec2(-0.55, -0.55)));
        float a = smoothstep(0.3, 0.6, v); if (a < 0.02) discard;
        int mat = int(texelFetch(masker, ivec2(floor(p)), 0).g * 255.0 / ${MAT_G}.0 + 0.5);
        float diep = inf.b * 31.875, rand = inf.a;
        float diepO = texture2D(origineel, vUv).b * 31.875;
        vec3 kl;
        float alfa = a;
        if (mat == 2) { // baksteen
          float r = floor(p.y / 5.0), s2 = floor((p.x + mod(r, 2.0) * 6.0) / 12.0);
          kl = vec3(0.62, 0.27, 0.18) * (0.85 + 0.25 * ruis2(vec2(s2, r))); kl = mix(kl, vec3(0.86, 0.82, 0.74), voeg(p, 5.0, 12.0) * 0.8);
        } else if (mat == 3) { // kalkzandsteen
          kl = vec3(0.86, 0.84, 0.78) * (0.93 + 0.07 * ruis2(floor(p / vec2(16.0, 8.0)))); kl = mix(kl, vec3(0.7, 0.68, 0.64), voeg(p, 8.0, 16.0) * 0.6);
        } else if (mat == 4) { // hout
          kl = vec3(0.66, 0.46, 0.27) * (0.88 + 0.2 * golf(p.x * 0.15 + floor(p.y / 3.0) * 7.0)); kl *= 1.0 - (1.0 - smoothstep(0.0, 0.7, mod(p.y, 3.0))) * 0.25;
        } else if (mat == 5) { // glas
          kl = vec3(0.72, 0.88, 0.96); float glans = step(0.8, fract((p.x + p.y) * 0.08)); kl = mix(kl, vec3(1.0), glans * 0.5); alfa *= 0.6;
        } else if (mat == 6) { // dakpannen
          float r = floor(p.y / 5.0); kl = vec3(0.74, 0.32, 0.2) * (0.85 + 0.2 * ruis2(vec2(floor((p.x + r * 4.0) / 9.0), r))); kl *= 1.0 - (1.0 - smoothstep(0.0, 1.4, mod(p.y, 5.0))) * 0.35;
        } else if (mat == 7) { // karton
          kl = vec3(0.78, 0.6, 0.4) * (0.95 + 0.08 * golf(p.x * 0.5)); kl = mix(kl, vec3(0.85, 0.78, 0.6), step(abs(mod(p.x, 28.0) - 14.0), 2.0) * 0.6);
        } else if (mat == 8) { // tegels
          kl = vec3(0.62, 0.6, 0.58) * (0.9 + 0.1 * ruis2(floor(p / 8.0))); kl *= 1.0 - (1.0 - smoothstep(0.0, 0.8, mod(p.x, 8.0))) * 0.3;
        } else { // aarde met gras op het oude maaiveld
          vec3 ar = texture2D(aarde, p / 230.0).rgb; ar = mix(vec3(0.47, 0.30, 0.17), ar * vec3(1.15, 0.98, 0.85), 0.6);
          ar *= mix(0.62, 1.0, clamp((p.y - 20.0) / 140.0, 0.0, 1.0));
          float gras = 7.5 + golf(p.x * 0.07) * 3.5 + golf(p.x * 0.45) * 1.2;
          float bijOud = 1.0 - smoothstep(gras + 2.0, gras + 9.0, diepO);
          float gr = (1.0 - smoothstep(gras - 1.2, gras + 0.4, diep)) * bijOud;
          vec3 grasKl = mix(vec3(0.42, 0.66, 0.20), vec3(0.27, 0.48, 0.14), clamp(diep / gras, 0.0, 1.0)) * (0.92 + 0.16 * golf(p.x * 1.3 + p.y * 0.7));
          kl = mix(ar * (1.0 - (1.0 - smoothstep(gras + 4.0, gras + 8.0, diep)) * bijOud * 0.3), grasKl, gr);
          kl *= 1.0 - (1.0 - smoothstep(2.0, 7.0, diep)) * (1.0 - bijOud) * 0.25;
        }
        kl *= 1.0 - rand * 0.5;
        gl_FragColor = vec4(kl, alfa);
        #include <colorspace_fragment>
      }`;
    const geo = new THREE.PlaneGeometry(W, H); geo.translate(W / 2, H / 2, 0);
    this.veldMesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: frag, transparent: true })); this.veldMesh.renderOrder = 1; this.scene.add(this.veldMesh);
    this.schaduwMesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, transparent: true, depthWrite: false,
      fragmentShader: `uniform sampler2D masker; varying vec2 vUv; void main(){ float v = texture2D(masker, vUv).r; gl_FragColor = vec4(0.05,0.08,0.12, smoothstep(0.35,0.55,v) * 0.25); }` }));
    this.schaduwMesh.position.set(6, -5, -12); this.scene.add(this.schaduwMesh);
    // achterwand: aarde donker, kamers met behang, zolder en schuur hout
    const amat = new THREE.ShaderMaterial({ uniforms: { masker: { value: atex }, aarde: { value: this.tex.aarde }, maat: uni.maat }, vertexShader: vert, transparent: true,
      fragmentShader: `uniform sampler2D masker, aarde; uniform vec2 maat; varying vec2 vUv;
        float ruis(float x){ return fract(sin(x * 12.9898) * 43758.5453); }
        void main(){ vec2 p = vUv * maat; vec4 o = texture2D(masker, vUv); float a = smoothstep(0.35, 0.55, o.r); if (a < 0.02) discard;
        int soort = int(texelFetch(masker, ivec2(floor(p)), 0).g * 255.0 + 0.5); vec3 kl;
        if (soort == 2) { kl = vec3(0.93, 0.86, 0.72); kl *= 0.94 + 0.06 * step(0.5, fract(p.x / 14.0)); kl = mix(kl, vec3(0.55, 0.42, 0.3), step(mod(p.y - ${GROND}.0, ${HUIS.etage}.0), 4.0)); }
        else if (soort == 3) { kl = vec3(0.78, 0.86, 0.84); kl *= 0.95 + 0.05 * step(0.5, fract(p.y / 9.0 + floor(p.x / 18.0) * 0.5)); kl = mix(kl, vec3(0.5, 0.4, 0.3), step(mod(p.y - ${GROND}.0, ${HUIS.etage}.0), 4.0)); }
        else if (soort == 4 || soort == 5) { kl = vec3(0.62, 0.48, 0.32) * (0.85 + 0.15 * ruis(floor(p.x / 10.0))); }
        else { vec3 ar = texture2D(aarde, p / 230.0 + 0.37).rgb; ar = mix(vec3(0.47, 0.30, 0.17), ar * vec3(1.15, 0.98, 0.85), 0.6) * 0.42; float d = o.b * 31.875; kl = mix(ar, vec3(0.23, 0.38, 0.12), 1.0 - smoothstep(6.0, 9.0, d)); }
        if (soort >= 2) kl *= 0.78;
        gl_FragColor = vec4(kl, a);
        #include <colorspace_fragment>
      }` });
    this.achterMesh = new THREE.Mesh(geo, amat); this.achterMesh.position.z = -30; this.achterTex = atex; this.scene.add(this.achterMesh);
  }
  werkVeldBij(m, vak) {
    // verzamelen en één keer per beeld bijwerken
    const v = this.vuil; const n = { x0: Math.floor(vak.x0) - 3, y0: Math.floor(vak.y0) - 34, x1: Math.ceil(vak.x1) + 3, y1: Math.ceil(vak.y1) + 3 };
    this.vuil = v ? { x0: Math.min(v.x0, n.x0), y0: Math.min(v.y0, n.y0), x1: Math.max(v.x1, n.x1), y1: Math.max(v.y1, n.y1) } : n;
  }
  spoelVeld() {
    if (!this.vuil || !this.spel) return;
    const v = this.vuil; this.vuil = null;
    this.vulVeld(this.spel.m, v.x0, v.y0, v.x1, v.y1); this.veldTex.needsUpdate = true;
    for (const d of this.losse) if (d.userData.grond && !d.userData.valt) { const g = d.userData.grond; if (!this.spel.m[Math.round(g.y - 2) * W + Math.round(g.x)]) d.userData.valt = 0.001; }
  }

  // ---------- de wijk eromheen ----------
  maakAchtergrond() {
    // een rij huizen en bomen achter de tuinen (Kenney City Kit Suburban)
    const huizen = ['building-type-a', 'building-type-c', 'building-type-e', 'building-type-g', 'building-type-k', 'building-type-o'];
    const rij = new THREE.Group();
    for (let i = 0; i < 22; i++) {
      const naam = huizen[(i * 5) % huizen.length], o = this.mod[naam].scene.clone();
      o.scale.setScalar(70); o.position.set(-500 + i * 150, GROND - 6, -420); o.rotation.y = Math.PI; rij.add(o);
      if (i % 2) { const b = this.mod[i % 4 ? 'tree-large' : 'tree-small'].scene.clone(); b.scale.setScalar(60); b.position.set(-430 + i * 150, GROND - 6, -330); rij.add(b); }
    }
    rij.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(0xb8c9dc), 0.35); } });
    this.scene.add(rij);
    // grasland tot aan de huizen
    const gras = new THREE.Mesh(new THREE.PlaneGeometry(W * 4, 520), new THREE.MeshBasicMaterial({ color: 0x8fb36e })); gras.rotation.x = -Math.PI / 2; gras.position.set(W / 2, GROND - 8, -200); this.scene.add(gras);
    // de overkant van de sloot: een groene slootkant die naar beneden donkerder wordt
    const kant = new THREE.PlaneGeometry(W * 4, 700, 1, 8); const kl = [];
    for (let i = 0; i < kant.attributes.position.count; i++) { const t = (kant.attributes.position.getY(i) + 350) / 700; const c = new THREE.Color(0x3c4a2a).lerp(new THREE.Color(0x7ea15c), Math.pow(t, 1.5)); kl.push(c.r, c.g, c.b); }
    kant.setAttribute('color', new THREE.Float32BufferAttribute(kl, 3));
    const slootkant = new THREE.Mesh(kant, new THREE.MeshBasicMaterial({ vertexColors: true })); slootkant.position.set(W / 2, GROND - 8 - 350, -70); this.scene.add(slootkant);
  }
  maakWater() {
    const geo = new THREE.PlaneGeometry(W * 5, 600, 300, 1); geo.translate(W / 2, -300 + WATER, 0);
    this.waterUni = { tijd: { value: 0 } };
    const mat = new THREE.ShaderMaterial({ uniforms: this.waterUni, transparent: true, depthWrite: false,
      vertexShader: `uniform float tijd; varying vec2 vP; void main(){ vec3 p = position; if (p.y > ${WATER - 1}.0) p.y += sin(p.x * 0.035 + tijd * 1.6) * 2.0 + sin(p.x * 0.11 - tijd * 2.3) * 0.8; vP = p.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
      fragmentShader: `varying vec2 vP; void main(){ float d = clamp((${WATER}.0 - vP.y) / 140.0, 0.0, 1.0); vec3 kl = mix(vec3(0.36,0.52,0.38), vec3(0.12,0.24,0.2), d); float schuim = smoothstep(4.0, 0.0, ${WATER}.0 - vP.y + 2.0); kl = mix(kl, vec3(0.8,0.9,0.8), schuim * 0.6); gl_FragColor = vec4(kl, mix(0.85, 0.97, d));
#include <colorspace_fragment>
}` });
    this.water = new THREE.Mesh(geo, mat); this.water.position.z = 14; this.water.renderOrder = 7; this.scene.add(this.water);
  }
  maakWijk(spel) {
    // meubels in de kamers (Kenney Furniture Kit), in spiegelbeeld bij Rood
    const MEUBELS = [['loungeSofa', 22, 0, 26], ['cabinetTelevision', 70, 0, 22], ['televisionModern', 74, 9, 18], ['lampRoundFloor', 92, 0, 24], ['kitchenFridge', 210, 0, 24], ['kitchenCabinet', 186, 0, 22],
      ['bedDouble', 30, 1, 30], ['bookcaseClosed', 96, 1, 26], ['desk', 196, 1, 22], ['computerScreen', 200, 1, 16, 15], ['cardboardBoxOpen', 40, 2, 16], ['washer', 210, 2, 20], ['pottedPlant', 120, 2, 14]];
    spel.huizen.forEach((h, t) => {
      for (const [naam, d, etage, sc, dy = 0] of MEUBELS) {
        const x = h.spiegel ? h.x0 + HUIS.b - d : h.x0 + d, y = GROND + etage * HUIS.etage + dy;
        const o = this.mod[naam].scene.clone(); o.scale.setScalar(sc); o.position.set(x, y, -18); o.rotation.y = h.spiegel ? -0.4 : 0.4;
        o.userData.grond = { x, y: y - dy }; this.voegToe(o);
      }
      // naambordje in de teamkleur naast de voordeur
      const bd = h.bordje, g = new THREE.Group();
      const plaat = new THREE.Mesh(new THREE.BoxGeometry(14, 9, 2), new THREE.MeshStandardMaterial({ color: KLEUR[t], roughness: 0.5 }));
      const rand = new THREE.Mesh(new THREE.BoxGeometry(16, 11, 1.5), new THREE.MeshStandardMaterial({ color: 0xf4f0e6 })); rand.position.z = -0.6;
      g.add(rand, plaat); g.position.set(bd.x + (h.spiegel ? 4 : -4), bd.beeldY, 4); g.userData = { bordje: t, basisY: bd.beeldY };
      this.voegToe(g); this.bordjes[t] = g;
      // auto op de oprit aan de straat
      const auto = this.mod[t ? 'suv' : 'sedan'].scene.clone(); auto.scale.setScalar(20); auto.rotation.y = Math.PI / 2; auto.position.set(h.spiegel ? h.x0 + HUIS.b + 45 : h.x0 - 45, GROND, -40); auto.userData.grond = { x: auto.position.x, y: GROND }; this.voegToe(auto);
    });
    for (const s of spel.schuurtjes) { const o = this.mod.barrel.scene.clone(); o.scale.setScalar(12); o.position.set(s.x + s.b / 2, s.y, -14); o.userData.grond = { x: s.x + s.b / 2, y: s.y }; this.voegToe(o); }
    // plantenbakken in de tuin
    for (const x of [500, 690, W - 500, W - 690]) { const o = this.mod.planter.scene.clone(); o.scale.setScalar(22); const y = spel.m ? this.grondOp(x) : GROND; o.position.set(x, y, -24); o.userData.grond = { x, y }; this.voegToe(o); }
  }
  grondOp(x) { for (let y = H - 1; y > 0; y--) if (this.spel.m[y * W + Math.round(x)]) return y + 1; return 0; }

  // ---------- figuren ----------
  maakFiguur(e) {
    if (e.team === -2) { // robotstofzuiger
      const o = this.mod.stofzuiger.scene.clone(); o.scale.setScalar(0.75); const groep = new THREE.Group(); groep.add(o); groep.position.set(e.x, e.y, 2); this.scene.add(groep);
      const f = { e, groep, model: o, mixer: new THREE.AnimationMixer(o), balk: new THREE.Group(), acties: {}, clips: {} }; this.figuren.set(e.id, f); return f;
    }
    const naam = e.team >= 0 ? FAMILIE[e.team][e.soort] : KNOKKERS[(e.id) % KNOKKERS.length];
    const bron = this.mod[naam];
    const model = SkeletonUtils.clone(bron.scene);
    model.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
    model.scale.setScalar(SCHAAL_FIGUUR * (e.soort === 'puber' ? 0.92 : 1));
    const groep = new THREE.Group(); groep.add(model);
    const mixer = new THREE.AnimationMixer(model);
    const balk = new THREE.Group();
    if (e.team >= 0) {
      const bg = new THREE.Mesh(new THREE.PlaneGeometry(24, 4.2), new THREE.MeshBasicMaterial({ color: 0x1b1b1b, transparent: true, opacity: 0.75, depthTest: false }));
      const vg = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 2.8), new THREE.MeshBasicMaterial({ color: KLEUR[e.team], depthTest: false, transparent: true }));
      vg.geometry.translate(11.2, 0, 0); vg.position.set(-11.2, 0, 0.1); balk.add(bg, vg); balk.userData.vg = vg; bg.renderOrder = 9; vg.renderOrder = 10;
      // ring in de teamkleur onder de voeten
      const ring = new THREE.Mesh(new THREE.RingGeometry(7, 9.5, 24), new THREE.MeshBasicMaterial({ color: KLEUR[e.team], transparent: true, opacity: 0.8, depthTest: false })); ring.rotation.x = -Math.PI / 2 + 0.25; ring.position.y = 0.5; ring.renderOrder = 8; groep.add(ring);
    }
    balk.position.set(0, LIJF + 12, 6); groep.add(balk);
    groep.position.set(e.x, e.y, 0); this.scene.add(groep);
    const f = { e, groep, model, mixer, balk, acties: {}, huidig: null, clips: Object.fromEntries(bron.animations.map(a => [a.name, a])) };
    this.figuren.set(e.id, f); this.speel(f, 'idle');
    return f;
  }
  speel(f, naam, { eenmaal = false, terug = 'idle', snel = 1, vervaag = 0.15 } = {}) {
    const clip = f.clips[naam]; if (!clip) return;
    let a = f.acties[naam]; if (!a) a = f.acties[naam] = f.mixer.clipAction(clip);
    if (f.huidig === a && !eenmaal) return;
    a.reset(); a.timeScale = snel; a.setLoop(eenmaal ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = eenmaal;
    if (f.huidig && f.huidig !== a) a.crossFadeFrom(f.huidig, vervaag, false);
    a.play(); f.huidig = a; f.eenmaal = eenmaal ? { naam, terug, tot: clip.duration / snel } : null;
  }
  verwijderFiguur(id) { const f = this.figuren.get(id); if (f) { this.scene.remove(f.groep); this.figuren.delete(id); } }
  // Na terugspoelen voor de herhaling: figuren weer zoals ze waren
  herstelFiguren() {
    for (const [id, f] of this.figuren) if (!this.spel.eenheden.includes(f.e)) this.verwijderFiguur(id);
    for (const e of this.spel.eenheden) { if (e.dood) continue; let f = this.figuren.get(e.id); if (!f) f = this.maakFiguur(e); f.e = e; f.groep.position.set(e.x, e.y, 0); f.groep.visible = true; f.doodGezet = false; f.eenmaal = null; f.huidig = null; this.speel(f, 'idle'); }
    this.werkVeldBij(this.spel.m, { x0: 0, y0: 0, x1: W - 1, y1: H - 1 }); this.spoelVeld();
    this.werkVurenBij(this.spel.vuren); this.werkGladBij(this.spel.gladde);
  }

  // ---------- effecten ----------
  ontploffing({ x, y, wapen, straal }) {
    const groot = straal > 25, aantal = Math.min(70, 10 + straal * 1.2);
    for (let i = 0; i < aantal; i++) {
      const h = Math.random() * Math.PI * 2, v = (0.4 + Math.random()) * straal * 6, kies = Math.random();
      const [r, g, b] = kies < 0.3 ? [0.62, 0.3, 0.2] : kies < 0.5 ? [0.86, 0.84, 0.78] : [0.36, 0.24, 0.13];
      this.stof.zet({ x, y, vx: Math.cos(h) * v, vy: Math.abs(Math.sin(h)) * v + 60, zw: 700, maat: 2 + Math.random() * (groot ? 5 : 3), duur: 0.9 + Math.random() * 0.6, r, g, b, z: 4 });
    }
    for (let i = 0; i < (groot ? 14 : 6); i++) {
      const h = Math.random() * Math.PI * 2, v = Math.random() * straal * 1.6;
      this.stof.zet({ x: x + Math.cos(h) * straal * 0.3, y: y + Math.sin(h) * straal * 0.3, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 25, wrijving: 1.5, maat: straal * (0.45 + Math.random() * 0.4), groei: 1.3, vervaag: true, duur: 1.4 + Math.random(), r: 0.75, g: 0.7, b: 0.64, z: 6 });
    }
    if (wapen === 'gasfles' || wapen === 'vuurwerk' || wapen === 'pakket' || wapen === 'stofzuiger') {
      const vuurwerk = wapen === 'vuurwerk';
      for (let i = 0; i < 28; i++) {
        const h = Math.random() * Math.PI * 2, v = Math.random() * straal * (vuurwerk ? 6 : 3);
        const kl = vuurwerk ? [[1, 0.3, 0.5], [0.4, 0.8, 1], [1, 0.9, 0.3], [0.5, 1, 0.4]][i % 4] : [1, 0.55, 0.15];
        this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 30, zw: vuurwerk ? 120 : 0, wrijving: vuurwerk ? 1.2 : 2.5, maat: vuurwerk ? 4 : straal * (0.3 + Math.random() * 0.4), krimp: true, duur: 0.5 + Math.random() * (vuurwerk ? 0.9 : 0.5), helder: true, r: kl[0], g: kl[1], b: kl[2], z: 8 });
      }
    } else this.gloed.zet({ x, y, vx: 0, vy: 0, maat: straal * 2.2, krimp: true, duur: 0.22, r: 1, g: 0.85, b: 0.6, z: 9 });
    this.cam.schud = Math.max(this.cam.schud, Math.min(12, straal * 0.25));
  }
  spetter({ x, y }) { for (let i = 0; i < 6; i++) this.gloed.zet({ x, y, vx: (Math.random() - 0.5) * 80, vy: Math.random() * 90, zw: 300, maat: 3 + Math.random() * 3, krimp: true, duur: 0.5, helder: true, r: 1, g: 0.5, b: 0.1, z: 8 }); }
  gruis({ x, y, n }) { for (let i = 0; i < Math.min(30, n); i++) this.stof.zet({ x: x + (Math.random() - 0.5) * 10, y, vx: (Math.random() - 0.5) * 80, vy: Math.random() * 60, zw: 700, maat: 2 + Math.random() * 2, duur: 0.9, r: 0.6, g: 0.4, b: 0.3, z: 4 }); }
  dreun({ x, y, n }) {
    const s = Math.min(1, n / 2000);
    for (let i = 0; i < 10 + s * 30; i++) this.stof.zet({ x: x + (Math.random() - 0.5) * 120 * (0.4 + s), y: y + Math.random() * 10, vx: (Math.random() - 0.5) * 120, vy: Math.random() * 40, wrijving: 1.6, maat: 10 + Math.random() * 18 * (0.5 + s), groei: 1.5, vervaag: true, duur: 1.5 + Math.random(), r: 0.78, g: 0.74, b: 0.68, z: 7 });
    this.cam.schud = Math.max(this.cam.schud, 4 + s * 10);
  }
  plons({ x, groot }) {
    for (let i = 0; i < (groot ? 40 : 16); i++) {
      const v = 120 + Math.random() * (groot ? 340 : 200), h = Math.PI / 2 + (Math.random() - 0.5) * 1.1;
      this.stof.zet({ x: x + (Math.random() - 0.5) * 10, y: this.spel?.water ?? WATER, vx: Math.cos(h) * v, vy: Math.sin(h) * v, zw: 650, maat: 3 + Math.random() * 4, duur: 0.9 + Math.random() * 0.4, r: 0.8, g: 0.92, b: 0.85, z: 16 });
    }
  }
  werkVurenBij(vuren) {
    for (const v of this.vuurVlakken) this.scene.remove(v); this.vuurVlakken = [];
    this.vuren = vuren.map(v => ({ ...v }));
  }
  werkGladBij(gladde) {
    if (this.vies) this.scene.remove(this.vies); this.vies = new THREE.Group();
    for (const g of gladde) { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0x6b4a1e, transparent: true, opacity: 0.55, depthWrite: false })); m.scale.set(g.r, 4, 1); m.position.set(g.x, g.y + 1, 8); this.vies.add(m); }
    this.scene.add(this.vies);
  }

  maakSchot(s) {
    let o;
    const MOD = { frikandel: ['frikandel-speciaal', 40], vuurwerk: ['vuurwerk', 26], gasfles: ['gasfles', 50], vuilnisbak: ['vuilnisbak', 10], pakket: ['cardboardBoxClosed', 40], machine: ['wasmachine', 16] }[s.wapen];
    if (s.wapen === 'klodder') o = new THREE.Mesh(new THREE.SphereGeometry(2.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffa030 }));
    else { o = this.mod[MOD[0]].scene.clone(); o.scale.setScalar(MOD[1]); if (s.wapen === 'vuurwerk') o.rotation.z = -Math.PI / 2; }
    const g = new THREE.Group(); g.add(o); g.userData.binnen = o; g.position.set(s.x, s.y, 4); this.scene.add(g); this.schoten.set(s, g);
    return g;
  }
  maakToestel(v) {
    const [naam, sc] = { vliegtuig: ['vliegtuig', 26], heli: ['heli', 3], drone: ['drone', 55] }[v.toestel];
    const o = this.mod[naam].scene.clone(); o.scale.setScalar(sc);
    const g = new THREE.Group(); g.add(o); g.userData.toestel = v.toestel; this.scene.add(g); return g;
  }
  walkie(e) {
    const o = this.mod.walkie.scene.clone(); o.scale.setScalar(0.7); o.position.set(e.x + e.kijk * 7, e.y + 15, 8); o.rotation.z = -e.kijk * 0.3;
    this.scene.add(o); this.walkieObj = { o, t: 1.8 };
    for (let i = 0; i < 6; i++) this.gloed.zet({ x: e.x + e.kijk * 8, y: e.y + 26, vx: e.kijk * (20 + Math.random() * 30), vy: 20 + Math.random() * 20, maat: 2, krimp: true, duur: 0.6, helder: true, r: 0.7, g: 1, b: 0.7, z: 9 });
  }
  glas({ x, y }) { for (let i = 0; i < 14; i++) this.gloed.zet({ x, y, vx: (Math.random() - 0.5) * 160, vy: Math.random() * 120, zw: 500, maat: 2 + Math.random() * 2, krimp: true, duur: 0.8, r: 0.75, g: 0.9, b: 1, z: 9 }); }
  werkWolkenBij(w) { this.wolken = w.map(x => ({ ...x })); }
  ambulance(x, kant) {
    const o = this.mod.ambulance.scene.clone(); o.scale.setScalar(19); o.rotation.y = kant > 0 ? -Math.PI / 2 : Math.PI / 2;
    const g = new THREE.Group(); g.add(o); g.position.set(kant > 0 ? W + 120 : -120, GROND, 20); this.scene.add(g);
    this.ambulances.push({ g, doel: x, kant, t: 0 });
  }

  // Mikken: spanband, pijl, vizier en het begin van de baan
  toonRichten(e, hoek, kracht, punten, vinger = null) {
    if (!this.richtlijn) {
      const g = new THREE.Group(), mat = (kl, op = 1) => new THREE.MeshBasicMaterial({ color: kl, transparent: true, opacity: op, depthTest: false });
      const pijl = new THREE.Mesh(new THREE.PlaneGeometry(1, 3.4), mat(0xffffff, 0.95)); pijl.geometry.translate(0.5, 0, 0);
      const punt = new THREE.Mesh(new THREE.CircleGeometry(5, 3), mat(0xffffff));
      const band = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.2), mat(0x3a2a1a, 0.85)); band.geometry.translate(0.5, 0, 0);
      const vizier = new THREE.Group(); vizier.add(new THREE.Mesh(new THREE.RingGeometry(7, 8.6, 32), mat(0xffffff)));
      for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), mat(0xffffff)); const h = i * Math.PI / 2; st.position.set(Math.cos(h) * 11, Math.sin(h) * 11, 0); st.rotation.z = h; vizier.add(st); }
      const stip = new THREE.InstancedMesh(new THREE.CircleGeometry(1.6, 10), mat(0xffffff, 0.8), 60); stip.frustumCulled = false;
      g.add(band, pijl, punt, vizier, stip); g.traverse(o => o.renderOrder = 11);
      this.richtlijn = { g, pijl, punt, band, vizier, stip }; this.scene.add(g);
    }
    const r = this.richtlijn; r.g.visible = true;
    const x0 = e.x, y0 = e.y + 18, lengte = 20 + kracht * 60, kl = new THREE.Color().setHSL(0.16 - Math.min(1, kracht) * 0.16, 0.95, 0.55);
    r.pijl.material.color.copy(kl); r.punt.material.color.copy(kl); r.vizier.children.forEach(c => c.material.color.copy(kl));
    r.pijl.scale.set(lengte, 1 + kracht * 1.2, 1); r.pijl.position.set(x0, y0, 12); r.pijl.rotation.z = hoek;
    r.punt.position.set(x0 + Math.cos(hoek) * lengte, y0 + Math.sin(hoek) * lengte, 12); r.punt.rotation.z = hoek;
    r.vizier.position.set(x0 + Math.cos(hoek) * 95, y0 + Math.sin(hoek) * 95, 12);
    if (vinger) { const dx = vinger.x - x0, dy = vinger.y - y0; r.band.visible = true; r.band.scale.set(Math.hypot(dx, dy), 1, 1); r.band.position.set(x0, y0, 11); r.band.rotation.z = Math.atan2(dy, dx); } else r.band.visible = false;
    const m4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < punten.length / 2 && n < 60; i += 3) { m4.makeTranslation(punten[i * 2], punten[i * 2 + 1], 12); r.stip.setMatrixAt(n++, m4); }
    r.stip.count = n; r.stip.instanceMatrix.needsUpdate = true;
  }
  verbergRichten() { if (this.richtlijn) this.richtlijn.g.visible = false; if (this.doelObj) this.doelObj.g.visible = false; }
  // Vizier op het aangewezen punt: groen = kan, rood = te ver. Met stippellijn van de worp of van boven naar beneden.
  toonDoel(e, x, y, geldig, punten = [], bereik = 0, lucht = false) {
    if (!this.doelObj) {
      const g = new THREE.Group(), mat = (op = 1) => new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: op, depthTest: false });
      const vizier = new THREE.Group(); vizier.add(new THREE.Mesh(new THREE.RingGeometry(9, 11, 32), mat()));
      for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(7, 2), mat()); const h = i * Math.PI / 2; st.position.set(Math.cos(h) * 14, Math.sin(h) * 14, 0); st.rotation.z = h; vizier.add(st); }
      const stip = new THREE.InstancedMesh(new THREE.CircleGeometry(1.7, 10), mat(0.85), 90); stip.frustumCulled = false;
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.96, 1, 64), mat(0.5));
      g.add(vizier, stip, ring); g.traverse(o => o.renderOrder = 12); this.scene.add(g); this.doelObj = { g, vizier, stip, ring };
    }
    const d = this.doelObj; d.g.visible = true; const kl = geldig ? 0x7dff7a : 0xff6b5a;
    d.vizier.position.set(x, y, 13); d.vizier.rotation.z = this.klok * 1.5; d.vizier.children.forEach(c => c.material.color.set(kl));
    d.ring.visible = bereik > 0; if (bereik) { d.ring.scale.setScalar(bereik); d.ring.position.set(e.x, e.y + 14, 12); }
    const m4 = new THREE.Matrix4(); let n = 0;
    if (lucht) for (let k = 0; k < 14; k++) { m4.makeTranslation(x, y + 30 + k * 16, 13); d.stip.setMatrixAt(n++, m4); }
    else for (let i = 0; i < punten.length / 2 && n < 90; i += 3) { m4.makeTranslation(punten[i * 2], punten[i * 2 + 1], 13); d.stip.setMatrixAt(n++, m4); }
    d.stip.count = n; d.stip.instanceMatrix.needsUpdate = true; d.stip.material.color.set(kl);
  }
  // Lijn voor het vliegtuigje (stippels)
  toonLijn(x1, y1, x2, y2, kleur = 0xffffff) {
    if (!this.lijnObj) { this.lijnObj = new THREE.InstancedMesh(new THREE.CircleGeometry(2, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthTest: false }), 80); this.lijnObj.frustumCulled = false; this.lijnObj.renderOrder = 11; this.scene.add(this.lijnObj); }
    const l = Math.hypot(x2 - x1, y2 - y1), n = Math.min(80, Math.max(2, Math.round(l / 10))), m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const t = i / (n - 1); m4.makeTranslation(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 12); this.lijnObj.setMatrixAt(i, m4); }
    this.lijnObj.count = n; this.lijnObj.instanceMatrix.needsUpdate = true; this.lijnObj.material.color.set(kleur); this.lijnObj.visible = true;
  }
  verbergLijn() { if (this.lijnObj) this.lijnObj.visible = false; }

  // ---------- elk beeld ----------
  teken(dt) {
    this.klok += dt; const sp = this.spel;
    this.spoelVeld();
    if (sp) {
      for (const [id, f] of this.figuren) {
        const e = f.e; f.mixer.update(dt);
        f.groep.position.x += (e.x - f.groep.position.x) * Math.min(1, dt * 30);
        f.groep.position.y += (e.y - f.groep.position.y) * Math.min(1, dt * 30);
        if (e.team === -2) { f.groep.position.x = e.x; f.groep.position.y = e.y; f.model.rotation.y = this.klok * 0.8; if (e.dood) f.groep.visible = false; if (Math.random() < 0.3) this.gloed.zet({ x: e.x, y: e.y + 6, vx: 0, vy: 0, maat: 3, krimp: true, duur: 0.2, helder: true, r: 1, g: 0.3, b: 0.2, z: 6 }); continue; }
        const doelRot = e.kijk * 1.2; f.model.rotation.y += (doelRot - f.model.rotation.y) * Math.min(1, dt * 10);
        if (f.balk.userData.vg) f.balk.userData.vg.scale.x = Math.max(0.001, e.hp / e.max); f.balk.visible = !e.dood;
        if (f.eenmaal) { f.eenmaal.tot -= dt; if (f.eenmaal.tot <= 0 && !e.dood) { const t = f.eenmaal.terug; f.eenmaal = null; this.speel(f, t); } }
        if (e.dood) {
          if (!f.doodGezet) { f.doodGezet = true; if (e.verdronken || e.weg) { f.groep.visible = false; } else { this.speel(f, 'sit', { eenmaal: true, terug: 'sit' }); f.model.rotation.y = 0; } }
          continue;
        }
        if (e.vliegt) { if (f.huidig !== f.acties.fall && f.huidig !== f.acties.jump) this.speel(f, e.vy > 0 ? 'jump' : 'fall', { vervaag: 0.1 }); f.inLucht = true; f.model.rotation.z = e.team < 0 ? 0 : Math.max(-0.6, Math.min(0.6, -e.vx / 600)); }
        else if (f.inLucht) { f.inLucht = false; f.model.rotation.z = 0; this.speel(f, 'idle'); }
        else if (f.loopt || e.glij) { if (!f.eenmaal) this.speel(f, e.glij && !f.loopt ? 'fall' : e.team < 0 || f.snel ? 'sprint' : 'walk', { snel: 1.2 }); }
        else if (!f.eenmaal && f.huidig !== f.acties[f.rust || 'idle']) this.speel(f, f.rust || 'idle');
      }
      // wie is aan de beurt: pijltje erboven
      const a = sp.actief();
      if (!this.wijzer) { this.wijzer = new THREE.Mesh(new THREE.ConeGeometry(5, 10, 3), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false })); this.wijzer.rotation.z = Math.PI; this.wijzer.renderOrder = 12; this.scene.add(this.wijzer); }
      this.wijzer.visible = !!a && sp.beurt.fase !== 'na' && sp.winnaar === null && !this.verbergWijzer;
      if (a) { this.wijzer.material.color.set(KLEUR[a.team]); this.wijzer.position.set(a.x, a.y + LIJF + 26 + Math.sin(this.klok * 5) * 3, 10); this.wijzer.rotation.y = this.klok * 2; }
      // projectielen
      for (const [s, g] of this.schoten) {
        if (!sp.schoten.includes(s)) { this.scene.remove(g); this.schoten.delete(s); continue; }
        g.position.set(s.x, s.y, 4); const hoek = Math.atan2(s.vy, s.vx);
        if (s.wapen === 'vuurwerk' || s.wapen === 'frikandel') g.rotation.set(0, 0, hoek);
        else if (!s.stil) { g.userData.binnen.rotation.z -= dt * 9 * Math.sign(s.vx || 1); g.userData.binnen.rotation.x += dt * 3; }
        if (s.wapen === 'vuurwerk') { this.gloed.zet({ x: s.x - Math.cos(hoek) * 10, y: s.y - Math.sin(hoek) * 10, vx: 0, vy: 0, maat: 5 + Math.random() * 3, krimp: true, duur: 0.3, helder: true, r: 1, g: 0.7, b: 0.3, z: 5 }); }
        if (s.wapen === 'gasfles' && Math.random() < 0.6) this.stof.zet({ x: s.x, y: s.y + 10, vx: (Math.random() - 0.5) * 20, vy: 20, maat: 4, groei: 1.5, vervaag: true, duur: 0.6, r: 0.92, g: 0.95, b: 0.98, z: 5 });
        if (s.wapen === 'klodder') this.gloed.zet({ x: s.x, y: s.y, vx: 0, vy: 10, maat: 6 + Math.random() * 4, krimp: true, duur: 0.35, helder: true, r: 1, g: 0.5, b: 0.12, z: 5 });
      }
      for (const s of sp.schoten) if (!this.schoten.has(s)) this.maakSchot(s);
      // toestellen uit de lucht
      this.toestellen ||= new Map();
      for (const [v, g] of this.toestellen) if (!sp.vliegers.includes(v)) { this.scene.remove(g); this.toestellen.delete(v); }
      for (const v of sp.vliegers) {
        let g = this.toestellen.get(v); if (!g) { g = this.maakToestel(v); this.toestellen.set(v, g); }
        g.visible = !(v.wacht > 0); g.position.set(v.x, v.y, 10);
        const r = v.ux > 0 ? 1 : -1;
        if (v.toestel === 'vliegtuig') g.rotation.set(0, r > 0 ? -Math.PI / 2 : Math.PI / 2, Math.sin(this.klok * 3) * 0.06);
        else if (v.toestel === 'heli') { g.rotation.set(0, r > 0 ? Math.PI : 0, Math.sin(this.klok * 2) * 0.05 + (v.gedropt >= (KAART_AANTAL[v.kaart] || 1) ? 0.15 * -r : 0)); }
        else { g.rotation.set(0.15, this.klok * 0.6, Math.sin(this.klok * 4) * 0.08); g.position.y += Math.sin(this.klok * 5) * 2; }
      }
      // walkietalkie in de hand
      if (this.walkieObj) { this.walkieObj.t -= dt; if (this.walkieObj.t <= 0) { this.scene.remove(this.walkieObj.o); this.walkieObj = null; } }
      // stinkwolken
      for (const w of this.wolken || []) if (Math.random() < dt * 14) this.stof.zet({ x: w.x + (Math.random() - 0.5) * w.r * 1.6, y: w.y + Math.random() * 20, vx: (Math.random() - 0.5) * 8, vy: 6 + Math.random() * 8, wrijving: 0.5, maat: 12 + Math.random() * 14, groei: 0.8, vervaag: true, duur: 2.2 + Math.random(), r: 0.55, g: 0.72, b: 0.25, z: 7 });
      // vuur dat blijft branden
      for (const f of this.vuren || []) if (Math.random() < dt * 30) this.gloed.zet({ x: f.x + (Math.random() - 0.5) * f.r * 1.6, y: f.y + Math.random() * 4, vx: (Math.random() - 0.5) * 10, vy: 30 + Math.random() * 30, maat: 6 + Math.random() * 7, krimp: true, duur: 0.6 + Math.random() * 0.5, helder: true, r: 1, g: 0.45 + Math.random() * 0.2, b: 0.1, z: 9 });
      // naambordjes: vallen als het team zijn bordje kwijt is
      sp.teams.forEach((t, i) => { const b = this.bordjes?.[i]; if (!b) return; if (!t.bordje) { b.userData.val = (b.userData.val || 0) + dt; b.position.y = Math.max(GROND - 6, b.userData.basisY - 200 * b.userData.val * b.userData.val); b.rotation.z = Math.min(1.4, b.userData.val * 3); } else { b.position.y = b.userData.basisY; b.rotation.z = Math.sin(this.klok * 2 + i) * 0.03; b.userData.val = 0; } });
      // ambulances: rijden voor, wachten, rijden weg
      for (const am of [...this.ambulances]) {
        am.t += dt; const g = am.g, doelX = am.doel + am.kant * 30;
        if (am.t < 2.2) g.position.x += (doelX - g.position.x) * Math.min(1, dt * 2.2);
        else g.position.x += am.kant * dt * 260 * Math.min(1, am.t - 2.2);
        if (am.t > 6) { this.scene.remove(g); this.ambulances.splice(this.ambulances.indexOf(am), 1); }
      }
      for (const o of this.losse) if (o.userData.valt) { o.userData.valt += dt; o.position.y -= o.userData.valt * 260 * dt; o.rotation.z += dt * 1.5; if (o.userData.valt > 2) o.visible = false; }
    }
    this.stof.stap(dt); this.gloed.stap(dt);
    if (this.waterUni) this.waterUni.tijd.value = this.klok;
    if (this.water && sp) this.water.position.y += ((sp.water ?? WATER) - WATER - this.water.position.y) * Math.min(1, dt * 1.5);
    // camera
    const c = this.cam, k = 1 - Math.exp(-dt * (c.snel || 3.2));
    c.zicht += (c.doelZicht - c.zicht) * k;
    const hoogteZicht = c.zicht / this.camera.aspect, halfB = c.zicht / 2, halfH = hoogteZicht / 2;
    const dx = Math.max(halfB - 200, Math.min(W + 200 - halfB, c.doelX)), dy = Math.max(halfH - 60, Math.min(H - halfH, c.doelY));
    c.x += (dx - c.x) * k; c.y += (dy - c.y) * k;
    c.schud *= Math.exp(-dt * 6);
    const afstand = hoogteZicht / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.camera.position.set(c.x + (Math.random() - 0.5) * c.schud, c.y + 18 + (Math.random() - 0.5) * c.schud, afstand);
    this.camera.lookAt(c.x, c.y, 0);
    this.houder.style.backgroundPosition = `${(-c.x * 0.12).toFixed(1)}px ${(c.y * 0.08 - 40).toFixed(1)}px`;
    this.renderer.render(this.scene, this.camera);
  }

  naarWereld(px, py) {
    const v = new THREE.Vector3((px / this.b) * 2 - 1, -(py / this.h) * 2 + 1, 0.5).unproject(this.camera);
    const d = v.sub(this.camera.position).normalize(), t = -this.camera.position.z / d.z;
    return { x: this.camera.position.x + d.x * t, y: this.camera.position.y + d.y * t };
  }
  naarScherm(x, y) { const v = new THREE.Vector3(x, y, 0).project(this.camera); return { x: (v.x + 1) / 2 * this.b, y: (1 - v.y) / 2 * this.h }; }

  // Plaatje van een echt model (voor kaarten en knoppen)
  plaatje(naam, { draai = [0.35, -0.6, 0], maat = 192, groep = null } = {}) {
    const r = this.plaatjeR ||= new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(maat, maat); r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0, 0);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x887766, 2.4)); const zon = new THREE.DirectionalLight(0xffffff, 1.8); zon.position.set(1, 2, 3); sc.add(zon);
    const o = groep || this.mod[naam].scene.clone(); o.rotation.set(...draai); sc.add(o);
    const box = new THREE.Box3().setFromObject(o), c = box.getCenter(new THREE.Vector3()), z = box.getSize(new THREE.Vector3());
    o.position.sub(c); const m = Math.max(z.x, z.y) * 0.56;
    const cam = new THREE.OrthographicCamera(-m, m, m, -m, -1000, 1000); cam.position.set(0, 0, 10); cam.lookAt(0, 0, 0);
    r.render(sc, cam); return r.domElement.toDataURL('image/png');
  }
  // Een paar modellen samen in één plaatje: [naam, schaal, x, y, draai]
  samen(lijst) { const g = new THREE.Group(); for (const [n, sc, x, y, d] of lijst) { const o = this.mod[n].scene.clone(); o.scale.setScalar(sc); o.position.set(x, y, 0); o.rotation.set(...d); g.add(o); } return g; }
  // Een groepje modellen naast elkaar (knokploeg)
  groepje(namen) { const g = new THREE.Group(); namen.forEach((n, i) => { const o = SkeletonUtils.clone(this.mod[n].scene); o.position.x = (i - (namen.length - 1) / 2) * 0.55; o.rotation.y = 0.3; g.add(o); }); return g; }
}
