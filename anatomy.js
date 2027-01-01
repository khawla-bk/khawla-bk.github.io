// The gate from the opening, taken apart. It uses the very sheets descent.js builds, seen from outside instead of from the path.
{
const $ = q => document.querySelector(q), part = $('#anatomy'), box = $('#corpse'), cv = box.querySelector('canvas'), tags = $('#tags');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = matchMedia('(hover:none)').matches;
const HIGH = .9, WIDE = HIGH * 1700 / 1366, PAPER = 3; // the same frame as descent.js; PAPER is where the flat sheets hang

// How far each sheet moves when they come apart, its name, and the point its name is pinned to
const PARTS = { sky: [1.9, 'Sky', .5, .06], mountains: [1.15, 'Mountains', .8, .24], cliff: [.45, 'Cliff', .93, .42], arch: [-.15, 'Gate', .385, .45], slope: [-.85, 'Slope', .8, .97], poets: [-1.5, 'Dante and Virgil', .55, .6], tunnel: [0], ground: [0] };
const fmt = x => x.toFixed(2);
const V = { apart: 1, cut: .5, k: .94, steps: 16, burn: .3 }; // what the dials change
const STAGES = [
  { tab: 'Whole', to: 'Put it back together', title: 'One flat engraving', text: () => `Gustave Doré published this picture in 1861, and it held still for a century and a half. Everything that moves in it now is worked out live, in your browser. ${touch ? 'Tap to move the light.' : 'Move the light.'}`,
    facts: () => [['Drawn by', 'Gustave Doré'], ['Sheets of paper', '6'], ['Triangles', count], ['Lanterns', '1'], ['Videos', 'none'], ['Game engine', 'none']],
    view: { deep: 1, apart: 0, lit: 1, wire: 0, fire: 0, yaw: 0, pitch: 0, dist: 3, pz: 3 } },
  { tab: 'Cuts', to: 'Cut it open', title: 'First, the scissors', text: () => 'The picture is cut into sheets, like scenery in a paper theatre. Whatever stood behind a sheet was filled in from the rest of the engraving.',
    code: () => `vec4 c = texture(ink, t.xy);\nif (c.a < <b>${fmt(V.cut)}</b>) discard;`, dials: [['apart', 'Pull the sheets apart', 0, 1.3, .01], ['cut', 'How much the scissors remove', 0, .99, .01]],
    view: { deep: 0, apart: 1, lit: 0, wire: 0, fire: 0, yaw: -.8, pitch: .2, dist: 5.1, pz: 3.3 } },
  { tab: 'Depth', to: 'Give it depth', title: 'Then, the distance', text: () => 'Every point is pushed back to where it would really stand. From your eye nothing changes, and from the side it becomes a valley. The sky is brought closer here so it fits.',
    code: () => `<i>// 1 is near, 0 is the sky</i>\nconst away = d =>\n  1 / (<b>${fmt(1 - V.k)}</b> + <b>${fmt(V.k)}</b> * d);`, dials: [['k', 'Depth of the valley', .75, .97, .01]],
    view: { deep: 1, apart: 0, lit: 0, wire: 1, fire: 0, yaw: -.95, pitch: .34, dist: 7.1, pz: 3.3 } },
  { tab: 'Light', to: 'Light the lantern', title: 'Now, a lantern', text: () => `Each point walks towards the flame in small steps and asks whether something is in the way. If so, it stays dark. ${touch ? 'Tap to move the flame' : 'Move the flame with your mouse'}, then take the steps away.`,
    code: () => `for (int i = 0; i < <b>${V.steps}</b>; i++) {\n  <i>// a little closer to the flame</i>\n  vec3 q = p + to * k * .96;\n  float gap = q.z - far(a);\n  <i>// gap > 0: in the way</i>\n}`, dials: [['steps', 'Steps towards the flame', 0, 32, 1]],
    view: { deep: 1, apart: 0, lit: 1, wire: 0, fire: 0, yaw: -.36, pitch: .1, dist: 3.7, pz: 3 } },
  { tab: 'Fire', to: 'Set it on fire', title: 'Last, the fire', text: () => 'Nothing here is a video of fire. Every grain of paper gets a random number, and when the heat passes that number, the grain is gone. The glow is drawn where the two are almost equal.',
    code: () => `<i>// burn = </i><b>${fmt(V.burn)}</b>\nfloat d = n - mix(.12, 1.12, burn);\nif (d < 0.) c = scene(B, …);\n<i>// B is the next picture</i>`, dials: [['burn', 'Heat', 0, 1, .01]],
    view: { deep: 1, apart: 0, lit: .75, wire: 0, fire: 1, yaw: .24, pitch: .07, dist: 4.1, pz: 3.1 } }
];

const VERT = `#version 300 es
in vec3 at; in vec3 uv; uniform vec3 eye, right, down, ahead; uniform vec2 lens; uniform float deep, off, k; out vec3 w; out vec3 t; out vec2 s;
void main(){
  w = at; t = uv; vec2 ray = at.xy / at.z; s = ray / vec2(${WIDE}, ${HIGH}) + .5;
  float d = max(0., (1. / at.z - .06) / .94), z = 1. / (1. - k + k * d); z = min(z, 4.3 + max(0., z - 4.3) * .1); // the far sky, drawn nearer
  vec3 p = mix(vec3(ray * ${PAPER}., ${PAPER}. + off), vec3(ray * z, z), deep) - eye, c = vec3(dot(p, right), dot(p, down), dot(p, ahead));
  gl_Position = vec4(c.x * lens.x, -c.y * lens.y, c.z * 1.002 - .04, c.z); }`;
const FRAG = `#version 300 es
precision highp float; in vec3 w; in vec3 t; in vec2 s; uniform sampler2D ink, G; uniform vec4 lens0; uniform vec3 flame; uniform vec2 cells;
uniform float cut, lit, wire, burn, time, seen, sheet; uniform int steps; out vec4 o;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p){ return n1(p) * .5 + n1(p * 2. + 7.) * .27 + n1(p * 4. + 3.) * .15 + n1(p * 8.) * .08; }
float far(vec2 a){ vec4 g = textureLod(G, vec2(a.x, 1. - a.y), 0.); return (g.g * 255. + g.b) / 255. * lens0.w; }
void main(){
  vec4 c = texture(ink, t.xy); float aa = fwidth(c.a) + .001, whole = cut < .005 ? 1. : clamp((c.a - cut) / aa + .5, 0., 1.);
  vec3 dx = dFdx(w), dy = dFdy(w); vec2 mesh = t.xy * cells, width = fwidth(mesh);
  float grain = hash(gl_FragCoord.xy); if (whole <= 0. || grain > seen) discard;
  float l = pow(c.r * t.z, 1.25), sky = smoothstep(11., 13., w.z), shade = 0.;
  vec3 paper = mix(vec3(.050, .042, .040), vec3(.80, .72, .60), l) * mix(1.3, .9, wire);
  vec3 to = flame - w; float r = length(to);
  // The same shadow walk as journey.js, over the same picture of distances
  if (lit > 0. && sky < .5) for (int i = 0; i < steps; i++) {
    float k = (float(i) + .3 + grain * .7) / float(steps); k *= k; vec3 q = w + to * k * .96; vec2 a = q.xy / q.z / lens0.xy * .5 + .5;
    if (a.x < 0. || a.x > 1. || a.y < 0. || a.y > 1.) break;
    float gap = q.z - far(a); shade = max(shade, smoothstep(.02 + w.z * .012, .06 + w.z * .03, gap) * (1. - smoothstep(.55, 1.1, gap)) * (1. - k * .5));
  }
  vec3 n = normalize(cross(dx, dy)); if (dot(n, -w) < 0.) n = -n;
  float flick = 1. + .07 * sin(time * 9.) * sin(time * 5.3) + .05 * sin(time * 17.), face = clamp(dot(n, normalize(to)), 0., 1.);
  float glow = flick * (1. - shade * .9) * (.35 + .65 * face) * 2.7 / (1. + r * r * .8) * (1. - sky * .75);
  vec3 cold = mix(vec3(.030, .028, .036), vec3(.72, .69, .64), l), warm = mix(vec3(.040, .022, .016), vec3(1.1, .84, .52), l);
  vec3 col = mix(paper, cold * .52 * mix(1., 1.3, sky) + warm * glow, lit);
  // Cut edges catch the light
  col += vec3(.91, .66, .34) * (1. - lit) * (1. - wire) * smoothstep(1., .6, texture(ink, t.xy, 1.5).a) * step(.02, cut) * .7;
  vec2 g = smoothstep(width, vec2(0), abs(fract(mesh - .5) - .5)); g *= 1. - smoothstep(.35, .8, width); col += vec3(.91, .66, .34) * max(g.x, g.y) * wire * .5;
  if (burn >= 0.) {
    vec2 q = s * vec2(1.2445, 1.); float d = cloud(q * 5.2) * .8 + cloud(q * 26.) * .16 + (1. - s.y) * .3 - mix(.12, 1.16, burn), f = .62 + .62 * n1(q * 9. + vec2(time * .5, time * .8));
    if (d < 0.) discard;
    col = col * smoothstep(0., .13, d) + vec3(1., .56, .24) * f * f * smoothstep(.016, 0., d) * 1.5 + vec3(.46, .11, .04) * f * smoothstep(.07, 0., d);
  }
  o = vec4(col, whole);
}`;
const DOTV = `#version 300 es
in vec3 at; in vec4 ink; in float size; uniform vec3 eye, right, down, ahead; uniform vec2 lens; out vec4 c;
void main(){ vec3 p = at - eye, q = vec3(dot(p, right), dot(p, down), dot(p, ahead)); gl_Position = vec4(q.x * lens.x, -q.y * lens.y, q.z * 1.002 - .04, q.z); gl_PointSize = size; c = ink; }`;
const DOTF = `#version 300 es
precision highp float; in vec4 c; uniform float round_; out vec4 o; void main(){ float r = length(gl_PointCoord - .5) * 2.; o = c * mix(1., pow(max(0., 1. - r), 1.6), round_); o.a = 1.; }`;

let count = '40,000', stage = 0, wake = () => {}, turned = [0, 0], held = false; // held: the visitor has taken the heat dial
const now = { ...STAGES[0].view };
const say = () => {
  const s = STAGES[stage], after = STAGES[(stage + 1) % STAGES.length]; $('#cut-t').textContent = s.title; $('#cut-b').textContent = s.text(); $('#next-cut').textContent = after.to;
  [...$('#cuts').children].forEach((b, i) => b.setAttribute('aria-pressed', i === stage));
  $('#cut-c').hidden = !s.code; if (s.code) $('#cut-c').innerHTML = s.code();
  $('#facts').innerHTML = (s.facts?.() || []).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#dials').innerHTML = (s.dials || []).map(([k, label, a, b, step]) => `<label for="d-${k}">${label}</label><input type="range" id="d-${k}" data-k="${k}" min="${a}" max="${b}" step="${step}" value="${V[k]}">`).join('');
};
const pick = i => { stage = i; turned = [0, 0]; held = false; Object.assign(V, { apart: 1, cut: .5, k: .94, steps: 16, burn: calm ? .3 : 0 }); say(); wake(); };
$('#cuts').innerHTML = STAGES.map(s => `<button>${s.tab}</button>`).join('');
[...$('#cuts').children].forEach((b, i) => b.onclick = () => pick(i));
$('#next-cut').onclick = () => pick((stage + 1) % STAGES.length);
$('#dials').oninput = e => { const k = e.target.dataset.k; V[k] = +e.target.value; if (k === 'burn') held = true; $('#cut-c').innerHTML = STAGES[stage].code(); wake(); };
say();

const link = (gl, v, f, names) => {
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  names.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); }
  return [p, u];
};
const start = async () => {
  const gl = cv.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' }); if (!gl) throw Error('no WebGL');
  const layers = await Promise.all((await Plates.get('gate-deep')).map(async l => { const img = new Image(); img.src = l.src; await img.decode(); return { ...l, img }; }));
  let P, U, Q, D, sheets, depth, dots, vao;
  const make = () => {
    const gate = Descent(gl, layers); sheets = [...gate.sheets].reverse(); /* nearest first, so hidden points are never lit */ [P, U] = link(gl, VERT, FRAG, ['at', 'uv']); [Q, D] = link(gl, DOTV, DOTF, ['at', 'ink', 'size']);
    depth = gate.draw(0, [.5, .5], 1120, 900); // what the eye sees from the path, kept for the shadows
    vao = gl.createVertexArray(); gl.bindVertexArray(vao); dots = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dots); [[3, 0], [4, 12], [1, 28]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, o); }); gl.bindVertexArray(null);
  };
  make(); count = (Math.round(sheets.reduce((a, s) => a + s[1] / 3, 0) / 1000) * 1000).toLocaleString('en'); say();
  const pins = Object.entries(PARTS).filter(p => p[1][1]).map(([k, p]) => [p, tags.appendChild(Object.assign(document.createElement('span'), { textContent: p[1] }))]);
  const eyeTag = tags.appendChild(Object.assign(document.createElement('span'), { textContent: 'Your eye' }));

  let on = false, id = 0, last = 0, clock = 0, ease = 1, slow = 0, W = 1, H = 1, lit0 = 0, aim = null, flame = [.3, .1, 2.3], cam;
  const size = () => { W = box.clientWidth; H = box.clientHeight; const q = Math.min(devicePixelRatio || 1, 1.5) * ease; cv.width = Math.round(W * q); cv.height = Math.round(H * q); wake(); };
  const look = () => {
    const asp = W / H, cover = (asp > WIDE / HIGH ? WIDE / 2 : HIGH / 2 * asp) / 1.07, away = Math.min(1, Math.abs(now.dist - 3) / .7), tx = cover + (Math.max(.56, .5 * asp) - cover) * away * .8, sway = calm ? 0 : Math.sin(clock * .5) * .05 * away;
    const yaw = now.yaw + turned[0] + sway, pitch = Math.max(-.5, Math.min(1.2, now.pitch + turned[1])), cp = Math.cos(pitch), ahead = [Math.sin(yaw) * cp, Math.sin(pitch), Math.cos(yaw) * cp], n = Math.hypot(ahead[0], ahead[2]), right = [ahead[2] / n, 0, -ahead[0] / n];
    const down = [ahead[1] * right[2] - ahead[2] * right[1], ahead[2] * right[0] - ahead[0] * right[2], ahead[0] * right[1] - ahead[1] * right[0]], dist = now.dist * (1 + away * Math.max(0, 1.25 / asp - 1) * .55);
    cam = { eye: [-ahead[0] * dist, -ahead[1] * dist, now.pz - ahead[2] * dist], right, down, ahead, lens: [1 / tx, asp / tx] };
  };
  const project = p => { const q = p.map((x, i) => x - cam.eye[i]), dot = v => v[0] * q[0] + v[1] * q[1] + v[2] * q[2], z = dot(cam.ahead); return [(dot(cam.right) / z * cam.lens[0] + 1) / 2 * W, (dot(cam.down) / z * cam.lens[1] + 1) / 2 * H, z]; };
  const paint = () => {
    look(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(.039, .035, .047, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    const send = u => { for (const n of ['eye', 'right', 'down', 'ahead']) gl.uniform3fv(u[n], cam[n]); gl.uniform2fv(u.lens, cam.lens); };
    gl.useProgram(P); send(U); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, depth.tex); gl.uniform1i(U.G, 3); gl.uniform1i(U.ink, 0); gl.activeTexture(gl.TEXTURE0);
    gl.uniform4fv(U.lens0, depth.lens); gl.uniform3fv(U.flame, flame); gl.uniform1i(U.steps, V.steps); gl.uniform1f(U.deep, now.deep); gl.uniform1f(U.k, V.k); gl.uniform1f(U.cut, V.cut); gl.uniform1f(U.lit, now.lit < .01 ? 0 : now.lit); gl.uniform1f(U.wire, now.wire); gl.uniform1f(U.time, clock % 1000); gl.uniform1f(U.burn, now.fire < .01 ? -1 : V.burn * now.fire);
    for (const [v, n, t, name, nx, ny] of sheets) { const hid = name === 'tunnel' || name === 'ground', seen = hid ? Math.max(0, now.deep * 3 - 2) : 1; if (!seen) continue; const step = nx > 100 ? 7 : nx > 60 ? 4 : nx > 20 ? 2 : 1; gl.uniform1f(U.seen, seen); gl.uniform1f(U.off, PARTS[name][0] * Math.max(.03, now.apart * V.apart)); gl.uniform2f(U.cells, nx / step, ny / step); gl.bindVertexArray(v); gl.bindTexture(gl.TEXTURE_2D, t); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); }
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    // Threads through the corners, the cone of the eye, the lantern and the steps of one ray of light
    const line = [], spot = [], q = cv.width / W, add = (to, p, a, s = 1) => to.push(...p, .91 * a, .66 * a, .34 * a, 1, s * q), corner = (x, y, z) => [x * WIDE / 2 * z, y * HIGH / 2 * z, z], apart = now.apart * V.apart * (1 - now.deep), four = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    if (apart > .02) for (const [x, y] of four) { const [a, b] = corner(x, y, PAPER); add(line, [a, b, PAPER - 1.5 * apart], .5 * now.apart); add(line, [a, b, PAPER + 1.9 * apart], .5 * now.apart); }
    if (now.wire > .02) { four.forEach(([x, y], i) => { const z = 5.5, [x1, y1] = four[(i + 1) % 4]; add(line, [0, 0, 0], .75 * now.wire); add(line, corner(x, y, z), .2 * now.wire); add(line, corner(x, y, z), .35 * now.wire); add(line, corner(x1, y1, z), .35 * now.wire); }); add(spot, [0, 0, 0], now.wire, 26); }
    const lamp = now.lit * Math.min(1, Math.abs(now.dist - 3) / .5) * (1 - now.fire); if (lamp > .02) { add(spot, flame, lamp * .55, 130); add(spot, flame, lamp * 1.5, 34); }
    gl.useProgram(Q); send(D); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, dots); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([...line, ...spot]), gl.DYNAMIC_DRAW);
    gl.uniform1f(D.round_, 0); gl.drawArrays(gl.LINES, 0, line.length / 8); gl.disable(gl.DEPTH_TEST); gl.uniform1f(D.round_, 1); gl.drawArrays(gl.POINTS, line.length / 8, spot.length / 8); gl.disable(gl.BLEND); gl.bindVertexArray(null);
    const pin = (el, p, o) => { const [x, y] = project(p), w = el.offsetWidth; el.style.opacity = o; el.style.transform = `translate(${Math.max(8, Math.min(W - w - 8, x - w / 2))}px,${Math.max(6, Math.min(H - 26, y - 24))}px)`; };
    const named = Math.max(0, Math.min(1, apart * 2.2 - .7)); for (const [p, el] of pins) pin(el, [(p[2] - .5) * WIDE * PAPER, (p[3] - .5) * HIGH * PAPER, PAPER + p[0] * apart], named);
    pin(eyeTag, [0, 0, 0], now.wire);
  };
  const tick = t => {
    id = 0; if (!on) return; const dt = Math.min(.05, (t - last) / 1000); slow = t - last > 28 ? slow + 1 : Math.max(0, slow - .5); last = t; clock += dt; if (slow > 16 && ease > .5) { ease *= .8; slow = 0; size(); }
    const e = calm ? 1 : 1 - Math.exp(-dt * 2.6); for (const k in now) now[k] += (STAGES[stage].view[k] - now[k]) * e;
    if (stage !== 4) lit0 = clock; else if (!held && !calm) { V.burn = .29 - .29 * Math.cos((clock - lit0) * .5); const d = $('#d-burn'); if (d) { d.value = V.burn; $('#cut-c').innerHTML = STAGES[4].code(); } }
    // The lantern hangs where the pointer meets its distance; left alone, it drifts
    const goal = aim || [(calm ? -.12 : .02) + (calm ? 0 : .5 * Math.sin(clock * .55)), .12 + (calm ? 0 : .1 * Math.sin(clock * .8)), 2.3]; flame = flame.map((x, i) => x + (goal[i] - x) * (calm ? 1 : 1 - Math.exp(-dt * 7)));
    paint(); if (!calm) id = requestAnimationFrame(tick);
  };
  wake = () => { if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } };
  const point = e => { const r = cv.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width * 2 - 1) / cam.lens[0], y = ((e.clientY - r.top) / r.height * 2 - 1) / cam.lens[1], d = [0, 1, 2].map(i => cam.ahead[i] + cam.right[i] * x + cam.down[i] * y), z = 2.3, k = (z - cam.eye[2]) / (Math.abs(d[2]) < .05 ? .05 : d[2]); if (k > 0 && k < 20) aim = [Math.max(-1.35, Math.min(1.35, cam.eye[0] + d[0] * k)), Math.max(-.8, Math.min(.7, cam.eye[1] + d[1] * k)), z]; wake(); };
  let grab = null, moved = 0; const turn = (x, y) => { turned = [Math.max(-2.2, Math.min(2.2, turned[0] + x)), Math.max(-.8, Math.min(1, turned[1] + y))]; $('#turn').style.opacity = 0; wake(); };
  cv.addEventListener('pointerdown', e => { grab = [e.clientX, e.clientY]; moved = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!cam) return; if (grab) { const x = e.clientX - grab[0], y = e.clientY - grab[1]; grab = [e.clientX, e.clientY]; moved += Math.abs(x) + Math.abs(y); turn(-x * .006, e.pointerType === 'touch' ? 0 : y * .004); } else if (e.pointerType !== 'touch') point(e); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (n === 'pointerup' && grab && moved < 6 && cam) point(e); grab = null; });
  cv.addEventListener('pointerleave', () => { if (!grab) aim = null; });
  cv.addEventListener('keydown', e => { const d = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (d) { e.preventDefault(); turn(...d); } });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); on = false; }); cv.addEventListener('webglcontextrestored', () => { make(); on = true; wake(); });
  new ResizeObserver(size).observe(box); size();
  new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); }).observe(box); part.classList.add('alive');
};
if (Phone) part.classList.add('plain'); else new IntersectionObserver((es, eye) => { if (es.some(e => e.isIntersecting)) { eye.disconnect(); start().catch(e => { console.warn(e); part.classList.add('plain'); }); } }, { rootMargin: '900px' }).observe(part);
}
