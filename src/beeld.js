// Alles wat je ziet, in 2D-cartoonstijl van opzij (three.js met een rechte camera, zonder perspectief).
// Figuren, huizen, wijk, bodem en tuin: gerenderd in Blender uit modellen van Poly Haven, Quaternius en Poly Pizza (tools/blender). Wapens, raketten, mijnen, vaten, vliegtuig, rook en explosies: Kenney 2D-pakketten en gerenderde modellen.
import { HuisBeeld } from './huisbeeld.js';
import * as THREE from '../lib/three.module.js';
import { W, H, WATER, maakVeld } from './wereld.js';
import { LIJF, WAPENS, FIGUUR } from './regels.js';
import { VERSIE } from './versies.js';

export const KLEUR = [0x2f7de1, 0xe0453a];
export const KLEUR_CSS = ['#2f7de1', '#e0453a'];
const FIGHOOGTE = 46;                 // zichtbare hoogte van een figuur
const HOUDING = { idle: 0, walk0: 1, jump: 9, fall: 10, hurt: 11, hold: 12, cheer0: 13, cheer1: 14, fallDown: 15, down: 16, duck: 17, think: 18, show: 19 };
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
    const mooi = ['wijk', 'ver', 'grond', 'gras', ...FIGUUR.flat().map(f => 'fig_' + f), ...FIGUUR.flat().map(f => 'mik_' + f), 's_grafsteen'], namen = [...mooi, 'raket', 'raket_groen', 'bommetje', 'mijn', 'mijn_aan', 'vat', 'w_granaat', 'w_dynamiet', 'w_bazooka', 'w_shotgun', 'w_heli', 'w_vuurpijl', 'w_molotov', 'w_brander', 'w_gasfles', 'w_knalmat', 'w_maaier', 'w_mest', 'w_napalm', 'w_kist', 'w_ehbo', 'w_parachute', 'vliegtuig1', 'vliegtuig2', 'vliegtuig3', 'explosie', 'rook_wit', 'rook_zwart', 'vlam'];
    let n = 0; const t = await Promise.all(namen.map(x => laad(mooi.includes(x) ? `./assets/mooi/${x}.webp?v=${VERSIE}` : `./assets/2d/${x}.png`, /^(wijk|ver|gras)$/.test(x)).then(r => { voortgang(++n / (namen.length + 1)); return r; })));
    this.tex = Object.fromEntries(namen.map((x, i) => [x, t[i]]));
    voortgang(1);
    this.stof = new Deeltjes(this.scene, 700, rondje(), false, 30); this.gloed = new Deeltjes(this.scene, 500, rondje(), true, 31); this.gruisD = new Deeltjes(this.scene, 500, brokje(), false, 29);
    this.huis = new HuisBeeld(this); await this.huis.laad();
    this.maakAchtergrond(); this.maakOever(); this.maakWater();
  }
  maat() {
    const b = this.houder.clientWidth || innerWidth, h = this.houder.clientHeight || innerHeight;
    this.renderer.setSize(b, h, false); Object.assign(this.renderer.domElement.style, { width: b + 'px', height: h + 'px' });
    this.b = b; this.h = h; this.aspect = b / h; this.standaardZicht = b < h ? 400 : 900;
  }

  koppel(spel) {
    this.ontkoppel(); this.spel = spel; this.maakVeld(spel.grond, maakVeld(spel.zaad).hoogte); this.maakGras(); this.huis.koppel(spel);
    for (const e of spel.eenheden) if (!e.dood) this.maakFiguur(e); else if (!e.verdronken) this.maakGraf(e);
    this.cam.doelZicht = this.standaardZicht;
  }
  ontkoppel() {
    for (const f of this.figuren.values()) this.scene.remove(f.groep);
    for (const m of [this.schoten, this.objecten, this.toestellen]) { for (const o of m.values()) this.scene.remove(o); m.clear(); }
    for (const g of this.graven?.values() || []) this.scene.remove(g.m); this.graven = new Map(); this.figuren.clear(); for (const e of this.effecten) this.scene.remove(e.mesh); this.effecten = [];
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
    const frag = kop + `
      float m1(vec2 p){ return texture2D(masker, p / maat).r; }
      void main(){
        vec2 p = vUv * maat; vec4 inf = texture2D(masker, vUv);
        float v = 0.0; for (int i = 0; i < 12; i++) { float h = float(i) * 0.5236; v += m1(p + vec2(cos(h), sin(h)) * (i % 2 == 0 ? 2.6 : 1.3)); } v /= 12.0;
        float a = smoothstep(0.42, 0.55, v); if (a < 0.02) discard;
        float diep = inf.b * 31.875, rand = inf.a, steen = smoothstep(0.5, 0.9, inf.g * 255.0 / 200.0), d; vec3 kl = grond(p, d);
        // steen: betonnen fundering en stoep (boven), grijze keien (diep)
        float n = rt(p / 3.0).r * 0.6 + rt(p / 1.3).g * 0.4; vec3 beton = mix(vec3(0.34, 0.33, 0.31), vec3(0.50, 0.48, 0.45), n);
        if (d < 9.0) beton *= 0.55 + 0.45 * smoothstep(0.0, 1.0, abs(fract(p.x / 12.0) - 0.5) * 24.0 - 0.6);
        vec4 vk = rt(p / 30.0); float lum = dot(kl, vec3(0.33)); vec3 kei = mix(vec3(0.20, 0.19, 0.19), vec3(0.36, 0.33, 0.30), rt(p / 9.0).r) * (0.75 + rt(p / 1.5).g * 0.35 + lum * 0.4) * (1.15 - vk.a * 0.5); kei *= 0.45 + 0.55 * smoothstep(0.02, 0.16, vk.b); // rots: ruw, met diepe spleten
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
  // achter het eiland: een brede sloot met een grasoever aan de overkant (was een kaal groen vlak)
  maakOever() {
    const water = new THREE.Mesh(new THREE.PlaneGeometry(W * 7, 1400), new THREE.MeshBasicMaterial({ color: 0x5b97a8 })); water.position.set(W / 2, 112 - 700, -30); water.renderOrder = -28; this.scene.add(water);
    for (const [y, z, kl, br] of [[104, -29, 0x8fa87c, 210], [98, -28, 0x6f8f5c, 270]]) { const t = this.tex.gras.clone(); t.needsUpdate = true; t.wrapS = THREE.RepeatWrapping; t.repeat.x = W * 7 / br; const m = vlak(t, W * 7, br * 28 / 320 * 1.3, 'onder', { color: kl }); m.position.set(W / 2, y, z); m.renderOrder = z + 2; this.scene.add(m); }
    const g = new THREE.Mesh(new THREE.PlaneGeometry(W * 7, 3), new THREE.MeshBasicMaterial({ color: 0xcfe6ea, transparent: true, opacity: 0.5, depthWrite: false })); g.position.set(W / 2, 99, -27); g.renderOrder = -25; this.scene.add(g);
  }
  maakWater() {
    this.waterUni = { tijd: { value: 0 }, peil: { value: WATER } };
    const geo = new THREE.PlaneGeometry(W * 6, 900); geo.translate(W / 2, -450 + WATER + 30, 0);
    const mat = new THREE.ShaderMaterial({ uniforms: this.waterUni, transparent: true, depthWrite: false,
      vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float tijd, peil; varying vec2 vP;
        void main(){
          float g1 = peil + 4.0 + sin(vP.x * 0.03 + tijd * 1.6) * 5.0 + sin(vP.x * 0.071 - tijd * 1.1) * 2.5;
          if (vP.y > g1) discard;
          float d = g1 - vP.y; vec3 kl = mix(vec3(0.10, 0.36, 0.46), vec3(0.02, 0.10, 0.18), clamp(d / 110.0, 0.0, 1.0));
          float kam = 1.0 - smoothstep(0.0, 4.0, d); kl = mix(kl, vec3(0.70, 0.88, 0.92), kam * 0.85);
          float g2 = g1 - 26.0 + sin(vP.x * 0.045 + tijd * 2.0) * 4.0; kl = mix(kl, vec3(0.75, 0.9, 1.0), (1.0 - smoothstep(0.0, 2.5, abs(vP.y - g2))) * 0.6);
          gl_FragColor = vec4(kl, mix(0.82, 0.97, clamp(d / 60.0, 0.0, 1.0)));
          #include <colorspace_fragment>
        }` });
    this.water = new THREE.Mesh(geo, mat); this.water.position.z = 20; this.water.renderOrder = 40; this.scene.add(this.water);
  }

  // ---------- figuren ----------
  maakFiguur(e) {
    const tex = (this.tex['fig_' + e.fig] || this.tex.fig_male1).clone(); tex.needsUpdate = true; tex.repeat.set(1 / 5, 1 / 4);
    const hoog = FIGHOOGTE * 128 / 94, breed = hoog * 96 / 128;
    const lijf = vlak(tex, breed, hoog, 'onder'); lijf.renderOrder = 20; lijf.position.z = 5;
    const groep = new THREE.Group(); groep.add(lijf); groep.position.set(e.x, e.y, 0);
    // mikhoudingen: wapen echt in de handen, per richthoek een plaatje (6 x 6 van 288 x 256)
    const mt = (this.tex['mik_' + e.fig] || this.tex.mik_male1).clone(); mt.needsUpdate = true; mt.repeat.set(1 / 6, 1 / 6);
    const mik = vlak(mt, hoog * 288 / 256, hoog, 'onder'); mik.renderOrder = 20; mik.position.z = 5; mik.visible = false; groep.add(mik);
    for (const m of [lijf, mik]) m.geometry.translate(0, -hoog * 41 / 256, 0); // onder de voeten is het plaatje leeg: voeten op de grond (zweefde 10 boven de vloer, 30-12)
    // naam en levens in de teamkleur, zoals in de klassieke spellen
    const c = document.createElement('canvas'); c.width = 512; c.height = 150; const lt = new THREE.CanvasTexture(c); lt.colorSpace = THREE.SRGBColorSpace; const label = vlak(lt, 64, 18.75); label.renderOrder = 60; label.position.set(0, FIGHOOGTE + 16, 8);
    groep.add(label);
    const wapen = vlak(this.tex.w_bazooka, 30, 4); wapen.renderOrder = 21; wapen.position.z = 6; wapen.visible = false; groep.add(wapen);
    this.scene.add(groep);
    const f = { e, groep, lijf, tex, mik, mt, label, c, wapen, frame: -1, hpGetekend: -1, flits: 0, loopT: 0 };
    this.figuren.set(e.id, f); this.tekenLabel(f); return f;
  }
  tekenLabel(f) {
    const g = f.c.getContext('2d'), e = f.e; g.clearRect(0, 0, 512, 150); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    // wit met een dikke rand in de teamkleur: leesbaar tegen lucht, huis en gras
    g.font = '800 60px ui-rounded, "Nunito", system-ui, sans-serif'; g.lineWidth = 18; g.strokeStyle = ['#173f8f', '#94201a'][e.team]; g.strokeText(e.naam, 256, 54, 480); g.fillStyle = '#ffffff'; g.fillText(e.naam, 256, 54, 480);
    f.naamB = Math.max(120, Math.min(480, g.measureText(e.naam).width) + 24) / 8; // breedte in wereldmaat bij schaal 1
    const p = Math.max(0, Math.min(1, e.hp / e.max)); g.fillStyle = '#2b1d12'; g.beginPath(); g.roundRect(176, 104, 160, 34, 17); g.fill(); if (p > 0) { g.fillStyle = p > 0.5 ? '#7ed33d' : p > 0.25 ? '#f5b52e' : '#ee4b35'; g.beginPath(); g.roundRect(183, 111, Math.max(20, 146 * p), 20, 10); g.fill(); }
    f.label.material.map.needsUpdate = true; f.hpGetekend = e.hp;
  }
  // Namen op elk toestel en bij elke zoom minstens 15 punten hoog; staan er twee vlak naast elkaar, dan schuift de een boven de ander
  zetNamen() {
    const maat = Math.max(0.8, 2 * this.cam.zicht / this.b), hoog = 17 * maat, gehad = [];
    for (const f of [...this.figuren.values()].filter(f => f.label.visible && f.groep.visible).sort((p, q) => p.e.x - q.e.x)) {
      let y = f.e.y + FIGHOOGTE - 3 + 9.4 * maat; const b = f.naamB * maat;
      for (let n = 0; n < 8; n++) { const bots = gehad.find(k => Math.abs(k.x - f.e.x) < (k.b + b) / 2 && Math.abs(k.y - y) < hoog * 0.98); if (!bots) break; y = bots.y + hoog; }
      gehad.push({ x: f.e.x, y, b }); f.label.scale.set(maat, maat, 1); f.labelY = f.labelY === undefined ? y - f.e.y : f.labelY + (y - f.e.y - f.labelY) * 0.2; f.label.position.y = f.labelY + (f.wip || 0);
    }
  }
  zetFrame(f, i) { if (f.frame === i) return; f.frame = i; f.tex.offset.set((i % 5) / 5, 1 - (Math.floor(i / 5) + 1) / 4); }
  verwijderFiguur(id) { const f = this.figuren.get(id); if (f) { this.scene.remove(f.groep); this.figuren.delete(id); } }
  // Grafsteen met naam op de plek waar iemand sneuvelde; zakt mee als de grond eronder weggaat
  maakGraf(e, val = false) {
    if (this.graven.has(e.id)) return; const c = document.createElement('canvas'), im = this.tex.s_grafsteen.image; c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    g.font = '800 27px ui-rounded, system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.35)'; g.fillText(e.naam, c.width / 2 + 1, c.height * 0.63 + 1, 96); g.fillStyle = '#3a3733'; g.fillText(e.naam, c.width / 2, c.height * 0.63, 96);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = vlak(t, 40, 35, 'onder'); m.renderOrder = 23; m.position.set(e.x, e.y + (val ? 70 : 0), 4); this.scene.add(m); this.graven.set(e.id, { m, e, vy: 0, klaar: !val });
    if (val) for (let i = 0; i < 16; i++) this.stof.zet({ x: e.x + (Math.random() - 0.5) * 24, y: e.y + 6 + Math.random() * 20, vx: (Math.random() - 0.5) * 50, vy: 15 + Math.random() * 30, maat: 7 + Math.random() * 8, groei: 1.5, vervaag: true, duur: 1 + Math.random() * 0.6, r: 0.93, g: 0.92, b: 0.9 });
  }
  stapGraven(dt) {
    for (const [id, q] of this.graven) {
      if (!q.e.dood || !this.spel.eenheden.includes(q.e)) { this.scene.remove(q.m); this.graven.delete(id); continue; }
      const p = q.m.position; let y = Math.round(p.y) + 2; const onder = y - 60; while (y > onder && !this.spel.vastF(p.x, y - 1)) y--;
      if (p.y > y + 0.5) { q.vy -= 900 * dt; p.y = Math.max(y, p.y + q.vy * dt); q.lucht = true; } else { if (q.lucht) { q.lucht = false; this.cam.schud = Math.max(this.cam.schud, 2.5); } p.y = y; q.vy = 0; }
    }
  }
  herstelFiguren() {
    for (const [id, f] of this.figuren) if (!this.spel.eenheden.includes(f.e)) this.verwijderFiguur(id);
    for (const e of this.spel.eenheden) { if (e.dood) continue; let f = this.figuren.get(e.id); if (!f) f = this.maakFiguur(e); f.e = e; f.groep.visible = true; f.groep.position.set(e.x, e.y, 0); f.lijf.material.opacity = 1; f.dood = 0; this.tekenLabel(f); }
    this.werkVeldBij(this.spel.grond, { x0: 0, y0: 0, x1: W - 1, y1: H - 1 }); this.spoelVeld();
  }

  // ---------- effecten ----------
  effect(tex, frames, x, y, maat, duur, z = 35, extra = {}) {
    const t = tex.clone(); t.needsUpdate = true; t.repeat.set(1 / frames, 1); const { beweeg, ...mat } = extra;
    const m = vlak(t, maat, maat, 'midden', mat); m.position.set(x, y, z); m.renderOrder = z; this.scene.add(m);
    this.effecten.push({ mesh: m, tex: t, frames, t: 0, duur, ...extra.beweeg });
  }
  ontploffing({ x, y, wapen, straal }) {
    const groot = straal > 30;
    if (wapen === 'mestbom') { for (let i = 0; i < 26; i++) this.gruisD.zet({ x, y, vx: (Math.random() - 0.5) * 260, vy: Math.random() * 240, zw: 700, maat: 3 + Math.random() * 5, duur: 1.1, draai: 4, r: 0.20, g: 0.14, b: 0.04 }); return; }
    if (wapen === 'vuurwerk') { this.gloed.zet({ x, y, vx: 0, vy: 0, maat: 150, krimp: true, duur: 0.35, r: 1, g: 0.95, b: 0.8 }); this.cam.schud = Math.max(this.cam.schud, 6); for (let i = 0; i < 70; i++) { const h = Math.random() * Math.PI * 2, v = 60 + Math.random() * 260, k = [[1, 0.3, 0.25], [1, 0.85, 0.3], [0.4, 1, 0.5], [0.5, 0.65, 1]][i % 4]; this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v, zw: 120, wrijving: 1.2, maat: 5 + Math.random() * 4, krimp: true, duur: 0.8 + Math.random() * 0.8, r: k[0], g: k[1], b: k[2] }); } return; }
    if (wapen === 'ster' || wapen === 'rotje' || wapen === 'napalmbom' || wapen === 'brandbom') { const n = wapen === 'ster' ? 8 : 20; this.gloed.zet({ x, y, vx: 0, vy: 0, maat: wapen === 'ster' ? 24 : 55, krimp: true, duur: 0.18, r: 1, g: 0.8, b: 0.4 }); for (let i = 0; i < n; i++) { const h = Math.random() * Math.PI, v = 40 + Math.random() * 170; this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v, zw: 380, maat: 4 + Math.random() * 5, krimp: true, duur: 0.4 + Math.random() * 0.4, r: 1, g: 0.45 + Math.random() * 0.4, b: 0.12 }); } this.cam.schud = Math.max(this.cam.schud, wapen === 'rotje' ? 3 : 2); return; }
    if (groot) { this.gloed.zet({ x, y, vx: 0, vy: 0, maat: straal * 5, krimp: true, duur: 0.22, r: 1, g: 0.92, b: 0.7 }); this.ring(x, y, straal * 3.2); }
    this.effect(this.tex.explosie, 9, x, y + straal * 0.2, straal * (groot ? 3.4 : 2.6), 0.6, 36);
    for (let i = 0; i < (groot ? 8 : 3); i++) this.effect(this.tex.rook_wit, 6, x + (Math.random() - 0.5) * straal, y + Math.random() * straal * 0.5, straal * (1 + Math.random()), 1.6 + Math.random(), 34, { opacity: 0.85, beweeg: { vy: 25 + Math.random() * 25, vx: (Math.random() - 0.5) * 20, vervaag: true, frame: Math.floor(Math.random() * 6) } });
    for (let i = 0; i < Math.min(60, 10 + straal * 1.2); i++) {
      const h = Math.random() * Math.PI, v = (0.4 + Math.random()) * straal * 7, gras = Math.random() < 0.25;
      this.gruisD.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 80, zw: 760, maat: 3 + Math.random() * (groot ? 7 : 4), duur: 1.1 + Math.random() * 0.6, draai: (Math.random() - 0.5) * 14, r: gras ? 0.4 : 0.66, g: gras ? 0.72 : 0.38, b: gras ? 0.22 : 0.18 });
    }
    for (let i = 0; i < (groot ? 18 : 6); i++) { const h = Math.random() * Math.PI * 2, v = Math.random() * straal * 5; this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 60, zw: 300, maat: 3 + Math.random() * 4, krimp: true, duur: 0.5 + Math.random() * 0.6, helder: true, r: 1, g: 0.7, b: 0.25 }); }
    this.cam.schud = Math.max(this.cam.schud, Math.min(16, straal * 0.3));
  }
  ring(x, y, tot) { // schokgolf
    const m = new THREE.Mesh(this.ringGeo ||= new THREE.RingGeometry(0.86, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false })); m.position.set(x, y, 12); m.renderOrder = 37; this.scene.add(m); this.effecten.push({ mesh: m, tex: { dispose() { }, offset: {} }, frames: 1, t: 0, duur: 0.42, ring: tot });
  }
  // vuur, rook en stank van dit moment, plus de vlammenstraal
  tekenZones(dt) {
    const sp = this.spel, links = this.camera.left - 60, rechts = this.camera.right + 60;
    for (const z of sp.zones || []) {
      if (z.x < links || z.x > rechts) continue; const kans = (perS) => Math.random() < perS * dt;
      if (z.soort === 'vuur') { const k = 0.6 + z.leeft * 0.2;
        if (kans(26)) this.gloed.zet({ x: z.x + (Math.random() - 0.5) * 12, y: z.y + 1, vx: (Math.random() - 0.5) * 14, vy: 26 + Math.random() * 34, maat: (12 + Math.random() * 9) * k, krimp: true, duur: 0.45 + Math.random() * 0.35, r: 1, g: 0.30 + Math.random() * 0.28, b: 0.05 });
        if (kans(12)) this.gloed.zet({ x: z.x + (Math.random() - 0.5) * 7, y: z.y + 2, vx: 0, vy: 30, maat: 9 * k, krimp: true, duur: 0.3, r: 1, g: 0.85, b: 0.35 });
        if (kans(3.5)) this.stof.zet({ x: z.x, y: z.y + 24, vx: (sp.wind || 0) * 24 + (Math.random() - 0.5) * 8, vy: 30 + Math.random() * 16, maat: 9, groei: 2.4, vervaag: true, duur: 2.2, r: 0.13, g: 0.12, b: 0.12 });
      } else if (z.soort === 'rook') { if (kans(2.2 * z.leeft / 3 + 0.5)) this.stof.zet({ x: z.x + (Math.random() - 0.5) * 8, y: z.y + 2, vx: (sp.wind || 0) * 22, vy: 20 + Math.random() * 12, maat: 6, groei: 3, vervaag: true, duur: 2.8, r: 0.30, g: 0.29, b: 0.28 }); }
      else if (z.soort === 'mest') { if (kans(20)) { const h = Math.random() * 6.28, q = Math.sqrt(Math.random()) * z.r * 0.8, d = Math.random() * 0.12; this.stof.zet({ x: z.x + Math.cos(h) * q, y: z.y + Math.sin(h) * q * 0.7, vx: Math.cos(h + 1.6) * 9, vy: Math.sin(h + 1.6) * 7 + 4, maat: 19 + Math.random() * 12, groei: 0.5, vervaag: true, duur: 1.7, r: 0.28 + d, g: 0.46 + d, b: 0.08 }); } }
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
  // Pakketje gepakt: het plaatje van wat erin zat zweeft omhoog
  toonGepakt(e, inhoud) {
    const tex = this.tex[inhoud === 'levens' ? 'w_ehbo' : WAPENS[inhoud].beeld] || this.tex.w_kist, i = tex.image, v = Math.max(i.width, i.height), m = vlak(tex.clone(), 34 * i.width / v, 34 * i.height / v); m.material.map.needsUpdate = true;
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
        if (e.dood) { f.mik.visible = false; f.lijf.visible = !(f.dood > 1.3); if (!e.verdronken && (f.dood || 0) <= 1.3 && (f.dood || 0) + dt > 1.3) this.maakGraf(e, true); f.dood = (f.dood || 0) + dt; this.zetFrame(f, HOUDING.down); f.label.visible = false; f.wapen.visible = false; f.lijf.material.opacity = Math.max(0.35, 1 - f.dood); if (e.verdronken) f.groep.visible = false; continue; }
        f.flits = Math.max(0, f.flits - dt);
        let frame;
        if (f.flits > 0) frame = HOUDING.hurt;
        else if (e.vliegt) frame = e.vy > 0 ? HOUDING.jump : HOUDING.fall;
        else if (f.loopt) { f.loopT += dt * 12; frame = 1 + Math.floor(f.loopT) % 8; }
        else if (f.juich) frame = Math.floor(this.klok * 4) % 2 ? HOUDING.cheer0 : HOUDING.cheer1;
        else if (a === e && f.richt !== undefined) frame = HOUDING.hold;
        else frame = HOUDING.idle;
        this.zetFrame(f, frame);
        // wapen in de hand van wie aan de beurt is
        { // geraakt en weggeblazen: tuimelen; hard landen: even indeuken
          const snel = Math.hypot(e.vx, e.vy); if (e.vliegt && f.flits > 0.35 && snel > 160) f.tuimel = Math.sign(e.vx || 1) * -Math.min(14, 5 + snel / 60);
          if (e.vliegt && f.tuimel) f.rol = (f.rol || 0) + f.tuimel * dt; else { if (f.vloog) f.deuk = f.tuimel ? 1 : 0.55; f.tuimel = 0; f.rol = 0; }
          f.vloog = e.vliegt; f.deuk = Math.max(0, (f.deuk || 0) - dt * 4.5); const q = f.rol || 0, d2 = Math.sin(f.deuk * Math.PI) * 0.32;
          f.lijf.rotation.z = q; f.lijf.position.x = Math.sin(q) * 19; f.lijf.position.y = 19 - Math.cos(q) * 19; f.lijf.scale.y = 1 - d2; f.lijf.scale.x = e.kijk * (1 + d2 * 0.8);
          if (f.tuimel) this.zetFrame(f, HOUDING.hurt);
        }
        const mikt = a === e && f.richt !== undefined && !e.vliegt && f.flits <= 0; let m = -1; f.wapen.visible = false;
        if (mikt) {
          const rij = { bazooka: 0, homing: 0, shotgun: 11, granaat: 22 }[f.wapenNaam];
          if (rij !== undefined) m = rij + Math.max(0, Math.min(10, Math.round((f.richt * 180 / Math.PI + 80) / 16.5)));
          else { // iets in de handen: dynamiet, mijn, walkietalkie, afstandsbediening
            m = 33; f.wapen.visible = true; const t = this.tex[WAPENS[f.wapenNaam]?.beeld] || this.tex.w_dynamiet;
            if (f.wapen.material.map !== t) { f.wapen.material.map = t; const v = t.image.width / t.image.height, mx = 13; f.wapen.geometry.dispose(); f.wapen.geometry = new THREE.PlaneGeometry(v > 1 ? mx : mx * v, v > 1 ? mx / v : mx); }
            const st = f.wapenNaam === 'brander', br = st ? 1.9 : ['gasfles', 'mestbom', 'maaier'].includes(f.wapenNaam) ? 1.5 : 1.25; // brander draait mee met de richting
            f.wapen.position.set((12 + (st ? Math.cos(f.richt) * 8 : 0)) * e.kijk, 22 + (st ? Math.sin(f.richt) * 8 : 0), 6); f.wapen.rotation.z = st ? f.richt * e.kijk : 0; f.wapen.scale.set(e.kijk * br, br, 1);
          }
        } else if (!f.loopt && !e.vliegt && !f.juich && f.flits <= 0) { // stil naast een muurtje: wegduiken
          if (!(f.dekT > this.klok)) { f.dekT = this.klok + 0.3; f.dek = sp.dekking(e); }
          if (f.dek && !(a === e && sp.beurt.fase === 'actie')) { m = 34; f.mik.scale.x = f.dek; }
        } else f.dekT = 0;
        f.mik.visible = m >= 0; f.lijf.visible = m < 0;
        if (m >= 0) { f.mt.offset.set((m % 6) / 6, 1 - (Math.floor(m / 6) + 1) / 6); if (m !== 34) f.mik.scale.x = e.kijk; f.mik.scale.y = m === 34 ? 0.86 : 1; }
        f.label.visible = true; f.wip = a === e && sp.beurt.fase !== 'na' ? Math.sin(this.klok * 5) * 2.5 : 0;
      }
      // projectielen
      for (const [s, m] of this.schoten) if (!sp.schoten.includes(s)) { this.scene.remove(m); this.schoten.delete(s); }
      this.zetNamen(); this.stapZweef(dt);
      for (const s of sp.schoten) {
        let m = this.schoten.get(s);
        if (!m) {
          const k = s.wapen, def = { bazooka: ['raket', 30, 8.4], homing: ['raket_groen', 30, 7.7], granaat: ['w_granaat', 9, 15], dynamiet: ['w_dynamiet', 10, 20], bom: ['bommetje', 20, 13], helibom: ['bommetje', 24, 16], vuurwerk: ['w_vuurpijl', 11, 28], brandbom: ['w_molotov', 8, 22], gasfles: ['w_gasfles', 13, 21], mestbom: ['w_mest', 17, 18], napalmbom: ['w_napalm', 13, 16], ster: ['vlam', 5, 5] }[k] || ['bommetje', 18, 12];
          m = vlak(this.tex[def[0]], def[1], def[2]); m.renderOrder = 25; m.position.z = 7; this.scene.add(m); this.schoten.set(s, m);
        }
        m.position.set(s.x, s.y, 7);
        if (s.wapen === 'ster') { const [a, b, c] = [[1, 0.25, 0.2], [1, 0.85, 0.25], [0.35, 0.95, 0.45], [0.45, 0.6, 1]][s.kleur || 0]; m.visible = false; for (let q = 0; q < 2; q++) this.gloed.zet({ x: s.x, y: s.y, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.5) * 14, maat: q ? 9 : 5, krimp: true, duur: q ? 0.12 : 0.55, r: a, g: b, b: c }); }
        else if (s.wapen === 'vuurwerk') { m.rotation.z = Math.atan2(s.vy, s.vx) - Math.PI / 2; for (let q = 0; q < 2; q++) this.gloed.zet({ x: s.x - Math.cos(m.rotation.z + 1.57) * 14, y: s.y - Math.sin(m.rotation.z + 1.57) * 14, vx: (Math.random() - 0.5) * 60 - s.vx * 0.1, vy: (Math.random() - 0.5) * 60 - s.vy * 0.1, maat: 5, krimp: true, duur: 0.45, r: 1, g: 0.75, b: 0.3 }); }
        else if (['brandbom', 'napalmbom', 'mestbom', 'gasfles'].includes(s.wapen)) { if (!s.stil) m.rotation.z -= dt * 9 * Math.sign(s.vx || 1); if (s.wapen === 'brandbom' || s.wapen === 'napalmbom') this.gloed.zet({ x: s.x, y: s.y + 6, vx: (Math.random() - 0.5) * 30, vy: 40, maat: 7, krimp: true, duur: 0.35, r: 1, g: 0.5, b: 0.12 }); }
        else if (s.wapen === 'granaat' || s.wapen === 'dynamiet') { if (!s.stil) m.rotation.z -= dt * 8 * Math.sign(s.vx || 1); if (Math.random() < 0.6) this.gloed.zet({ x: s.x + 3, y: s.y + 9, vx: (Math.random() - 0.5) * 30, vy: 30, maat: 3, krimp: true, duur: 0.3, helder: true, r: 1, g: 0.8, b: 0.3 }); }
        else { m.rotation.z = Math.atan2(s.vy, s.vx); if (s.wapen === 'bazooka' || s.wapen === 'homing') this.stof.zet({ x: s.x - Math.cos(m.rotation.z) * 14, y: s.y - Math.sin(m.rotation.z) * 14, vx: 0, vy: 8, maat: 5, groei: 2, vervaag: true, duur: 0.8, r: 0.92, g: 0.92, b: 0.92 }); }
      }
      // mijnen en vaten
      for (const o of sp.objecten) {
        let m = this.objecten.get(o.id);
        if (!m && o.soort === 'pakket') { m = vlak(this.tex[o.inhoud === 'levens' ? 'w_ehbo' : 'w_kist'], 24, 24, 'onder'); const p = vlak(this.tex.w_parachute, 58, 58, 'onder'); p.position.set(0, 20, -0.1); p.renderOrder = 17; m.add(p); m.doek = p; m.renderOrder = 18; this.scene.add(m); this.objecten.set(o.id, m); }
        if (o.soort === 'pakket') { m.doek.visible = !!o.parachute; m.rotation.z = o.parachute ? Math.sin(this.klok * 2 + o.id) * 0.1 : 0; }
        if (!m) { m = o.soort === 'maaier' ? vlak(this.tex.w_maaier, 40, 27, 'onder') : o.soort === 'knalmat' ? vlak(this.tex.w_knalmat, 26, 8, 'onder') : o.soort === 'mijn' ? vlak(this.tex.mijn, 20, 8, 'onder') : vlak(this.tex.vat, 18, 22, 'onder'); m.renderOrder = 18; this.scene.add(m); this.objecten.set(o.id, m); }
        m.visible = !o.weg; m.position.set(o.x, o.y - 1, 3);
        if (o.soort === 'maaier') { m.scale.x = o.kijk; m.rotation.z = Math.sin(this.klok * 60) * 0.03; if (Math.random() < 0.7) this.gruisD.zet({ x: o.x - o.kijk * 16, y: o.y + 6, vx: -o.kijk * (60 + Math.random() * 120), vy: 60 + Math.random() * 110, zw: 520, maat: 2.5 + Math.random() * 2, duur: 0.7, draai: 9, r: 0.16, g: 0.42, b: 0.07 }); }
        if (o.soort === 'knalmat') m.rotation.z = Math.sin(this.klok * 40 + o.x) * 0.25;
        if (o.soort === 'mijn') m.material.map = (o.lont >= 0 ? Math.floor(this.klok * 10) % 2 : (o.gewapend && Math.floor(this.klok * 1.5) % 2)) ? this.tex.mijn_aan : this.tex.mijn;
      }
      // vliegtuig (neus altijd vooruit) en helikopter
      for (const [v, m] of this.toestellen) if (!sp.vliegers.includes(v)) { this.scene.remove(m); this.toestellen.delete(v); }
      for (const v of sp.vliegers) {
        let m = this.toestellen.get(v);
        if (!m) { m = v.soort === 'vliegtuig' ? vlak(this.tex.vliegtuig1, 88, 73) : vlak(this.tex.w_heli, 96, 33); m.renderOrder = 45; this.scene.add(m); this.toestellen.set(v, m); }
        m.visible = !(v.wacht > 0); m.position.set(v.x, v.y, 15);
        if (v.soort === 'vliegtuig') { m.scale.x = v.richting; m.material.map = this.tex['vliegtuig' + (1 + Math.floor(this.klok * 18) % 3)]; m.rotation.z = Math.sin(this.klok * 3) * 0.04; }
        else { m.scale.x = Math.abs(v.draai) < 0.15 ? 0.15 * Math.sign(v.draai || 1) : v.draai; m.rotation.z = v.kantel; m.position.y += Math.sin(this.klok * 6) * 1.2; if (Math.random() < 0.3) this.stof.zet({ x: v.x, y: v.y - 16, vx: (Math.random() - 0.5) * 60, vy: -40, maat: 4, groei: 1.5, vervaag: true, duur: 0.6, r: 0.9, g: 0.9, b: 0.9 }); }
      }
      if (this.hagelObj?.visible) { this.hagelT -= dt; this.hagelObj.material.opacity = Math.max(0, this.hagelT / 0.18); if (this.hagelT <= 0) this.hagelObj.visible = false; }
    }
    // korte effecten (explosies, rookwolken)
    for (let i = this.effecten.length - 1; i >= 0; i--) {
      const f = this.effecten[i]; f.t += dt; const p = f.t / f.duur;
      if (p >= 1) { this.scene.remove(f.mesh); f.tex.dispose(); this.effecten.splice(i, 1); continue; }
      if (f.ring) { const k = f.ring * (1 - (1 - p) * (1 - p)); f.mesh.scale.set(k, k, 1); f.mesh.material.opacity = 0.7 * (1 - p); continue; }
      const fr = f.frame !== undefined ? f.frame : Math.min(f.frames - 1, Math.floor(p * f.frames)); f.tex.offset.x = fr / f.frames;
      if (f.vy) { f.mesh.position.y += f.vy * dt; f.mesh.position.x += (f.vx || 0) * dt; f.mesh.scale.setScalar(1 + p * 0.6); }
      if (f.vervaag) f.mesh.material.opacity = 0.85 * (1 - p);
    }
    this.huis?.teken(dt); if (sp) { this.stapGraven(dt); this.tekenZones(dt); }
    this.stof.stap(dt); this.gloed.stap(dt); this.gruisD.stap(dt);
    if (this.waterUni) { this.waterUni.tijd.value = this.klok; this.waterUni.peil.value += ((sp?.water ?? WATER) - this.waterUni.peil.value) * Math.min(1, dt * 1.5); }
    // camera (recht van opzij, zonder perspectief)
    const c = this.cam, k = 1 - Math.exp(-dt * (c.snel || 3));
    for (const [a, b] of [['x', 'doelX'], ['y', 'doelY'], ['zicht', 'doelZicht']]) { if (!Number.isFinite(c[b])) c[b] = Number.isFinite(c[a]) ? c[a] : a === 'zicht' ? this.standaardZicht : a === 'x' ? W / 2 : 300; if (!Number.isFinite(c[a])) c[a] = c[b]; } // vangnet: nooit een kapotte camera
    c.zicht += (c.doelZicht - c.zicht) * k;
    const halfB = c.zicht / 2, halfH = halfB / this.aspect;
    // de bovenbalk bedekt ~64 schermpixels: het beeld schuift zoveel omhoog dat het doel eronder in het midden staat
    const hud = 64 * c.zicht / this.b * 0.5;
    const dx = Math.max(halfB - 150, Math.min(W + 150 - halfB, c.doelX)), dy = Math.max(halfH - 60 - 110 * c.zicht / this.b, Math.min(H + 100 - halfH, c.doelY + hud)); // ver uitgezoomd: de grond net boven de knoppen
    c.x += (dx - c.x) * k; c.y += (dy - c.y) * k; c.schud *= Math.exp(-dt * 7);
    const cx = c.x + (Math.random() - 0.5) * c.schud, cy = c.y + (Math.random() - 0.5) * c.schud;
    Object.assign(this.camera, { left: cx - halfB, right: cx + halfB, top: cy + halfH, bottom: cy - halfH }); this.camera.updateProjectionMatrix();
    for (const l of this.lagen || []) l.m.position.set(cx * l.px + 180, l.y + (cy - 260) * l.py, l.m.position.z);
    this.renderer.render(this.scene, this.camera);
  }
  naarWereld(px, py) { return { x: this.camera.left + (px / this.b) * (this.camera.right - this.camera.left), y: this.camera.top - (py / this.h) * (this.camera.top - this.camera.bottom) }; }
  naarScherm(x, y) { return { x: (x - this.camera.left) / (this.camera.right - this.camera.left) * this.b, y: (this.camera.top - y) / (this.camera.top - this.camera.bottom) * this.h }; }
}
