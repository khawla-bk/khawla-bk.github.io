// Old and new on one page, as something to do: an invented old client area, rebuilt one part at a time while the rest keeps working.
// Each new part sets a ring of angels turning in Doré's engraving beside it.
{
const art = document.querySelector('.rose'), canvas = art.querySelector('canvas'), app = document.querySelector('#area'), told = document.querySelector('#area-said'), tongue = document.querySelector('#area-lang');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const PARTS = [
  ['menu', 'Home | Crossings | Coins | Log out', ['Home   Crossings   Coins', 'Accueil   Traversées   Pièces']],
  ['trip', 'CROSSING NO. 0417: ACHERON. STATUS: PENDING', ['Your next crossing|Acheron, tonight at nine', 'Votre prochaine traversée|Achéron, ce soir à neuf heures']],
  ['coins', 'BALANCE: 2 OBOLS', ['Your coins|Two, enough for one trip', 'Vos pièces|Deux, assez pour un trajet']],
  ['help', 'CONTACT THE FERRYMAN', ['Need a hand?|Ask the ferryman', 'Besoin d’aide ?|Écrivez au passeur']]
];
const SAID = [
  'Everything here is old, and everything works. Choose any part to rebuild it.',
  'One part is new. The other three never stopped working.',
  'Half old, half new, still one page.',
  'Only one old part left, and still no launch day.',
  'All new, and nobody had to stop using the page. Choose any part to bring the old one back.'
];
const fresh = [0, 0, 0, 0]; let french = false;
const keys = PARTS.map(([name, old], i) => {
  const b = Object.assign(document.createElement('button'), { className: 'part ' + name }); b.dataset.old = old;
  b.onclick = () => { fresh[i] ^= 1; show(i); }; app.append(b); return b;
});
const show = hit => {
  keys.forEach((b, i) => {
    b.setAttribute('aria-pressed', !!fresh[i]); b.replaceChildren();
    const face = Object.assign(document.createElement('span'), { className: fresh[i] ? 'new' : 'old' });
    if (fresh[i]) { face.lang = french ? 'fr' : 'en'; const [a, more] = PARTS[i][2][+french].split('|'); if (more) face.append(Object.assign(document.createElement('small'), { textContent: a }), ' ', Object.assign(document.createElement('b'), { textContent: more })); else face.append(...a.split('   ').flatMap(w => [Object.assign(document.createElement('b'), { textContent: w }), ' '])); }
    else face.textContent = b.dataset.old;
    if (i === hit) face.classList.add('turn'); b.append(face);
  });
  const n = fresh.reduce((a, b) => a + b); told.textContent = SAID[n]; wake();
};
tongue.onclick = () => {
  french = !french; tongue.textContent = french ? 'English' : 'Français'; tongue.lang = french ? 'en' : 'fr'; show(-1); const n = fresh.reduce((a, b) => a + b);
  if (french) told.textContent = n === 4 ? 'The whole page speaks French now.' : n ? 'The new parts already speak French. The old ones are waiting their turn.' : 'The old parts only speak English. Rebuild one, and it speaks both.';
};
let wake = () => {};
show(-1);

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D ink; uniform vec2 size; uniform vec4 turn, lit; uniform float t, beat, bass; out vec4 o;
const vec2 C = vec2(.4825,.4385); const float TALL = 1474./1200.;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
void main(){
  vec2 u = vec2(gl_FragCoord.x, size.y-gl_FragCoord.y)/size, q = (u-C)*vec2(1.,TALL); float r = length(q);
  // Four rings around a still sun. Near the two figures and their cloud, nothing moves.
  vec4 inner = smoothstep(vec4(.092,.170,.238,.300), vec4(.106,.184,.252,.318), vec4(r)); vec4 ring = inner - vec4(inner.yzw,0.);
  vec2 box = max(abs(u-vec2(.491,.80))-vec2(.040,.085),0.); float free = smoothstep(.005,.075,length(box))*(1.-smoothstep(.70,.82,u.y));
  float sun = 1.-inner.x, a = texture(ink,u).r*sun;
  for (int i=0;i<4;i++) { if (ring[i]<.002) continue; float g = turn[i]*(i==3?free:1.), s = sin(g), c = cos(g); a += ring[i]*texture(ink, C+(mat2(c,s,-s,c)*q)/vec2(1.,TALL)).r; }
  float on = dot(ring,lit), all = dot(lit,vec4(.25)), ang = atan(q.y,q.x);
  float breath = 1.+.06*sin(t*.7)+bass*.25, dark = smoothstep(.60,.80,u.y)*.35;
  float wave = .5+.5*sin(ang*2.+r*26.-t*1.1);
  vec3 old = vec3(.86,.80,.70)*pow(a,1.15)*(.92-dark), gold = mix(vec3(1.,.78,.48),vec3(1.,.93,.80),a)*pow(a,1.05)*(1.0+.30*wave+beat*.45);
  vec3 c = mix(old, gold, on);
  float heart = exp(-r*r*90.), rays = pow(.5+.5*sin(ang*23.+t*.25),3.)*.5+pow(.5+.5*sin(ang*37.-t*.18),4.)*.5;
  c += vec3(1.,.80,.50)*(heart*(.42+.5*all)*breath + rays*exp(-r*(11.-6.*all))*(.10+.28*all)*(.35+.65*a)*breath);
  vec2 e = (u-.5)*2.; c = mix(c, vec3(.039,.035,.047), smoothstep(.60,1.,length(e)));
  o = vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1);
}`;
const start = async () => {
  const img = await Plates.get('rose'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false }); if (!gl) return;
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) return console.error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['size', 'turn', 'lit', 't', 'beat', 'bass'].map(n => [n, gl.getUniformLocation(p, n)]));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const lit = [...fresh], turn = [0, 0, 0, 0], way = [1, -.62, .4]; let on = false, id = 0, last = 0, clock = 0, sway = 0, beat = 0, bass = 0;
  const paint = () => { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(U.size, canvas.width, canvas.height); gl.uniform4fv(U.turn, turn); gl.uniform4fv(U.lit, lit); gl.uniform1f(U.t, clock); gl.uniform1f(U.beat, beat); gl.uniform1f(U.bass, bass); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const fit = () => { const k = Math.min(devicePixelRatio || 1, 1.75); canvas.width = Math.round(art.clientWidth * k); canvas.height = Math.round(art.clientHeight * k); paint(); };
  const tick = now => {
    id = 0; if (!on) return; const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt;
    fresh.forEach((f, i) => { lit[i] += (f - lit[i]) * (1 - Math.exp(-dt * 1.8)); if (i < 3) turn[i] = (turn[i] + way[i] * dt * (.025 + .13 * lit[i])) % 6.28319; });
    sway += dt * (.12 + .3 * lit[3]); turn[3] = .05 * Math.sin(sway);
    beat += (Pulse.high() - beat) * .35; bass += (Pulse.low() - bass) * .25; paint(); id = requestAnimationFrame(tick);
  };
  wake = () => { if (calm) { fresh.forEach((f, i) => lit[i] = f); paint(); } };
  canvas.addEventListener('webglcontextlost', () => { on = false; wake = () => {}; art.classList.remove('alive'); });
  art.classList.add('alive'); fit(); new ResizeObserver(fit).observe(art);
  if (!calm) new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }).observe(art);
};
if (!Phone) new IntersectionObserver((es, eye) => { if (es.some(e => e.isIntersecting)) { eye.disconnect(); start().catch(() => art.classList.remove('alive')); } }, { rootMargin: '900px' }).observe(art);
}
