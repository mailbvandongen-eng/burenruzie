// Alles wat je ziet, in 2D-cartoonstijl van opzij (three.js met een rechte camera, zonder perspectief).
// Figuren, huizen, wijk, bodem en tuin: gerenderd in Blender uit modellen van Poly Haven, Quaternius en Poly Pizza (tools/blender). Wapens, raketten, mijnen, vaten, vliegtuig, rook en explosies: Kenney 2D-pakketten en gerenderde modellen.
import { HuisBeeld } from './huisbeeld.js';
import * as THREE from '../lib/three.module.js';
import { W, H, WATER, SCHUTTING_X, RUBBER, PARK, PAD, maakVeld } from './wereld.js';
import { WAPENS } from './regels.js';
import { VERSIE } from './versies.js';

export const KLEUR = [0x2f7de1, 0xe0453a];
export const KLEUR_CSS = ['#2f7de1', '#e0453a'];
const FIGHOOGTE = 46;                 // zichtbare hoogte van een figuur
// Figuren van klei: fig_<id> = 5 x 4 houdingen, arm_<id> = lijf zonder armen (0) en armen met een wapen (1..), die draaien met de richting mee
const HOUDING = { idle: 0, walk0: 1, jump: 9, fall: 10, hurt: 11, hold: 12, cheer0: 13, cheer1: 14, fallDown: 15, down: 16, duck: 17, think: 18, vlag: 19 };
const MAAT = { f03: 1.13, f04: 1.02, f05: 0.98, f06: 0.98, f08: 0.82, f10: 0.80, f11: 0.71, b1: 0.86, b2: 0.98, b4: 1.04, m1: 1.02, m2: 0.98 }, PE = 25; // PE = spelpixels per meter klei
const ARMEN = { familie: ['kaars1', 'spuit', 'kaars', 'gooi', 'houd'], kinderen: ['katapult', 'waterspuit', 'gooi', 'houd'], me: ['gas', 'knuppel', 'gooi', 'houd'] };
const RAND = [[2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, 2], [2, -2], [-2, -2], [3, 0], [-3, 0], [0, 3], [0, -3]];

const laad = (url, herhaal = false) => new Promise(ok => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (herhaal) t.wrapS = THREE.RepeatWrapping; ok(t); }, undefined, () => { console.warn('ontbreekt', url); ok(leeg()); }));
function leeg() { const c = document.createElement('canvas'); c.width = c.height = 2; return new THREE.CanvasTexture(c); } // een gemist plaatje mag het laden nooit tegenhouden
function rondje() { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.5, 'rgba(255,255,255,0.8)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
function brokje() { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(4, 10); g.lineTo(20, 2); g.lineTo(30, 16); g.lineTo(18, 30); g.lineTo(3, 24); g.closePath(); g.fill(); return new THREE.CanvasTexture(c); }


// Ruis vooraf uitgerekend (één keer), zodat de grond-shader ook op zwakke telefoons licht is.
// R en G: zachte ruis (16 vakjes per tegel), B: voeg tussen keien, A: afstand tot het midden van een kei.
function ruisTextuur() {
  const N = 256, C = 16, S = N / C, d = new Uint8Array(N * N * 4);
  const h = (x, y, z) => { const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return v - Math.floor(v); };
  const zacht = (x, y, z) => { const gx = x / S, gy = y / S, ix = Math.floor(gx), iy = Math.floor(gy); let fx = gx - ix, fy = gy - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const w = (a) => ((a % C) + C) % C, v = (a, b) => h(w(a), w(b), z); return (v(ix, iy) * (1 - fx) + v(ix + 1, iy) * fx) * (1 - fy) + (v(ix, iy + 1) * (1 - fx) + v(ix + 1, iy + 1) * fx) * fy; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4, cx = x / S, cy = y / S, ix = Math.floor(cx), iy = Math.floor(cy); let d1 = 9, d2 = 9;
    for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { const ox = ix + k, oy = iy + j, wx = ((ox % C) + C) % C, wy = ((oy % C) + C) % C; const qx = ox + 0.1 + h(wx, wy, 3) * 0.8, qy = oy + 0.1 + h(wx, wy, 4) * 0.8, dd = Math.hypot(cx - qx, cy - qy); if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd; }
    d[i] = zacht(x, y, 1) * 255; d[i + 1] = zacht(x, y, 2) * 255; d[i + 2] = Math.min(1, (d2 - d1) * 2) * 255; d[i + 3] = Math.min(1, d1) * 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

// Een plaatje als vlak (midden of onderkant als ankerpunt)
function vlak(tex, b, h, anker = 'midden', extra = {}) {
  const geo = new THREE.PlaneGeometry(b, h); if (anker === 'onder') geo.translate(0, h / 2, 0);
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, ...extra }));
}

class Deeltjes { // stofwolkjes, brokjes, vonken: veel tegelijk, goedkoop
  constructor(scene, max, tex, additief, z) {
    this.max = max; this.d = []; this.z = z;
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: additief ? THREE.AdditiveBlending : THREE.NormalBlending }), max);
    this.mesh.frustumCulled = false; this.mesh.count = 0; this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); this.mesh.renderOrder = z; scene.add(this.mesh);
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.as = new THREE.Vector3(0, 0, 1); this.kl = new THREE.Color(); this.v3 = new THREE.Vector3(); this.s3 = new THREE.Vector3();
  }
  zet(p) { if (this.d.length >= this.max) this.d.shift(); this.d.push({ t: 0, zw: 0, groei: 0, draai: 0, hoek: Math.random() * 6, ...p }); }
  stap(dt) {
    for (let i = this.d.length - 1; i >= 0; i--) { const p = this.d[i]; p.t += dt; if (p.t >= p.duur) { this.d.splice(i, 1); continue; } p.vy -= p.zw * dt; const w = 1 - (p.wrijving || 0) * dt; p.vx *= w; p.vy *= w; p.x += p.vx * dt; p.y += p.vy * dt; p.hoek += p.draai * dt; }
    let n = 0;
    for (const p of this.d) {
      const f = p.t / p.duur, s = p.maat * (1 + p.groei * f) * (p.krimp ? 1 - f : 1) * (p.vervaag ? Math.min(1, (1 - f) * 2.5) : 1);
      this.q.setFromAxisAngle(this.as, p.hoek); this.m4.compose(this.v3.set(p.x, p.y, this.z), this.q, this.s3.set(s, s, 1)); this.mesh.setMatrixAt(n, this.m4);
      this.kl.setRGB(p.r, p.g, p.b); if (p.helder) this.kl.multiplyScalar(1 - f * 0.6); this.mesh.setColorAt(n, this.kl); n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true;
  }
}

export class Beeld {
  constructor(houder) {
    this.houder = houder;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); this.renderer.outputColorSpace = THREE.SRGBColorSpace; this.renderer.setClearColor(0, 0);
    houder.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100); this.camera.position.z = 50;
    this.cam = { x: W / 2, y: 350, zicht: 900, doelX: W / 2, doelY: 350, doelZicht: 900, schud: 0, snel: 3 };
    this.klok = 0; this.figuren = new Map(); this.schoten = new Map(); this.objecten = new Map(); this.toestellen = new Map(); this.effecten = [];
    window.addEventListener('resize', () => this.maat()); this.maat();
  }
  async laad(voortgang = () => {}) {
    const klei = ['wijk', 'ver', 'grond', 'gras', 'dax', 'p_kogel', 'p_ei', 'p_gas', 'p_rubber', 'heli_wiek', 'boem_0', 'boem_1', 'boem_2', 'wolk_0', 'wolk_1', 'vlam_0', 'vlam_1', 'vlam_2', 'vleugel', 'w_pakje', 'w_oliebol', 'w_legblok', 'w_fontein_1', 'w_fontein_2', ...new Set(Object.values(WAPENS).map(w => w.beeld).filter(Boolean))];
    let n = 0; const haal = (x) => laad(`./assets/klei/${x}.webp?v=${VERSIE}`, /^(wijk|ver|gras)$/.test(x)).then(t => { voortgang(++n / (klei.length + 1)); return t; });
    const t = await Promise.all(klei.map(haal)); await document.fonts?.load('60px Knal').catch(() => { }); this.tex = Object.fromEntries(klei.map((x, i) => [x, t[i]]));
    voortgang(1);
    this.stof = new Deeltjes(this.scene, 700, rondje(), false, 30); this.gloed = new Deeltjes(this.scene, 500, rondje(), true, 31); this.gruisD = new Deeltjes(this.scene, 500, brokje(), false, 29);
    this.huis = new HuisBeeld(this); await this.huis.laad();
    this.maakAchtergrond(); this.maakRand();
  }
  // Alleen de figuren die meedoen ophalen
  async laadFiguren(ids) { await Promise.all([...new Set(ids)].flatMap(f => ['fig_' + f, 'arm_' + f]).filter(k => !this.tex[k]).map(async k => { this.tex[k] = await laad(`./assets/klei/${k}.webp?v=${VERSIE}`); })); }
  maat() {
    const b = this.houder.clientWidth || innerWidth, h = this.houder.clientHeight || innerHeight;
    this.renderer.setSize(b, h, false); Object.assign(this.renderer.domElement.style, { width: b + 'px', height: h + 'px' });
    this.b = b; this.h = h; this.aspect = b / h; this.standaardZicht = b < h ? 320 : 620;
  }

  koppel(spel) {
    this.ontkoppel(); this.spel = spel; this.maakVeld(spel.grond, maakVeld(spel.zaad).hoogte); this.maakGras(); this.huis.koppel(spel);
    for (const e of spel.eenheden) if (!e.dood) this.maakFiguur(e);
    this.jetObj = null;
    this.cam.doelZicht = this.standaardZicht;
  }
  ontkoppel() {
    for (const f of this.figuren.values()) this.scene.remove(f.groep);
    for (const m of [this.schoten, this.objecten, this.toestellen]) { for (const o of m.values()) this.scene.remove(o); m.clear(); }
    this.figuren.clear(); for (const e of this.effecten) this.scene.remove(e.mesh); this.effecten = [];
    if (this.grasMesh) { this.scene.remove(this.grasMesh); this.grasMesh.geometry.dispose(); }
    if (this.veldMesh) { this.scene.remove(this.veldMesh, this.achterMesh); this.hoogteTex.dispose(); this.veldTex.dispose(); this.achterTex.dispose(); }
    for (const o of [this.vizier, this.doelObj, this.hagelObj]) if (o) o.visible = false;
  }

  // ---------- het landschap (cartoon: warme aarde, dikke grasrand, donkere omlijning) ----------
  vulVeld(m, x0, y0, x1, y1) {
    const d = this.veldData;
    for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) {
      let diep = 0;
      for (let y = H - 1; y >= Math.max(0, y0); y--) {
        const i = y * W + x, v = m[i]; diep = v ? Math.min(31, diep + 1) : 0;
        if (y > y1) continue;
        d[i * 4] = v ? 255 : 0; d[i * 4 + 1] = v * 100; d[i * 4 + 2] = diep * 8;
        let l = 0; if (v) for (const [dx, dy] of RAND) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < W && yy >= 0 && yy < H && !m[yy * W + xx]) l++; }
        d[i * 4 + 3] = l * 255 / RAND.length;
      }
    }
  }
  maakVeld(m, hoogte) {
    this.hoogte = hoogte; const ht = new THREE.DataTexture(Float32Array.from(hoogte), W, 1, THREE.RedFormat, THREE.FloatType); ht.magFilter = ht.minFilter = THREE.NearestFilter; ht.needsUpdate = true; this.hoogteTex = ht;
    this.veldData = new Uint8Array(W * H * 4); this.vulVeld(m, 0, 0, W - 1, H - 1);
    const tex = new THREE.DataTexture(this.veldData, W, H, THREE.RGBAFormat); tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.needsUpdate = true; this.veldTex = tex;
    // achterwand: de grond zelf plus ingesloten holtes (grotten), zodat een grot een donkere holte is en geen gat naar de lucht
    const org = new Uint8Array(W * H), R = 90, bo = new Int16Array(W * H), on = new Int16Array(W * H), li = new Int16Array(W * H), re = new Int16Array(W * H);
    for (let x = 0; x < W; x++) { let d = 999; for (let y = H - 1; y >= 0; y--) { const i = y * W + x; d = m[i] ? 0 : d + 1; bo[i] = d; } d = 999; for (let y = 0; y < H; y++) { const i = y * W + x; d = m[i] ? 0 : d + 1; on[i] = d; } }
    for (let y = 0; y < H; y++) { let d = 999; for (let x = 0; x < W; x++) { const i = y * W + x; d = m[i] ? 0 : d + 1; li[i] = d; } d = 999; for (let x = W - 1; x >= 0; x--) { const i = y * W + x; d = m[i] ? 0 : d + 1; re[i] = d; } }
    for (let i = 0; i < m.length; i++) org[i] = m[i] || (bo[i] < R && on[i] < R && li[i] < R && re[i] < R) ? 255 : 0;
    const atex = new THREE.DataTexture(org, W, H, THREE.RedFormat); atex.magFilter = atex.minFilter = THREE.LinearFilter; atex.generateMipmaps = false; atex.needsUpdate = true; this.achterTex = atex;
    const uni = { masker: { value: tex }, org: { value: atex }, bodem: { value: this.tex.grond }, hoogte: { value: ht }, ruisT: { value: this.ruisT || (this.ruisT = ruisTextuur()) }, maat: { value: new THREE.Vector2(W, H) } };
    const vert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
    // de bodem is een gerenderde doorsnede (50 x 10,8 m) die onder het oorspronkelijke maaiveld hangt; rechts gespiegeld
    const kop = `uniform sampler2D masker, org, bodem, hoogte, ruisT; uniform vec2 maat; varying vec2 vUv;
      vec4 rt(vec2 p){ return texture2D(ruisT, p / 16.0); }
      vec3 grond(vec2 p, out float d){ d = texture2D(hoogte, vec2(vUv.x, 0.5)).r - p.y; float x = p.x < 1000.0 ? p.x : 2000.0 - p.x; return texture2D(bodem, vec2(x / 1000.0, 1.0 - clamp(d, 1.0, 214.0) / 216.0)).rgb; }`;
    const frag = `#define SCH ${SCHUTTING_X.toFixed(1)}\n#define PARK1 ${PARK[1].toFixed(1)}\n#define PADX ${PAD.toFixed(1)}\n#define RUB0 ${RUBBER[0].toFixed(1)}\n#define RUB1 ${RUBBER[1].toFixed(1)}\n` + kop + `
      float m1(vec2 p){ return texture2D(masker, p / maat).r; }
      void main(){
        vec2 p = vUv * maat; vec4 inf = texture2D(masker, vUv);
        float v = 0.0; for (int i = 0; i < 12; i++) { float h = float(i) * 0.5236; v += m1(p + vec2(cos(h), sin(h)) * (i % 2 == 0 ? 2.6 : 1.3)); } v /= 12.0;
        float a = smoothstep(0.42, 0.55, v); if (a < 0.02) discard;
        float diep = inf.b * 31.875, rand = inf.a, steen = smoothstep(0.5, 0.9, inf.g * 255.0 / 200.0), d; vec3 kl = grond(p, d);
        // steen: betonnen fundering en stoep (boven), grijze keien (diep)
        float n = rt(p / 3.0).r * 0.6 + rt(p / 1.3).g * 0.4; vec3 beton = mix(vec3(0.36, 0.38, 0.46), vec3(0.47, 0.49, 0.57), n); // tegels
        // tuin: grijze tegels met om de paar een gele band; speelveld: groene rubbervloer; parkeerplaats: klinkers met een blauwe streep
        float tegel = 12.0; if (p.x < SCH + 38.0) { if (p.x > 88.0 && mod(floor(p.x / 12.0), 6.0) < 1.0) beton = mix(beton, vec3(0.66, 0.55, 0.36), 0.75); }
        else if (p.x > PARK1 && p.x < PADX) { tegel = 400.0; if (d < 9.0) beton = mix(vec3(0.20, 0.42, 0.27), vec3(0.27, 0.52, 0.33), n); if (min(p.x - RUB0, RUB1 - p.x) < 9.0 && d < 9.0) beton = mix(vec3(0.44, 0.38, 0.36), vec3(0.52, 0.45, 0.42), n); }
        else { tegel = 7.0; beton = mix(vec3(0.42, 0.34, 0.34), vec3(0.54, 0.43, 0.41), n) * (0.9 + 0.2 * fract(sin(floor(p.x / 7.0) * 12.9) * 43758.5)); if (p.x < PARK1 && p.x > PARK1 - 7.0) beton = vec3(0.24, 0.42, 0.78); }
        if (d < 9.0) beton *= 0.55 + 0.45 * smoothstep(0.0, 1.0, abs(fract(p.x / tegel) - 0.5) * tegel * 2.0 - 0.6);
        vec3 kei = mix(vec3(0.24, 0.21, 0.32), vec3(0.34, 0.31, 0.42), smoothstep(0.3, 0.7, rt(p / 26.0).r)) * (0.9 + rt(p / 5.0).g * 0.2); // rots van klei: effen en rond
        kl = mix(kl, d < 40.0 ? beton : kei, steen); kl *= 1.0 - 0.45 * (1.0 - abs(steen - 0.5) * 2.0);
        kl *= 0.62 + 0.38 * smoothstep(0.0, 7.0, diep) + 0.55 * (1.0 - smoothstep(0.0, 1.6, diep)); // licht randje bovenop, schaduw eronder
        kl *= 1.0 - 0.55 * smoothstep(0.2, 0.6, rand) * step(2.0, diep);
        gl_FragColor = vec4(kl, a);
        #include <colorspace_fragment>
      }`;
    const geo = new THREE.PlaneGeometry(W, H); geo.translate(W / 2, H / 2, 0);
    this.veldMesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: frag, transparent: true })); this.veldMesh.position.z = 0; this.veldMesh.renderOrder = 10; this.scene.add(this.veldMesh);
    // achterwand: waar grond was, donkere holte (kraters en grotten)
    this.achterMesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, transparent: true, depthWrite: false, fragmentShader: kop + `void main(){ vec2 p = vUv * maat; float a = smoothstep(0.3, 0.6, texture2D(org, vUv).r); if (a < 0.02) discard; float d; vec3 kl = grond(p, d) * 0.34; gl_FragColor = vec4(kl, a);
        #include <colorspace_fragment>
      }` }));
    this.achterMesh.position.z = -1; this.achterMesh.renderOrder = 9; this.scene.add(this.achterMesh);
  }
  werkVeldBij(m, vak) { const v = this.vuil, n = { x0: Math.floor(vak.x0) - 3, y0: Math.floor(vak.y0) - 34, x1: Math.ceil(vak.x1) + 3, y1: Math.ceil(vak.y1) + 3 }; this.vuil = v ? { x0: Math.min(v.x0, n.x0), y0: Math.min(v.y0, n.y0), x1: Math.max(v.x1, n.x1), y1: Math.max(v.y1, n.y1) } : n; }
  spoelVeld() { if (!this.vuil || !this.spel) return; const v = this.vuil; this.vuil = null; this.vulVeld(this.spel.grond, v.x0, v.y0, v.x1, v.y1); this.veldTex.needsUpdate = true; this.maakGras(); }

  // hoog gras langs het maaiveld; waar de grond weg is (kuil) of waar steen ligt, groeit niets
  maakGras() {
    const g = this.spel.grond, S = 5, pos = [], uv = [], idx = [], heel = (x) => { const h = this.hoogte[x]; return h > WATER - 20 && g[(h - 1) * W + x] === 1; };
    for (let x = 0; x + S < W; x += S) {
      if (!heel(x) || !heel(x + S)) continue; const n = pos.length / 3, h0 = this.hoogte[x], h1 = this.hoogte[x + S];
      const t = (q) => { let k = 0; while (k < 4 && heel(Math.max(0, q - (k + 1) * 3)) && heel(Math.min(W - 1, q + (k + 1) * 3))) k++; return k / 4; }, a0 = t(x), a1 = t(x + S); // korter gras aan de rand van een kuil of stoep
      pos.push(x, h0 - 7, 0, x + S, h1 - 7, 0, x + S, h1 - 3 + 13 * a1, 0, x, h0 - 3 + 13 * a0, 0); uv.push(x / 320, 0, (x + S) / 320, 0, (x + S) / 320, 1, x / 320, 1); idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    if (this.grasMesh) { this.grasMesh.geometry.dispose(); this.grasMesh.geometry = geo; if (!this.grasMesh.parent) this.scene.add(this.grasMesh); return; }
    this.grasMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.tex.gras, transparent: true, depthWrite: false })); this.grasMesh.position.z = 8; this.grasMesh.renderOrder = 22; this.grasMesh.frustumCulled = false; this.scene.add(this.grasMesh);
  }

  // ---------- achtergrond: molen en dijk in de verte, de wijk erachter (bewegen trager mee = diepte); de lucht is de achtergrond van #spel ----------
  maakAchtergrond() {
    const laag = (tex, b, h, z, keer) => { tex.repeat.set(keer, 3); tex.offset.y = -2; const m = vlak(tex, b * keer, h * 3, 'onder'); m.geometry.translate(0, -h * 2, 0); m.position.z = z; m.renderOrder = z + 5; m.frustumCulled = false; this.scene.add(m); return m; };
    this.lagen = [{ m: laag(this.tex.ver, 770, 175, -40, 9), px: 0.85, py: 0.6, y: 196 }, { m: laag(this.tex.wijk, 720, 146, -36, 9), px: 0.62, py: 0.35, y: 138 }];
  }
  // Onder en naast het speelveld loopt de klei door
  maakRand() {
    const onder = new THREE.Mesh(new THREE.PlaneGeometry(W * 5, 900), new THREE.MeshBasicMaterial({ color: 0x4d4566 })); onder.position.set(W / 2, -449, -2); onder.renderOrder = 7; this.scene.add(onder);
    for (const k of [-1, 1]) { const m = vlak(this.tex.grond, 1000, 170, 'onder'); m.scale.x = k; m.position.set(k < 0 ? -500 : W + 500, 0, -2); m.renderOrder = 8; this.scene.add(m); const t = new THREE.Mesh(new THREE.PlaneGeometry(1000, 8), new THREE.MeshBasicMaterial({ color: 0xa3a7b8 })); t.position.set(k < 0 ? -500 : W + 500, 166, -1); t.renderOrder = 9; this.scene.add(t); }
  }
  // Oudejaarsavond: het begint in de schemer en hoe langer het potje duurt, hoe later en hoe meer vuurwerk boven de wijk
  stapLucht(dt) {
    const sp = this.spel, laat = Math.min(1, ((sp?.beurtNr || 1) - 1) / 14); this.laat = (this.laat ?? laat) + (laat - (this.laat ?? laat)) * Math.min(1, dt * 0.6);
    const n = this.nacht ||= document.getElementById('nacht'); if (n && Math.abs((this.laatGezet ?? -1) - this.laat) > 0.004) { n.style.opacity = this.laat; this.laatGezet = this.laat; for (const l of this.lagen || []) l.m.material.color.setRGB(0.80 - this.laat * 0.30, 0.70 - this.laat * 0.26, 0.84 - this.laat * 0.20); }
    this.verre ||= []; if (Math.random() < dt * (0.25 + this.laat * 1.9)) { const b = this.camera.right - this.camera.left, h = this.camera.top - this.camera.bottom; this.verre.push({ x: this.camera.left + Math.random() * b, y0: 250, y: this.camera.top - h * (0.1 + Math.random() * 0.3), t: 0, k: [[1, 0.35, 0.3], [1, 0.82, 0.35], [0.4, 0.95, 0.55], [0.5, 0.7, 1], [1, 0.5, 0.85]][Math.floor(Math.random() * 5)], r: b * (0.045 + Math.random() * 0.05) }); }
    if (!this.verreObj) { const N = 900, g = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 8), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.95 }), N); g.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); g.frustumCulled = false; g.renderOrder = -37; g.position.z = -45; this.scene.add(g); this.verreObj = g; this.verreM = new THREE.Matrix4(); this.verreK = new THREE.Color(); }
    let i = 0; const m = this.verreM, zet = (x, y, s, c, a) => { if (i >= 900) return; m.makeScale(s, s, 1).setPosition(x, y, 0); this.verreObj.setMatrixAt(i, m); this.verreObj.setColorAt(i++, this.verreK.setRGB(c[0] * a, c[1] * a, c[2] * a)); };
    for (const v of this.verre) { v.t += dt; if (v.t < 0.6) { const q = v.t / 0.6; for (let s = 0; s < 5; s++) zet(v.x, v.y0 + (v.y - v.y0) * (q - s * 0.03), v.r * 0.03 * (1 - s * 0.15), v.k, 1); continue; } const p = (v.t - 0.6) / 1.5, q = 1 - (1 - p) ** 3; for (let a = 0; a < 26; a++) for (let s = 0; s < 4; s++) { const h = a / 26 * 6.283, w = v.r * q * (1 - s * 0.16 * (1 - p)); if (p < 0.92) zet(v.x + Math.cos(h) * w, v.y + Math.sin(h) * w - v.r * 0.25 * p * p, v.r * (s ? 0.014 : 0.03) * (1 - p * 0.8), v.k, 1); } }
    this.verre = this.verre.filter(v => v.t < 2.1); this.verreObj.count = i; this.verreObj.instanceMatrix.needsUpdate = true; this.verreObj.instanceColor.needsUpdate = true;
  }

  // ---------- figuren ----------
  maakFiguur(e) {
    const maat = MAAT[e.fig] || 1, klone = (k, b, h) => { const t = (this.tex[k] || this.tex.w_pakje).clone(); t.needsUpdate = true; t.repeat.set(1 / b, 1 / h); return t; };
    const tex = klone('fig_' + e.fig, 5, 4), lijf = vlak(tex, 2.4 * PE, 2.7 * PE, 'onder'); lijf.geometry.translate(0, -0.12 * PE, 0); lijf.renderOrder = 20; lijf.position.z = 5;
    const groep = new THREE.Group(); groep.add(lijf); groep.position.set(e.x, e.y, 0);
    // richten: lijf zonder armen, met de armen (en het wapen) los eroverheen, draaiend om de schouder
    const mt = klone('arm_' + e.fig, 3, 2), mik = new THREE.Group(), romp = vlak(mt, 3.6 * PE, 2.4 * PE, 'onder'); romp.geometry.translate(0, -0.12 * PE, 0); romp.renderOrder = 20; mt.offset.set(0, 0.5); mik.add(romp);
    const at = klone('arm_' + e.fig, 3, 2), armen = vlak(at, 3.6 * PE, 2.4 * PE, 'onder'), schouder = 1.08 * maat * PE; armen.geometry.translate(0, -0.12 * PE - schouder, 0); armen.renderOrder = 22; const arm = new THREE.Group(); arm.position.y = schouder; arm.add(armen); mik.add(arm); mik.position.z = 5; mik.visible = false; groep.add(mik);
    // naam en levens in de teamkleur, zoals in de klassieke spellen
    const c = document.createElement('canvas'); c.width = 512; c.height = 150; const lt = new THREE.CanvasTexture(c); lt.colorSpace = THREE.SRGBColorSpace; const label = vlak(lt, 64, 18.75); label.renderOrder = 60; label.position.set(0, 60, 8);
    groep.add(label);
    const wapen = vlak(this.tex.w_cobra, 16, 16); wapen.renderOrder = 21; wapen.visible = false; arm.add(wapen);
    this.scene.add(groep);
    const f = { e, groep, lijf, tex, mik, at, arm, maat, hoog: (e.fig === 'f08' ? 2.45 : 1.9) * maat * PE, label, c, wapen, frame: -1, hpGetekend: -1, flits: 0, loopT: 0 };
    this.figuren.set(e.id, f); this.tekenLabel(f); return f;
  }
  tekenLabel(f) {
    const g = f.c.getContext('2d'), e = f.e; g.clearRect(0, 0, 512, 150); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    // wit met een dikke rand in de teamkleur: leesbaar tegen lucht, huis en gras
    g.font = '58px Knal, ui-rounded, system-ui, sans-serif'; g.lineWidth = 18; g.strokeStyle = ['#173f8f', '#94201a'][e.team]; g.strokeText(e.naam, 256, 54, 480); g.fillStyle = '#ffffff'; g.fillText(e.naam, 256, 54, 480);
    f.naamB = Math.max(120, Math.min(480, g.measureText(e.naam).width) + 24) / 8; // breedte in wereldmaat bij schaal 1
    const p = Math.max(0, Math.min(1, e.hp / e.max)); g.fillStyle = '#2b1d12'; g.beginPath(); g.roundRect(176, 104, 160, 34, 17); g.fill(); if (p > 0) { g.fillStyle = p > 0.5 ? '#7ed33d' : p > 0.25 ? '#f5b52e' : '#ee4b35'; g.beginPath(); g.roundRect(183, 111, Math.max(20, 146 * p), 20, 10); g.fill(); }
    f.label.material.map.needsUpdate = true; f.hpGetekend = e.hp;
  }
  // Ver uitgezoomd worden figuren groter getekend (minstens zo'n 36 punten hoog), anders zie je ze niet meer (Bob 30-12)
  vergroot() { return Math.max(1, Math.min(1.9, 36 * this.cam.zicht / (46 * this.b))); }
  // Namen op elk toestel en bij elke zoom minstens 15 punten hoog; staan er twee vlak naast elkaar, dan schuift de een boven de ander
  zetNamen() {
    const maat = Math.max(0.8, 2 * this.cam.zicht / this.b), hoog = 17 * maat, gehad = [];
    for (const f of [...this.figuren.values()].filter(f => f.label.visible && f.groep.visible).sort((p, q) => p.e.x - q.e.x)) {
      const k = f.k || 1; let y = f.e.y + f.hoog * k - 1 + 9.4 * maat; const b = f.naamB * maat;
      for (let n = 0; n < 8; n++) { const bots = gehad.find(k => Math.abs(k.x - f.e.x) < (k.b + b) / 2 && Math.abs(k.y - y) < hoog * 0.98); if (!bots) break; y = bots.y + hoog; }
      gehad.push({ x: f.e.x, y, b }); f.label.scale.set(maat / k, maat / k, 1); f.labelY = f.labelY === undefined ? y - f.e.y : f.labelY + (y - f.e.y - f.labelY) * 0.2; f.label.position.y = (f.labelY + (f.wip || 0)) / k;
    }
  }
  zetFrame(f, i) { if (f.frame === i) return; f.frame = i; f.tex.offset.set((i % 5) / 5, 1 - (Math.floor(i / 5) + 1) / 4); }
  verwijderFiguur(id) { const f = this.figuren.get(id); if (f) { this.scene.remove(f.groep); this.figuren.delete(id); } }
  // Uitgeschakeld (Bob 31-12): even blijven liggen, dan ploppen er engelvleugels uit de rug en fladdert hij omhoog de nacht in
  stapWeg(f, dt) {
    const e = f.e; f.mik.visible = f.label.visible = false; f.lijf.visible = true; f.dood = (f.dood || 0) + dt; f.lijf.rotation.z = 0; f.lijf.scale.set(e.kijk, 1, 1); f.lijf.position.set(0, 0, 5);
    if (f.dood > 8) { f.groep.visible = false; return; }
    if (f.dood < 1.1) { this.zetFrame(f, HOUDING.down); f.wegX = Math.max(24, Math.min(W - 24, e.x)); f.wegY = this.spel.opGrond(e.x, e.y + 6); f.groep.position.set(e.x, f.wegY, 0); f.vleugels?.forEach(v => { v.visible = false; }); return; }
    if (!f.vleugels) f.vleugels = [-1, 1].map(kant => { const m = vlak(this.tex.vleugel, 38 * f.maat, 33.4 * f.maat, 'onder'); m.geometry.translate(17.5 * f.maat, -13 * f.maat, 0); m.renderOrder = 19; m.kant = kant; f.groep.add(m); return m; });
    const t = f.dood - 1.1, op = Math.min(1, t / 0.4), veer = op < 1 ? op * (1.7 - 0.7 * op) : 1, stijg = Math.max(0, t - 0.45), slag = Math.sin(t * 12.5), schuin = Math.sin(t * 1.7) * 0.13;
    f.wegY += (Math.min(1, stijg * 1.6) * 62 + Math.max(0, -Math.cos(t * 12.5)) * 34 * Math.min(1, stijg)) * dt; // elke slag geeft een zetje omhoog
    f.groep.position.set(f.wegX + Math.sin(stijg * 1.7) * 16, f.wegY, 0); f.lijf.rotation.z = -schuin; this.zetFrame(f, stijg > 0 ? HOUDING.jump : HOUDING.idle);
    const weg = Math.min(1, (8 - f.dood) * 0.8); f.lijf.material.opacity = weg; f.lijf.renderOrder = 40;
    for (const m of f.vleugels) { m.visible = true; m.renderOrder = 39; m.material.transparent = true; m.material.opacity = weg; m.position.set(m.kant * 2.5 * f.maat, 29 * f.maat, 4); m.scale.set(m.kant * veer * (0.86 + 0.14 * Math.abs(slag)), veer * (1 - 0.18 * Math.max(0, -slag)), 1); m.rotation.z = m.kant * (0.12 + slag * 0.62) - schuin; }
    if (t < dt * 1.5) for (let q = 0; q < 14; q++) { const h = Math.random() * 6.283; this.stof.zet({ x: f.wegX, y: f.wegY + 26, vx: Math.cos(h) * 50, vy: Math.sin(h) * 40, maat: 6, groei: 1.5, vervaag: true, duur: 0.6, r: 1, g: 1, b: 1 }); }
    if (Math.random() < dt * 5) this.stof.zet({ x: f.groep.position.x + (Math.random() - 0.5) * 50 * f.maat, y: f.wegY + 20, vx: (Math.random() - 0.5) * 24, vy: -16 - Math.random() * 14, maat: 3 + Math.random() * 2, vervaag: true, duur: 1.6, r: 1, g: 0.99, b: 0.95 }); // donsjes
  }
  herstelFiguren() {
    for (const [id, f] of this.figuren) if (!this.spel.eenheden.includes(f.e)) this.verwijderFiguur(id);
    for (const e of this.spel.eenheden) { if (e.dood) continue; let f = this.figuren.get(e.id); if (!f) f = this.maakFiguur(e); f.e = e; f.groep.visible = true; f.groep.position.set(e.x, e.y, 0); f.lijf.material.opacity = 1; f.lijf.renderOrder = 20; f.dood = 0; f.vleugels?.forEach(v => { v.visible = false; }); this.tekenLabel(f); }
    this.werkVeldBij(this.spel.grond, { x0: 0, y0: 0, x1: W - 1, y1: H - 1 }); this.spoelVeld();
  }

  // ---------- effecten ----------
  effect(tex, frames, x, y, maat, duur, z = 35, extra = {}) {
    const t = tex.clone(); t.needsUpdate = true; t.repeat.set(1 / frames, 1); const { beweeg, ...mat } = extra;
    const m = vlak(t, maat, maat, 'midden', mat); m.position.set(x, y, z); m.renderOrder = z; this.scene.add(m);
    this.effecten.push({ mesh: m, tex: t, frames, t: 0, duur, ...extra.beweeg });
  }
  nat({ x, y, klein }) { for (let i = 0; i < (klein ? 5 : 34); i++) { const h = Math.random() * Math.PI, v = 40 + Math.random() * (klein ? 90 : 230); this.stof.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 30, zw: 620, maat: 3 + Math.random() * 6, duur: 0.7, r: 0.5 + Math.random() * 0.3, g: 0.82, b: 1 }); } }
  klodders(x, y, n, [r, g, b], kracht = 260) { for (let i = 0; i < n; i++) this.gruisD.zet({ x, y, vx: (Math.random() - 0.5) * kracht, vy: Math.random() * kracht * 0.9, zw: 700, maat: 3 + Math.random() * 5, duur: 1.1, draai: 4, r, g, b }); }
  ontploffing({ x, y, wapen, straal }) {
    const groot = straal > 30; if (this.huis) this.huis.vaart = Math.min(7, (this.huis.vaart || 1) + straal / 14);
    if (wapen === 'stinkbom') return this.klodders(x, y, 26, [0.36, 0.5, 0.14]);
    if (wapen === 'ei') { this.klodders(x, y, 8, [1, 0.98, 0.9], 200); this.klodders(x, y, 7, [1, 0.72, 0.1], 150); return; }
    if (wapen === 'ballon') { this.cam.schud = Math.max(this.cam.schud, 4); return this.nat({ x, y }); }
    if (wapen === 'katapult' || wapen === 'rubber') { this.plof(x, y, straal * 1.6, 'wolk_0', 0.4); this.klodders(x, y, 12, [0.95, 0.85, 0.35], 220); this.cam.schud = Math.max(this.cam.schud, wapen === 'katapult' ? 5 : 1); return; }
    if (wapen === 'traangas' || wapen === 'gasbus') { this.plof(x, y, 60, 'wolk_1', 0.6); return; }
    if (['goud', 'knetter', 'vlinder', 'palm', 'splitter'].includes(wapen)) { this.gloed.zet({ x, y, vx: 0, vy: 0, maat: 260, krimp: true, duur: 0.4, r: 1, g: 0.9, b: 0.7 }); this.cam.schud = Math.max(this.cam.schud, 5); if (wapen === 'vlinder') this.bloem(x, y, 190); return; }
    if (wapen === 'fladder') { this.gloed.zet({ x, y, vx: 0, vy: 0, maat: 46, krimp: true, duur: 0.25, r: 0.6, g: 0.9, b: 1 }); return; }
    if (wapen === 'gloei' || wapen === 'palmster' || wapen === 'bolster') { this.gloed.zet({ x, y, vx: 0, vy: 0, maat: 30, krimp: true, duur: 0.3, r: 1, g: 0.6, b: 0.2 }); return; }
    if (wapen === 'reus') this.bloem(x, y + 20, 420, 1.5);
    if (wapen === 'bol') { this.gloed.zet({ x, y, vx: 0, vy: 0, maat: 270, krimp: true, duur: 0.4, r: 1, g: 0.9, b: 0.7 }); this.cam.schud = Math.max(this.cam.schud, 14); this.ring(x, y, 190); this.bloem(x, y, 470, 1.6); this.bloem(x, y, 260, 1.2); return; }
    if (['ster', 'rotje', 'kerstboom', 'kaarsbal', 'knet', 'split', 'waaierster', 'fontein'].includes(wapen)) { const n = ['ster', 'waaierster', 'knet', 'split'].includes(wapen) ? 8 : 20; this.gloed.zet({ x, y, vx: 0, vy: 0, maat: wapen === 'ster' ? 24 : 55, krimp: true, duur: 0.18, r: 1, g: 0.8, b: 0.4 }); if (!['ster', 'waaierster', 'knet', 'split'].includes(wapen)) this.plof(x, y, 34, 'boem_' + Math.floor(Math.random() * 3), 0.28); for (let i = 0; i < n; i++) { const h = Math.random() * Math.PI, v = 40 + Math.random() * 170; this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v, zw: 330, maat: 4 + Math.random() * 3, krimp: true, duur: 0.4 + Math.random() * 0.4, r: 1, g: 0.6, b: 0.2 }); } return; }
    if (groot) { this.gloed.zet({ x, y, vx: 0, vy: 0, maat: straal * 5, krimp: true, duur: 0.22, r: 1, g: 0.92, b: 0.7 }); this.ring(x, y, straal * 3.2); }
    this.plof(x, y + straal * 0.2, straal * (groot ? 3.6 : 3), 'boem_' + Math.floor(Math.random() * 3), groot ? 0.62 : 0.4);
    for (let i = 0; i < (groot ? 9 : 3); i++) this.plof(x + (Math.random() - 0.5) * straal * 1.6, y + Math.random() * straal, straal * (0.8 + Math.random() * 0.8), 'wolk_' + (i % 2), 1.3 + Math.random() * 0.8, { vy: 25 + Math.random() * 25, vx: (Math.random() - 0.5) * 30, wacht: 0.12 + Math.random() * 0.2 });
    for (let i = 0; i < Math.min(60, 10 + straal * 1.2); i++) { const h = Math.random() * Math.PI, v = (0.4 + Math.random()) * straal * 7, gras = Math.random() < 0.25; this.gruisD.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 80, zw: 760, maat: 3 + Math.random() * (groot ? 7 : 4), duur: 1.1 + Math.random() * 0.6, draai: (Math.random() - 0.5) * 14, r: gras ? 0.42 : 0.6, g: gras ? 0.68 : 0.38, b: gras ? 0.26 : 0.24 }); }
    for (let i = 0; i < (groot ? 26 : 8); i++) { const h = Math.random() * Math.PI * 2, v = Math.random() * straal * 6; this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 60, zw: 300, maat: 3 + Math.random() * 5, krimp: true, duur: 0.5 + Math.random() * 0.6, helder: true, r: 1, g: 0.7, b: 0.25 }); }
    this.cam.schud = Math.max(this.cam.schud, Math.min(16, straal * 0.3));
  }
  // een klodder klei die opzwelt en weer verdwijnt
  plof(x, y, maat, tex, duur, { vx = 0, vy = 0, wacht = 0 } = {}) { const m = vlak(this.tex[tex], maat, maat, 'midden', {}); m.material.transparent = true; m.position.set(x, y, 13); m.rotation.z = Math.random() * 6.28; m.renderOrder = tex[0] === 'b' ? 36 : 34; m.visible = false; this.scene.add(m); this.effecten.push({ mesh: m, tex: { dispose() { } }, frames: 1, t: -wacht, duur, plof: true, vx, vy }); }
  // de vuurpijl gaat af in je hand: steekvlam en rook naar achteren
  woef(e) { const f = this.figuren.get(e.id), h = f?.richt !== undefined ? (e.kijk > 0 ? f.richt : Math.PI - f.richt) : e.kijk > 0 ? 0.4 : 2.74, x = e.x + Math.cos(h) * 16, y = e.y + 18 + Math.sin(h) * 16; this.gloed.zet({ x, y, vx: 0, vy: 0, maat: 120, krimp: true, duur: 0.3, r: 1, g: 0.75, b: 0.35 }); for (let i = 0; i < 26; i++) { const a = h + Math.PI + (Math.random() - 0.5) * 0.9, v = 80 + Math.random() * 260; this.gloed.zet({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, zw: 120, wrijving: 2, maat: 5 + Math.random() * 8, krimp: true, duur: 0.35 + Math.random() * 0.4, r: 1, g: 0.6, b: 0.2 }); } for (let i = 0; i < 6; i++) this.plof(x - Math.cos(h) * i * 6, y - Math.sin(h) * i * 6, 22 + Math.random() * 16, 'wolk_' + (i % 2), 0.9 + Math.random() * 0.5, { vx: -Math.cos(h) * 60, vy: 14 }); this.cam.schud = Math.max(this.cam.schud, 4); }
  bloem(x, y, kracht, zacht = 1, z = 0) { const ks = [[1, 0.3, 0.25], [1, 0.85, 0.3], [0.4, 1, 0.5], [0.5, 0.65, 1], [1, 0.45, 0.8]], k = ks[Math.floor(Math.random() * 5)], k2 = ks[Math.floor(Math.random() * 5)], n = 44; for (let i = 0; i < n; i++) { const h = i / n * 6.283, v = kracht * (i % 2 ? 1 : 0.6), c = i % 2 ? k : k2; this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v, zw: 70, wrijving: 1.2, maat: 6 * zacht, krimp: true, duur: 1 + Math.random() * 0.4, r: c[0], g: c[1], b: c[2] }); } }
  ring(x, y, tot) { // schokgolf
    const m = new THREE.Mesh(this.ringGeo ||= new THREE.RingGeometry(0.86, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false })); m.position.set(x, y, 12); m.renderOrder = 37; this.scene.add(m); this.effecten.push({ mesh: m, tex: { dispose() { }, offset: {} }, frames: 1, t: 0, duur: 0.42, ring: tot });
  }
  // vuur, rook en stank van dit moment, plus de vlammenstraal
  tekenZones(dt) {
    const sp = this.spel, links = this.camera.left - 60, rechts = this.camera.right + 60;
    for (const z of sp.zones || []) {
      if (z.x < links || z.x > rechts) continue; const kans = (perS) => Math.random() < perS * dt;
      if (z.soort === 'vuur') { const k = 0.65 + z.leeft * 0.16;
        if (kans(9)) this.gloed.zet({ x: z.x + (Math.random() - 0.5) * 12, y: z.y + 6, vx: (Math.random() - 0.5) * 14, vy: 40 + Math.random() * 50, maat: 4 + Math.random() * 4, krimp: true, duur: 0.6 + Math.random() * 0.5, r: 1, g: 0.55, b: 0.15 });
        if (kans(3)) this.gloed.zet({ x: z.x, y: z.y + 8, vx: 0, vy: 0, maat: 46 * k, krimp: true, duur: 0.5, r: 0.5, g: 0.2, b: 0.05 });
        if (kans(2.5)) this.stof.zet({ x: z.x, y: z.y + 24, vx: (sp.wind || 0) * 24 + (Math.random() - 0.5) * 8, vy: 30 + Math.random() * 16, maat: 9, groei: 2.4, vervaag: true, duur: 2, r: 0.25, g: 0.22, b: 0.26 });
      } else if (z.soort === 'rook') { if (kans(2.2 * z.leeft / 3 + 0.5)) this.stof.zet({ x: z.x + (Math.random() - 0.5) * 8, y: z.y + 2, vx: (sp.wind || 0) * 22, vy: 20 + Math.random() * 12, maat: 6, groei: 3, vervaag: true, duur: 2.8, r: 0.30, g: 0.29, b: 0.28 }); }
      else if (z.soort === 'gas') { if (kans(16)) { const h = Math.random() * 6.28, q = Math.sqrt(Math.random()) * z.r * 0.8, d = Math.random() * 0.1; this.stof.zet({ x: z.x + Math.cos(h) * q, y: z.y + Math.sin(h) * q * 0.6, vx: Math.cos(h + 1.6) * 9 + (sp.wind || 0) * 14, vy: 6, maat: 15 + Math.random() * 12, groei: 1.4, vervaag: true, duur: 1.5, r: 0.82 + d, g: 0.88 + d, b: 0.74 + d }); } }
      else if (z.soort === 'mest') { if (kans(20)) { const h = Math.random() * 6.28, q = Math.sqrt(Math.random()) * z.r * 0.8, d = Math.random() * 0.12; this.stof.zet({ x: z.x + Math.cos(h) * q, y: z.y + Math.sin(h) * q * 0.7, vx: Math.cos(h + 1.6) * 9, vy: Math.sin(h + 1.6) * 7 + 4, maat: 19 + Math.random() * 12, groei: 0.5, vervaag: true, duur: 1.7, r: 0.28 + d, g: 0.46 + d, b: 0.08 }); } }
    }
    { // vlammen van klei: drie standen om en om
      const vuur = (sp.zones || []).filter(z => z.soort === 'vuur'); this.vlammen ||= []; while (this.vlammen.length < vuur.length) { const m = vlak(this.tex.vlam_0, 17, 25, 'onder'); m.renderOrder = 24; this.scene.add(m); this.vlammen.push(m); }
      this.vlammen.forEach((m, i) => { const z = vuur[i]; m.visible = !!z; if (!z) return; const k = (0.62 + z.leeft * 0.16) * (1 + 0.1 * Math.sin(this.klok * 11 + z.x)); m.material.map = this.tex['vlam_' + Math.floor(this.klok * 9 + z.x) % 3]; m.position.set(z.x, z.y - 2, 9); m.scale.set(k * (z.x % 2 ? 1 : -1), k, 1); });
    }
    const q = sp.beurt?.straal, e = q && sp.actief(); if (!e) return; const c = Math.cos(q.hoek), s = Math.sin(q.hoek), ver = q.ver ?? 100;
    for (let i = 0; i < 9; i++) { const v = 330 + Math.random() * 90, uit = (Math.random() - 0.5) * 0.16; this.gloed.zet({ x: e.x + c * 24, y: e.y + 21 + s * 24, vx: Math.cos(q.hoek + uit) * v, vy: Math.sin(q.hoek + uit) * v + 14, maat: 6 + Math.random() * 7, groei: 1.6, vervaag: true, duur: Math.min(0.4, (ver + 16) / v) * (0.75 + Math.random() * 0.3), r: 1, g: 0.35 + Math.random() * 0.4, b: 0.1 }); }
  }
  hagel({ x0, y0, x1, y1 }) {
    if (!this.hagelObj) { this.hagelObj = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.2), new THREE.MeshBasicMaterial({ color: 0xfff3a0, transparent: true, depthWrite: false })); this.hagelObj.geometry.translate(0.5, 0, 0); this.hagelObj.renderOrder = 50; this.scene.add(this.hagelObj); }
    const o = this.hagelObj; o.visible = true; o.position.set(x0, y0, 9); o.scale.x = Math.hypot(x1 - x0, y1 - y0); o.rotation.z = Math.atan2(y1 - y0, x1 - x0); o.material.opacity = 1; this.hagelT = 0.18;
    this.gloed.zet({ x: x0, y: y0, vx: 0, vy: 0, maat: 22, krimp: true, duur: 0.12, r: 1, g: 0.9, b: 0.5 });
  }
  plons({ x, groot }) { for (let i = 0; i < (groot ? 40 : 16); i++) { const v = 150 + Math.random() * (groot ? 360 : 200), h = Math.PI / 2 + (Math.random() - 0.5) * 1.1; this.stof.zet({ x: x + (Math.random() - 0.5) * 12, y: this.spel?.water ?? WATER, vx: Math.cos(h) * v, vy: Math.sin(h) * v, zw: 700, maat: 4 + Math.random() * 5, duur: 1, r: 0.85, g: 0.95, b: 1 }); } }

  // ---------- vizier (rond het figuur), krachtbalk en doelkruis ----------
  toonVizier(e, hoek, kracht, vorig = null) {
    if (!this.vizier) {
      const g = new THREE.Group(), mat = (kl, op = 1) => new THREE.MeshBasicMaterial({ color: kl, transparent: true, opacity: op, depthWrite: false });
      const kruis = new THREE.Group(); kruis.add(new THREE.Mesh(new THREE.RingGeometry(7, 10, 24), mat(0xffffff))); kruis.add(new THREE.Mesh(new THREE.RingGeometry(4, 6, 24), mat(0xe0453a)));
      for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.4), mat(0xe0453a)); const h = i * Math.PI / 2; st.position.set(Math.cos(h) * 13, Math.sin(h) * 13, 0); st.rotation.z = h; kruis.add(st); }
      const stip = new THREE.InstancedMesh(new THREE.CircleGeometry(1.6, 10), mat(0xffffff, 0.92), 16); stip.frustumCulled = false;
      const balk = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 16), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }), 16); balk.frustumCulled = false; balk.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(48), 3);
      const oud = new THREE.Group(); oud.add(new THREE.Mesh(new THREE.RingGeometry(6.4, 8.8, 24), mat(0x2b1d12, 0.55)), new THREE.Mesh(new THREE.RingGeometry(7, 8.2, 24), mat(0xffd45e, 0.95)), new THREE.Mesh(new THREE.CircleGeometry(1.8, 12), mat(0xffd45e, 0.95)));
      g.add(stip, balk, oud, kruis); g.traverse(o => o.renderOrder = 55); this.scene.add(g); this.vizier = { g, kruis, stip, balk, oud };
    }
    const v = this.vizier, x0 = e.x, y0 = e.y + 18, R = 75, m4 = new THREE.Matrix4(), kl = new THREE.Color(); v.g.visible = true; v.g.position.z = 12;
    // de lijn wijst altijd recht waar je wijst (nooit doorbuigen); kracht schuift hem verder uit, met het kruis aan het eind (Bob 26-12)
    const ver = R + kracht * 165, c = Math.cos(hoek), sn = Math.sin(hoek);
    v.kruis.position.set(x0 + c * ver, y0 + sn * ver, 0);
    v.oud.visible = !!vorig; if (vorig) { const q = R + vorig.kracht * 165; v.oud.position.set(x0 + Math.cos(vorig.hoek) * q * e.kijk, y0 + Math.sin(vorig.hoek) * q, 0); } // geel: zo schoot dit figuur de vorige keer
    for (let i = 0; i < 16; i++) { const r = 20 + i * 11, zie = r < ver - 14; const q = zie ? 1.25 : 0.001; m4.makeScale(q, q, 1).setPosition(x0 + c * r, y0 + sn * r, 0); v.stip.setMatrixAt(i, m4); } v.stip.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 16; i++) { const q = i / 15, r = 20 + q * (ver - 36), s = kracht > 0.02 ? 1.6 + q * 4.2 * (0.4 + kracht * 0.6) : 0.001; m4.makeScale(s, s, 1).setPosition(x0 + c * r, y0 + sn * r, 0.5); v.balk.setMatrixAt(i, m4); kl.setHSL(0.16 - q * kracht * 0.16, 1, 0.55); v.balk.setColorAt(i, kl); }
    v.balk.instanceMatrix.needsUpdate = true; v.balk.instanceColor.needsUpdate = true;
  }
  noot(e) { const c = [[1, 0.8, 0.3], [1, 0.45, 0.6], [0.5, 0.85, 1]][Math.floor(Math.random() * 3)]; for (const [x, y, m] of [[0, 0, 8], [4, 8, 4]]) this.stof.zet({ x: e.x + 14 * e.kijk + x, y: e.y + 44 + y, vx: 10 * e.kijk, vy: 22, maat: m, vervaag: true, duur: 1.3, r: c[0], g: c[1], b: c[2] }); }
  // Pakketje gepakt: het plaatje van wat erin zat zweeft omhoog
  toonGepakt(e, inhoud) {
    const tex = this.tex[inhoud === 'levens' ? 'w_oliebol' : WAPENS[inhoud].beeld] || this.tex.w_pakje, i = tex.image, v = Math.max(i.width, i.height), m = vlak(tex.clone(), 34 * i.width / v, 34 * i.height / v); m.material.map.needsUpdate = true;
    m.renderOrder = 61; m.position.set(e.x, e.y + 96, 14); this.scene.add(m); (this.zweef ||= []).push({ m, t: 0, y: e.y + 96 });
  }
  stapZweef(dt) { if (!this.zweef) return; for (const z of [...this.zweef]) { z.t += dt; const k = Math.min(1, z.t * 5); z.m.scale.set(k, k, 1); z.m.position.y = z.y + z.t * 26; z.m.material.transparent = true; z.m.material.opacity = Math.min(1, (2 - z.t) * 2); if (z.t > 2) { this.scene.remove(z.m); this.zweef.splice(this.zweef.indexOf(z), 1); } } }
  toonDoel(x, y) {
    if (!this.doelObj) { const g = new THREE.Group(), mat = (kl) => new THREE.MeshBasicMaterial({ color: kl, transparent: true, depthWrite: false }); g.add(new THREE.Mesh(new THREE.RingGeometry(12, 16, 32), mat(0xffffff)), new THREE.Mesh(new THREE.RingGeometry(5, 8, 24), mat(0xe0453a))); for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(10, 3), mat(0xe0453a)); const h = i * Math.PI / 2; st.position.set(Math.cos(h) * 22, Math.sin(h) * 22, 0); st.rotation.z = h; g.add(st); } g.traverse(o => o.renderOrder = 56); this.scene.add(g); this.doelObj = g; }
    this.doelObj.visible = true; this.doelObj.position.set(x, y, 13); this.doelObj.rotation.z = this.klok * 1.5;
  }
  verbergRichten() { if (this.vizier) this.vizier.g.visible = false; if (this.doelObj) this.doelObj.visible = false; }

  // ---------- elk beeld ----------
  // iPhone: bij draaien komt 'resize' soms vóór de nieuwe hoogte klopt, en daarna niet meer (Bob 25-12: alleen lucht in beeld).
  // Daarom elk beeld kijken of het tekenvlak nog even groot is als het scherm.
  kijkMaat() {
    const b = this.houder.clientWidth, h = this.houder.clientHeight; if (!b || !h || (b === this.b && h === this.h)) return;
    this.maat(); this.opMaat?.();
  }
  teken(dt) {
    this.kijkMaat(); this.klok += dt; const sp = this.spel; this.spoelVeld();
    if (sp) {
      const a = sp.actief();
      for (const [id, f] of this.figuren) {
        const e = f.e;
        f.groep.position.x += (e.x - f.groep.position.x) * Math.min(1, dt * 30); f.groep.position.y += (e.y - f.groep.position.y) * Math.min(1, dt * 30);
        f.lijf.scale.x = e.kijk; if (e.hp !== f.hpGetekend) this.tekenLabel(f);
        if (e.dood) { this.stapWeg(f, dt); continue; }
        const k = this.vergroot(); f.lijf.parent.scale.set(k, k, 1); f.k = k; f.flits = Math.max(0, f.flits - dt);
        let frame;
        if (f.flits > 0) frame = HOUDING.hurt;
        else if (e.vliegt) frame = e.vy > 0 ? HOUDING.jump : HOUDING.fall;
        else if (f.loopt) { f.loopT += dt * 12; frame = 1 + Math.floor(f.loopT) % 8; }
        else if (f.juich) frame = Math.floor(this.klok * 4) % 2 ? HOUDING.cheer0 : HOUDING.cheer1;
        else if (a === e && f.richt !== undefined) frame = HOUDING.hold;
        else frame = e.fig === 'f09' && sp.beurt?.fase !== 'na' ? (Math.floor(this.klok * 2.6 + e.id) % 4 === 3 ? 0 : Math.floor(this.klok * 2.6 + e.id) % 2 ? HOUDING.cheer0 : HOUDING.cheer1) : HOUDING.idle; // f09 danst en zingt altijd
        if (e.fig === 'f09' && Math.random() < dt * 0.5 && !e.vliegt) this.noot(e);
        this.zetFrame(f, frame);
        // wapen in de hand van wie aan de beurt is
        { // geraakt en weggeblazen: tuimelen; hard landen: even indeuken
          const snel = Math.hypot(e.vx, e.vy); if (e.vliegt && f.flits > 0.35 && snel > 160) f.tuimel = Math.sign(e.vx || 1) * -Math.min(14, 5 + snel / 60);
          if (e.vliegt && f.tuimel) f.rol = (f.rol || 0) + f.tuimel * dt; else { if (f.vloog) f.deuk = f.tuimel ? 1 : 0.55; f.tuimel = 0; f.rol = 0; }
          f.vloog = e.vliegt; f.deuk = Math.max(0, (f.deuk || 0) - dt * 4.5); const q = f.rol || 0, d2 = Math.sin(f.deuk * Math.PI) * 0.32;
          f.lijf.rotation.z = q; f.lijf.position.x = Math.sin(q) * 19; f.lijf.position.y = 19 - Math.cos(q) * 19; f.lijf.scale.y = 1 - d2; f.lijf.scale.x = e.kijk * (1 + d2 * 0.8);
          if (f.tuimel) this.zetFrame(f, HOUDING.hurt);
        }
        const mikt = a === e && f.richt !== undefined && !e.vliegt && f.flits <= 0; let duik = 0;
        if (mikt) {
          const w = WAPENS[f.wapenNaam] || {}, l = ARMEN[sp.teams[e.team].soort], k = Math.max(0, l.indexOf(w.arm)) + 1; f.at.offset.set((k % 3) / 3, k > 2 ? 0 : 0.5);
          const gooi = w.arm === 'gooi', los = gooi || w.arm === 'houd', draai = gooi ? f.richt * 0.3 : w.arm === 'houd' && !['schiet', 'straal'].includes(w.soort) ? 0 : w.arm === 'knuppel' ? 0 : f.richt; f.arm.rotation.z += (draai - f.arm.rotation.z) * Math.min(1, dt * 24);
          f.wapen.visible = los; if (los) { // losse spullen in de hand
            const t = this.tex[w.beeld]; if (f.wapen.material.map !== t) { f.wapen.material.map = t; const v = t.image.width / t.image.height, mx = { cobra: 20, reus: 24, shell: 19, vuurpijl: 27, fontein: 22, random: 21, ballon: 17, worst: 18, drone: 28 }[f.wapenNaam] || 17; f.wapen.geometry.dispose(); f.wapen.geometry = new THREE.PlaneGeometry(v > 1 ? mx : mx * v, v > 1 ? mx / v : mx); }
            f.wapen.position.set((gooi ? -4 : 13) * f.maat, (gooi ? 19 : 1) * f.maat, 0.5); f.wapen.rotation.z = f.wapenNaam === 'vuurpijl' ? -0.9 : 0; }
        } else if (!f.loopt && !e.vliegt && !f.juich && f.flits <= 0) { // stil naast een muurtje: wegduiken
          if (!(f.dekT > this.klok)) { f.dekT = this.klok + 0.3; f.dek = sp.dekking(e); }
          if (f.dek && !(a === e && sp.beurt.fase === 'actie')) { duik = f.dek; this.zetFrame(f, HOUDING.duck); f.lijf.scale.x = duik; }
        } else f.dekT = 0;
        f.mik.visible = mikt; f.lijf.visible = !mikt; f.mik.scale.x = e.kijk;
        f.label.visible = true; f.wip = a === e && sp.beurt.fase !== 'na' ? Math.sin(this.klok * 5) * 2.5 : 0;
      }
      // projectielen
      for (const [s, m] of this.schoten) if (!sp.schoten.includes(s)) { this.scene.remove(m); this.schoten.delete(s); }
      this.zetNamen(); this.stapZweef(dt);
      for (const s of sp.schoten) {
        let m = this.schoten.get(s);
        if (!m) {
          const k = s.wapen, def = { cobra: ['w_cobra', 11, 21], reus: ['w_reus', 25, 32], goud: ['w_knetter', 17, 23], knetter: ['w_knetter', 17, 23], vlinder: ['w_knetter', 17, 23], palm: ['w_knetter', 17, 23], splitter: ['w_knetter', 17, 23], fontein: ['w_fontein', 16, 27], random: ['w_random', 20, 22], keukenmeid: ['w_keukenmeid', 23, 23], ratelband: ['w_rol', 26, 13], melkbus: ['w_melkbus', 19, 23], kerstboom: ['w_kerstboom', 19, 34], vuurpijl: ['w_vuurpijl', 21, 27], stinkbom: ['w_stink', 17, 22], taart: ['w_taart', 26, 22], katapult: ['p_kogel', 11, 11], ballon: ['w_ballon', 16, 20], ei: ['p_ei', 9, 11], traangas: ['p_gas', 20, 15], gasbus: ['p_gas', 20, 15], flits: ['w_flits', 14, 17], dronebom: ['w_ballon', 18, 22] }[k];
          m = def ? vlak(this.tex[def[0]], def[1], def[2]) : new THREE.Object3D(); m.renderOrder = 25; m.position.z = 7; this.scene.add(m); this.schoten.set(s, m);
        }
        m.position.set(s.x, s.y, 7);
        const KL = [[1, 0.25, 0.2], [1, 0.8, 0.2], [0.3, 0.95, 0.4], [0.4, 0.55, 1]][s.kleur || 0], spoor = (n, maat, duur, [r, g, b], w = 14) => { for (let q = 0; q < n; q++) this.gloed.zet({ x: s.x + (Math.random() - 0.5) * 4, y: s.y + (Math.random() - 0.5) * 4, vx: (Math.random() - 0.5) * w, vy: (Math.random() - 0.5) * w, maat, krimp: true, duur, r, g, b }); };
        if (s.wapen === 'ster' || s.wapen === 'waaierster' || s.wapen === 'split') { spoor(1, 5, 0.55, KL); spoor(1, 9, 0.12, KL); }
        else if (s.wapen === 'gloei') { if (Math.random() < 0.8) this.gloed.zet({ x: s.x, y: s.y, vx: 0, vy: 0, maat: 5, krimp: true, duur: 1.5, r: 1, g: 0.62, b: 0.16 }); spoor(1, 9, 0.12, [1, 0.85, 0.45]); } // gouden wilg: lange gloeiende slierten
        else if (s.wapen === 'palmster') { this.gloed.zet({ x: s.x, y: s.y, vx: 0, vy: 0, maat: 9, krimp: true, duur: 1.1, r: 1, g: 0.78, b: 0.35 }); spoor(1, 16, 0.12, KL); }
        else if (s.wapen === 'bolster') { this.gloed.zet({ x: s.x, y: s.y, vx: 0, vy: 0, maat: 8, krimp: true, duur: 0.8, r: KL[0], g: KL[1], b: KL[2] }); spoor(1, 13, 0.12, [1, 1, 0.9]); }
        else if (s.wapen === 'knet') { spoor(1, 8, 0.12, [1, 1, 0.9]); if (Math.random() < 0.5) spoor(1, 3, 0.3, KL, 160); }
        else if (s.wapen === 'fladder') { spoor(1, 14, 0.1, KL); spoor(1, 6, 0.35, KL, 20); }
        else if (s.wapen === 'keukenmeid') { m.rotation.z = Math.atan2(s.vy, s.vx) - 0.87; spoor(3, 8, 0.6, [1, 0.8, 0.3], 60); if (Math.random() < 0.4) this.stof.zet({ x: s.x, y: s.y, vx: 0, vy: 8, maat: 5, groei: 2, vervaag: true, duur: 0.8, r: 0.95, g: 0.93, b: 0.9 }); }
        else if (s.wapen === 'kaarsbal') { spoor(2, 7, 0.5, KL, 30); spoor(1, 20, 0.1, KL); spoor(1, 9, 0.1, [1, 1, 0.9]); } // Romeinse kaars: gekleurde bal met staart
        else if (s.wapen === 'vuurpijl') { const h = Math.atan2(s.vy, s.vx); m.rotation.z = h - 0.9; const ax = s.x - Math.cos(h) * 13, ay = s.y - Math.sin(h) * 13; for (let q = 0; q < 6; q++) { const l = Math.random(); this.gloed.zet({ x: ax - Math.cos(h) * l * 16, y: ay - Math.sin(h) * l * 16, vx: (Math.random() - 0.5) * 90 - s.vx * 0.22, vy: (Math.random() - 0.5) * 90 - s.vy * 0.22, zw: 120, maat: 6 + Math.random() * 8, krimp: true, duur: 0.35 + Math.random() * 0.55, r: 1, g: 0.5 + Math.random() * 0.4, b: 0.15 }); } this.gloed.zet({ x: ax, y: ay, vx: 0, vy: 0, maat: 34, krimp: true, duur: 0.1, r: 1, g: 0.85, b: 0.5 }); if (Math.random() < 0.5) this.stof.zet({ x: ax, y: ay, vx: 0, vy: 10, maat: 7, groei: 2.4, vervaag: true, duur: 1.1, r: 0.93, g: 0.91, b: 0.88 }); }
        else if (!s.stil) { m.rotation.z -= dt * 8 * Math.sign(s.vx || 1); if (s.wapen === 'kerstboom') spoor(1, 11, 0.4, [1, 0.5, 0.12], 40); else if (['cobra', 'melkbus', 'taart', 'reus', 'goud', 'knetter', 'vlinder', 'palm', 'splitter', 'fontein', 'random', 'ratelband'].includes(s.wapen) && Math.random() < 0.6) spoor(1, 4, 0.3, [1, 0.8, 0.3], 40); else if (s.wapen === 'traangas' || s.wapen === 'gasbus') this.stof.zet({ x: s.x, y: s.y, vx: 0, vy: 8, maat: 6, groei: 2, vervaag: true, duur: 0.8, r: 0.86, g: 0.92, b: 0.78 }); }
        else if (s.wapen === 'taart' && Math.random() < 0.7) spoor(1, 5, 0.4, KL, 90);
      }
      // mijnen en vaten
      for (const o of sp.objecten) {
        let m = this.objecten.get(o.id);
        if (!m) {
          if (o.soort === 'pakket') { m = vlak(this.tex[o.inhoud === 'levens' ? 'w_oliebol' : 'w_pakje'], 24, 21, 'onder'); const p = vlak(this.tex.w_drone, 46, 28, 'onder'); p.position.set(0, 13, 0.1); p.renderOrder = 19; m.add(p); m.drone = p; } // bezorgd door een drone
          else if (o.soort === 'dax') { const t = this.tex.dax.clone(); t.needsUpdate = true; t.repeat.set(1 / 4, 1 / 3); m = vlak(t, 2.4 * PE, 1.8 * PE, 'onder'); m.geometry.translate(0, -0.12 * PE, 0); }
          else if (o.soort === 'charge') { const e = sp.eenheden.find(u => u.id === o.van), t = (this.tex['fig_' + e.fig]).clone(); t.needsUpdate = true; t.repeat.set(1 / 5, 1 / 4); m = vlak(t, 2.4 * PE, 2.7 * PE, 'onder'); m.geometry.translate(0, -0.12 * PE, 0); const q = vlak(this.tex.w_charge, 25, 30, 'onder'); q.position.set(12, 6, 0.2); q.renderOrder = 19; m.add(q); }
          else if (o.soort === 'fontein') m = vlak(this.tex[o.kleur ? 'w_fontein_' + o.kleur : 'w_fontein'], 20, 34, 'onder');
          else m = vlak(this.tex.w_rol, 34, 16, 'onder');
          m.renderOrder = 18; this.scene.add(m); this.objecten.set(o.id, m);
        }
        m.visible = !o.weg; m.position.set(o.x, o.y - 1, 6);
        if (o.soort === 'pakket') { if (!o.parachute && m.drone.visible) m.drone.weg = 0; if (o.parachute) { m.rotation.z = Math.sin(this.klok * 2 + o.id) * 0.06; m.drone.visible = true; } else { m.rotation.z = 0; if (m.drone.visible) { m.drone.weg += dt; m.drone.position.y += 160 * dt; m.drone.position.x += 60 * dt; if (m.drone.weg > 2.5) m.drone.visible = false; } } }
        else if (o.soort === 'dax') { const k = o.vliegt ? 10 : Math.floor(this.klok * 14) % 6; m.material.map.offset.set((k % 4) / 4, 1 - (Math.floor(k / 4) + 1) / 3); m.scale.x = o.kijk; if (!o.vliegt && Math.random() < 0.3) this.stof.zet({ x: o.x - o.kijk * 18, y: o.y + 3, vx: -o.kijk * 40, vy: 16, maat: 5, groei: 1.5, vervaag: true, duur: 0.5, r: 0.8, g: 0.76, b: 0.7 }); }
        else if (o.soort === 'charge') { const k = 1 + Math.floor(this.klok * 14) % 8; m.material.map.offset.set((k % 5) / 5, 1 - (Math.floor(k / 5) + 1) / 4); m.scale.x = o.kijk; }
        else if (o.soort === 'fontein' && !o.weg && !o.vliegt) { const K = [[1, 0.75, 0.3], [0.45, 0.75, 1], [0.45, 1, 0.5]][o.kleur || 0]; for (let q = 0; q < 6; q++) { const h = 1.57 + (Math.random() - 0.5) * 0.9, v = 150 + Math.random() * 170; this.gloed.zet({ x: o.x, y: o.y + 22, vx: Math.cos(h) * v + (sp.wind || 0) * 40, vy: Math.sin(h) * v, zw: 330, maat: 3.5 + Math.random() * 3.5, krimp: true, duur: 0.7 + Math.random() * 0.6, r: K[0], g: K[1], b: K[2] }); } if (Math.random() < 0.3) this.gloed.zet({ x: o.x, y: o.y + 30, vx: 0, vy: 0, maat: 90, krimp: true, duur: 0.3, r: K[0] * 0.35, g: K[1] * 0.35, b: K[2] * 0.35 }); }
        else if (o.soort === 'rol') m.rotation.z = Math.sin(this.klok * 40 + o.x) * 0.25;
      }
      // vliegtuig (neus altijd vooruit) en helikopter
      for (const [v, m] of this.toestellen) if (!sp.vliegers.includes(v)) { this.scene.remove(m); this.toestellen.delete(v); }
      for (const v of sp.vliegers) {
        let m = this.toestellen.get(v);
        if (!m) { m = v.soort === 'vliegtuig' ? vlak(this.tex.w_heli, 116, 58) : vlak(this.tex.w_drone, 66, 40); if (v.soort === 'vliegtuig') { const w = vlak(this.tex.heli_wiek, 92, 8); w.position.set(-14, 27, 0.1); w.renderOrder = 46; m.add(w); m.wiek = w; } m.renderOrder = 45; this.scene.add(m); this.toestellen.set(v, m); }
        m.visible = !(v.wacht > 0); m.position.set(v.x, v.y, 15);
        if (v.soort === 'vliegtuig') { m.scale.x = -v.richting; m.rotation.z = -v.richting * 0.1; m.wiek.scale.x = Math.cos(this.klok * 34); }
        else { m.rotation.z = v.kantel; m.position.y += Math.sin(this.klok * 9) * 1.2; }
      }
      { const q = sp.jet; if (q && !(q.wacht > 0)) for (let i = 0; i < 30; i++) { const t = Math.random(), h = Math.max(90, Math.abs(q.x - q.x0) * 0.22), x = q.x0 + (q.x - q.x0) * t, y = q.y0 + (q.y - q.y0) * t + 4 * h * t * (1 - t), b = 2 + t * 9; this.stof.zet({ x: x + (Math.random() - 0.5) * b, y: y + (Math.random() - 0.5) * b, vx: (q.x - q.x0) * 0.5, vy: -30 * t, maat: 7 + Math.random() * 7 + t * 5, vervaag: true, duur: 0.22, r: 0.62 + Math.random() * 0.3, g: 0.86, b: 1 }); } }
      if (this.hagelObj?.visible) { this.hagelT -= dt; this.hagelObj.material.opacity = Math.max(0, this.hagelT / 0.18); if (this.hagelT <= 0) this.hagelObj.visible = false; }
    }
    // korte effecten (explosies, rookwolken)
    for (let i = this.effecten.length - 1; i >= 0; i--) {
      const f = this.effecten[i]; f.t += dt; const p = f.t / f.duur;
      if (p >= 1) { this.scene.remove(f.mesh); f.tex.dispose(); this.effecten.splice(i, 1); continue; }
      if (f.plof) { if (p < 0) continue; const k = p < 0.25 ? 0.35 + 0.65 * Math.sin(p * 6.283) : 1 + (p - 0.25) * 0.15; f.mesh.visible = true; f.mesh.scale.set(k, k, 1); f.mesh.position.x += f.vx * dt; f.mesh.position.y += f.vy * dt; f.mesh.material.opacity = Math.min(1, (1 - p) * 2.6); continue; }
      if (f.ring) { const k = f.ring * (1 - (1 - p) * (1 - p)); f.mesh.scale.set(k, k, 1); f.mesh.material.opacity = 0.7 * (1 - p); continue; }
      const fr = f.frame !== undefined ? f.frame : Math.min(f.frames - 1, Math.floor(p * f.frames)); f.tex.offset.x = fr / f.frames;
      if (f.vy) { f.mesh.position.y += f.vy * dt; f.mesh.position.x += (f.vx || 0) * dt; f.mesh.scale.setScalar(1 + p * 0.6); }
      if (f.vervaag) f.mesh.material.opacity = 0.85 * (1 - p);
    }
    this.huis?.teken(dt); if (sp) this.tekenZones(dt); this.stapLucht(dt);
    this.stof.stap(dt); this.gloed.stap(dt); this.gruisD.stap(dt);
    // camera (recht van opzij, zonder perspectief)
    const c = this.cam, k = 1 - Math.exp(-dt * (c.snel || 3));
    for (const [a, b] of [['x', 'doelX'], ['y', 'doelY'], ['zicht', 'doelZicht']]) { if (!Number.isFinite(c[b])) c[b] = Number.isFinite(c[a]) ? c[a] : a === 'zicht' ? this.standaardZicht : a === 'x' ? W / 2 : 300; if (!Number.isFinite(c[a])) c[a] = c[b]; } // vangnet: nooit een kapotte camera
    c.zicht += (c.doelZicht - c.zicht) * k;
    const halfB = c.zicht / 2, halfH = halfB / this.aspect;
    // de bovenbalk bedekt ~64 schermpixels: het beeld schuift zoveel omhoog dat het doel eronder in het midden staat
    const hud = 64 * c.zicht / this.b * 0.5;
    // het beeld houdt op waar het veld ophoudt: links, rechts en onder nooit lege grond (staand en ver weg blijft de grond wel boven de knoppen)
    const onder = Math.min(0, 170 - 175 * c.zicht / this.b), dx = halfB * 2 >= W ? W / 2 : Math.max(halfB, Math.min(W - halfB, c.doelX)), dy = Math.max(halfH + onder, Math.min(H + 100 - halfH, c.doelY + hud));
    c.x += (dx - c.x) * k; c.y += (dy - c.y) * k; c.schud *= Math.exp(-dt * 7);
    const cx = halfB * 2 >= W ? W / 2 : Math.max(halfB, Math.min(W - halfB, c.x + (Math.random() - 0.5) * c.schud)), cy = c.y + (Math.random() - 0.5) * c.schud;
    Object.assign(this.camera, { left: cx - halfB, right: cx + halfB, top: cy + halfH, bottom: cy - halfH }); this.camera.updateProjectionMatrix();
    for (const l of this.lagen || []) l.m.position.set(cx * l.px + 180, l.y + (cy - 260) * l.py, l.m.position.z);
    this.renderer.render(this.scene, this.camera);
  }
  naarWereld(px, py) { return { x: this.camera.left + (px / this.b) * (this.camera.right - this.camera.left), y: this.camera.top - (py / this.h) * (this.camera.top - this.camera.bottom) }; }
  naarScherm(x, y) { return { x: (x - this.camera.left) / (this.camera.right - this.camera.left) * this.b, y: (this.camera.top - y) / (this.camera.top - this.camera.bottom) * this.h }; }
}
