// Tekenen op de tv (Samsung 2019): in plaats van de tekenaar van three.js, die per onderdeel te veel rekenwerk kost.
// Alles wat beweegt is een plat plaatje. Die gaan in volgorde in één rij driehoeken; alleen een ander plaatje kost een nieuwe opdracht.
// De stilstaande wereld (grond, schuttingen, auto's) is één plaatje dat alleen na een klap opnieuw wordt geverfd (bak.js).
export const enc = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : Math.pow(v, 1 / 2.2));
const klem = (v) => (v <= 0 ? 0 : v >= 1 ? 255 : (v * 255 + 0.5) | 0);
/** kleur met dekking; additief = licht erbij (alfa 0), zo hoeft de mengstand nooit om */
export const inkt = (r, g, b, a, additief) => ((additief ? 0 : klem(a)) << 24 | klem(b * a) << 16 | klem(g * a) << 8 | klem(r * a)) >>> 0;
const MAXV = 24000, STAP = 5;

export function programma(gl, v, f, plekken) {
  const p = gl.createProgram();
  for (const [s, t] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const q = gl.createShader(s); gl.shaderSource(q, '#version 300 es\nprecision highp float; precision highp sampler2D;\n' + t); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); gl.attachShader(p, q); }
  plekken.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u };
}

export class Teken {
  constructor() {
    const c = this.domElement = document.createElement('canvas'), gl = this.gl = c.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    this.pr = 1; this.platen = new Map(); this.lijst = []; this.nr = 0; this.opdrachten = 0;
    this.prog = programma(gl, 'in vec2 p; in vec2 t; in vec4 k; uniform vec4 cam; out vec2 vt; out vec4 vk; void main(){ vt=t; vk=k; gl_Position=vec4(p*cam.xy+cam.zw,0.,1.); }', 'uniform sampler2D m; in vec2 vt; in vec4 vk; out vec4 o; void main(){ vec4 q=texture(m,vt); o=vec4(q.rgb*vk.rgb,q.a*vk.a); }', ['p', 't', 'k']);
    // vk is al met de dekking vermenigvuldigd; bij 'licht erbij' is vk.a 0
    this.buf = new ArrayBuffer(MAXV * STAP * 4); this.F = new Float32Array(this.buf); this.U = new Uint32Array(this.buf); this.I = new Uint16Array(MAXV * 2);
    [this.vao, this.vbo, this.ibo] = this.maakVao(this.buf.byteLength, this.I.byteLength, gl.DYNAMIC_DRAW); this.nv = this.ni = 0;
    // alle kleine vormpjes (stofje, brokje, schijf, effen) op één plaatje
    const s = document.createElement('canvas'); s.width = 256; s.height = 64; const g = s.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.5, 'rgba(255,255,255,0.8)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    g.fillStyle = '#fff'; g.beginPath(); for (const [x, y] of [[4, 10], [20, 2], [30, 16], [18, 30], [3, 24]]) g.lineTo(72 + x, y); g.closePath(); g.fill(); g.beginPath(); g.arc(160, 32, 30, 0, 7); g.fill(); g.fillRect(208, 8, 40, 40);
    this.spul = this.upload(s, { flip: false, mip: false }); this.vak = { stof: [0, 0, 64, 64], brok: [72, 0, 104, 32], schijf: [130, 2, 190, 62], effen: [226, 26, 230, 30] }; for (const k in this.vak) this.vak[k] = this.vak[k].map((v, i) => v / (i % 2 ? 64 : 256));
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); this.aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  }
  maakVao(nb, ni, soort) { const gl = this.gl, v = gl.createVertexArray(), b = gl.createBuffer(), i = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, nb, soort); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ni, soort); for (const [n, k, t, norm, o] of [[0, 2, gl.FLOAT, false, 0], [1, 2, gl.FLOAT, false, 8], [2, 4, gl.UNSIGNED_BYTE, true, 16]]) { gl.enableVertexAttribArray(n); gl.vertexAttribPointer(n, k, t, norm, STAP * 4, o); } gl.bindVertexArray(null); return [v, b, i]; }
  setPixelRatio() { } setClearColor() { }
  setSize(b, h) { this.b = b; this.h = h; this.domElement.width = Math.round(b * this.pr); this.domElement.height = Math.round(h * this.pr); }
  zetMaat(pr) { this.pr = pr; this.setSize(this.b, this.h); }
  upload(beeld, { flip = true, mip = true, herhaal = false, t = null } = {}) {
    const gl = this.gl, nieuw = !t; t = t || gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); this.laatste = null; gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flip); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, beeld); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (nieuw) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, herhaal ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_NEAREST : gl.LINEAR); }
    if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t;
  }
  /** Plaatje van three.js (ook gekloonde: die delen hetzelfde beeld) naar de videokaart; een doek opnieuw als het veranderd is. */
  plaat(t) {
    const b = t && t.image; if (!b || !b.width) return this.spul; let q = this.platen.get(b);
    if (!q) { q = { g: this.upload(b, { mip: !b.getContext, herhaal: t.wrapS === 1000 }), v: t.version }; this.platen.set(b, q); } else if (b.getContext && q.v !== t.version) { this.upload(b, { mip: false, t: q.g }); q.v = t.version; }
    return q.g;
  }
  vergeet(t) { const q = this.platen.get(t.image); if (q) { this.gl.deleteTexture(q.g); this.platen.delete(t.image); } }

  // ---------- de rij driehoeken ----------
  zet(tex) { if (tex !== this.tex) { this.stoot(); this.tex = tex; } }
  stoot() {   // wat er klaarstaat tekenen
    if (this.ni > this.i0) this.klus.push(this.tex, this.i0, this.ni - this.i0); this.i0 = this.ni;
  }
  ruim(nv, ni) { if (this.nv + nv > MAXV || this.ni + ni > this.I.length) this.leeg(); }
  leeg() {   // naar de videokaart
    this.stoot(); const gl = this.gl, k = this.klus; if (this.ni) { gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo); gl.bufferData(gl.ARRAY_BUFFER, this.F, gl.STREAM_DRAW, 0, this.nv * STAP); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this.I, gl.STREAM_DRAW, 0, this.ni); for (let i = 0; i < k.length; i += 3) { gl.bindTexture(gl.TEXTURE_2D, k[i]); gl.drawElements(gl.TRIANGLES, k[i + 2], gl.UNSIGNED_SHORT, k[i + 1] * 2); this.opdrachten++; } }
    k.length = 0; this.nv = this.ni = this.i0 = 0;
  }
  punt(x, y, u, v, k) { const o = this.nv++ * STAP, F = this.F; F[o] = x; F[o + 1] = y; F[o + 2] = u; F[o + 3] = v; this.U[o + 4] = k; }
  vier(n) { const I = this.I; let i = this.ni; I[i++] = n; I[i++] = n + 1; I[i++] = n + 2; I[i++] = n; I[i++] = n + 2; I[i++] = n + 3; this.ni = i; }
  /** Vierkant rond (x, y) met halve maat s, uit een vak van het vormpjesplaatje. */
  vierkant(x, y, s, q, k) { this.ruim(4, 6); const n = this.nv; this.punt(x - s, y - s, q[0], q[3], k); this.punt(x + s, y - s, q[2], q[3], k); this.punt(x + s, y + s, q[2], q[1], k); this.punt(x - s, y + s, q[0], q[1], k); this.vier(n); }
  rechthoek(tex, x0, y0, x1, y1, u0, v0, u1, v1, k) { this.zet(tex); this.ruim(4, 6); const n = this.nv; this.punt(x0, y0, u0, v0, k); this.punt(x1, y0, u1, v0, k); this.punt(x1, y1, u1, v1, k); this.punt(x0, y1, u0, v1, k); this.vier(n); }
  vorm(o) {   // een gewoon three.js-vlak, ring of schijf
    const g = o.geometry, m = o.material, e = o.matrixWorld.elements, P = g.attributes.position.array, T = g.attributes.uv && g.attributes.uv.array, X = g.index && g.index.array, n = P.length / 3, map = m.map; if (!(m.opacity > 0.003)) return;
    this.zet(map ? this.plaat(map) : this.spul); this.ruim(n, X ? X.length : n); const b = this.nv, kl = m.color, k = inkt(enc(kl.r), enc(kl.g), enc(kl.b), m.opacity, m.blending === 2), E = this.vak.effen; let rx = 1, ry = 1, ox = 0, oy = 0; if (map) { rx = map.repeat.x; ry = map.repeat.y; ox = map.offset.x; oy = map.offset.y; }
    for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1]; this.punt(e[0] * x + e[4] * y + e[12], e[1] * x + e[5] * y + e[13], map ? T[i * 2] * rx + ox : E[0], map ? T[i * 2 + 1] * ry + oy : E[1], k); }
    const I = this.I; if (X) for (let i = 0; i < X.length; i++) I[this.ni++] = b + X[i]; else for (let i = 0; i < n; i++) I[this.ni++] = b + i;
  }
  velen(o) {   // stippen van het vizier
    const M = o.instanceMatrix.array, K = o.instanceColor && o.instanceColor.array, e = o.matrixWorld.elements, kl = o.material.color, op = o.material.opacity; if (!o.straal) { o.geometry.computeBoundingSphere(); o.straal = o.geometry.boundingSphere.radius; } this.zet(this.spul);
    for (let i = 0; i < o.count; i++) { const s = M[i * 16] * o.straal; if (s < 0.05) continue; const r = K ? kl.r * K[i * 3] : kl.r, g = K ? kl.g * K[i * 3 + 1] : kl.g, b = K ? kl.b * K[i * 3 + 2] : kl.b; this.vierkant(e[12] + M[i * 16 + 12], e[13] + M[i * 16 + 13], s, this.vak.schijf, inkt(enc(r), enc(g), enc(b), op)); }
  }
  /** Veel vlakken die stilstaan (het gras): één keer naar de videokaart. */
  vast(o) {
    const gl = this.gl; if (o.vastVan !== o.geometry) { if (o.vastVao) { gl.deleteVertexArray(o.vastVao[0]); gl.deleteBuffer(o.vastVao[1]); gl.deleteBuffer(o.vastVao[2]); } const g = o.geometry, P = g.attributes.position.array, T = g.attributes.uv.array, n = P.length / 3, F = new Float32Array(n * STAP), U = new Uint32Array(F.buffer); for (let i = 0; i < n; i++) { F[i * STAP] = P[i * 3]; F[i * STAP + 1] = P[i * 3 + 1]; F[i * STAP + 2] = T[i * 2]; F[i * STAP + 3] = T[i * 2 + 1]; U[i * STAP + 4] = 0xffffffff; } o.vastVao = this.maakVao(F, Uint16Array.from(g.index.array), gl.STATIC_DRAW); o.vastN = g.index.array.length; o.vastVan = g; }
    this.leeg(); gl.bindVertexArray(o.vastVao[0]); gl.bindTexture(gl.TEXTURE_2D, this.plaat(o.material.map)); gl.drawElements(gl.TRIANGLES, o.vastN, gl.UNSIGNED_SHORT, 0); this.opdrachten++; this.tex = null;
  }

  render(scene, cam) {
    const gl = this.gl, L = this.lijst; scene.updateMatrixWorld(); L.length = 0; let id = 0;
    const loop = (o) => { if (!o.visible) return; if (o.teken || o.isMesh) { o.tvNr = id++; L.push(o); } const c = o.children; for (let i = 0; i < c.length; i++) loop(c[i]); }; loop(scene);
    L.sort((a, b) => a.renderOrder - b.renderOrder || a.matrixWorld.elements[14] - b.matrixWorld.elements[14] || a.tvNr - b.tvNr);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.domElement.width, this.domElement.height); gl.useProgram(this.prog.p); gl.activeTexture(gl.TEXTURE0);
    const b = cam.right - cam.left, h = cam.top - cam.bottom; gl.uniform4f(this.prog.u.cam, 2 / b, 2 / h, -(cam.right + cam.left) / b, -(cam.top + cam.bottom) / h);
    this.klus = this.klus || []; this.opdrachten = 0; this.nv = this.ni = this.i0 = 0; this.tex = null; this.klus.length = 0;
    for (let i = 0; i < L.length; i++) { const o = L[i]; if (o.teken) o.teken(this, cam); else if (o.isInstancedMesh) this.velen(o); else if (o.vast) this.vast(o); else this.vorm(o); }
    this.leeg(); gl.bindVertexArray(null);
  }
}
