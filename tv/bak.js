// De stilstaande wereld als één plaatje: grond, kraters, huis, schuttingen, haag, auto's. Na een klap wordt alleen dat stuk
// opnieuw geverfd. Dezelfde kleuren en randen als in src/beeld.js en src/huisbeeld.js (daar staat de uitleg bij de getallen).
import { programma } from './teken.js';
import { W, SCHUTTING_X, RUBBER, PARK, PAD } from '../src/wereld.js';
import { MAT, HB, losMat } from '../src/bouw.js';
const S = 3, f1 = (v) => v.toFixed(1);   // S = beeldpunten per eenheid
const VP = 'in vec2 p; uniform vec4 vak; uniform vec4 uvv; uniform vec2 maat; out vec2 w; out vec2 vt; void main(){ w=vak.xy+p*vak.zw; vt=uvv.xy+p*uvv.zw; gl_Position=vec4(w/maat*2.-1.,0.,1.); }';
const GROND = `uniform sampler2D masker, org, bodem, hoogte, ruisT; uniform vec2 maat; uniform float achter; in vec2 w; in vec2 vt; out vec4 o;
#define SCH ${f1(SCHUTTING_X)}
#define PARK1 ${f1(PARK[1])}
#define PADX ${f1(PAD)}
#define RUB0 ${f1(RUBBER[0])}
#define RUB1 ${f1(RUBBER[1])}
vec4 rt(vec2 p){ return texture(ruisT,p/16.); }
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
float m1(vec2 p){ return texture(masker,p/maat).r; }
void main(){ vec2 p=w; vec4 inf=texture(masker,p/maat); float d=texelFetch(hoogte,ivec2(clamp(int(p.x),0,${W - 1}),0),0).r-p.y, xx=p.x<1000.?p.x:2000.-p.x; vec3 kl=lin(texture(bodem,vec2(xx/1000.,1.-clamp(d,1.,214.)/216.)).rgb);
  if(achter>.5){ float a=smoothstep(.3,.6,texture(org,p/maat).r); if(a<.02) discard; o=vec4(pow(kl*.34,vec3(1./2.2))*a,a); return; }
  float v=0.; for(int i=0;i<12;i++){ float h=float(i)*.5236; v+=m1(p+vec2(cos(h),sin(h))*(i%2==0?2.6:1.3)); } v/=12.; float a=smoothstep(.42,.55,v); if(a<.02) discard;
  float diep=inf.b*31.875, rand=inf.a, steen=smoothstep(.5,.9,inf.g*255./200.), n=rt(p/3.).r*.6+rt(p/1.3).g*.4; vec3 beton=mix(vec3(.36,.38,.46),vec3(.47,.49,.57),n); float tegel=12.;
  if(p.x<SCH+38.){ if(p.x>88.&&mod(floor(p.x/12.),6.)<1.) beton=mix(beton,vec3(.66,.55,.36),.75); }
  else if(p.x>PARK1&&p.x<PADX){ tegel=400.; if(d<9.) beton=mix(vec3(.20,.42,.27),vec3(.27,.52,.33),n); if(min(p.x-RUB0,RUB1-p.x)<9.&&d<9.) beton=mix(vec3(.44,.38,.36),vec3(.52,.45,.42),n); }
  else { tegel=7.; beton=mix(vec3(.42,.34,.34),vec3(.54,.43,.41),n)*(.9+.2*fract(sin(floor(p.x/7.)*12.9)*43758.5)); if(p.x<PARK1&&p.x>PARK1-7.) beton=vec3(.24,.42,.78); }
  if(d<9.) beton*=.55+.45*smoothstep(0.,1.,abs(fract(p.x/tegel)-.5)*tegel*2.-.6);
  vec3 kei=mix(vec3(.24,.21,.32),vec3(.34,.31,.42),smoothstep(.3,.7,rt(p/26.).r))*(.9+rt(p/5.).g*.2);
  kl=mix(kl,d<40.?beton:kei,steen); kl*=1.-.45*(1.-abs(steen-.5)*2.); kl*=.62+.38*smoothstep(0.,7.,diep)+.55*(1.-smoothstep(0.,1.6,diep)); kl*=1.-.55*smoothstep(.2,.6,rand)*step(2.,diep);
  o=vec4(pow(clamp(kl,0.,1.),vec3(1./2.2))*a,a); }`;
const DEEL = `uniform sampler2D map, gaten; uniform float laag, schade; uniform vec2 maat; uniform vec4 vak; in vec2 w; in vec2 vt; out vec4 o;
float gat(vec2 p){ vec2 g=texture(gaten,p/maat).rg; return laag>1.5?g.g:g.r; }
void main(){ vec4 t=texture(map,vt); if(t.a<.05) discard; vec3 kl=pow(t.rgb/t.a,vec3(2.2));
  if(laag>.5){ if(gat(w)>.5) discard; float dicht=0.,ver=0.; for(int i=0;i<8;i++){ float h=float(i)*.7854; vec2 v=vec2(cos(h),sin(h)); dicht+=gat(w+v*2.4); ver+=gat(w+v*7.); } kl=mix(kl,kl*vec3(.52,.45,.42),min(1.,ver/3.5)*.75); kl=mix(kl,vec3(.10,.07,.07),min(1.,dicht/2.6)*.9); }
  else if(schade>.05){ vec2 l=w-vak.xy-vak.zw*.5; kl*=1.-schade*(.34+.16*sin(l.x*.17+1.)*sin(l.y*.23+.6)); }
  o=vec4(pow(kl,vec3(1./2.2))*t.a,t.a); }`;

export class Bak {
  constructor(T) {
    this.T = T; const gl = this.gl = T.gl; this.grondP = programma(gl, VP, GROND, ['p']); this.deelP = programma(gl, VP, DEEL, ['p']);
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    this.tex = this.leeg(gl.RGBA8, W * S, HB * S, gl.LINEAR); this.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.masker = this.leeg(gl.RGBA8, W, HB, gl.LINEAR); this.org = this.leeg(gl.R8, W, HB, gl.LINEAR); this.gaten = this.leeg(gl.RG8, W, HB, gl.LINEAR); this.hoogte = this.leeg(gl.R32F, W, 1, gl.NEAREST); this.vuil = null; this.laatst = 0;
  }
  leeg(soort, b, h, filter) { const gl = this.gl, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, soort, b, h); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, filter); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t; }
  /** Een stuk van een raster (breedte W) naar de videokaart. */
  stuur(t, data, vorm, soort, x0, y0, x1, y1) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_ROW_LENGTH, W); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, x0); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y0); gl.texSubImage2D(gl.TEXTURE_2D, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1, vorm, soort, data); for (const k of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS]) gl.pixelStorei(k, 0); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); }
  raak(x0, y0, x1, y1) { const v = this.vuil; x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W - 1, Math.ceil(x1)); y1 = Math.min(HB - 1, Math.ceil(y1)); if (x1 < x0 || y1 < y0) return; this.vuil = v ? [Math.min(v[0], x0), Math.min(v[1], y0), Math.max(v[2], x1), Math.max(v[3], y1)] : [x0, y0, x1, y1]; }
  alles() { this.vuil = [0, 0, W - 1, HB - 1]; }
  /** Hooguit een paar keer per tel: bij een regen van sterren ontstaan tientallen gaatjes tegelijk. */
  werkBij(huis, nu, meteen) {
    if (!this.vuil || (!meteen && nu - this.laatst < 220)) return; this.laatst = nu; const [x0, y0, x1, y1] = this.vuil, gl = this.gl; this.vuil = null;
    { const w = huis.spel.bouw.weg, g = this.gatData || (this.gatData = new Uint8Array(W * HB * 2)); for (let y = y0; y <= y1; y++) for (let i = y * W + x0, e = y * W + x1; i <= e; i++) { const q = w[i]; g[i * 2] = q & 1 ? 255 : 0; g[i * 2 + 1] = q & 2 ? 255 : 0; } this.stuur(this.gaten, g, gl.RG, gl.UNSIGNED_BYTE, x0, y0, x1, y1); }
    const r = [x0 - 9, y0 - 9, x1 + 9, y1 + 9]; gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, W * S, HB * S); gl.enable(gl.SCISSOR_TEST); { const a = Math.max(0, r[0]) * S, b = Math.max(0, r[1]) * S; gl.scissor(a, b, Math.min(W, r[2]) * S - a, Math.min(HB, r[3]) * S - b); }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindVertexArray(this.vao);
    const D = huis.stil().filter(({ d }) => d.x + d.w / 2 > r[0] && d.x - d.w / 2 < r[2] && d.y + d.h / 2 > r[1] && d.y - d.h / 2 < r[3]); let g = 0;
    for (const q of D) { if (q.laag > 9 && g < 1) { this.verfGrond(1); g = 1; } if (q.laag > 10 && g < 2) { this.verfGrond(0); g = 2; } this.verfDeel(q); }
    if (g < 1) this.verfGrond(1); if (g < 2) this.verfGrond(0);
    gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindVertexArray(null); gl.activeTexture(gl.TEXTURE0);
  }
  verfGrond(achter) {
    const gl = this.gl, { p, u } = this.grondP; gl.useProgram(p); [['masker', this.masker], ['org', this.org], ['bodem', this.bodem], ['hoogte', this.hoogte], ['ruisT', this.ruis]].forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[n], i); });
    gl.uniform2f(u.maat, W, HB); gl.uniform4f(u.vak, 0, 0, W, HB); gl.uniform1f(u.achter, achter); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  verfDeel({ d, tex, om, schade }) {
    const gl = this.gl, { p, u } = this.deelP; gl.useProgram(p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.T.plaat(tex)); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.gaten); gl.uniform1i(u.map, 0); gl.uniform1i(u.gaten, 1);
    gl.uniform2f(u.maat, W, HB); gl.uniform4f(u.vak, d.x - d.w / 2, d.y - d.h / 2, d.w, d.h); gl.uniform4f(u.uvv, om ? 1 : 0, 0, om ? -1 : 1, 1); gl.uniform1f(u.laag, losMat(d.mat) ? 0 : MAT[d.mat].hard ? 2 : 1); gl.uniform1f(u.schade, schade); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
