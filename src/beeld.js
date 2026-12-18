// Alles wat je ziet: veld, lucht, heuvels, figuren, torens, schoten en stofwolken (three.js).
import * as THREE from '../lib/three.module.js';
import { GLTFLoader, SkeletonUtils } from '../lib/three-addons.js';
import { MeshoptDecoder } from '../lib/meshopt_decoder.mjs';
import { W, H, WATER, TOREN } from './wereld.js';
import { SOORTEN, LIJF, WAPENS } from './regels.js';

export const KLEUR = [0x2f6fd6, 0xd23c32];          // blauw, rood
export const KLEUR_CSS = ['#2f6fd6', '#d23c32'];
const SCHAAL_FIGUUR = 15.5;
const SOORT_G = [0, 0, 128, 255, 190];
const RAND = [[2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, 2], [2, -2], [-2, -2], [3, 0], [-3, 0], [0, 3], [0, -3]];                          // KayKit-figuur → ca. 30 eenheden hoog

const laadModel = (() => {
  const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder); const cache = {};
  return (naam) => cache[naam] ||= l.loadAsync(`./assets/modellen/${naam}.glb`);
})();
const laadTex = (url, herhaal = true) => new Promise(ok => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; if (herhaal) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; ok(t); }));

// Rood team: blauwe vlakken in de kleurenkaart van Kenney rood maken
function roodeKaart(tex) {
  const img = tex.image, c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < d.data.length; i += 4) { const r = d.data[i], gr = d.data[i + 1], b = d.data[i + 2]; if (b > r + 25 && b > gr + 5) { d.data[i] = Math.min(255, b * 1.05); d.data[i + 1] = gr * 0.55; d.data[i + 2] = r * 0.7; } }
  g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = tex.flipY; t.magFilter = tex.magFilter; t.minFilter = tex.minFilter; return t;
}
function verfModel(obj, team) {
  if (team !== 1) return obj;
  obj.traverse(o => { if (o.isMesh && o.material?.map) { const m = o.material.clone(); m.map = (verfModel.kaart ||= new Map()).get(o.material.map) || roodeKaart(o.material.map); verfModel.kaart.set(o.material.map, m.map); o.material = m; } });
  return obj;
}

// Zachte rondjes voor stof, vuur en spetters
function rondjeTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,0.75)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

class Deeltjes {
  constructor(scene, max, additief) {
    this.max = max; this.d = [];
    const geo = new THREE.PlaneGeometry(1, 1);
    this.mat = new THREE.MeshBasicMaterial({ map: rondjeTex(), transparent: true, depthWrite: false, blending: additief ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, max); this.mesh.frustumCulled = false; this.mesh.count = 0;
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    this.mesh.renderOrder = additief ? 6 : 5; scene.add(this.mesh); this.m4 = new THREE.Matrix4(); this.kl = new THREE.Color();
  }
  zet(p) { if (this.d.length >= this.max) this.d.shift(); this.d.push({ t: 0, z: 2, zw: 0, groei: 0, ...p }); }
  stap(dt) {
    let n = 0;
    for (let i = this.d.length - 1; i >= 0; i--) {
      const p = this.d[i]; p.t += dt; if (p.t >= p.duur) { this.d.splice(i, 1); continue; }
      p.vy -= p.zw * dt; p.vx *= (1 - (p.wrijving || 0) * dt); p.vy *= (1 - (p.wrijving || 0) * dt); p.x += p.vx * dt; p.y += p.vy * dt;
    }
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
    this.cam = { x: W / 2, y: 420, zicht: 700, doelX: W / 2, doelY: 420, doelZicht: 700, schud: 0 };
    this.klok = 0; this.figuren = new Map(); this.schoten = new Map(); this.losse = [];
    const zon = new THREE.DirectionalLight(0xfff3dd, 2.4); zon.position.set(-300, 600, 500); this.scene.add(zon);
    this.scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x6a5a3a, 1.35));
    this.stof = new Deeltjes(this.scene, 700, false); this.gloed = new Deeltjes(this.scene, 500, true);
    window.addEventListener('resize', () => this.maat()); this.maat();
  }

  async laad(voortgang = () => {}) {
    const namen = ['bewegingen', 'knight', 'rogue', 'barbarian', 'mage', 'arrow', 'smokebomb', 'rocks-small', 'siege-catapult', 'siege-trebuchet',
      'tower-square-base', 'tower-square-mid-windows', 'tower-square-mid', 'tower-square-top-roof-high', 'flag-wide', 'stad-fountain-round-detail',
      'tree-large', 'tree-small', 'stad-tree-high', 'stad-tree-crooked', 'stad-tree', 'tower-hexagon-base', 'tower-hexagon-mid', 'tower-hexagon-roof', 'wall', 'stad-fence', 'stad-cart', 'rocks-large', 'sword_1handed', 'crossbow_2handed', 'staff', 'wall-half', 'blaster-a', 'blaster-h', 'blaster-p', 'grenade-b', 'piraat-cannon-mobile', 'piraat-cannon-ball', 'piraat-barrel', 'bullet-foam-tip-thick'];
    let klaar = 0; const tel = (p) => p.then(x => { voortgang(++klaar / (namen.length + 3)); return x; });
    const [mods, aarde, rots] = await Promise.all([
      Promise.all(namen.map(n => tel(laadModel(n)))),
      tel(laadTex('./assets/beeld/aarde.jpg')), tel(laadTex('./assets/beeld/rots.jpg')), tel(Promise.resolve())]);
    this.mod = Object.fromEntries(namen.map((n, i) => [n, mods[i]]));
    this.clips = Object.fromEntries(this.mod.bewegingen.animations.map(a => [a.name, a]));
    this.tex = { aarde, rots };
    this.maakHeuvels();
    this.maakWater();
  }

  maat() {
    const b = this.houder.clientWidth || window.innerWidth, h = this.houder.clientHeight || window.innerHeight;
    this.renderer.setSize(b, h, false); this.renderer.domElement.style.width = b + 'px'; this.renderer.domElement.style.height = h + 'px';
    this.camera.aspect = b / h; this.camera.updateProjectionMatrix(); this.b = b; this.h = h;
    // portret: minder breed zicht
    this.standaardZicht = b < h ? 380 : 640;
  }

  // ---------- het spel koppelen ----------
  koppel(spel) {
    this.ontkoppel(); this.spel = spel;
    this.maakVeld(spel.m);
    this.maakKampen(spel);
    for (const e of spel.eenheden) this.maakFiguur(e);
    this.cam.doelZicht = this.standaardZicht;
  }
  ontkoppel() {
    for (const f of this.figuren.values()) this.scene.remove(f.groep);
    for (const o of this.losse) this.scene.remove(o);
    for (const s of this.schoten.values()) this.scene.remove(s);
    this.figuren.clear(); this.schoten.clear(); this.losse = [];
    if (this.veldMesh) { this.scene.remove(this.veldMesh, this.schaduwMesh, this.achterMesh); this.veldTex.dispose(); this.achterTex.dispose(); }
    this.richtlijn = null; this.belegering = null;
  }
  voegToe(o) { this.scene.add(o); this.losse.push(o); return o; }

  // Het veld wordt vooraf uitgerekend in een textuur (RGBA): R = vast, G = soort (toren 1 px breder),
  // B = diepte onder de lucht erboven (x8), A = rand naast lucht. Zo hoeft de iPhone per pixel weinig te doen.
  vulVeld(m, x0, y0, x1, y1) {
    const d = this.veldData;
    for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) {
      let diep = 0;
      for (let y = H - 1; y >= Math.max(0, y0); y--) {
        const i = y * W + x, v = m[i];
        diep = v ? Math.min(31, diep + 1) : 0;
        if (y > y1) continue;
        d[i * 4] = v ? 255 : 0;
        let g = SOORT_G[v];
        if (g < 255 && (m[i - 1] === 3 || m[i + 1] === 3 || m[i - W] === 3 || m[i + W] === 3)) g = 255;
        d[i * 4 + 1] = g; d[i * 4 + 2] = diep * 8;
        let lucht = 0;
        if (v) for (const [dx, dy] of RAND) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < W && yy >= 0 && yy < H && !m[yy * W + xx]) lucht++; }
        d[i * 4 + 3] = lucht * 255 / RAND.length;
      }
    }
  }
  maakVeld(m) {
    this.veldData = new Uint8Array(W * H * 4); this.vulVeld(m, 0, 0, W - 1, H - 1);
    const tex = new THREE.DataTexture(this.veldData, W, H, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.needsUpdate = true;
    // Origineel: R = de heuvel zoals hij was (achterwand), G = diepte onder de oude bovenkant (x8)
    const org = new Uint8Array(W * H * 2);
    for (let x = 0; x < W; x++) { let top = 0; for (let y = H - 1; y >= 0; y--) if (m[y * W + x] && m[y * W + x] !== 3 && m[y * W + x] !== 4) { top = y; break; } for (let y = 0; y <= top; y++) { org[(y * W + x) * 2] = 255; org[(y * W + x) * 2 + 1] = Math.min(31, top - y) * 8; } }
    const atex = new THREE.DataTexture(org, W, H, THREE.RGFormat, THREE.UnsignedByteType); atex.magFilter = atex.minFilter = THREE.LinearFilter; atex.generateMipmaps = false; atex.needsUpdate = true;
    this.veldTex = tex;
    const uni = { origineel: { value: atex }, masker: { value: tex }, aarde: { value: this.tex.aarde }, rots: { value: this.tex.rots }, maat: { value: new THREE.Vector2(W, H) } };
    const vert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
    const frag = `
      uniform sampler2D masker, aarde, rots, origineel; uniform vec2 maat; varying vec2 vUv;
      float m1(vec2 p){ return texture2D(masker, p / maat).r; }
      float ruis(float x){ return fract(sin(x * 12.9898) * 43758.5453); }
      float golf(float x){ float i = floor(x), f = fract(x); return mix(ruis(i), ruis(i + 1.0), f * f * (3.0 - 2.0 * f)); }
      void main(){
        vec2 p = vUv * maat;
        vec4 inf = texture2D(masker, vUv);
        if (inf.g > 0.87) discard;
        float v = 0.25 * (m1(p + vec2(0.55, 0.55)) + m1(p + vec2(-0.55, 0.55)) + m1(p + vec2(0.55, -0.55)) + m1(p + vec2(-0.55, -0.55)));
        float a = smoothstep(0.3, 0.6, v); if (a < 0.02) discard;
        float diep = inf.b * 31.875, rand = inf.a, g = inf.g;
        float diepO = texture2D(origineel, vUv).g * 31.875;
        vec3 ar = texture2D(aarde, p / 230.0).rgb;
        ar = mix(vec3(0.47, 0.30, 0.17), ar * vec3(1.15, 0.98, 0.85), 0.6);
        ar *= mix(0.62, 1.0, clamp((p.y - 40.0) / 420.0, 0.0, 1.0));
        vec3 st = texture2D(rots, p / 110.0).rgb * vec3(0.92, 0.88, 0.82); st = mix(vec3(0.42, 0.40, 0.37), st, 0.85);
        float steen = smoothstep(0.3, 0.45, g) * (1.0 - smoothstep(0.62, 0.7, g));
        // schuilblokken: gemetseld, met voegen
        float blok = smoothstep(0.66, 0.72, g);
        vec2 bp = vec2(p.x + (mod(floor(p.y / 9.0), 2.0) * 8.0), p.y);
        float voeg = max(1.0 - smoothstep(0.0, 1.2, mod(bp.y, 9.0)), 1.0 - smoothstep(0.0, 1.2, mod(bp.x, 16.0)));
        vec3 sb = mix(vec3(0.70, 0.64, 0.55), texture2D(rots, p / 70.0).rgb * vec3(1.05, 0.98, 0.88), 0.45) * (1.0 - voeg * 0.45);
        vec3 kl = mix(mix(ar, st, steen), sb, blok);
        float gras = 7.5 + golf(p.x * 0.07) * 3.5 + golf(p.x * 0.45) * 1.2;
        float bijOud = 1.0 - smoothstep(gras + 2.0, gras + 9.0, diepO);
        float gr = (1.0 - smoothstep(gras - 1.2, gras + 0.4, diep)) * bijOud * (1.0 - steen) * (1.0 - blok);
        float zode = (1.0 - smoothstep(gras + 4.0, gras + 8.0, diep)) * bijOud * (1.0 - steen) * (1.0 - blok);
        kl *= 1.0 - zode * 0.3;
        vec3 g1 = vec3(0.42, 0.66, 0.20), g2 = vec3(0.27, 0.48, 0.14);
        vec3 grasKl = mix(g1, g2, clamp(diep / gras, 0.0, 1.0)) * (0.92 + 0.16 * golf(p.x * 1.3 + p.y * 0.7));
        kl = mix(kl, grasKl, gr);
        kl *= 1.0 - (1.0 - smoothstep(2.0, 7.0, diep)) * (1.0 - bijOud) * 0.25;
        kl *= 1.0 - rand * 0.55;
        gl_FragColor = vec4(kl, a);
        #include <colorspace_fragment>
      }`;
    const mat = new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: frag, transparent: true });
    const geo = new THREE.PlaneGeometry(W, H); geo.translate(W / 2, H / 2, 0);
    this.veldMesh = new THREE.Mesh(geo, mat); this.veldMesh.renderOrder = 1; this.scene.add(this.veldMesh);
    // zachte schaduw achter het veld voor diepte
    const smat = new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, transparent: true, depthWrite: false,
      fragmentShader: `uniform sampler2D masker; varying vec2 vUv; void main(){ vec2 v = texture2D(masker, vUv).rg; if (v.g > 0.87) discard; gl_FragColor = vec4(0.05,0.08,0.12, smoothstep(0.35,0.55,v.r) * 0.28); }` });
    this.schaduwMesh = new THREE.Mesh(geo, smat); this.schaduwMesh.position.set(7, -6, -14); this.scene.add(this.schaduwMesh);
    // Achterwand: de heuvel zoals hij was, donker. Zo zie je in kraters en grotten de aarde erachter.
    const amat = new THREE.ShaderMaterial({ uniforms: { masker: { value: atex }, aarde: { value: this.tex.aarde }, maat: uni.maat }, vertexShader: vert, transparent: true,
      fragmentShader: `uniform sampler2D masker, aarde; uniform vec2 maat; varying vec2 vUv; void main(){ vec2 p = vUv * maat; vec2 o = texture2D(masker, vUv).rg; float a = smoothstep(0.35, 0.55, o.r); if (a < 0.02) discard;
        vec3 ar = texture2D(aarde, p / 230.0 + 0.37).rgb; ar = mix(vec3(0.47, 0.30, 0.17), ar * vec3(1.15, 0.98, 0.85), 0.6) * 0.42 * mix(0.7, 1.0, clamp((p.y - 40.0) / 420.0, 0.0, 1.0));
        float d = o.g * 31.875; ar = mix(ar, vec3(0.23, 0.38, 0.12), 1.0 - smoothstep(6.0, 9.0, d));
        gl_FragColor = vec4(ar, a);
        #include <colorspace_fragment>
      }` });
    this.achterMesh = new THREE.Mesh(geo, amat); this.achterMesh.position.z = -30; this.achterTex = atex; this.scene.add(this.achterMesh);
  }
  werkVeldBij(m, vak) {
    const x0 = Math.floor(vak.x0) - 3, x1 = Math.ceil(vak.x1) + 3, y0 = Math.floor(vak.y0) - 34, y1 = Math.ceil(vak.y1) + 3;
    this.vulVeld(m, x0, y0, x1, y1);
    this.veldTex.needsUpdate = true;
    // bomen en hekjes zonder grond vallen om
    for (const d of this.losse) if (d.userData.grond && !this.spel.m[Math.round(d.userData.grond.y - 2) * W + Math.round(d.userData.grond.x)] && !d.userData.valt) { d.userData.valt = 0.001; }
  }

  maakHeuvels() {
    // Twee lagen heuvels in de verte (getekend), met bomen en een burcht uit de Kenney-set erop
    const lagen = [{ z: -1600, kl: 0x9db4c8, h: 330, schaal: 0.0016, golf: 140 }, { z: -700, kl: 0x86a07a, h: 230, schaal: 0.0029, golf: 85 }];
    this.heuvels = [];
    for (const l of lagen) {
      const breed = W * 4, geo = new THREE.PlaneGeometry(breed, 1400, 400, 1); const pos = geo.attributes.position;
      const hoogte = (x) => l.h + Math.sin(x * l.schaal + l.z) * l.golf + Math.sin(x * l.schaal * 2.7 + 1.3) * l.golf * 0.45 + Math.sin(x * l.schaal * 6.1) * l.golf * 0.15;
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) + W / 2, top = pos.getY(i) > 0; pos.setY(i, top ? hoogte(x) : -500); pos.setX(i, x); }
      const mat = new THREE.MeshBasicMaterial({ color: l.kl, fog: false });
      const mesh = new THREE.Mesh(geo, mat); mesh.position.z = l.z; this.scene.add(mesh); this.heuvels.push({ mesh, hoogte, ...l });
    }
    // Bomen op de voorste heuvel
    const nabij = this.heuvels[1], bomen = ['tree-large', 'tree-small', 'stad-tree-high', 'stad-tree'];
    for (let i = 0; i < 40; i++) {
      const x = -W * 0.8 + i * (W * 2.6 / 40) + Math.sin(i * 7.3) * 40;
      const b = this.mod[bomen[i % bomen.length]].scene.clone(); const s = 32 + (i * 13 % 20);
      b.scale.setScalar(s); b.position.set(x, nabij.hoogte(x) - 4, nabij.z + 20); b.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(0x8eaacc), 0.35); } });
      this.scene.add(b);
    }
    // Een burcht in de verte
    const ver = this.heuvels[0], bx = W * 0.62, by = ver.hoogte(bx) - 8, burcht = new THREE.Group();
    for (const [st, dx, dy, sc] of [['tower-hexagon-base', 0, 0, 1], ['tower-hexagon-mid', 0, 1, 1], ['tower-hexagon-mid', 0, 2, 1], ['tower-hexagon-roof', 0, 3, 1], ['wall', 1, 0, 1], ['wall', -1, 0, 1], ['tower-hexagon-base', 2, 0, 1], ['tower-hexagon-mid', 2, 1, 1], ['tower-hexagon-roof', 2, 2, 1], ['tower-hexagon-base', -2, 0, 1], ['tower-hexagon-roof', -2, 1, 1]]) {
      const o = this.mod[st].scene.clone(); o.position.set(dx, dy, 0); burcht.add(o);
    }
    burcht.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(0xa9bfd6), 0.55); } });
    burcht.scale.setScalar(46); burcht.position.set(bx, by, ver.z + 30); this.scene.add(burcht);
  }

  maakWater() {
    const geo = new THREE.PlaneGeometry(W * 5, 600, 300, 1); geo.translate(W / 2, -300 + WATER, 0);
    this.waterUni = { tijd: { value: 0 } };
    const mat = new THREE.ShaderMaterial({ uniforms: this.waterUni, transparent: true, depthWrite: false,
      vertexShader: `uniform float tijd; varying vec2 vP; void main(){ vec3 p = position; if (p.y > ${WATER - 1}.0) p.y += sin(p.x * 0.035 + tijd * 1.6) * 2.2 + sin(p.x * 0.11 - tijd * 2.3) * 1.0; vP = p.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
      fragmentShader: `varying vec2 vP; void main(){ float d = clamp((${WATER}.0 - vP.y) / 140.0, 0.0, 1.0); vec3 kl = mix(vec3(0.32,0.62,0.74), vec3(0.08,0.24,0.38), d); float schuim = smoothstep(4.0, 0.0, ${WATER}.0 - vP.y + 2.0); kl = mix(kl, vec3(0.92,0.97,1.0), schuim * 0.8); gl_FragColor = vec4(kl, mix(0.82, 0.96, d));
#include <colorspace_fragment>
}` });
    this.water = new THREE.Mesh(geo, mat); this.water.position.z = 14; this.water.renderOrder = 7; this.scene.add(this.water);
  }

  maakKampen(spel) {
    spel.teams.forEach((t, i) => {
      const tw = t.kamp.toren, g = new THREE.Group(), s = TOREN.b + 4;
      const stuk = (naam, y, h = 1) => { const o = verfModel(this.mod[naam].scene.clone(), i); o.position.y = y; g.add(o); return o; };
      stuk('tower-square-base', 0); stuk('tower-square-mid-windows', 1); stuk('tower-square-top-roof-high', 2);
      g.scale.set(s, TOREN.h / 3.1, s * 0.8); g.position.set(tw.x, tw.y - 4, -6);
      const vlag = verfModel(this.mod['flag-wide'].scene.clone(), i); vlag.scale.setScalar(36); vlag.position.set(tw.x, tw.y - 4 + 3.3 * TOREN.h / 3.1, -6); vlag.rotation.y = i === 0 ? Math.PI / 2 - 0.25 : -Math.PI / 2 + 0.25;
      this.voegToe(g); this.voegToe(vlag);
      g.userData = { toren: i }; vlag.userData = { vlag: i, basisY: vlag.position.y };
      this.torens = this.torens || []; this.torens[i] = { g, vlag };
    });
    // de bron in het midden
    const b = this.mod['stad-fountain-round-detail'].scene.clone(); b.scale.setScalar(30); b.position.set(spel.bron.x, spel.bron.y - 2, -16);
    this.voegToe(b); b.userData.grond = { x: spel.bron.x, y: spel.bron.y };
    // bomen, hekjes en een kar op het veld (achter de figuren)
    const opties = ['stad-tree-high', 'stad-tree-crooked', 'tree-large', 'stad-tree', 'stad-fence', 'stad-cart', 'rocks-large', 'stad-tree-high'];
    let r = spel.zaad % 1000;
    for (let i = 0; i < 16; i++) {
      r = (r * 9301 + 49297) % 233280; const x = 120 + (r / 233280) * (W - 240);
      if (spel.teams.some(t => Math.abs(t.kamp.toren.x - x) < 50) || Math.abs(x - spel.bron.x) < 60) continue;
      let y = 0; for (let yy = H - 1; yy > 0; yy--) if (spel.m[yy * W + Math.round(x)]) { y = yy + 1; break; }
      if (y < WATER + 30) continue;
      const naam = opties[i % opties.length], o = this.mod[naam].scene.clone();
      const s = naam.includes('tree') ? 19 + (r % 8) : naam === 'stad-cart' ? 20 : naam === 'rocks-large' ? 16 : 18;
      o.scale.setScalar(s); o.position.set(x, y - 2, naam.includes('tree') ? -22 - (r % 6) : -16); o.rotation.y = (r % 628) / 100;
      o.userData.grond = { x, y }; this.voegToe(o);
    }
  }

  // ---------- figuren ----------
  maakFiguur(e) {
    const bron = this.mod[SOORTEN[e.soort].model];
    const model = SkeletonUtils.clone(bron.scene);
    const houd = { ridder: ['1H_Sword', 'Round_Shield'], schutter: ['2H_Crossbow'], barbaar: ['1H_Axe'], magier: ['2H_Staff'] }[e.soort];
    const wapenDelen = /Sword|Shield|Crossbow|Knife|Throwable|Axe|Mug|Spellbook|Wand|Staff/;
    model.traverse(o => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      if (wapenDelen.test(o.name) && !houd.includes(o.name)) o.visible = false;
      if (/Cape/.test(o.name)) { o.material = o.material.clone(); o.material.map = null; o.material.color = new THREE.Color(KLEUR[e.team]).multiplyScalar(0.85); }
    });
    model.scale.setScalar(SCHAAL_FIGUUR);
    const groep = new THREE.Group(); groep.add(model);
    const mixer = new THREE.AnimationMixer(model);
    // levensbalk
    const balk = new THREE.Group(), bg = new THREE.Mesh(new THREE.PlaneGeometry(24, 4.2), new THREE.MeshBasicMaterial({ color: 0x1b1b1b, transparent: true, opacity: 0.75, depthTest: false }));
    const vg = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 2.8), new THREE.MeshBasicMaterial({ color: KLEUR[e.team], depthTest: false, transparent: true }));
    vg.geometry.translate(11.2, 0, 0); vg.position.set(-11.2, 0, 0.1); balk.add(bg, vg); balk.position.set(0, LIJF + 14, 6); balk.renderOrder = 9; bg.renderOrder = 9; vg.renderOrder = 10;
    groep.add(balk);
    groep.position.set(e.x, e.y, 0); this.scene.add(groep);
    const f = { e, groep, model, mixer, balk, vg, acties: {}, huidig: null, wobbel: 0 };
    this.figuren.set(e.id, f); this.speel(f, 'Idle');
    return f;
  }
  speel(f, naam, { eenmaal = false, terug = 'Idle', snel = 1, vervaag = 0.2 } = {}) {
    const clip = this.clips[naam]; if (!clip) return;
    let a = f.acties[naam]; if (!a) a = f.acties[naam] = f.mixer.clipAction(clip);
    if (f.huidig === a && !eenmaal) return;
    a.reset(); a.timeScale = snel; a.setLoop(eenmaal ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = eenmaal;
    if (f.huidig && f.huidig !== a) a.crossFadeFrom(f.huidig, vervaag, false);
    a.play(); f.huidig = a; f.eenmaal = eenmaal ? { naam, terug, tot: clip.duration / snel } : null;
  }

  // ---------- gebeurtenissen ----------
  ontploffing({ x, y, wapen, straal }) {
    const groot = straal > 30;
    const aantal = Math.min(70, 10 + straal * 1.1);
    for (let i = 0; i < aantal; i++) {
      const h = Math.random() * Math.PI * 2, v = (0.4 + Math.random()) * straal * 6;
      const steen = Math.random() < 0.3;
      this.stof.zet({ x, y, vx: Math.cos(h) * v, vy: Math.abs(Math.sin(h)) * v + 60, zw: 700, maat: 2 + Math.random() * (groot ? 5 : 3), duur: 0.9 + Math.random() * 0.6, r: steen ? 0.5 : 0.36, g: steen ? 0.48 : 0.24, b: steen ? 0.46 : 0.13, z: 4 });
    }
    for (let i = 0; i < (groot ? 14 : 5); i++) {
      const h = Math.random() * Math.PI * 2, v = Math.random() * straal * 1.6;
      this.stof.zet({ x: x + Math.cos(h) * straal * 0.3, y: y + Math.sin(h) * straal * 0.3, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 25, wrijving: 1.5, maat: straal * (0.45 + Math.random() * 0.4), groei: 1.3, vervaag: true, duur: 1.4 + Math.random(), r: 0.72, g: 0.66, b: 0.58, z: 6 });
    }
    if (wapen === 'vuurpot' || wapen === 'toverbol' || wapen === 'bazooka' || wapen === 'granaat' || wapen === 'kanon') {
      const vuur = wapen !== 'toverbol';
      for (let i = 0; i < (vuur ? 26 : 30); i++) {
        const h = Math.random() * Math.PI * 2, v = Math.random() * straal * 3;
        this.gloed.zet({ x, y, vx: Math.cos(h) * v, vy: Math.sin(h) * v + 30, wrijving: 2.5, maat: straal * (0.3 + Math.random() * 0.4), krimp: true, duur: 0.5 + Math.random() * 0.5, helder: true, r: vuur ? 1 : 0.65, g: vuur ? 0.55 : 0.35, b: vuur ? 0.15 : 1, z: 8 });
      }
      if (vuur) for (let i = 0; i < 12; i++) this.gloed.zet({ x: x + (Math.random() - 0.5) * straal * 1.2, y: y - straal * 0.3, vx: 0, vy: 24 + Math.random() * 20, maat: 8 + Math.random() * 8, krimp: true, duur: 1.2 + Math.random() * 1.6, helder: true, r: 1, g: 0.45, b: 0.1, z: 8 });
    } else {
      this.gloed.zet({ x, y, vx: 0, vy: 0, maat: straal * 2.2, krimp: true, duur: 0.25, r: 1, g: 0.85, b: 0.6, z: 9 });
    }
    this.cam.schud = Math.max(this.cam.schud, Math.min(14, straal * 0.22));
  }
  plons({ x, groot }) {
    for (let i = 0; i < (groot ? 40 : 16); i++) {
      const v = 120 + Math.random() * (groot ? 340 : 200), h = Math.PI / 2 + (Math.random() - 0.5) * 1.1;
      this.stof.zet({ x: x + (Math.random() - 0.5) * 10, y: this.spel?.water ?? WATER, vx: Math.cos(h) * v, vy: Math.sin(h) * v, zw: 650, maat: 3 + Math.random() * 4, duur: 0.9 + Math.random() * 0.4, r: 0.85, g: 0.95, b: 1, z: 16 });
    }
  }
  genezing(doel) {
    for (let i = 0; i < 26; i++) this.gloed.zet({ x: doel.x + (Math.random() - 0.5) * 22, y: doel.y + Math.random() * 30, vx: 0, vy: 20 + Math.random() * 40, maat: 3 + Math.random() * 4, krimp: true, duur: 1 + Math.random() * 0.8, helder: true, r: 0.45, g: 1, b: 0.55, z: 8 });
  }
  goudVonk(x, y) {
    for (let i = 0; i < 12; i++) { const h = Math.random() * Math.PI; this.gloed.zet({ x, y, vx: Math.cos(h) * 60, vy: Math.sin(h) * 90 + 40, zw: 200, maat: 2.5 + Math.random() * 2, krimp: true, duur: 0.9, helder: true, r: 1, g: 0.8, b: 0.25, z: 9 }); }
  }

  maakSchot(s) {
    let o;
    if (s.wapen === 'pistool') { o = new THREE.Mesh(new THREE.CapsuleGeometry(1.2, 7, 2, 6), new THREE.MeshBasicMaterial({ color: 0xfff1a8 })); o.rotation.z = Math.PI / 2; }
    else if (s.wapen === 'granaat') { o = this.mod['grenade-b'].scene.clone(); o.scale.setScalar(26); }
    else if (s.wapen === 'bazooka') { o = this.mod['bullet-foam-tip-thick'].scene.clone(); o.scale.setScalar(70); o.rotation.y = Math.PI / 2; }
    else if (s.wapen === 'kanon') { o = this.mod['piraat-cannon-ball'].scene.clone(); o.scale.setScalar(13); }
    else { o = this.mod['rocks-small'].scene.clone(); o.scale.setScalar(20); }
    const g = new THREE.Group(); g.add(o); g.userData.binnen = o; g.position.set(s.x, s.y, 4); g.visible = !(s.wacht > 0); this.scene.add(g); this.schoten.set(s, g);
    return g;
  }

  // Wapen in de hand van de actieve strijder (en het kanon naast hem)
  geefWapen(e, wapen) {
    for (const f of this.figuren.values()) if (f.wapenObj) { f.wapenObj.parent?.remove(f.wapenObj); f.wapenObj = null; }
    if (this.kanonObj) { this.scene.remove(this.kanonObj); this.kanonObj = null; }
    const f = e && this.figuren.get(e.id); if (!f || !wapen) return;
    if (wapen === 'kanon') {
      const o = verfModel(this.mod['piraat-cannon-mobile'].scene.clone(), e.team); o.scale.setScalar(16);
      const g = new THREE.Group(); g.add(o); g.userData.e = e; this.kanonObj = g; this.scene.add(g); return;
    }
    const naam = { pistool: 'blaster-a', bazooka: 'blaster-h', granaat: 'grenade-b' }[wapen]; if (!naam) return;
    const hand = f.model.getObjectByName('handslot.r'); if (!hand) return;
    const o = this.mod[naam].scene.clone();
    const sc = { pistool: 0.55, bazooka: 0.75, granaat: 0.45 }[wapen]; o.scale.setScalar(sc);
    o.rotation.set(0, wapen === 'granaat' ? 0 : -Math.PI / 2, 0);
    hand.add(o); f.wapenObj = o;
  }
  // Na terugspoelen voor de herhaling: figuren weer zoals ze waren
  herstelFiguren() {
    for (const f of this.figuren.values()) {
      const e = f.e; f.groep.position.set(e.x, e.y, 0);
      if (!e.dood && f.doodGezet) { f.doodGezet = false; f.groep.visible = true; f.eenmaal = null; f.huidig = null; this.speel(f, 'Idle'); }
    }
    if (this.spel) this.werkVeldBij(this.spel.m, { x0: 0, y0: 0, x1: W - 1, y1: H - 1 });
  }

  belegeringstuig(e, soort) {
    if (this.belegering) this.scene.remove(this.belegering);
    if (!soort) { this.belegering = null; return; }
    const o = verfModel(this.mod[soort === 'blijde' ? 'siege-trebuchet' : 'siege-catapult'].scene.clone(), e.team);
    o.scale.setScalar(soort === 'blijde' ? 46 : 38); o.rotation.y = e.kijk > 0 ? Math.PI / 2 - 0.35 : -Math.PI / 2 + 0.35;
    const g = new THREE.Group(); g.add(o); g.position.set(e.x - e.kijk * 26, e.y - 2, -10); g.userData = { t: 0, e };
    this.scene.add(g); this.belegering = g;
  }

  // Mikken: spanband van de strijder naar je vinger, pijl en vizier in de schietrichting, en het begin van de baan
  toonRichten(e, hoek, kracht, punten, vinger = null) {
    if (!this.richtlijn) {
      const g = new THREE.Group(), mat = (kl, op = 1) => new THREE.MeshBasicMaterial({ color: kl, transparent: true, opacity: op, depthTest: false });
      const pijl = new THREE.Mesh(new THREE.PlaneGeometry(1, 3.4), mat(0xffffff, 0.95)); pijl.geometry.translate(0.5, 0, 0);
      const punt = new THREE.Mesh(new THREE.CircleGeometry(5, 3), mat(0xffffff));
      const band = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.2), mat(0x3a2a1a, 0.85)); band.geometry.translate(0.5, 0, 0);
      const vizier = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.RingGeometry(7, 8.6, 32), mat(0xffffff)); vizier.add(ring);
      for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), mat(0xffffff)); const h = i * Math.PI / 2; st.position.set(Math.cos(h) * 11, Math.sin(h) * 11, 0); st.rotation.z = h; vizier.add(st); }
      const stip = new THREE.InstancedMesh(new THREE.CircleGeometry(1.6, 10), mat(0xffffff, 0.8), 60); stip.frustumCulled = false;
      g.add(band, pijl, punt, vizier, stip); g.traverse(o => o.renderOrder = 11);
      this.richtlijn = { g, pijl, punt, band, vizier, stip }; this.scene.add(g);
    }
    const r = this.richtlijn; r.g.visible = true;
    const x0 = e.x, y0 = e.y + 18, lengte = 20 + kracht * 60, kl = new THREE.Color().setHSL(0.16 - kracht * 0.16, 0.95, 0.55);
    r.pijl.material.color.copy(kl); r.punt.material.color.copy(kl); r.vizier.children.forEach(c => c.material.color.copy(kl));
    r.pijl.scale.set(lengte, 1 + kracht * 1.2, 1); r.pijl.position.set(x0, y0, 12); r.pijl.rotation.z = hoek;
    r.punt.position.set(x0 + Math.cos(hoek) * lengte, y0 + Math.sin(hoek) * lengte, 12); r.punt.rotation.z = hoek;
    const vd = 95; r.vizier.position.set(x0 + Math.cos(hoek) * vd, y0 + Math.sin(hoek) * vd, 12);
    if (vinger) { const dx = vinger.x - x0, dy = vinger.y - y0; r.band.visible = true; r.band.scale.set(Math.hypot(dx, dy), 1, 1); r.band.position.set(x0, y0, 11); r.band.rotation.z = Math.atan2(dy, dx); } else r.band.visible = false;
    const m4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < punten.length / 2 && n < 60; i += 3) { m4.makeTranslation(punten[i * 2], punten[i * 2 + 1], 12); r.stip.setMatrixAt(n++, m4); }
    r.stip.count = n; r.stip.instanceMatrix.needsUpdate = true;
  }
  verbergRichten() { if (this.richtlijn) this.richtlijn.g.visible = false; }

  // ---------- elk beeld ----------
  teken(dt) {
    this.klok += dt; const sp = this.spel;
    if (sp) {
      for (const [id, f] of this.figuren) {
        const e = f.e; f.mixer.update(dt);
        f.groep.position.x += (e.x - f.groep.position.x) * Math.min(1, dt * 30);
        f.groep.position.y += (e.y - f.groep.position.y) * Math.min(1, dt * 30);
        const doelRot = e.kijk * 1.15; f.model.rotation.y += (doelRot - f.model.rotation.y) * Math.min(1, dt * 10);
        f.vg.scale.x = Math.max(0.001, e.hp / e.max); f.balk.visible = !e.dood;
        if (f.eenmaal) { f.eenmaal.tot -= dt; if (f.eenmaal.tot <= 0 && !e.dood) { const t = f.eenmaal.terug; f.eenmaal = null; this.speel(f, t); } }
        if (e.dood) { if (!f.doodGezet) { f.doodGezet = true; if (e.verdronken) f.groep.visible = false; else this.speel(f, 'Death_A', { eenmaal: true, terug: 'Death_A_Pose' }); } continue; }
        if (e.vliegt) { if (f.huidig !== f.acties.Jump_Idle) this.speel(f, 'Jump_Idle', { vervaag: 0.12 }); f.inLucht = true; }
        else if (f.inLucht) { f.inLucht = false; this.speel(f, 'Jump_Land', { eenmaal: true, snel: 1.4 }); }
        else if (f.loopt) { if (!f.eenmaal && f.huidig !== f.acties.Running_A) this.speel(f, 'Running_A', { snel: 1.05, vervaag: 0.12 }); }
        else if (!f.eenmaal && f.huidig !== f.acties[f.rust || 'Idle']) this.speel(f, f.rust || 'Idle');
      }
      // actieve figuur: pijltje erboven
      const a = sp.actief();
      if (!this.wijzer) {
        this.wijzer = new THREE.Mesh(new THREE.ConeGeometry(5, 10, 3), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false })); this.wijzer.rotation.z = Math.PI; this.wijzer.renderOrder = 12; this.scene.add(this.wijzer);
      }
      this.wijzer.visible = !!a && !sp.beurt.actie && sp.winnaar === null && !this.verbergWijzer;
      if (a) { this.wijzer.material.color.set(KLEUR[a.team]); this.wijzer.position.set(a.x, a.y + LIJF + 28 + Math.sin(this.klok * 5) * 3, 10); this.wijzer.rotation.y = this.klok * 2; }
      // schoten
      for (const [s, g] of this.schoten) {
        if (!sp.schoten.includes(s)) { this.scene.remove(g); this.schoten.delete(s); continue; }
        g.visible = !(s.wacht > 0); g.position.set(s.x, s.y, 4); const hoek = Math.atan2(s.vy, s.vx);
        if (s.wapen === 'pistool' || s.wapen === 'bazooka') g.rotation.set(0, 0, hoek);
        else if (!s.stil) { g.userData.binnen.rotation.z -= dt * 9 * Math.sign(s.vx || 1); g.userData.binnen.rotation.x += dt * 4; }
        if (s.wapen === 'bazooka' && g.visible) { this.gloed.zet({ x: s.x - Math.cos(hoek) * 8, y: s.y - Math.sin(hoek) * 8, vx: 0, vy: 0, maat: 6 + Math.random() * 3, krimp: true, duur: 0.25, helder: true, r: 1, g: 0.6, b: 0.2, z: 5 }); this.stof.zet({ x: s.x - Math.cos(hoek) * 10, y: s.y - Math.sin(hoek) * 10, vx: 0, vy: 6, maat: 5, groei: 2.5, vervaag: true, duur: 0.9, r: 0.8, g: 0.78, b: 0.75, z: 3 }); }
        if (s.wapen === 'granaat' && Math.random() < 0.5) this.gloed.zet({ x: s.x, y: s.y + 6, vx: 0, vy: 10, maat: 3, krimp: true, duur: 0.3, helder: true, r: 1, g: 0.8, b: 0.3, z: 5 });
        if (s.wapen === 'toverbol') this.gloed.zet({ x: s.x + (Math.random() - 0.5) * 4, y: s.y + (Math.random() - 0.5) * 4, vx: 0, vy: 0, maat: 6 + Math.random() * 6, krimp: true, duur: 0.45, helder: true, r: 0.6, g: 0.3, b: 1, z: 5 });
        if ((s.wapen === 'katapult' || s.wapen === 'blijde') && Math.random() < 0.4) this.stof.zet({ x: s.x, y: s.y, vx: 0, vy: 0, maat: 4, groei: 2, vervaag: true, duur: 0.6, r: 0.75, g: 0.7, b: 0.62, z: 3 });
      }
      for (const s of sp.schoten) if (!this.schoten.has(s)) this.maakSchot(s);
      // torens: vlag waait, valt bij 0
      if (this.torens) sp.teams.forEach((t, i) => {
        const { g, vlag } = this.torens[i];
        vlag.rotation.z = Math.sin(this.klok * 2.4 + i) * 0.05 + sp.wind * 0.12 * (i === 0 ? -1 : 1);
        if (t.vlag <= 0) { g.userData.val = (g.userData.val || 0) + dt; const v = Math.min(1, g.userData.val / 1.6); g.position.y = t.kamp.toren.y - 4 - v * v * TOREN.h * 0.9; g.rotation.z = v * 0.25 * (i === 0 ? -1 : 1); vlag.position.y = vlag.userData.basisY - v * v * TOREN.h; vlag.rotation.z += v * 1.2; if (v < 1 && Math.random() < 0.6) this.stof.zet({ x: t.kamp.toren.x + (Math.random() - 0.5) * 50, y: t.kamp.toren.y + Math.random() * 30, vx: (Math.random() - 0.5) * 40, vy: 20, maat: 14, groei: 1.5, vervaag: true, duur: 1.6, r: 0.75, g: 0.7, b: 0.64, z: 6 }); }
      });
      // losse voorwerpen die hun grond kwijt zijn vallen weg
      for (const o of this.losse) if (o.userData.valt) { o.userData.valt += dt; o.position.y -= o.userData.valt * 260 * dt; o.rotation.z += dt * 1.5; if (o.userData.valt > 2) o.visible = false; }
      if (this.kanonObj) { const e = this.kanonObj.userData.e, f = this.figuren.get(e.id); this.kanonObj.position.set(e.x + e.kijk * 4, e.y, 6); this.kanonObj.children[0].rotation.y = e.kijk > 0 ? -0.35 : Math.PI + 0.35; this.kanonObj.visible = !e.dood; }
      if (this.belegering) { const u = this.belegering.userData; u.t += dt; if (u.schiet) { u.schiet += dt; this.belegering.rotation.z = Math.sin(Math.min(1, u.schiet * 4) * Math.PI) * 0.12 * -u.e.kijk; } if (u.weg !== undefined) { u.weg -= dt; if (u.weg < 0.4) this.belegering.position.y -= dt * 90; if (u.weg <= 0) { this.scene.remove(this.belegering); this.belegering = null; } } }
    }
    if (this.water && sp) this.water.position.y += ((sp.water ?? WATER) - WATER - this.water.position.y) * Math.min(1, dt * 1.5);
    this.stof.stap(dt); this.gloed.stap(dt);
    if (this.waterUni) this.waterUni.tijd.value = this.klok;
    // camera
    const c = this.cam, k = 1 - Math.exp(-dt * (c.snel || 3.2));
    c.zicht += (c.doelZicht - c.zicht) * k;
    const hoogteZicht = c.zicht / this.camera.aspect, halfB = c.zicht / 2, halfH = hoogteZicht / 2;
    const dx = Math.max(halfB - 260, Math.min(W + 260 - halfB, c.doelX)), dy = Math.max(halfH - 150 + 0, Math.min(H + 250 - halfH, c.doelY));
    c.x += (dx - c.x) * k; c.y += (dy - c.y) * k;
    c.schud *= Math.exp(-dt * 6);
    const afstand = hoogteZicht / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.camera.position.set(c.x + (Math.random() - 0.5) * c.schud, c.y + (Math.random() - 0.5) * c.schud, afstand);
    this.camera.lookAt(c.x, c.y, 0);
    // lucht als achtergrond, schuift langzaam mee
    this.houder.style.backgroundPosition = `${(-c.x * 0.12).toFixed(1)}px ${(c.y * 0.08 - 40).toFixed(1)}px`;
    this.renderer.render(this.scene, this.camera);
  }

  // schermpunt ↔ wereld
  naarWereld(px, py) {
    const v = new THREE.Vector3((px / this.b) * 2 - 1, -(py / this.h) * 2 + 1, 0.5).unproject(this.camera);
    const d = v.sub(this.camera.position).normalize(), t = -this.camera.position.z / d.z;
    return { x: this.camera.position.x + d.x * t, y: this.camera.position.y + d.y * t };
  }
  naarScherm(x, y) { const v = new THREE.Vector3(x, y, 0).project(this.camera); return { x: (v.x + 1) / 2 * this.b, y: (1 - v.y) / 2 * this.h }; }

  // Een plaatje van een echt model (voor knoppen): automatisch in beeld gezet
  plaatje(naam, { draai = [0.35, -0.6, 0], team = 0, maat = 192 } = {}) {
    const r = this.plaatjeR ||= new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(maat, maat); r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0, 0);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x887766, 2.4)); const zon = new THREE.DirectionalLight(0xffffff, 1.8); zon.position.set(1, 2, 3); sc.add(zon);
    const o = verfModel(this.mod[naam].scene.clone(), team); o.rotation.set(...draai); sc.add(o);
    const box = new THREE.Box3().setFromObject(o), c = box.getCenter(new THREE.Vector3()), z = box.getSize(new THREE.Vector3());
    o.position.sub(c); const m = Math.max(z.x, z.y) * 0.55;
    const cam = new THREE.OrthographicCamera(-m, m, m, -m, -100, 100); cam.position.set(0, 0, 10); cam.lookAt(0, 0, 0);
    r.render(sc, cam); return r.domElement.toDataURL('image/png');
  }

  // Een klein portret van een figuur (voor knoppen)
  async portret(soort, team = 0) {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(160, 160); r.outputColorSpace = THREE.SRGBColorSpace;
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x777766, 2.2)); const zon = new THREE.DirectionalLight(0xffffff, 1.6); zon.position.set(1, 2, 3); sc.add(zon);
    const e = { team, soort, x: 0, y: 0, hp: 1, max: 1, kijk: 1 }; const f = this.maakFiguur.call({ ...this, scene: sc, figuren: new Map(), speel: () => {} }, e);
    f.balk.visible = false; f.model.rotation.y = 0.5; const clip = this.clips.Idle; const m = new THREE.AnimationMixer(f.model); m.clipAction(clip).play(); m.update(0.3);
    const cam = new THREE.PerspectiveCamera(30, 1, 1, 1000); cam.position.set(0, 24, 70); cam.lookAt(0, 20, 0);
    r.render(sc, cam); const url = r.domElement.toDataURL('image/png'); r.dispose(); r.forceContextLoss(); return url;
  }
}
