// The pact: a visitor fills in a parchment, signs it, seals it in wax, and it becomes an email.
// Rembrandt's Faust watches from the left, and his burning disc grows brighter with every step.
// Sealing sends nothing. The Send button does, through Web3Forms, which passes it on as an email.
// Without a key, or if that fails, the visitor's own mail program opens instead with the words in it.
{
const KEY = 'b3bc555e-1ab4-491f-887d-59dcd6b0e037'; // the Web3Forms access key. It only allows writing to one inbox, so it is meant to be seen.
const $ = q => document.querySelector(q), room = $('#pact'), canvas = room.querySelector('canvas'), page = $('#page'), words = $('#words'), pen = $('#pen'), ink = pen.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, who = $('#who'), house = $('#house'), why = $('#why'), mail = $('#mail'), blanks = [who, house, mail], said = $('#pact-said'), stamp = $('#stamp');
const now = { t: 3, power: .42, wax: 0, press: 0, wet: 0, burn: 0, fly: 0, flare: 0, dense: 1, beat: 0, bass: 0 };
let alive = false, sealed = false, strokes = [], auto = 0, poke = () => {}, shot = null;

// The date, spelled out as a clerk would
{
  const ones = ',first,second,third,fourth,fifth,sixth,seventh,eighth,ninth,tenth,eleventh,twelfth,thirteenth,fourteenth,fifteenth,sixteenth,seventeenth,eighteenth,nineteenth,twentieth'.split(','), d = new Date(), n = d.getDate();
  $('#given').textContent = `${n > 20 ? n === 30 ? 'thirtieth' : (n > 30 ? 'thirty-' : 'twenty-') + ones[n % 10] : ones[n]} day of ${d.toLocaleDateString('en-GB', { month: 'long' })}, ${d.getFullYear()}`;
}
const name = () => who.value.trim(), signed = () => strokes.length > 0 || auto > 0;

// Blanks grow with what is written in them
const ruler = document.createElement('canvas').getContext('2d');
const stretch = () => { for (const i of blanks) { const f = getComputedStyle(i); ruler.font = `${f.fontStyle} ${f.fontWeight} ${f.fontSize} ${f.fontFamily}`; i.style.width = Math.max(sealed ? 0 : ruler.measureText(i.placeholder).width, ruler.measureText(i.value).width) + 5 + 'px'; } why.style.width = Math.ceil(ruler.measureText(why.selectedOptions[0].textContent).width) + 5 + 'px'; };

// Ink: the signature, and the words too when the sheet is burned or saved
const drawInk = (g = ink, scale = pen.width / page.clientWidth, text = false) => {
  const W = page.clientWidth, H = page.clientHeight; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, g.canvas.width, g.canvas.height); g.setTransform(scale, 0, 0, scale, 0, 0); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = '#1d1008';
  const box = page.getBoundingClientRect(), s = $('#sign').getBoundingClientRect(), x0 = s.left - box.left, y0 = s.top - box.top;
  for (const line of strokes) {
    if (line.length === 1) { g.beginPath(); g.arc(x0 + line[0][0] * s.width, y0 + line[0][1] * s.height, 1.6, 0, 7); g.fill(); }
    for (let i = 1; i < line.length; i++) { const [a, b, c] = [line[i - 1], line[i], line[Math.max(0, i - 2)]], X = p => x0 + p[0] * s.width, Y = p => y0 + p[1] * s.height; g.lineWidth = b[2]; g.beginPath(); g.moveTo((X(c) + X(a)) / 2, (Y(c) + Y(a)) / 2); g.quadraticCurveTo(X(a), Y(a), (X(a) + X(b)) / 2, (Y(a) + Y(b)) / 2); if (i === line.length - 1) g.lineTo(X(b), Y(b)); g.stroke(); }
  }
  if (auto) { // written out by the site, from left to right
    let size = 46; g.font = `${size}px "La Belle Aurore",cursive`; const w = g.measureText(name()).width; if (w > s.width - 24) { size *= (s.width - 24) / w; g.font = `${size}px "La Belle Aurore",cursive`; }
    g.save(); g.beginPath(); g.rect(x0, y0 - 20, 14 + (g.measureText(name()).width + 14) * auto, s.height + 40); g.clip(); g.textBaseline = 'alphabetic'; g.fillText(name(), x0 + 12, y0 + s.height * .72); g.restore();
  }
  if (!text) return;
  const range = document.createRange(), walk = document.createTreeWalker(words, NodeFilter.SHOW_TEXT), put = (str, el, r) => { const f = getComputedStyle(el); g.font = `${f.fontStyle} ${f.fontWeight} ${f.fontSize} ${f.fontFamily}`; g.fillStyle = f.color; g.textBaseline = 'alphabetic'; const m = g.measureText('x'), high = m.fontBoundingBoxAscent, tall = high + m.fontBoundingBoxDescent; g.fillText(str, r.left - box.left, r.top - box.top + (r.height - tall) / 2 + high); };
  for (let n; n = walk.nextNode();) { if (n.parentElement.closest('select,button,[hidden]')) continue; for (const m of n.data.matchAll(/\S+/g)) { range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length); put(m[0], n.parentElement, range.getBoundingClientRect()); } }
  for (const el of [...blanks, why]) if (el.offsetWidth) put(el === why ? why.selectedOptions[0].textContent : el.value, el, el.getBoundingClientRect());
  g.strokeStyle = '#1d100888'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y0 + s.height); g.lineTo(x0 + s.width, y0 + s.height); g.stroke();
};
const fitPen = () => { const k = Math.min(2, 2200 / page.clientHeight); pen.width = Math.round(page.clientWidth * k); pen.height = Math.round(page.clientHeight * k); drawInk(); };

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D plate, skin, ink, crest; uniform vec2 size, hand, shift; uniform vec4 art, page, seal; uniform float t, power, wax, press, wet, burn, fly, flare, dense, beat, bass, bare; out vec4 o;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
float fbm(vec2 p){ return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*9.1)*.08; }
mat2 spin(float a){ return mat2(cos(a),-sin(a),sin(a),cos(a)); }
const vec2 DISC = vec2(.692,.437);
// Height of the wax: a poured blob, then a stamp pressed into it
float lump(vec2 p){
  float R = seal.z*(.55+.45*smoothstep(0.,1.,wax)), a = atan(p.y,p.x), r = length(p), rim = R*(1.+.07*sin(a*3.+1.)+.045*sin(a*5.+2.6)+.02*sin(a*11.));
  float body = 1.-smoothstep(rim*.80,rim,r); body = sqrt(max(body,0.))*7.;
  float well = R*.74, in_ = 1.-smoothstep(well-3.,well+2.,r); body += press*(3.4*exp(-pow(abs(r-well-6.)/6.,2.)) - 3.6*in_);
  vec2 k = p/(well*2.)+.5; float mark = texture(crest,clamp(k,0.,1.)).r; return body + press*in_*mark*5.2;
}
void main(){
  vec2 css = vec2(gl_FragCoord.x, size.y-gl_FragCoord.y)/dense + shift; vec3 c = vec3(.039,.035,.047), warm = vec3(1.,.72,.38);
  float lit = power*(1.+.05*sin(t*7.)*sin(t*4.3)+bass*.25) + flare;
  vec2 disc = art.xy+DISC*art.zw; vec2 d = (css-disc)/art.z; float r = length(d);
  if (bare < .5) {
    vec2 u = (css-art.xy)/art.zw, k = d;
    // Three rings of letters, each turning its own way
    float go = t*.16; if (r < .0425) k = spin(-go*.55)*d; else if (r < .0625) k = spin(go)*d; else if (r < .081) k = spin(-go*.8)*d;
    vec2 v = DISC + k*vec2(1.,art.z/art.w); float a = mix(texture(plate,v).r, texture(plate,u).r, smoothstep(.0805,.083,r));
    float reach = lit/(1.+r*r*16.), floor_ = .30+.14*(1.-smoothstep(.0,.9,u.y));
    c = mix(vec3(.62,.70,.92), vec3(1.,.86,.66), clamp(reach*1.5,0.,1.)) * pow(a,1.35)*(floor_+reach*.85);
    // Rays, as Rembrandt scratched them
    vec2 w = d/max(r,.0001); float ray = pow(n(w*11.+t*.12)*.6+n(w*23.-t*.09)*.5,2.2);
    c += warm*(exp(-r*r*190.)*.42 + exp(-max(r-.07,0.)*11.)*ray*.85*smoothstep(.05,.09,r))*lit*(1.+beat*.7);
    c += vec3(1.,.93,.78)*smoothstep(.55,.2,a)*smoothstep(.083,.078,r)*lit*(.55+beat*.7); // the letters burn
    vec2 e = smoothstep(vec2(-.001),vec2(.16,.08),u)*smoothstep(vec2(1.),vec2(.93,.86),u); c = mix(vec3(.039,.035,.047), c, e.x*e.y);
    c += warm*exp(-r*2.6)*lit*.05;
    // Dust in the light
    vec2 m = css/46.+vec2(t*.05,-t*.09); float mote = h(floor(m)); vec2 q = fract(m)-.5-vec2(sin(t*.3+mote*40.),cos(t*.23+mote*70.))*.3; c += warm*step(.86,mote)*exp(-dot(q,q)*900.)*.5*lit/(1.+r*r*9.);
  }
  // The sheet
  float go_ = fly*fly*(3.-2.*fly), small = mix(1.,.03,go_); vec2 half_ = page.zw*.5, mid = mix(page.xy+half_, disc, go_)-vec2(0.,sin(go_*3.14159)*70.);
  vec2 p = spin(go_*-1.1)*(css-mid)/small+half_, at = page.xy+p, b = abs(p-half_)-half_+5.; float torn = (fbm(p*.03)-.5)*9.+(n(p*.33)-.5)*2.4, sd = length(max(b,0.))+min(max(b.x,b.y),0.)+torn;
  vec2 q = p/page.zw; float ash = fbm(p*.011+3.)*.62+fbm(p*.05)*.12+(1.-q.y)*.40, edge = ash-burn*1.35+.02; float gone = burn>0. ? smoothstep(.0,-.012,edge) : 0.;
  if (bare < .5) c *= 1.-.72*(1.-gone)*(1.-go_)*exp(-max(sd-0.,0.)/26.)*step(0.,sd);
  if (sd < 1.5) {
    vec2 px = 1./vec2(textureSize(skin,0)); float s = texture(skin,q).r; vec2 lean = vec2(texture(skin,q+vec2(px.x*1.5,0)).r-texture(skin,q-vec2(px.x*1.5,0)).r, texture(skin,q+vec2(0,px.y*1.5)).r-texture(skin,q-vec2(0,px.y*1.5)).r);
    float wave = .10*cos(q.x*7.+q.y*2.)+.07*cos(q.y*9.-q.x*3.); vec3 nor = normalize(vec3(-lean*2.4+vec2(wave,wave*.5)*.5,1.));
    vec3 to = vec3(hand-at,230.); float D = length(to); to /= D; float fall = 1./(1.+D*D/230000.), face = max(dot(nor,to),0.), flick = 1.+.03*sin(t*9.)*sin(t*5.3)+beat*.12;
    vec3 hide = mix(vec3(.74,.60,.40), vec3(.95,.86,.68), smoothstep(.05,.95,s)*.75+.25*fbm(p*.012));
    float light = .87+.24*face*fall*flick; float glow = lit*.16*exp(-length(at-disc)/520.);
    vec3 sheet = hide*light*mix(vec3(1.),vec3(1.05,.97,.84),fall)+warm*glow*hide;
    sheet *= 1.-.50*smoothstep(-26.,1.,sd)*(.5+.5*fbm(p*.05)); // handled edges
    // Ink soaks in as it dries
    vec4 I = texture(ink,q); float shine = pow(max(dot(normalize(nor+vec3(I.a*.4-.2)),normalize(to+vec3(0,0,1))),0.),24.); sheet = mix(sheet, (I.a>.01?I.rgb/I.a:vec3(0))*(.9)+wet*shine*vec3(.55,.45,.3), I.a*.94);
    // Wax
    if (wax > 0.) {
      vec2 z = at-seal.xy; float R = seal.z*(.55+.45*wax); float H = lump(z), up = lump(z+vec2(.7,0))-lump(z-vec2(.7,0)), dn = lump(z+vec2(0,.7))-lump(z-vec2(0,.7)); float there = smoothstep(.0,1.6,H)*smoothstep(0.,.12,wax);
      sheet *= 1.-.55*exp(-max(length(z-vec2(3.,5.))-R*.93,0.)/7.)*smoothstep(0.,.3,wax)*(1.-there);
      vec3 N = normalize(vec3(-up,-dn,2.1)), L = normalize(vec3(hand-at,170.)+vec3(-60.,-90.,60.)); float dif = max(dot(N,L),0.), sp = pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),mix(70.,34.,press));
      vec3 red = vec3(.42,.035,.05)*(.42+1.05*dif)+vec3(.30,.03,.02)*pow(1.-N.z,2.)*.6+vec3(1.,.80,.66)*sp*mix(.75,.42,press); red *= .93+.14*n(z*.35); sheet = mix(sheet, red+vec3(.9,.25,.05)*(1.-press)*.10, there);
    }
    // Fire eats upward, with a charred edge behind a bright line
    if (burn > 0.) { sheet *= mix(.05,1.,smoothstep(.0,.11,edge)); float hot = exp(-pow(edge/.014,2.)); sheet += (vec3(1.,.42,.08)*hot*1.7+vec3(1.,.85,.5)*exp(-pow(edge/.005,2.))+vec3(.8,.2,.03)*exp(-abs(edge)/.05)*.4)*(.7+.6*n(vec2(p.x*.05,t*5.))); }
    sheet += warm*go_*go_*1.4; c = mix(c, sheet, smoothstep(1.,-.8,sd)*(1.-gone)*smoothstep(1.,.93,fly));
  }
  if (burn > 0. && burn < 1.) { vec2 m = vec2(p.x+14.*sin(t*2.+p.y*.02),p.y+t*150.)/22.; float s = h(floor(m)); vec2 z = fract(m)-.5; float zone = smoothstep(.0,-.08,edge)*smoothstep(-.42,-.1,edge)*step(-40.,p.x)*step(p.x,page.z+40.); c += vec3(1.,.5,.14)*step(.9,s)*exp(-dot(z,z)*70.)*zone*1.3; }
  if (bare < .5) c = mix(vec3(.039,.035,.047), c, smoothstep(0.,70.,css.y)*smoothstep(0.,130.,size.y/dense-css.y));
  o = vec4(c+(h(gl_FragCoord.xy)-.5)/255., 1);
}`;

const start = async () => {
  const [plate, skin] = await Promise.all([Plates.get('faust'), Plates.get('vellum'), document.fonts?.ready]), gl = canvas.getContext('webgl2', { alpha: false, antialias: false }); if (!gl) return;
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) return console.error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['size', 'hand', 'shift', 'art', 'page', 'seal', 'bare', ...Object.keys(now)].map(n => [n, gl.getUniformLocation(p, n)]));
  const tex = ['plate', 'skin', 'ink', 'crest'].map((n, i) => { gl.uniform1i(gl.getUniformLocation(p, n), i); return gl.createTexture(); });
  const fill = (i, img) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i === 2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); };
  const die = document.createElement('canvas'), g = die.getContext('2d'); die.width = die.height = 256; g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 5; g.shadowColor = '#fff'; g.shadowBlur = 5; g.font = '178px "IM Fell English",serif'; g.textAlign = 'center'; g.fillText('K', 128, 188); g.strokeText('K', 128, 188);
  fill(0, plate); fill(1, skin); fill(3, die);
  const hand = [0, 0], aim = [0, 0]; let W = 0, H = 0, art, sheet, wax, own = -1e9, on = false, id = 0, last = 0, stale = true;
  const measure = () => {
    const a = room.getBoundingClientRect(), b = page.getBoundingClientRect(), s = stamp.getBoundingClientRect(), f = $('#faust').getBoundingClientRect(); W = a.width; H = a.height; now.dense = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.8e6 / (W * H)), 4096 / Math.max(W, H));
    canvas.width = Math.round(W * now.dense); canvas.height = Math.round(H * now.dense); art = [f.left - a.left, f.top - a.top, f.width, f.height]; sheet = [b.left - a.left, b.top - a.top, b.width, b.height]; wax = [s.left - a.left + s.width / 2, s.top - a.top + s.height / 2, s.width / 2, 0];
    if (own < 0) { aim[0] = sheet[0] + sheet[2] * .4; aim[1] = sheet[1] + sheet[3] * .3; hand[0] = aim[0]; hand[1] = aim[1]; }
    fitPen(); stale = true; paint();
  };
  const paint = (shift = [0, 0], bare = 0) => {
    if (stale) { fill(2, pen); stale = false; } gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(U.size, canvas.width, canvas.height); gl.uniform2fv(U.hand, hand); gl.uniform2fv(U.shift, shift); gl.uniform4fv(U.art, art); gl.uniform4fv(U.page, sheet); gl.uniform4fv(U.seal, wax); gl.uniform1f(U.bare, bare);
    for (const k in now) gl.uniform1f(U[k], now[k]); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const want = () => sealed ? 1 : .42 + (name() ? .12 : 0) + (house.value.trim() ? .08 : 0) + (signed() ? .16 : 0);
  const tick = at => {
    id = 0; if (!on) return; const dt = Math.min(.05, (at - last) / 1000); last = at; now.t += dt; now.power += (want() - now.power) * (1 - Math.exp(-dt * 2.2)); now.flare *= Math.exp(-dt * 1.5); now.wet *= Math.exp(-dt * .5);
    if (at - own > 5000 && own < 0) { aim[0] = sheet[0] + sheet[2] * (.5 + .3 * Math.sin(now.t * .3)); aim[1] = sheet[1] + sheet[3] * (.4 + .25 * Math.sin(now.t * .37 + 1)); }
    for (const i of [0, 1]) hand[i] += (aim[i] - hand[i]) * (1 - Math.exp(-dt * 6)); now.beat += (Pulse.high() - now.beat) * .35; now.bass += (Pulse.low() - now.bass) * .25; paint(); id = requestAnimationFrame(tick);
  };
  poke = () => { stale = true; if (calm || !on) { now.power = want(); paint(); } };
  // The parchment alone, large enough to print
  shot = async () => {
    const keep = [canvas.width, canvas.height, now.dense, now.flare, now.wet], k = Math.min(1500 / sheet[2], 3800 / sheet[3]), m = 26, big = document.createElement('canvas'), out = document.createElement('canvas'); big.width = Math.round(sheet[2] * k); big.height = Math.round(sheet[3] * k); drawInk(big.getContext('2d'), k, true); fill(2, big);
    now.dense = k; now.flare = now.wet = 0; canvas.width = out.width = Math.round((sheet[2] + m * 2) * k); canvas.height = out.height = Math.round((sheet[3] + m * 2) * k); paint([sheet[0] - m, sheet[1] - m], 1); out.getContext('2d').drawImage(canvas, 0, 0);
    [canvas.width, canvas.height, now.dense, now.flare, now.wet] = keep; stale = true; paint(); return new Promise(ok => out.toBlob(ok, 'image/png'));
  };
  room.addEventListener('pointermove', e => { if (calm) return; const r = room.getBoundingClientRect(); aim[0] = e.clientX - r.left; aim[1] = e.clientY - r.top; own = performance.now(); }, { passive: true });
  canvas.addEventListener('webglcontextlost', () => { on = alive = false; shot = null; poke = () => {}; room.classList.remove('alive'); $('#keep').hidden = true; });
  alive = true; room.classList.add('alive'); measure(); new ResizeObserver(measure).observe(room);
  if (!calm) new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }).observe(room);
};
if (!Phone) new IntersectionObserver((es, eye) => { if (es.some(e => e.isIntersecting)) { eye.disconnect(); start().catch(e => { console.error(e); room.classList.remove('alive'); }).then(() => { $('#keep').hidden = !alive; }); } }, { rootMargin: '900px' }).observe(room);

const run = (ms, f) => new Promise(ok => { if (calm) { f(1); poke(); return ok(); } const from = performance.now(), step = at => { const k = Math.max(0, Math.min(1, (at - from) / ms)); f(k); if (k < 1) requestAnimationFrame(step); else ok(); }; requestAnimationFrame(step); });
const say = t => said.textContent = t;
const next = () => { $('#blot').hidden = !signed() || sealed; if (!sealed) say(!name() ? 'Write your name in the first blank.' : KEY && !mail.value.trim() ? 'Write your email, so the answer can find you.' : !signed() ? 'Now sign on the line, with a mouse, a finger or a pen.' : 'Press the wax to seal it.'); room.classList.toggle('ready', !!name() && signed() && !sealed); };

for (const i of blanks) i.addEventListener('input', () => { stretch(); if (i === who && auto) auto = 0, drawInk(); next(); poke(); });
why.addEventListener('change', () => { stretch(); poke(); });

// Signing by hand. Slow strokes leave more ink.
const sign = $('#sign'); let line = null;
const at = e => { const r = sign.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, Math.max(-.12, Math.min(1.12, (e.clientY - r.top) / r.height)), 2.4, e.timeStamp, e.clientX, e.clientY]; };
sign.addEventListener('pointerdown', e => { if (sealed || busy) return; e.preventDefault(); if (auto) auto = 0; try { sign.setPointerCapture(e.pointerId); } catch {} strokes.push(line = [at(e)]); now.wet = 1; drawInk(); poke(); });
sign.addEventListener('pointermove', e => { if (!line) return; for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const q = at(c), l = line.at(-1), far = Math.hypot(q[4] - l[4], q[5] - l[5]); if (far < 1.5) continue; const speed = far / Math.max(1, q[3] - l[3]); q[2] = l[2] + (Math.max(1, 3.6 - speed * 1.7) - l[2]) * .3; line.push(q); } now.wet = 1; drawInk(); poke(); });
for (const k of ['pointerup', 'pointercancel']) sign.addEventListener(k, () => { if (line) { line = null; next(); poke(); } });
let busy = false;
$('#for-me').onclick = async () => { if (sealed || busy) return; if (!name()) { say('Write your name first, and I’ll sign it for you.'); return who.focus(); } busy = true; strokes = []; now.wet = 1; await run(1300, k => { auto = Math.max(.001, k); now.wet = 1; drawInk(); poke(); }); busy = false; next(); };
$('#blot').onclick = () => { strokes = []; auto = 0; drawInk(); next(); poke(); };

stamp.onclick = async () => {
  if (sealed || busy) return; if (!name()) { say('A pact needs a name. Write yours in the first blank.'); return who.focus(); } if (KEY && (!mail.value.trim() || !mail.checkValidity())) { say(mail.value.trim() ? 'That email address doesn’t look right.' : 'Write your email, so the answer can find you.'); return mail.focus(); } if (!signed()) return say('Sign it first, or let me sign it for you.');
  busy = sealed = true; stretch(); next(); room.classList.add('sealed'); $('#of').hidden = !house.value.trim(); for (const i of [...blanks, why]) i.disabled = true; say('Pouring the wax…');
  await run(1500, k => now.wax = 1 - (1 - k) ** 2); await run(260, k => now.press = k * k); now.flare = calm ? 0 : 1.5; if (!calm) { page.classList.add('hit'); setTimeout(() => page.classList.remove('hit'), 400); }
  say('It is sealed. Only you can send it now.'); $('#deeds').hidden = false; $('#deeds').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); $('#raven').href = letter(); busy = false; poke(); $('#raven').focus({ preventScroll: true });
};
const text = () => `Be it known that ${name()}${house.value.trim() ? `, of ${house.value.trim()},` : ''} doth summon Khawla Ben Kadida to parley, in the matter of ${why.selectedOptions[0].textContent}.\n\nGiven this ${$('#given').textContent}.\nSigned and sealed, ${name()}`;
const letter = () => `mailto:parley@khawlabenkadida.dev?subject=${encodeURIComponent(`A pact, from ${name()}${house.value.trim() ? `, ${house.value.trim()}` : ''}`)}&body=${encodeURIComponent(text() + '\n\n')}`;
const raven = $('#raven'); let state = KEY ? 'ready' : 'mail'; // ready, or mail when the visitor sends it themselves
if (KEY) { $('#back').hidden = false; $('#private').textContent = 'Nothing is sent until you press Send. Web3Forms then carries it to my inbox.'; }
const fresh = () => {
  strokes = []; auto = 0; Object.assign(now, { wax: 0, press: 0, wet: 0 }); sealed = $('#of').hidden = false; for (const i of blanks) i.value = ''; for (const i of [...blanks, why]) i.disabled = false; stretch(); drawInk(); poke(); room.classList.remove('sealed');
  $('#deeds').hidden = true; state = KEY ? 'ready' : 'mail'; raven.textContent = 'Send it by raven';
};
const post = async () => {
  const form = new FormData(); for (const [k, v] of Object.entries({ access_key: KEY, subject: `A pact, from ${name()}${house.value.trim() ? `, ${house.value.trim()}` : ''}`, name: name(), email: mail.value.trim(), company: house.value.trim() || 'none given', matter: why.selectedOptions[0].textContent, message: text() })) form.append(k, v); if ($('#trap').checked) form.append('botcheck', 'true');
  // A plain form, so the browser needs no permission check first
  const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000), body: form });
  if (!r.ok || !(await r.json()).success) throw new Error('not sent');
};
raven.onclick = async e => {
  if (state === 'mail') return say('Your mail program should open with the words in it. If it doesn’t, copy the words and send them yourself.');
  e.preventDefault(); if (busy) return; busy = true; say('The raven is leaving…');
  try { await post(); } catch { busy = false; state = 'mail'; raven.textContent = 'Send it from my email'; return say('The raven brought no word back, so it may not have arrived. Send it from your own email to be sure.'); }
  if (alive && !calm) { // into Faust's disc, and a clean sheet comes back
    now.wet = 0; drawInk(ink, pen.width / page.clientWidth, true); poke(); room.classList.add('burning'); await run(1900, k => now.fly = k); now.flare = 2.2; fresh(); await run(1100, () => {}); await run(1500, k => now.fly = 1 - k); now.fly = 0; room.classList.remove('burning');
  } else fresh();
  busy = false; next(); say('It is sent. Thank you. Here is a clean sheet, should you need another.');
};
$('#words-copy').onclick = async () => { try { await navigator.clipboard.writeText(text()); say('Copied. Send it to parley@khawlabenkadida.dev.'); } catch { say('Your browser won’t let me copy. The address is parley@khawlabenkadida.dev.'); } };
$('#keep').onclick = async () => { if (!shot) return; const b = await shot(); if (!b) return say('The picture couldn’t be made here.'); const url = URL.createObjectURL(b); Object.assign(document.createElement('a'), { href: url, download: 'pact-with-khawla-ben-kadida.png' }).click(); setTimeout(() => URL.revokeObjectURL(url), 4000); say('Saved as a picture. Attach it to the email if you like.'); };
$('#burn').onclick = async () => {
  if (busy) return; busy = true; $('#deeds').hidden = true; say('Up it goes…');
  if (alive && !calm) { now.wet = 0; drawInk(ink, pen.width / page.clientWidth, true); poke(); room.classList.add('burning'); await run(3600, k => now.burn = k); }
  fresh();
  if (alive && !calm) { await run(1200, k => now.burn = 1 - k); now.burn = 0; } room.classList.remove('burning'); busy = false; next(); say('Nothing left but ash. Here is a clean sheet.');
};
document.fonts?.ready.then(() => { stretch(); fitPen(); poke(); }); stretch(); fitPen(); next();
if (!alive) new ResizeObserver(() => alive || fitPen()).observe(page);
}
