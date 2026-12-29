/* One set of crayon strokes, four orders: a galaxy, the 30 x 7 wheel of UniM, the 27 skills around an agent, and the lines of a UniPR program.
   Scrolling moves the strokes from one order to the next. */
(() => {
const TOKENS = [[0,4,7,1],[0,11,1,4],[0,13,27,3],[0,40,1,4],[1,4,12,1],[1,16,1,4],[1,18,3,2],[1,21,1,4],[2,4,11,1],[2,15,1,4],[2,17,3,2],[2,20,1,4],[3,4,11,1],[3,15,1,4],[3,17,2,2],[3,19,1,4],[4,4,11,1],[4,15,1,4],[4,17,3,2],[4,20,1,4],[5,4,18,1],[5,22,1,4],[5,24,4,2],[5,28,1,4],[6,4,16,1],[6,20,1,4],[6,22,4,2],[6,26,1,4],[7,4,8,1],[7,12,1,4],[7,14,4,2],[7,18,1,4],[8,4,16,1],[8,20,1,4],[8,22,4,3],[8,26,1,4],[9,4,14,1],[9,18,1,4],[9,20,3,2],[9,23,1,4],[10,4,6,1],[10,10,1,4],[10,12,1,4],[11,8,1,4],[11,9,1,2],[11,10,1,4],[11,12,4,3],[11,16,1,4],[11,18,6,2],[11,24,1,4],[11,26,3,2],[11,29,2,4],[12,8,1,4],[12,9,1,2],[12,10,1,4],[12,12,4,3],[12,16,1,4],[12,18,6,2],[12,24,1,4],[12,26,3,2],[12,29,2,4],[13,8,1,4],[13,9,1,2],[13,10,1,4],[13,12,4,3],[13,16,1,4],[13,18,6,2],[13,24,1,4],[13,26,3,2],[13,29,2,4],[14,8,1,4],[14,9,1,2],[14,10,1,4],[14,12,4,3],[14,16,1,4],[14,18,6,2],[14,24,1,4],[14,26,3,2],[14,29,2,4],[15,8,1,4],[15,9,1,2],[15,10,1,4],[15,12,4,3],[15,16,1,4],[15,18,7,2],[15,25,1,4],[15,27,3,2],[15,30,2,4],[16,4,2,4],[17,4,12,1],[17,16,1,4],[17,18,1,2],[17,19,1,4],[18,4,22,1],[18,26,1,4],[18,28,1,2],[18,29,1,4],[19,4,14,1],[19,18,1,4],[19,20,1,2],[19,21,1,4],[20,4,6,1],[20,10,1,4],[20,12,7,3],[20,19,1,4],[21,4,14,1],[21,18,1,4],[21,20,7,3],[21,27,1,4],[22,4,11,1],[22,15,1,4],[22,17,8,3],[22,25,1,4],[23,4,17,1],[23,21,1,4],[23,23,7,3],[23,30,1,4],[24,4,14,1],[24,18,1,4],[24,20,6,3],[24,26,1,4],[25,4,17,1],[25,21,1,4],[25,23,5,2],[25,28,1,4],[26,4,15,1],[26,19,1,4],[26,21,5,2],[26,26,1,4],[27,4,21,1],[27,25,1,4],[27,27,5,2],[27,32,1,4],[28,4,14,1],[28,18,1,4],[28,20,5,2],[28,25,1,4],[29,4,12,1],[29,16,1,4],[29,18,5,2],[29,23,1,4],[30,4,18,1],[30,22,1,4],[30,24,2,4],[30,26,5,2],[30,31,1,4],[30,33,5,2],[30,38,2,4],[31,4,12,1],[31,16,1,4],[31,18,5,2],[31,23,1,4],[32,4,15,1],[32,19,1,4],[32,21,5,2],[32,26,1,4],[33,4,13,1],[33,17,1,4],[33,19,5,2],[33,24,1,4],[34,4,10,1],[34,14,1,4],[34,16,5,2],[34,21,1,4],[35,4,14,1],[35,18,1,4],[35,20,4,2],[35,24,1,4],[36,4,17,1],[36,21,1,4],[36,23,6,2],[36,29,1,4],[37,4,23,1],[37,27,1,4],[37,29,5,2],[37,34,1,4],[38,4,19,1],[38,23,1,4],[38,25,4,2],[38,29,1,4],[39,4,19,1],[39,23,1,4],[39,25,5,2],[39,30,1,4]], UV = {"child": [6, 6, 597, 634], "page": [640, 6, 146, 152], "picture": [800, 6, 188, 169], "note": [640, 200, 146, 146], "play": [820, 200, 148, 148], "cube": [640, 400, 148, 163]};
const canvas = document.getElementById('sky'), root = document.documentElement;
const gl = canvas.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'});
if (!gl) { root.classList.add('nogl'); return; }
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAL = ['#ab9bdc', '#86b9e8', '#f29873', '#f0dc6a', '#8a8b98', '#83cdb9', '#ee9dbf'].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
const SKY = [244 / 255, 245 / 255, 240 / 255];   // the paper of the logo
let seed = 7; const R = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const G = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R());

/* ---- strokes ---- */
const small = Math.min(innerWidth, innerHeight) < 620, N = small ? 3000 : 6200, F = 28, data = new Float32Array(N * F);
const sphere = (n, r) => Array.from({length: n}, (_, i) => { const y = 1 - 2 * (i + .5) / n, a = i * 2.39996, k = Math.sqrt(1 - y * y); return [r * k * Math.cos(a), r * y, r * k * Math.sin(a)]; });
const NODES = [...sphere(19, 3.9).map(p => [p, 1]), ...sphere(6, 2.75).map(p => [p, 2]), ...sphere(2, 1.95).map(p => [p, 3])];   // 19 atomic, 6 scenario, 2 expert skills
const len = TOKENS.reduce((s, t) => s + t[2] + 1, 0), pick = []; { let i = 0, acc = TOKENS[0][2] + 1; for (let k = 0; k < N; k++) { while (acc < (k + .5) / N * len && i < TOKENS.length - 1) acc += TOKENS[++i][2] + 1; pick.push(i); } }
for (let k = N - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [pick[k], pick[j]] = [pick[j], pick[k]]; }
const CW = .136, LH = .152, LINES = 1 + Math.max(...TOKENS.map(t => t[0]));
for (let k = 0; k < N; k++) {
  const big = R() < .085, r = 1.75 + (big ? 3.3 * Math.pow(R(), .8) : 6.6 * Math.pow(R(), 1.25)), c0 = [1, 1, 1, 0, 0, 0, 2, 2, 3, 3][Math.floor(R() * 10)];
  const o = k * F, put = (i, ...v) => data.set(v, o + i);
  put(0, r, R() * 6.2832, G() * (.05 + .035 * r) * (big ? .5 : 1), (big ? .2 + .3 * R() : .07 + .16 * R()) * Math.min(1.25, 2.6 / r));
  const sec = k % 30, ring = Math.floor(k / 30) % 7, rr = 1.62 + ring * .425;
  put(4, rr + .33 * R(), (sec + .5) * 6.2832 / 30 + (R() - .5) * .05, .062 + .02 * R(), sec + ring * 32);
  const link = R() < .36, n = NODES[Math.floor(R() * 27)], q = [G(), G(), G()], l = Math.hypot(...q), s = .3 * (n[1] === 1 ? 1 : 1.25) * (.75 + .25 * R());
  put(8, ...n[0], link ? 1 : 0); link ? put(12, R(), G() * .035, G() * .035, G() * .035) : put(12, q[0] / l * s, q[1] / l * s, q[2] / l * s, .1 + .12 * R());
  const t = TOKENS[pick[k]], a = R() * .45, b = 1 - R() * .45;
  put(16, (t[1] + t[2] * a - 20.5) * CW, ((LINES - 1) / 2 - t[0]) * LH + (R() - .5) * .062, (t[1] + t[2] * b - 20.5) * CW, t[0]);
  put(20, c0, [1, 0, 2, 3, 4, 5, 6][ring], link ? (R() < .5 ? 0 : 4) : n[1], t[3]);
  put(24, big ? .052 + .045 * R() : .012 + .022 * R(), R(), R(), big ? 1 : 0);
}
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 q; layout(location=1) in vec4 aS; layout(location=2) in vec4 aW; layout(location=3) in vec4 aN; layout(location=4) in vec4 aO; layout(location=5) in vec4 aC; layout(location=6) in vec4 aK; layout(location=7) in vec4 aM;
uniform float T, mixv, tilt, asp, side, front, scale; uniform vec3 veil; uniform int A, B; uniform vec2 cen, turn; uniform vec3 ptr; uniform vec3 pal[7];
out vec3 col; out vec4 uvw; out float al;
float h(float x){ return fract(sin(x*127.1)*43758.5453); }
vec3 rx(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(p.x, p.y*c+p.z*s, -p.y*s+p.z*c); }
vec3 ry(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c); }
vec3 path(int k, float u){
  if(k==0){ float r=aS.x, t=aS.y+T*.26/pow(r,.9)+u*aS.w; r*=1.-u*aS.w*.13; return rx(vec3(r*cos(t), r*sin(t), aS.z+.05*sin(T*.7+aM.y*40.)), tilt); }
  if(k==1){ float t=aW.y+T*.035+u*aW.z; return ry(rx(vec3(aW.x*cos(t), aW.x*sin(t), .16*sin(aW.x*2.-T*.8)), .5), .28); }
  if(k==2){ vec3 n=aN.xyz, p; if(aN.w<.5){ vec3 d=normalize(cross(aO.xyz, vec3(.31,.9,.2))); p=n+aO.xyz+d*u*aO.w; } else { float f=fract(aO.x+T*.09); p=n*(.3+.64*f+u*.045)+aO.yzw; } return rx(ry(p, T*.13), .22); }
  vec3 p=vec3(mix(aC.x,aC.z,u*.5+.5), aC.y, .1*sin(aC.w*.33-T*1.1)); return ry(rx(p, .06), .42);
}
vec4 proj(vec3 p){ p=rx(ry(p, turn.x), turn.y); float w=2.95/(13.-p.z)*scale; return vec4(cen+p.xy*w/vec2(asp,1.), w, p.z); }
float lit(){ int s=int(aW.w)&31, g=int(aW.w)>>5; float t=T*.4+h(float(s)+3.), f=fract(t); t=floor(t); float x=float(s*7+g);
  float a=step(.48,h(x+t*211.)), b=step(.48,h(x+(t+1.)*211.)); return mix(.2, 1., mix(a,b,smoothstep(.72,1.,f))); }
float open(int k){ if(k!=2) return 1.; vec3 n=rx(ry(aN.xyz,T*.13),.22); return mix(1.,smoothstep(1.1,1.9,length(n.xy)),smoothstep(0.,1.,n.z)); }   // nothing passes in front of the face
float glow(int k){ if(k==1) return lit(); if(k==2&&aN.w>.5){ float f=fract(aO.x+T*.09); return smoothstep(0.,.12,f)*smoothstep(1.,.86,f)*.62; }
  if(k==3){ float d=abs(aC.w-mod(T*9.,64.)); return .74+.26*smoothstep(4.,0.,d); } return 1.; }
float wid(int k){ return k==0? (aM.w<.5&&aM.y>.5? 0. : 1.) : k==1? .034/aM.x*.8 : k==2? (aN.w>.5? .017 : .03)/aM.x : .021/aM.x; }
void main(){
  float e=clamp(mixv*1.5-aM.z*.5,0.,1.); e=e*e*(3.-2.*e); if(A==B) e=0.;
  vec3 fly=sin(3.14159*e)*vec3(cos(aM.y*51.),sin(aM.y*77.),cos(aM.y*33.))*(.35+1.1*aM.z);
  vec4 a=proj(mix(path(A,q.x),path(B,q.x),e)+fly), b=proj(mix(path(A,q.x+.04),path(B,q.x+.04),e)+fly);
  vec2 d=(a.xy-ptr.xy)*vec2(asp,1.); vec2 push=d/(length(d)+.02)*exp(-dot(d,d)*13.)*.085*ptr.z; a.xy+=push/vec2(asp,1.); b.xy+=push/vec2(asp,1.);
  vec2 dir=(b.xy-a.xy)*vec2(asp,1.); dir/=max(length(dir),1e-5);
  float w=aM.x*mix(wid(A),wid(B),e)*a.z*pow(max(0.,1.-q.x*q.x),.55);
  gl_Position=vec4(a.xy+vec2(-dir.y,dir.x)*q.y*w/vec2(asp,1.), 0., 1.);
  float z0=proj(mix(path(A,0.),path(B,0.),e)+fly).w; if((z0>side?1.:0.)!=front) gl_Position=vec4(3.,3.,0.,1.);
  col=mix(pal[int(aK[A])],pal[int(aK[B])],e); al=mix(glow(A)*open(A),glow(B)*open(B),e)*mix(.38,1.,smoothstep(-5.5,2.5,z0))*mix(1.,smoothstep(veil.x,veil.y,a.x),veil.z); uvw=vec4(q, aM.y, aS.w);
}`;
const FS = `#version 300 es
precision highp float; in vec3 col; in vec4 uvw; in float al; uniform sampler2D noise; uniform float px; out vec4 o;
__HOLE__
void main(){ float edge=1.-abs(uvw.y), g=texture(noise, vec2(uvw.x*.22+uvw.z*7., uvw.y*.09+uvw.z*3.)).r, t=texture(noise, gl_FragCoord.xy/px/150.).g;
  float a=smoothstep(0.,.42,edge+(g-.5)*.55)*smoothstep(.2,.52,t*.62+g*.42+edge*.12); o=vec4(col*(.94+.12*g), a*al*clear()); }`;
const VP = `#version 300 es
precision highp float; layout(location=0) in vec4 s; layout(location=1) in vec2 c; uniform float T, asp, px, drift; uniform vec2 turn; uniform vec3 pal[7]; out vec3 col; out float k, al;
void main(){ vec2 p=s.xy; p.y=mod(p.y+drift*s.z+1.1,2.2)-1.1; p+=turn*vec2(-.22,.22)*s.z; gl_Position=vec4(p,0.,1.); k=c.y; col=pal[int(c.x)]; al=.45+.55*sin(T*(.5+s.z)+s.w*40.)*.5+.2; gl_PointSize=(k>.5? 17.*s.z+9. : 1.6+2.6*s.z)*px; }`;
const FP = `#version 300 es
precision highp float; in vec3 col; in float k, al; out vec4 o;
void main(){ vec2 p=abs(gl_PointCoord*2.-1.); float a = k>.5 ? smoothstep(.02,.0,pow(p.x,.5)+pow(p.y,.5)-.98) : smoothstep(1.,.55,length(p)); o=vec4(col,a*al*.85); }`;
const VI = `#version 300 es
precision highp float; layout(location=0) in vec2 q; uniform vec4 box, uv; uniform vec2 rot; out vec2 t; out vec2 v;
void main(){ vec2 p=q*box.zw; p=vec2(p.x*rot.x-p.y*rot.y, p.x*rot.y+p.y*rot.x); gl_Position=vec4(box.xy+p*vec2(uv.w,1.),0.,1.); v=q; t=q; }`;
const FI = `#version 300 es
precision highp float; in vec2 t; uniform vec4 r; uniform float al; uniform sampler2D atlas; out vec4 o; uniform float px;
__HOLE__
void main(){ vec4 c=texture(atlas, r.xy+(vec2(t.x,-t.y)*.5+.5)*r.zw); o=vec4(c.rgb,c.a*al*clear()); }`;
const HOLE = `uniform vec4 hole[4]; uniform float dim; float clear(){ float m=dim; for(int i=0;i<4;i++){ vec2 d=max(max(hole[i].xy-gl_FragCoord.xy, gl_FragCoord.xy-hole[i].zw), 0.); m*=smoothstep(2.*px, 60.*px, length(d)); } return m; }`;   // the strokes leave room for the text
const prog = (v, f) => { f = f.replace('__HOLE__', HOLE); const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[n] = gl.getUniformLocation(p, n); } return {p, u}; };
let P1, P2, P3; try { P1 = prog(VS, FS); P2 = prog(VP, FP); P3 = prog(VI, FI); } catch (e) { console.error(e); root.classList.add('nogl'); return; }
const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
const SEG = 14, strip = []; for (let i = 0; i <= SEG; i++) { const u = -1 + 2 * i / SEG; strip.push(u, -1, u, 1); }
const V1 = gl.createVertexArray(); gl.bindVertexArray(V1); buf(new Float32Array(strip)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
buf(data); for (let i = 0; i < 7; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, F * 4, i * 16); gl.vertexAttribDivisor(i + 1, 1); }
const NS = small ? 130 : 300, stars = new Float32Array(NS * 6); for (let i = 0; i < NS; i++) stars.set([R() * 2 - 1, R() * 2.2 - 1.1, Math.pow(R(), 2.2), R(), Math.floor(R() * 5), R() < .05 ? 1 : 0], i * 6);
const V2 = gl.createVertexArray(); gl.bindVertexArray(V2); buf(stars); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
const V3 = gl.createVertexArray(); gl.bindVertexArray(V3); buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
// crayon grain
const S = 256, base = Array.from({length: 4}, (_, o) => Float32Array.from({length: S * S}, R)), nz = new Uint8Array(S * S * 4);
const val = (b, x, y, n) => { const g = S / n, i = Math.floor(x / g), j = Math.floor(y / g), u = x / g - i, v = y / g - j, f = (a, c) => b[(c % n) * S + a % n], s = t => t * t * (3 - 2 * t); return (f(i, j) * (1 - s(u)) + f(i + 1, j) * s(u)) * (1 - s(v)) + (f(i, j + 1) * (1 - s(u)) + f(i + 1, j + 1) * s(u)) * s(v); };
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = (y * S + x) * 4; nz[k] = 255 * (.25 * val(base[0], x, y, 32) + .75 * val(base[1], x, y, 128)); nz[k + 1] = 255 * (.35 * val(base[2], x, y, 64) + .65 * val(base[3], x, y, 128)); nz[k + 3] = 255; }
const tex = unit => { gl.activeTexture(gl.TEXTURE0 + unit); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_WRAP_S, unit ? gl.CLAMP_TO_EDGE : gl.REPEAT], [gl.TEXTURE_WRAP_T, unit ? gl.CLAMP_TO_EDGE : gl.REPEAT], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); };
tex(0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, nz); gl.generateMipmap(gl.TEXTURE_2D);
let ready = false; const im = new Image(); im.onload = () => { tex(1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); ready = true; dirty = true; }; im.src = 'media/sprites.webp';
gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

/* ---- scenes: order, tilt, centre on wide and narrow screens, size ---- */
// the last three numbers fade the strokes out towards the text: from x, to x, strength
const VIEW = {hero: [0, 1.08, [.44, -.12], [0, -.46], .98, [-.42, .3, 1]], line: [0, 1.32, [.52, -.3], [0, .30], 1.45, [-.12, .5, 1]], benchmark: [1, 1, [-.475, .03], [0, .40], .68, [-2, -1.5, 0]], agent: [2, 1, [.5, .02], [0, .40], .84, [-2, -1.5, 0]], representation: [3, 1, [-.53, .0], [0, .40], 1.0, [-2, -1.5, 0]], contact: [0, .8, [.46, -.06], [0, .32], .86, [-.6, .1, 1]]};
const scenes = [...document.querySelectorAll('[data-scene]')].map(el => ({el, v: VIEW[el.dataset.scene]})), links = [...document.querySelectorAll('nav [data-to]')];
let W = 1, HH = 1, px = 1, wide = true, dirty = true, cap = 2;
// beside a card the drawing is an accent: it fits into the free column, [half width, half height, offset] in scene units
const HALF = {benchmark: [5.7, 5.3, 0], agent: [4.7, 4.5, 0], representation: [3.8, 3.4, .55]};
const place = () => { for (const s of scenes) { const h = HALF[s.el.dataset.scene]; s.S = s.c = null; if (!h) continue; const p = s.el.querySelector('.panel'); p.style.scrollMarginTop = ''; if (!wide) continue;
  const r = p.getBoundingClientRect(), left = r.left > W - r.right, x0 = left ? 20 : r.right + 28, x1 = left ? r.left - 28 : W - 20, unit = .2269 * HH / 2;
  p.style.scrollMarginTop = Math.max(72, (HH - r.height) / 2 + 22) + 'px'; s.S = Math.min(.62, (x1 - x0) / 2 / (h[0] * unit), .37 * HH / (h[1] * unit)); s.c = [((x0 + x1) / 2 - h[2] * s.S * unit) / W * 2 - 1, .03];
  const n = s.el.querySelector('.note').style; n.setProperty('--x', x0 + 'px'); n.setProperty('--w', x1 - x0 + 'px'); n.setProperty('--y', h[1] * s.S * unit + 26 - .015 * HH + 'px'); } };
const size = () => { W = canvas.clientWidth; HH = canvas.clientHeight; px = Math.min(devicePixelRatio || 1, cap); canvas.width = Math.round(W * px); canvas.height = Math.round(HH * px); gl.viewport(0, 0, canvas.width, canvas.height); wide = W >= 1000; dirty = true; place(); };
addEventListener('resize', size); addEventListener('load', size); size();
// on a wide screen the page comes to rest on a scene: when the wheel stops, it glides on to the next one in that direction
const goals = () => { const max = root.scrollHeight - innerHeight; return scenes.map(({el}, i) => { const p = el.querySelector('.panel'), r = (p || el).getBoundingClientRect(); return i === 0 ? 0 : Math.round(Math.min(max, scrollY + (p ? r.top - parseFloat(p.style.scrollMarginTop || 72) : r.top + r.height / 2 - innerHeight / 2))); }); };
const nearest = (T, y, from, to) => { let k = from; for (let j = from; j <= to; j++) if (Math.abs(T[j] - y) < Math.abs(T[k] - y)) k = j; return k; };
let at = 0, timer = 0, glide = 0, wheel = 0, held = false;
const stop = () => { cancelAnimationFrame(glide); glide = 0; };
const settle = first => { if (!wide || still || held || glide) return; const T = goals(), y = scrollY, n = T.length - 1;
  if (first === true) at = nearest(T, y, 0, n);
  const d = y - T[at], room = scenes[at].el.querySelector('.panel'), extra = room ? Math.max(0, room.offsetHeight + 90 - innerHeight) : 0;
  if (d > 0 && d <= extra) return;   // a card taller than the window can be read to its end
  const k = Math.abs(d) < .05 * innerHeight ? at : d > 0 ? nearest(T, y, Math.min(at + 1, n), n) : nearest(T, y, 0, Math.max(at - 1, 0)); at = k;
  const go = T[k] - y; if (Math.abs(go) < 2) return; const t0 = performance.now(), ms = 420 + 520 * Math.min(1, Math.abs(go) / innerHeight);
  const step = now => { const t = Math.min(1, Math.max(0, now - t0) / ms); scrollTo({top: y + go * (1 - (1 - t) ** 3), behavior: 'instant'}); glide = t < 1 ? requestAnimationFrame(step) : 0; }; glide = requestAnimationFrame(step); };
const later = ms => { clearTimeout(timer); timer = setTimeout(settle, ms); };
addEventListener('wheel', e => { if (e.ctrlKey) return; stop(); held = e.buttons !== 0; wheel = performance.now(); later(130); }, {passive: true});
addEventListener('scroll', () => { if (!glide) later(performance.now() - wheel < 400 ? 130 : 420); }, {passive: true});
addEventListener('keydown', stop); addEventListener('pointerdown', () => { stop(); held = true; }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { held = false; later(300); });
addEventListener('load', () => setTimeout(() => settle(true), 500));
let was = wide, fix = 0; addEventListener('resize', () => { stop(); clearTimeout(timer); clearTimeout(fix); fix = setTimeout(() => { if (wide && was && !still) scrollTo({top: goals()[at], behavior: 'instant'}); else settle(true); was = wide; }, 220); });
const range = document.createRange(), texts = [...document.querySelectorAll('.hero p, .thesis p, .label, .panel h2, .contact h2, .contact p')], hole = new Float32Array(16);
const holes = () => { hole.fill(-9999); let n = 0; for (const el of texts) { if (wide && !el.closest('.panel')) continue; range.selectNodeContents(el); const r = range.getBoundingClientRect(); if (r.bottom > 0 && r.top < HH && n < 4) hole.set([r.left * px, (HH - r.bottom) * px, r.right * px, (HH - r.top) * px], 4 * n++); } };
// on a narrow screen the drawing leaves while its card is being read
let dim = 1; const panels = [...document.querySelectorAll('.panel')], reading = () => wide ? 1 : Math.min(...panels.map(p => { const r = p.getBoundingClientRect(); return Math.max(ease(.2, .46, r.top / HH), 1 - ease(.02, .32, r.bottom / HH)); }));
canvas.addEventListener('webglcontextlost', () => root.classList.add('nogl'));
const ptr = {x: 0, y: 0, on: 0, X: 0, Y: 0, On: 0};
if (matchMedia('(hover: hover)').matches) { addEventListener('pointermove', e => { ptr.X = e.clientX / W * 2 - 1; ptr.Y = 1 - e.clientY / HH * 2; ptr.On = 1; }); document.addEventListener('pointerleave', () => ptr.On = 0); }
const where = () => { const mid = scrollY + innerHeight / 2, c = scenes.map(s => { const r = s.el.getBoundingClientRect(); return r.top + scrollY + r.height / 2; }); c[0] = innerHeight / 2; let i = 0; while (i < c.length - 1 && mid > c[i + 1]) i++; return i + (i < c.length - 1 ? Math.max(0, Math.min(1, (mid - c[i]) / (c[i + 1] - c[i]))) : 0); };
const ease = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, lerp = (a, b, t) => a + (b - a) * t;
const rx = ([x, y, z], a) => { const c = Math.cos(a), s = Math.sin(a); return [x, y * c + z * s, -y * s + z * c]; }, ry = ([x, y, z], a) => { const c = Math.cos(a), s = Math.sin(a); return [x * c + z * s, y, -x * s + z * c]; };
const SIGNS = ['page', 'picture', 'note', 'play', 'cube'], HOME = [2, 6, 9, 13, 17];
const sign = (k, i, T, tilt) => { const a = i * 1.2566 + 2.1; if (k === 0) { const t = a + T * .26 / Math.pow(4.1, .9); return [...rx([4.1 * Math.cos(t), 4.1 * Math.sin(t), .75], tilt), .5]; }
  if (k === 1) { const t = a + T * .035; return [...ry(rx([5.05 * Math.cos(t), 5.05 * Math.sin(t), 0], .5), .28), .36]; } if (k === 2) return [...rx(ry(NODES[HOME[i]][0], T * .13), .22), .36]; return [...ry([3.75, 2.5 - i * 1.25, .1 * Math.sin(T + i)], .42), .42]; };
const kid = (k, T) => k === 3 ? [1.75, -2.2, 1.4, .84] : [0, (k === 0 ? .62 : 0) + .05 * Math.sin(T * .8), 0, [1.28, 1.12, 1.0][k]];

let s = where(), t0 = performance.now(), T = 0, last = t0, slow = 0, shown = 0;
function frame(now) {
  requestAnimationFrame(frame); if (document.hidden) { last = now; return; }
  const dt = Math.min(.05, (now - last) / 1000); last = now; T = still ? 9 : T + dt;
  if (!still && T > 3 && cap > 1) { slow = lerp(slow, dt, .04); if (slow > .03) { cap = cap > 1.5 ? 1.5 : 1; slow = 0; size(); } }
  const goal = where(); s = still ? Math.round(goal) : lerp(s, goal, 1 - Math.exp(-dt * 7)); const near = Math.round(goal); if (near !== shown || dirty) { shown = near; links.forEach(a => a.toggleAttribute('data-on', a.dataset.to === scenes[near].el.dataset.scene)); }
  if (still && !dirty && Math.abs(goal - frame.g) < .001) return; frame.g = goal; dirty = false;
  ptr.x = lerp(ptr.x, ptr.X, .07); ptr.y = lerp(ptr.y, ptr.Y, .07); ptr.on = lerp(ptr.on, still ? 0 : ptr.On, .06);
  const i = Math.min(scenes.length - 2, Math.floor(s)), m = ease(.2, .8, s - i), a = scenes[i].v, b = scenes[i + 1].v, C = wide ? 2 : 3, asp = W / HH, open = still ? 1 : ease(.3, 3, T);
  const fit = wide ? Math.min(1, (asp / 1.6) ** 1.8) : Math.min(.52, asp * 1.02), sa = scenes[i], sb = scenes[i + 1], ca = sa.c || a[C], cb = sb.c || b[C], scale = lerp(sa.S || a[4] * fit, sb.S || b[4] * fit, m) * lerp(.8, 1, open), cx = lerp(ca[0], cb[0], m), cy = lerp(ca[1], cb[1], m), tilt = lerp(a[1], b[1], m) * open, turn = [ptr.x * .14 * ptr.on, -ptr.y * .1 * ptr.on];
  const proj = p => { const [x, y, z] = rx(ry(p, turn[0]), turn[1]), w = 2.95 / (13 - z) * scale; return [cx + x * w / asp, cy + y * w, w, z]; }, e = a[0] === b[0] ? 0 : m;
  holes(); dim = reading(); gl.clearColor(...SKY, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(P2.p); gl.bindVertexArray(V2); gl.uniform1f(P2.u.T, T); gl.uniform1f(P2.u.px, px); gl.uniform1f(P2.u.drift, s * .55); gl.uniform2f(P2.u.turn, ...turn); gl.uniform3fv(P2.u.pal, PAL.flat()); gl.drawArrays(gl.POINTS, 0, NS);
  const veil = a[5].map((v, j) => j === 2 ? (wide ? lerp(v, b[5][2], m) : 0) : v < -1 ? b[5][j] : b[5][j] < -1 ? v : lerp(v, b[5][j], m));
  const K = kid(a[0], T).map((v, j) => lerp(v, kid(b[0], T)[j], e)), strokes = front => { gl.useProgram(P1.p); gl.bindVertexArray(V1); const u = P1.u; gl.uniform1f(u.T, T); gl.uniform1f(u.mixv, m); gl.uniform1i(u.A, a[0]); gl.uniform1i(u.B, b[0]); gl.uniform1f(u.tilt, tilt); gl.uniform1f(u.asp, asp); gl.uniform1f(u.scale, scale); gl.uniform1f(u.side, K[2]); gl.uniform3f(u.veil, ...veil); gl.uniform1f(u.front, front); gl.uniform2f(u.cen, cx, cy); gl.uniform2f(u.turn, ...turn); gl.uniform3f(u.ptr, ptr.x, ptr.y, ptr.on); gl.uniform3fv(u.pal, PAL.flat()); gl.uniform1f(u.px, px); gl.uniform1i(u.noise, 0); gl.uniform4fv(u.hole, hole); gl.uniform1f(u.dim, dim); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, strip.length / 2, N); };
  const sprite = (n, p, h, rot, al) => { if (!ready) return; const [x, y, w] = proj(p), [ux, uy, uw, uh] = UV[n], u = P3.u; gl.useProgram(P3.p); gl.bindVertexArray(V3); gl.uniform1i(u.atlas, 1); gl.uniform1f(u.px, px); gl.uniform4fv(u.hole, hole); gl.uniform1f(u.dim, dim); gl.uniform4f(u.box, x, y, h * w * uw / uh, h * w); gl.uniform4f(u.uv, 0, 0, 0, 1 / asp); gl.uniform4f(u.r, ux / 1024, uy / 1024, uw / 1024, uh / 1024); gl.uniform2f(u.rot, Math.cos(rot), Math.sin(rot)); gl.uniform1f(u.al, al); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const Q = SIGNS.map((n, j) => { const p = sign(a[0], j, T, tilt), r = sign(b[0], j, T, tilt); return [n, p.map((v, l) => lerp(v, r[l], e)), j]; }).sort((x, y) => x[1][2] - y[1][2]), draw = ([n, p, j]) => sprite(n, p, p[3], .09 * Math.sin(T * .6 + j * 2), lerp(.84, 1, ease(-4, 2, p[2])) * lerp(1, ease(lerp(veil[0], veil[1], .55), veil[1] + .06, proj(p)[0] - p[3] * proj(p)[2] / asp), veil[2]));
  strokes(0); Q.filter(q => q[1][2] <= K[2]).forEach(draw); sprite('child', K, K[3], .025 * Math.sin(T * .5), 1); strokes(1); Q.filter(q => q[1][2] > K[2]).forEach(draw);
}
requestAnimationFrame(frame);
})();
