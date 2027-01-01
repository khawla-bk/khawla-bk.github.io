// The career journey: eight engravings, lit by a lantern, each burning away into the next as you scroll.
{
const $ = q => document.querySelector(q), ride = $('.ride'), cv = $('#plate'), stops = [...document.querySelectorAll('.stop')], last = stops.length - 1;
const still = matchMedia('(prefers-reduced-motion:reduce)'), touch = matchMedia('(hover:none)').matches;
// name, focus point, a light in the scene [x, y, strength], and where the water starts
const SCENES = [
  ['gate', [.5, .5], [.42, .19, .5], 2], ['quixote', [.5, .3], [.13, .2, .5], 2], ['babel', [.5, .42], [.5, .1, .3], 2], ['stall', [.4, .3], [.24, .16, 1], 2],
  ['rail', [.5, .45], [.5, .3, .3], 2], ['charon', [.5, .52], [.55, .4, .3], .55], ['castle', [.6, .42], [.75, .38, .5], 2], ['ruins', [.5, .24], [.31, .14, 1], 2]
];
// The walk under the gate and the crossing with Charon are longer than an ordinary step
const WALK = still.matches || Phone ? 1 : 2.6, RIVER = 5, SAIL = still.matches || Phone ? 1 : 3.4, long = stops.slice(1).map((_, i) => i === 0 ? WALK : i === RIVER ? SAIL : 1);
const legs = long.reduce((a, b) => a + b), toScroll = i => long.slice(0, i).reduce((a, b) => a + b, 0) / legs, toStop = x => { x *= legs; let i = 0; while (i < last - 1 && x > long[i]) x -= long[i++]; return i + Math.min(1, x / long[i]); };
document.querySelector('.ride').style.height = `${(legs + 1) * 115}vh`;

const bar = $('#line');
bar.innerHTML = stops.map((s, i) => `<li><button aria-label="${s.dataset.n}"><b>${s.dataset.n}</b><span>${s.dataset.y}</span></button></li>`).join('');
const Rides = { top: i => ride.offsetTop + (ride.offsetHeight - innerHeight) * toScroll(i) }; self.Rides = Rides; // for the tour
const go = i => { const r = ride.offsetHeight - innerHeight; scrollTo({ top: ride.offsetTop + r * toScroll(i), behavior: still.matches ? 'auto' : 'smooth' }); };
[...bar.children].forEach((li, i) => li.firstChild.onclick = () => go(i));
// "Enter anyway" walks you in slowly. Any scroll, touch or key hands the pace back to the visitor.
let guide = 0; const letGo = () => { cancelAnimationFrame(guide); guide = 0; };
for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, letGo, { passive: true });
const lead = (i, ms) => {
  if (still.matches) return go(i);
  letGo(); const from = scrollY, to = ride.offsetTop + (ride.offsetHeight - innerHeight) * toScroll(i); let began = 0;
  const step = now => { began ||= now; const x = Math.min(1, (now - began) / ms); scrollTo({ top: from + (to - from) * (.5 - Math.cos(Math.PI * x) / 2), behavior: 'instant' }); guide = x < 1 ? requestAnimationFrame(step) : 0; };
  guide = requestAnimationFrame(step);
};
$('#board').onclick = () => lead(1, Phone ? 4500 : 9000);
// Charon's fare. The coin turns over on its way to his hand, his eyes light up, and he starts to row.
let paid = false, river = null; const oath = $('#oath'), veil = $('.veil');
$('#fare').onclick = e => {
  const b = e.currentTarget, first = !paid; paid = true; dirty = true; b.textContent = 'Cross the river';
  if (!first || !river || still.matches) return lead(RIVER + 1, Phone ? 5000 : 17000);
  const from = b.getBoundingClientRect(), box = cv.getBoundingClientRect(), [hx, hy] = river.hand(), size = Math.max(74, Math.min(120, innerWidth * .08)), x0 = from.left + from.width / 2, y0 = from.top, x1 = box.left + hx * box.width, y1 = box.top + hy * box.height;
  const coin = Object.assign(document.createElement('div'), { className: 'coin' }); coin.setAttribute('aria-hidden', 'true'); coin.style.width = size + 'px';
  coin.append(...river.coin.map(src => Object.assign(new Image(), { src, alt: '' }))); document.body.append(coin);
  const N = 24, steps = Array.from({ length: N + 1 }, (_, i) => { const k = i / N, up = 4 * k * (1 - k) * Math.min(260, innerHeight * .3); return { transform: `translate(${x0 + (x1 - x0) * k - size / 2}px,${y0 + (y1 - y0) * k - up - size / 2}px) rotateZ(${k * 40}deg) rotateY(${k * 1440}deg) scale(${1 + 1.2 * k * (1 - k) * 2 - .72 * k * k})`, opacity: k > .97 ? 0 : 1 }; });
  coin.animate(steps, { duration: 1900, easing: 'linear' }).onfinish = () => { coin.remove(); own = false; strike = [hx, hy]; flash = .55; lead(RIVER + 1, 17000); };
};
$('#match').textContent = touch ? 'Tap the engraving to strike a match.' : 'The lantern is yours. Click to strike a match.';

let strike = [.5, .5], flash = 0, own = false; // own: the visitor holds the lantern, otherwise it drifts
let goal = 0, t = 0, at = -1, dirty = true; // goal is where the scrollbar is, t is where the picture has got to
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const show = () => {
  stops.forEach((s, i) => { const gap = Math.abs(t - i) * (WALK > 1 && t < 1 ? i ? 2.4 : 1.7 : SAIL > 1 && t > RIVER && t < RIVER + 1 ? i > RIVER ? 3 : 2.2 : 1), o = 1 - smooth(.16, .32, gap); s.style.opacity = o; s.style.visibility = o < .02 ? 'hidden' : 'visible'; s.style.transform = still.matches ? '' : `translateY(${(i - t) * 90}px)`; });
  const out = SAIL > 1 ? clamp((t - RIVER) / .8) : 0, said = smooth(.24, .32, out) * (1 - smooth(.72, .8, out)); veil.style.setProperty('--left', 1 - .8 * smooth(.14, .3, out) * (1 - smooth(.9, 1, out)));
  oath.style.opacity = said; oath.style.visibility = said < .02 ? 'hidden' : 'visible'; const words = paid ? 'Paid in the silver of Carthage. He hath no quarrel with thee.' : 'Thou hast not paid. He hath noticed.'; if (said < .02 && oath.textContent !== words) oath.textContent = words;
  const n = WALK > 1 && t < 1 ? +(t > .75) : SAIL > 1 && t > RIVER && t < RIVER + 1 ? RIVER + (t > RIVER + .85) : Math.round(t); if (n !== at) { at = n; [...bar.children].forEach((li, i) => { li.classList.toggle('past', i <= n); li.firstChild.toggleAttribute('aria-current', i === n); }); }
};
let glide = false; // true while the shader is drawing, which then moves t itself
const read = () => {
  goal = toStop(clamp((scrollY - ride.offsetTop) / (ride.offsetHeight - innerHeight))); dirty = true;
  if (!glide || still.matches) { t = goal; show(); }
  $('header').classList.toggle('on', scrollY > ride.offsetHeight - 90);
};
addEventListener('scroll', read, { passive: true });

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D A, B, noise, G, sea; uniform vec4 lens; uniform vec3 light3; uniform vec2 res, sizeA, sizeB, lamp, strike; uniform vec4 viewA, viewB; uniform vec4 glowA, glowB;
uniform float beat, bass, leftA, leftB, deep, wetA, wetB, inside, seed, burn, time, flash, hasA, hasB; out vec4 o;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 cloud(vec2 p){ return texture(noise, p * .25).rg; } // ready-made noise, four cells to a tile
// view = focus.xy, zoom, waterline
vec2 cover(vec2 s, vec2 size, vec4 v, float left){ vec2 r = res * vec2(1. - left, 1.); float k = max(r.x / size.x, r.y / size.y) * v.z; vec2 w = r / (size * k); s.x = (s.x - left) / (1. - left); vec2 c = clamp(v.xy - w * .5, vec2(0), 1. - w); return c + s * w; }
vec3 scene(sampler2D T, vec2 s, vec2 size, vec4 v, vec4 glow, float has, float left){
  vec2 near = (lamp - .5) * vec2(.022, .012) * (s.y - .35);          // the foreground leans more than the sky
  vec2 uv = cover(s + near, size, v, left);
  if (uv.y > v.w) { float d = (uv.y - v.w) * 1.6; uv += vec2(sin(uv.y * 70. - time * 1.7) * .0035, sin(uv.x * 26. + time * 1.2) * .005) * min(d * 3., 1.); }
  float l = texture(T, uv).r, e = 14. / size.x;
  vec2 g = vec2(textureLod(T, uv + vec2(e, 0), 4.6).r - textureLod(T, uv - vec2(e, 0), 4.6).r, textureLod(T, uv + vec2(0, e), 4.6).r - textureLod(T, uv - vec2(0, e), 4.6).r);
  float asp = res.x / res.y; vec2 d = (s - lamp) * vec2(asp, 1.); float r = length(d);
  float flick = 1. + .07 * sin(time * 9.) * sin(time * 5.3) + .05 * sin(time * 17.) + beat * .6;
  float light = flick * 1.35 * exp(-r * r * 9.) * (1. - clamp(dot(g, normalize(d + 1e-4)) * 1.9, -.6, .6));
  vec2 q = (s - strike) * vec2(asp, 1.); float m = flash * 1.7 * exp(-dot(q, q) * 1.6);
  vec2 h = (uv - glow.xy) * vec2(size.x / size.y, 1.); float inside = glow.z * exp(-dot(h, h) * 34.) * (1. + .12 * sin(time * 7.) * sin(time * 3.1));
  l = pow(l, 1.25);
  vec3 cold = mix(vec3(.030, .028, .036), vec3(.72, .69, .64), l), warm = mix(vec3(.040, .022, .016), vec3(1.1, .84, .52), l);
  has *= left > 0. ? smoothstep(left, left + .3, s.x) : 1.;
  return (cold * .44 * (1. + bass * .35) + warm * (light + m) + warm * inside * .8 + vec3(.5, .3, .1) * inside * .16) * has;
}
// The walk-in gate: G holds ink, distance and facing for every pixel of the 3D scene
float far(vec2 s){ vec4 g = texture(G, vec2(s.x, 1. - s.y)); return (g.g * 255. + g.b) / 255. * lens.w; }
vec3 place(vec2 s, float z){ return vec3(((s - .5) * 2. - vec2(lens.z, 0.)) * lens.xy * z, z); }
vec3 walk(vec2 s){
  vec4 g = texture(G, vec2(s.x, 1. - s.y)); float z = far(s), l = pow(g.r, 1.25), sky = smoothstep(11., 13., z), asp = res.x / res.y;
  vec3 p = place(s, z), to = light3 - p; float d = length(to), shade = 0.;
  // Walk from the surface towards the lantern: anything in between throws a shadow
  float grain = hash(gl_FragCoord.xy);
  if (sky < .5) for (int i = 0; i < 16; i++) {
    float k = (float(i) + .3 + grain * .7) / 16.; k *= k; vec3 q = p + to * k * .96; vec2 a = (q.xy / q.z / lens.xy + vec2(lens.z, 0.)) * .5 + .5;
    if (a.x < 0. || a.x > 1. || a.y < 0. || a.y > 1.) break;
    float gap = q.z - far(a); shade = max(shade, smoothstep(.02 + z * .012, .06 + z * .03, gap) * (1. - smoothstep(.55, 1.1, gap)) * (1. - k * .5));
  }
  float flick = 1. + .07 * sin(time * 9.) * sin(time * 5.3) + .05 * sin(time * 17.) + beat * .6, face = clamp(g.a * 2. - 1., 0., 1.);
  vec2 e = (s - lamp) * vec2(asp, 1.); float r = dot(e, e);
  float lit = flick * (1. - shade * .88) * mix(.35 + .65 * face, .25 + .95 * face, inside) * (1.15 * exp(-r * mix(7., 2.6, inside)) + mix(.62, 1.25, inside) / (1. + d * d * mix(.7, 3., inside))) * (1. - sky * .75);
  vec2 q = (s - strike) * vec2(asp, 1.); float m = flash * 1.7 * exp(-dot(q, q) * 1.6);
  vec3 cold = mix(vec3(.030, .028, .036), vec3(.72, .69, .64), l), warm = mix(vec3(.040, .022, .016), vec3(1.1, .84, .52), l);
  float gloom = mix(.46, .02, inside) * (1. + bass * .35); vec3 c = cold * gloom * mix(1., 1.3, sky) + warm * (lit + m);
  float haze = (1. - exp(-z * .05)) * (1. - sky) * (1. - inside); c = mix(c, vec3(.085, .08, .088), haze * .55);
  c *= mix(1., exp(-max(0., z - .9) * .42), inside);
  vec2 mid = p.xy / p.z / lens.xy; float heat = exp(-dot(mid * vec2(1., .8), mid * vec2(1., .8)) * 9.); // something is burning at the far end
  heat *= .45 + .9 * cloud(mid * vec2(.55, .4) + vec2(time * .05, time * .16)).r;
  return c + vec3(.95, .30, .07) * inside * smoothstep(1.2, 4.6, z) * heat * .42 * (1. + beat);
}
// The river is drawn beforehand by crossing.js
vec3 wet(vec2 s){ vec3 c = texture(sea, vec2(s.x, 1. - s.y)).rgb; return c * c; }
vec3 here(vec2 s){ return deep > 0. ? walk(s) * hasA : wetA > 0. ? wet(s) * hasA : scene(A, s, sizeA, viewA, glowA, hasA, leftA); }
void main(){
  vec2 s = gl_FragCoord.xy / res; s.y = 1. - s.y; float asp = res.x / res.y; vec2 w = s * vec2(asp, 1.);
  vec3 c; 
  if (burn <= 0.) c = here(s);
  else {
    float n = cloud(w * 2.6 + seed * 1.37).r * .75 + cloud(w * 13. + seed).g * .16 + (1. - s.y) * .3;      // paper burns from the bottom up
    if (deep > 0. && inside > .5) n = cloud(w * 2.6 + seed * 1.37).r * .62 + cloud(w * 13. + seed).g * .16 + length((s - .5) * vec2(asp, 1.)) * .42; // the end of the tunnel opens outwards
    float d = n - mix(.12, 1.12, burn);
    if (d < 0.) c = (wetB > 0. ? wet(s) * hasB : scene(B, s, sizeB, viewB, glowB, hasB, leftB)) * smoothstep(0., -.05, d);
    else { c = here(s) * smoothstep(.0, .13, d) + vec3(.9, .42, .14) * inside * deep * exp(-d * 9.) * .22; }
    float f = .62 + .62 * cloud(w * 7. + vec2(time * .5, -time * .8)).g;
    c += vec3(.88, .50, .22) * f * f * smoothstep(.013, 0., abs(d - .004)) + vec3(.30, .07, .03) * f * smoothstep(.05, 0., abs(d - .014));
  }
  float mist = cloud(w * vec2(1.4, 3.2) + vec2(time * .035, time * .012)).r; c += vec3(.20, .19, .20) * smoothstep(.42, .95, mist) * smoothstep(.45, 1.1, s.y) * .55;
  for (int i = 0; i < 2; i++) {                                              // ash
    float k = 26. + float(i) * 17.; vec2 a = w * k + vec2(sin(time * .4 + float(i)) * .7, time * (.55 + float(i) * .3)); vec2 id = floor(a); float r1 = hash(id + float(i) * 9.);
    if (r1 > .965) { vec2 z = fract(a) - .5 - .3 * (vec2(hash(id + 3.), hash(id + 5.)) - .5); c += vec3(1., .62, .3) * smoothstep(.09, .0, length(z)) * (.35 + .65 * exp(-4. * dot((s - lamp) * vec2(asp, 1.), (s - lamp) * vec2(asp, 1.)))) * .8; }
  }
  c *= 1. - .55 * smoothstep(.45, 1.05, length((s - .5) * vec2(1.1, 1.05)));
  c += (hash(gl_FragCoord.xy + fract(time)) - .5) * .018;
  o = vec4(c, 1.);
}`;

// Tiling fractal noise, worked out once
const clouds = n => {
  const out = new Float32Array(n * n * 2);
  for (let c = 0; c < 2; c++) for (let cells = 4, a = .5; cells <= n / 4; cells *= 2, a /= 2) {
    const g = Float32Array.from({ length: cells * cells }, Math.random), k = cells / n;
    for (let y = 0; y < n; y++) { const Y = y * k, j = Math.floor(Y), v = (Y - j) ** 2 * (3 - 2 * (Y - j)), a0 = j * cells, a1 = (j + 1) % cells * cells;
      for (let x = 0; x < n; x++) { const X = x * k, i = Math.floor(X), u = (X - i) ** 2 * (3 - 2 * (X - i)), i1 = (i + 1) % cells, p = g[a0 + i], q = g[a1 + i]; out[(y * n + x) * 2 + c] += a * (p + (g[a0 + i1] - p) * u) * (1 - v) + a * (q + (g[a1 + i1] - q) * u) * v; } }
  }
  return out;
};

const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
const make = () => {
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  gl.linkProgram(p); gl.useProgram(p); const flat = gl.createVertexArray(); gl.bindVertexArray(flat);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const n = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, n); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, 512, 512, 0, gl.RG, gl.FLOAT, clouds(512));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.uniform1i(gl.getUniformLocation(p, 'noise'), 2); gl.uniform1i(gl.getUniformLocation(p, 'G'), 3); gl.uniform1i(gl.getUniformLocation(p, 'sea'), 4);
  const none = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, none); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, none);
  return new Proxy({}, { get: (o, n) => n === 'flat' ? flat : n === 'use' ? () => { gl.useProgram(p); gl.bindVertexArray(flat); } : o[n] ??= gl.getUniformLocation(p, n) });
};

let ready = null; try { ready = gl && make(); } catch (e) { console.warn(e); } // a graphics card that refuses the shader gets the plain engravings
if (ready) {
  let u = ready, tex = {}, q = 1, ease = 1, on = true, raf = 0, gate = null, trying = false, sailing = false, slow = 0, quick = 0, wait = 90, rose = false, then = 0, beat = 0, bass = 0;
  const born = {};
  let queue = Promise.resolve();
  const load = i => {
    const n = SCENES[i]?.[0]; if (!n || n in tex) return;
    if (!i && !trying && !Phone) { // the gate comes in layers; if that fails, the flat engraving takes its place
      trying = true; tex[n] = null; const mine = tex;
      queue = queue.then(() => Plates.get('gate-deep')).then(ls => Promise.all(ls.map(async l => { const img = new Image(); img.src = l.src; await img.decode(); return { ...l, img }; }))).then(ls => {
        if (mine !== tex) return; gate = Descent(gl, ls); tex[n] = [null, 1700, 1366]; born[n] = performance.now(); dirty = true; u.use();
      }).catch(() => { if (mine === tex) { delete tex[n]; u.use(); load(0); } });
      return;
    }
    if (i === RIVER && !sailing && !Phone) { // so does the river
      sailing = true; tex[n] = null; const mine = tex;
      queue = queue.then(() => Plates.get('river-deep')).then(ls => Promise.all(ls.map(async l => { const img = new Image(); img.src = l.src; await img.decode(); return { ...l, img }; }))).then(ls => {
        if (mine !== tex) return; river = Crossing(gl, ls, u.flat); tex[n] = [null, 1500, 1920]; born[n] = performance.now(); dirty = true; u.use();
      }).catch(e => { console.warn(e); if (mine === tex) { river = null; delete tex[n]; u.use(); load(RIVER); } });
      return;
    }
    tex[n] = null; const mine = tex;
    queue = queue.then(() => Plates.get(n)).then(img => self.createImageBitmap ? createImageBitmap(img).catch(() => img) : img).then(img => new Promise(ok => requestAnimationFrame(() => {
      if (mine !== tex) return ok(); // the graphics context was replaced while this was loading
      const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      tex[n] = [x, img.width, img.height]; born[n] = performance.now(); dirty = true; img.close?.(); ok();
    }))).catch(() => {});
  };
  let lamp = [.68, .42], aim = [.68, .42];
  const stage = $('.stage');
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; own = true; aim = [e.clientX / innerWidth, e.clientY / innerHeight]; dirty = true; stir(e.clientX, e.clientY); }, { passive: true });
  // A hand trailed in the river leaves rings
  let wake0 = [0, 0]; const stir = (x, y, w = .6) => { if (!river || t < RIVER - .3 || t > RIVER + 1 || Math.hypot(x - wake0[0], y - wake0[1]) < 130) return; wake0 = [x, y]; river.drop(x / innerWidth, y / innerHeight, w); };
  stage.addEventListener('touchmove', e => stir(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  stage.addEventListener('click', e => { if (e.target.closest('button,a')) return; strike = [e.clientX / innerWidth, e.clientY / innerHeight]; if (touch) { own = true; aim = [...strike]; } flash = 1; dirty = true; if (river && t > RIVER - .3) river.drop(...strike, 1.3); });
  // Enough pixels to look sharp, few enough to stay smooth
  const fit = () => Math.min(Math.min(1.5, devicePixelRatio || 1), Math.sqrt((Phone ? 4.5e5 : 2.1e6) / (stage.clientWidth * stage.clientHeight || 1))) * ease;
  const size = () => { q = fit(); const w = Math.round(stage.clientWidth * q), h = Math.round(stage.clientHeight * q); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } dirty = true; };
  new ResizeObserver(size).observe(stage);
  const bind = (slot, i, now) => {
    const [n, f, g, w] = SCENES[i], x = tex[n], k = slot ? 'B' : 'A';
    gl.activeTexture(gl.TEXTURE0 + slot); gl.bindTexture(gl.TEXTURE_2D, x ? x[0] : null); gl.uniform1i(u[k], slot);
    gl.uniform1f(u['has' + k], x ? still.matches ? 1 : smooth(0, 1600, now - born[n]) : 0); gl.uniform2f(u['size' + k], ...(x ? x.slice(1) : [1, 1]));
    gl.uniform4f(u['view' + k], ...f, still.matches ? 1.1 : 1.13 + .09 * (t - i), w); gl.uniform4f(u['glow' + k], ...g, 0); gl.uniform1f(u['left' + k], x && x[1] < x[2] && cv.width > cv.height * 1.15 ? .3 : 0);
  };
  const frame = now => {
    raf = 0; if (!on || document.hidden) { glide = false; read(); return; }
    const dt = Math.min(60, now - then); then = now;
    // Step the resolution down on machines that can't keep up, before drawing so the canvas never flashes
    // and back up once things run smoothly again. A hiccup while a picture is loading doesn't count.
    const busy = Object.values(tex).includes(null); slow = busy ? 0 : dt > 24 ? slow + 1 : Math.max(0, slow - .5); quick = busy || dt > 20 ? 0 : quick + 1;
    if (slow > 14 && ease > .6) { ease *= .8; slow = quick = 0; if (rose) wait = Math.min(6000, wait * 4); rose = false; size(); } // a climb that failed makes the next one more patient
    else if (quick > wait && ease < 1) { ease = Math.min(1, ease / .8); quick = 0; rose = true; size(); }
    if (t !== goal) { t += (goal - t) * (still.matches ? 1 : 1 - Math.exp(-dt / 170)); if (Math.abs(goal - t) < .0004) t = goal; show(); dirty = true; }
    if (!still.matches || dirty || flash > .01) {
      if (!own && !still.matches) aim = [.64 + .16 * Math.sin(now / 3100), .38 + .1 * Math.sin(now / 2300)];
      const e = still.matches ? 1 : 1 - Math.exp(-dt / 130); lamp = lamp.map((x, i) => x + (aim[i] - x) * e); flash *= Math.exp(-dt / 900); dirty = false;
      const i = Math.min(last - 1, Math.floor(t)), f = t - i; load(i); load(i + 1); SCENES.forEach((_, k) => load(k));
      gl.viewport(0, 0, cv.width, cv.height); const deep = !i && gate && tex.gate;
      if (deep) { const g = gate.draw(still.matches ? 0 : clamp((t - .03) / .84), lamp, cv.width, cv.height); u.use(); gl.viewport(0, 0, cv.width, cv.height); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, g.tex); gl.uniform4f(u.lens, ...g.lens); gl.uniform3f(u.light3, ...g.light); gl.uniform1f(u.inside, g.inside); } else gl.uniform1f(u.inside, 0);
      if (!still.matches) { beat += (Pulse.high() - beat) * .35; bass += (Pulse.low() - bass) * .25; }
      const wetA = i === RIVER && river && tex.charon, wetB = i === RIVER - 1 && f > .1 && river && tex.charon;
      if (wetA || wetB) { const pic = river.draw(wetA && !still.matches ? clamp((f - .03) / .8) : 0, { w: cv.width, h: cv.height, lamp, strike, flash, beat, bass, paid, time: now / 1000 % 1000, still: still.matches }); u.use(); gl.viewport(0, 0, cv.width, cv.height); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, pic); }
      gl.uniform1f(u.wetA, wetA ? 1 : 0); gl.uniform1f(u.wetB, wetB ? 1 : 0);
      gl.uniform1f(u.deep, deep ? 1 : 0); bind(0, i, now); bind(1, i + 1, now);
      gl.uniform2f(u.res, cv.width, cv.height); gl.uniform2f(u.lamp, ...lamp); gl.uniform2f(u.strike, ...strike);
      gl.uniform1f(u.beat, beat); gl.uniform1f(u.bass, bass); gl.uniform1f(u.seed, i); gl.uniform1f(u.flash, flash); gl.uniform1f(u.time, still.matches ? 0 : now / 1000 % 1000); gl.uniform1f(u.burn, still.matches ? smooth(.17, .83, f) : deep ? smooth(.70, .97, f) : i === RIVER ? smooth(.80, .97, f) : smooth(.17, .83, f)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (on && !document.hidden && !raf) { glide = true; then = performance.now(); raf = requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); }).observe(stage);
  document.addEventListener('visibilitychange', wake);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); on = false; });
  cv.addEventListener('webglcontextrestored', () => { u = make(); tex = {}; gate = river = null; trying = sailing = false; on = true; wake(); });
} else {
  // No WebGL: the engravings still change, they just don't burn.
  const img = Object.assign(new Image(), { id: 'plain', alt: '' }); cv.replaceWith(img); let shown = -1;
  const swap = () => { const i = Math.round(t); if (i === shown) return; shown = i; Plates.get(SCENES[i][0]).then(p => { if (shown === i) { img.src = p.src; img.style.objectPosition = SCENES[i][1].map(x => x * 100 + '%').join(' '); } }, () => {}); };
  addEventListener('scroll', swap, { passive: true }); swap(); $('#match').textContent = '';
}
read();
}
