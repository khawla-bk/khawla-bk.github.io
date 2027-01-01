// The last door. Three seals guard it: the labyrinth, the chessboard and three stories in the sky.
// Behind it, Doré's last plate of the Paradiso comes apart into stars, and the stars write a message, then the visitor's name.
const Seals = (() => {
const $ = q => document.querySelector(q), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KINDS = ['maze', 'chess', 'stars'];
// Three constellations to find each day, and every three belong together: [name, what it is, the clue]
const NIGHTS = [
  [['Corona Borealis', 'the crown', 'the crown of the girl who gave the thread'], ['Taurus', 'the bull', 'the bull whose son built the labyrinth'], ['Lyra', 'the lyre', 'the lyre that moved Hades']],
  [['Leo', 'the lion', 'the lion that no blade could cut'], ['Hydra', 'the water snake', 'the snake that grew two heads for every one it lost'], ['Draco', 'the dragon', 'the dragon that guarded golden apples']],
  [['Cassiopeia', 'the queen', 'the queen who boasted'], ['Cetus', 'the sea monster', 'the monster that was sent to punish her'], ['Perseus', 'the hero', 'the hero who fought by looking in a mirror']],
  [['Corvus', 'the raven', 'the bird that was scorched for bringing bad news'], ['Pegasus', 'the winged horse', 'the horse born from Medusa’s blood'], ['Aquila', 'the eagle', 'the bird that carried the thunder']],
  [['Orion', 'the hunter', 'the giant who promised to kill every animal'], ['Scorpius', 'the scorpion', 'the small creature that stopped him'], ['Canis Maior', 'the dog', 'the dog with the brightest star at its throat']],
  [['Aries', 'the ram', 'the ram with the golden fleece'], ['Gemini', 'the twins', 'the brothers who share one immortality'], ['Delphinus', 'the dolphin', 'the one who carried a poet to shore']],
  [['Cygnus', 'the swan', 'the god who dressed as a bird'], ['Capricornus', 'the sea goat', 'the one who changed shape too early'], ['Pisces', 'the fishes', 'the two who tied themselves together']],
  [['Ophiuchus', 'the serpent bearer', 'the doctor who raised the dead'], ['Eridanus', 'the river', 'the river where the Sun’s driver fell'], ['Virgo', 'the maiden', 'the girl who brings back the spring']],
  [['Ursa Maior', 'the great bear', 'the mother who never gets to rest'], ['Cepheus', 'the king', 'the father who listened to the oracle'], ['Libra', 'the scales', 'the scales of the last goddess to leave us']]
];
const today = Daily.of(), TALES = {}, HINT = {}; for (const [n, what, clue] of Daily.pick(NIGHTS, today)) { TALES[n] = what; HINT[n] = clue; }
// A broken seal stays broken; the three stories start again every day
const was = Keep.get('seals', {}), old = Array.isArray(was?.stars) ? was.stars : [], have = { maze: was?.maze === true, chess: was?.chess === true, sky: was?.sky === true || !was?.day && old.length === 3, day: today, stars: was?.day === today ? old.filter(n => TALES[n]) : [] };
const done = k => k === 'stars' ? have.sky : have[k], count = () => KINDS.filter(done).length, among = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`, left = () => Object.keys(TALES).filter(n => !have.stars.includes(n)).map(n => HINT[n]);
const solved = () => { const w = Keep.get('won'); return w?.day === Daily.of() && Array.isArray(w.done) ? new Set(w.done).size : 0; };
// How far along a seal is: stories heard, problems solved, or pictures found
const part = k => k === 'stars' ? have.stars.length : k === 'maze' ? [].concat(Keep.get('maze', [])).length : solved(), WHOLE = { maze: 9, chess: 10, stars: 3 };
const said = $('#seal-said'), found = $('#found'), room = $('#last');
let shown = null, hide = 0;

const CLUE = {
  maze: () => done('maze') ? 'The beast’s seal is broken. You came back out alive.' : Phone ? 'The beast keeps this one, and he only meets people at a computer.' : `The beast keeps this one. Break all nine codes in the labyrinth, and spell your way out.${part('maze') ? ` ${part('maze')} of 9 codes broken.` : ''}`,
  chess: () => done('chess') ? 'The board’s seal is broken. Ten out of ten.' : `The board keeps this one. Solve all ten of today’s problems.${part('chess') ? ` ${part('chess')} of 10 solved.` : ''}`,
  stars: () => {
    const more = left(), got = have.stars.map(n => TALES[n]); if (done('stars')) return `The sky’s seal is broken. ${more.length ? `It hides three other stories every day. Today: ${among(more)}.` : 'You found all of today’s stories too. There are three more tomorrow.'}`;
    return got.length ? `You found ${among(got)}. Still to find: ${among(more)}.` : `The sky keeps this one. Today it hides three: ${among(more)}.`;
  }
};
const PLACE = { maze: ['#maze', 'Go to the labyrinth'], chess: ['#chess', 'Go to the board'], stars: ['#after', 'Go to the sky'] };
const paint = () => {
  for (const b of document.querySelectorAll('#seals button')) { const k = b.dataset.k; b.classList.toggle('broken-open', done(k)); b.style.setProperty('--part', done(k) ? 1 : part(k) / WHOLE[k]); b.setAttribute('aria-pressed', shown === k); b.setAttribute('aria-label', `${b.textContent.trim()}, ${done(k) ? 'seal broken' : part(k) ? `${part(k)} of ${WHOLE[k]} found` : 'still sealed'}`); }
  const all = count() === 3; $('#last-door').hidden = !all; said.classList.toggle('all', all);
  if (shown) { said.textContent = CLUE[shown]() + ' '; if (!done(shown)) said.append(Object.assign(document.createElement('a'), { href: PLACE[shown][0], textContent: PLACE[shown][1] })); }
  else said.textContent = all ? 'All three seals are broken. The door is open.' : 'There is one more door, under three seals. Touch a seal for its clue.';
};
$('#seals').onclick = e => { const b = e.target.closest('button'); if (!b) return; shown = shown === b.dataset.k ? null : b.dataset.k; paint(); };

// A quiet word at the top of the screen when something is found
const tell = (k, words, open) => {
  clearTimeout(hide); const i = document.createElement('i'), p = document.createElement('p'); i.className = 'relic ' + k; i.setAttribute('aria-hidden', true); p.textContent = words; found.replaceChildren(i, p);
  if (open) found.append(Object.assign(document.createElement('button'), { className: 'btn', textContent: 'Open the last door', onclick: enter }));
  found.append(Object.assign(document.createElement('button'), { className: 'shut', textContent: 'Close', onclick: () => found.classList.remove('in') }));
  found.classList.add('in'); if (!open) hide = setTimeout(() => found.classList.remove('in'), 8000);
};
const save = () => { Keep.set('seals', have); paint(); };
const LEFT = ['', 'The first of three seals is broken.', 'The second seal is broken. One remains.', 'The last seal is broken.'];
const win = (k, quiet) => { if (done(k)) return; have[k] = true; save(); if (!quiet) tell(k, LEFT[count()], count() === 3); };
const star = n => {
  if (!TALES[n] || have.stars.includes(n)) return; const first = !have.sky; have.stars.push(n); if (have.stars.length === 3) have.sky = true; save();
  if (have.stars.length === 3) first ? tell('stars', LEFT[count()], count() === 3) : tell('stars', 'All three of today’s stories. The sky hides three more tomorrow.'); else tell('stars', `You found ${TALES[n]}. ${have.stars.length === 1 ? 'Two more' : 'One more'}${first ? ' will break the sky’s seal' : ' today'}.`);
};

// Behind the door
const SAY = ['Thou hast crossed the river, outwitted the beast and read the stars.', 'Few come this far.', 'Write to me, for I would gladly know thy name.'];
const VERT = `#version 300 es
in vec4 path; in vec4 kind; uniform vec2 size, hand, heart; uniform vec4 page; uniform float T, t, ring, wide, dense, beat, rise, fill, was, lines; out vec4 tone;
vec2 turn(vec2 p, float a){ float c=cos(a), s=sin(a); return vec2(c*p.x-s*p.y, s*p.x+c*p.y); }
void main(){
  // The words are written the way a hand writes them: line by line, from left to right
  float seed = kind.x, row = clamp(floor((path.w-page.y)/page.w), 0., lines-1.), turnOf = (row + clamp((path.z-page.x)/page.z, 0., 1.))/lines;
  float k = clamp((T - turnOf*1.5 - seed*.35)/1.45, 0., 1.); k = k*k*k*(k*(k*6.-15.)+10.); float air = sin(k*3.14159)*(1.-kind.w), ink = was < 0. ? k : 1.; // ink: how far this star already belongs to a word
  vec2 a = path.xy - heart, b = path.zw - heart; float far = length(a)/wide;
  a = turn(a, ring*(1.-smoothstep(.55,1.,far))*(1.4-far));                   // the angels wheel around the light
  vec2 p = heart + mix(a,b,k) + vec2(cos(seed*40.+k*2.4), sin(seed*71.+k*2.4)-.5)*air*(8.+26.*fract(seed*9.7)); // a little smoke on the way, never a storm
  p += vec2(sin(t*.7+seed*50.), cos(t*.6+seed*80.))*mix(.5,.22,ink*(1.-kind.w));
  vec2 d = p - hand; p += normalize(d+.001)*13.*exp(-dot(d,d)/3200.)*(1.-kind.w);
  float wink = mix(.72 + .28*sin(t*(1.+seed*2.6)+seed*60.), .88 + .12*sin(t*(.6+seed)+seed*60.), ink*(1.-kind.w)) * (1.-.5*air);
  tone = vec4(mix(vec3(1.,.86,.62), vec3(.86,.92,1.), kind.w > .5 ? .9 : fract(seed*7.3)*.7), kind.z*wink*rise*(1.+beat*.6)*mix(1., mix(was < 0. ? 1. : 1.9-.7*was, 1.9-.7*fill, k), 1.-kind.w));
  gl_Position = vec4(p/size*vec2(2,-2)+vec2(-1,1), 0, 1); gl_PointSize = kind.y*dense*(1.+beat*.25)*mix(1., mix(was < 0. ? 1. : 1.4-.3*was, 1.4-.3*fill, k), 1.-kind.w);
}`;
const FRAG = `#version 300 es
precision mediump float; in vec4 tone; out vec4 o;
void main(){ float r = length(gl_PointCoord-.5)*2.; float a = tone.a*(smoothstep(1.,.25,r)); o = vec4(tone.rgb*a, a); }`;

const canvas = room.querySelector('canvas'), plate = room.querySelector('img'), form = $('#thy-name'), field = $('#thy'), word = $('#last-said');
let gl, U, N, path, kind, buf, W = 0, H = 0, dense = 1, open = false, id = 0, last = 0, clock = 0, T = 0, ring = 0, rise = 0, beat = 0, speed = 1, step = -1, text = '', page = [0, 0, 1, 1], lines = 1, fixed = 0, rose = null, was_ = -1, fill = 1; // fill: how well the stars cover the letters; thin ones burn brighter
const hand = [-999, -999];

// Where the plate sits: full height, centred
const frame = () => { const h = Math.max(H, 560), w = h * rose.width / rose.height; return [(W - w) / 2, H - h, w, h]; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fromPlate = n => {
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = 420; c.height = Math.round(420 * rose.height / rose.width); g.drawImage(rose, 0, 0, c.width, c.height);
  const px = g.getImageData(0, 0, c.width, c.height).data, [x, y, w, h] = frame(), out = [];
  for (let tries = 0; out.length < n && tries < n * 80; tries++) { const i = Math.floor(Math.random() * c.width), j = Math.floor(Math.random() * c.height), v = px[(j * c.width + i) * 4] / 255; if (Math.random() < v * v * v) out.push([x + (i + Math.random()) / c.width * w, y + (j + Math.random()) / c.height * h]); }
  while (out.length < n) out.push([W / 2, H * .44]); return out;
};
// The words, as large as the space above the two travellers allows
const fromText = (t, n) => {
  const top = 74, room = [Math.min(W - 36, 1040), H * .665 - top], c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); let rows, s = 118;
  for (; s > 16; s -= 2) { g.font = `${s}px "IM Fell English","EB Garamond",serif`; rows = ['']; for (const w of t.split(/\s+/)) { const l = rows.at(-1), next = l ? l + ' ' + w : w; if (l && g.measureText(next).width > room[0]) rows.push(w); else rows[rows.length - 1] = next; } if (rows.length * s * 1.12 <= room[1] && rows.every(l => g.measureText(l).width <= room[0])) break; }
  const f = 2, high = rows.length * s * 1.12; c.width = Math.ceil(W * f); c.height = Math.ceil(high * f + s * f); g.scale(f, f); g.font = `${s}px "IM Fell English","EB Garamond",serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; rows.forEach((l, i) => g.fillText(l, W / 2, s * 1.0 + i * s * 1.12));
  const px = g.getImageData(0, 0, c.width, c.height).data, y0 = top + (room[1] - high) / 2, all = []; for (let i = 0; i < px.length / 4; i++) if (px[i * 4 + 3] > 130) all.push(i);
  { const wide = Math.max(...rows.map(l => g.measureText(l).width)); page = [(W - wide) / 2, y0, wide, s * 1.12]; lines = rows.length; }
  fill = Math.min(1, n / (all.length / f / f) * 1.5); shuffle(all); const out = []; for (let i = 0; i < n; i++) { const q = all[i % all.length] ?? 0; out.push([(q % c.width + Math.random()) / f, y0 + (Math.floor(q / c.width) + Math.random()) / f]); } return out;
};
const send = () => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[0]); gl.bufferData(gl.ARRAY_BUFFER, path, gl.DYNAMIC_DRAW); };
// Every star takes a place near its own: both crowds are lined up from left to right first, so nobody has to cross the sky
const aim = (to, from) => {
  const at = i => from ? from[i] : [path[(i + fixed) * 4 + 2], path[(i + fixed) * 4 + 3]], order = (n, x) => Array.from({ length: n }, (_, i) => [x(i) + (Math.random() - .5) * 46, i]).sort((a, b) => a[0] - b[0]).map(q => q[1]), who = order(N - fixed, i => at(i)[0]), where = order(N - fixed, i => to[i][0]);
  who.forEach((i, k) => path.set([...at(i), ...to[where[k]]], (i + fixed) * 4)); send();
};

const ready = () => {
  gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true }); if (!gl) return false;
  const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(x)); return false; } gl.attachShader(p, x); }
  gl.bindAttribLocation(p, 0, 'path'); gl.bindAttribLocation(p, 1, 'kind'); gl.linkProgram(p); gl.useProgram(p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); buf = [gl.createBuffer(), gl.createBuffer()];
  buf.forEach((b, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0); });
  U = Object.fromEntries(['size', 'hand', 'heart', 'T', 't', 'ring', 'wide', 'dense', 'beat', 'rise', 'fill', 'was', 'page', 'lines'].map(n => [n, gl.getUniformLocation(p, n)])); return true;
};
const measure = () => {
  W = room.clientWidth; H = room.clientHeight; dense = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * dense); canvas.height = Math.round(H * dense);
  // The real stars over Tunis stay where they are, behind the words
  const now = Date.now(), sky = []; for (const [ra, dec, mag] of STARS) { const [alt, az] = Sky.altaz(ra, dec, now), x = W / 2 + (az - 180) / 200 * W, y = H * .8 * (1 - alt / 85); if (alt > 3 && x > 0 && x < W && y > 0) sky.push([x, y, mag]); }
  const loose = W < 700 ? 15000 : 44000; fixed = sky.length; N = fixed + loose; path = new Float32Array(N * 4); kind = new Float32Array(N * 4);
  sky.forEach(([x, y, m], i) => { path.set([x, y, x, y], i * 4); kind.set([Math.random(), Math.max(1.6, (5.4 - m) * 1.1), Math.min(.8, .2 + (5 - m) * .13), 1], i * 4); });
  for (let i = fixed; i < N; i++) { const big = Math.random() < .035; kind.set([Math.random(), big ? 3.6 : 1.5 + Math.random() * .7, big ? .8 : .62, 0], i * 4); }
  gl.bindBuffer(gl.ARRAY_BUFFER, buf[1]); gl.bufferData(gl.ARRAY_BUFFER, kind, gl.STATIC_DRAW);
};
const draw = () => {
  const [x, y, w, h] = frame(); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U.size, W, H); gl.uniform2fv(U.hand, hand); gl.uniform4fv(U.page, page); gl.uniform2f(U.heart, x + w * .484, y + h * .442);
  for (const [n, v] of [['T', T], ['t', clock], ['ring', step ? 0 : ring], ['wide', h * .36], ['dense', dense], ['beat', beat], ['rise', rise], ['fill', fill], ['was', was_], ['lines', lines]]) gl.uniform1f(U[n], v); gl.drawArrays(gl.POINTS, 0, N);
};
const FLIGHT = 3.3, REST = [4.2, 2.2];
const ask = () => { room.classList.add('asking'); $('#last-skip').hidden = true; if (matchMedia('(hover:hover)').matches) field.focus({ preventScroll: true }); };
const go = n => { was_ = fill; step = n; text = SAY[n]; aim(fromText(text, N - fixed)); T = 0; speed = 1; };
const tick = now => {
  id = 0; if (!open) return; const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt; T += dt * speed; rise += (1 - rise) * (1 - Math.exp(-dt * 1.1)); beat += (Pulse.high() - beat) * .3;
  if (step === 0 && T < FLIGHT) { ring += dt * .16; if (T > -.9) room.classList.add('dim'); }
  if (step >= 0 && step < 2 && T > FLIGHT + REST[step]) go(step + 1); else if (step === 2 && T > FLIGHT * .8 && !room.classList.contains('asking')) ask();
  draw(); id = requestAnimationFrame(tick);
};
const begin = () => { room.classList.remove('asking', 'dim', 'named'); $('#last-skip').hidden = false; word.textContent = ''; ring = 0; rise = 0; clock = 0; speed = 1; step = 0; was_ = -1; text = SAY[0]; aim(fromText(text, N - fixed), fromPlate(N - fixed)); T = -3.6; };
const plain = () => { room.classList.add('plain', 'dim'); ask(); };
async function enter() {
  found.classList.remove('in'); if ($('#pit').classList.contains('in')) $('#leave').click();
  room.className = ''; $('#last-skip').hidden = true; field.value = field.value || $('#who').value.trim(); room.showModal(); document.documentElement.style.overflow = 'hidden'; open = true;
  rose = await Plates.get('rose').catch(() => null); if (!open) return; if (rose) plate.src = rose.src; await document.fonts?.ready; await document.fonts?.load('60px "IM Fell English"').catch(() => {}); if (!open) return;
  room.classList.add('lit'); if (calm || !rose || !gl && !ready()) return plain();
  measure(); begin(); last = performance.now(); if (!id) id = requestAnimationFrame(tick);
}
$('#last-door').onclick = enter;
$('#last-skip').onclick = () => { room.classList.add('dim'); if (T < 0) T = 0; go(2); };
$('#last-out').onclick = () => room.close();
room.addEventListener('close', () => { open = false; document.documentElement.style.overflow = ''; });
// A tap on the sky hurries the stars along
canvas.addEventListener('click', () => { if (step >= 0 && step < 2) speed = 5; });
canvas.addEventListener('pointermove', e => { hand[0] = e.clientX; hand[1] = e.clientY; });
for (const n of ['pointerleave', 'pointercancel', 'pointerup']) canvas.addEventListener(n, e => { if (n !== 'pointerup' || e.pointerType !== 'mouse') hand[0] = hand[1] = -999; });
canvas.addEventListener('webglcontextlost', () => { gl = null; if (open) plain(); });
form.addEventListener('submit', e => {
  e.preventDefault(); const n = field.value.trim(); if (!n) { word.textContent = 'The stars need a name to write.'; return field.focus(); }
  room.classList.add('named'); word.textContent = `So it is written over Tunis. Well met, ${n}.`; if (room.classList.contains('plain')) { $('#last-words').textContent = n; return; }
  was_ = fill; step = 3; text = n; aim(fromText(n, N - fixed)); T = 0; if (matchMedia('(hover:none)').matches) field.blur();
});
$('#last-again').onclick = () => { if (room.classList.contains('plain')) { room.classList.remove('named'); word.textContent = ''; $('#last-words').textContent = SAY.join(' '); } else begin(); };
// The name goes with them to the pact
$('#last-pact').onclick = () => {
  const who = $('#who'), n = field.value.trim(); room.close(); if (n && !who.disabled && !who.readOnly) { who.value = n; who.dispatchEvent(new Event('input', { bubbles: true })); }
  $('#pact').scrollIntoView({ behavior: 'auto' }); (n ? $('#house') : who).focus({ preventScroll: true });
};
let wait = 0; addEventListener('resize', () => { if (!open || !gl || room.classList.contains('plain') || room.clientWidth === W && matchMedia('(hover:none)').matches) return; clearTimeout(wait); wait = setTimeout(() => { if (!open || !gl) return; const to = step < 0 ? 0 : step; measure(); const at = fromText(text, N - fixed); aim(at, at); step = to; T = Math.max(T, FLIGHT); draw(); }, 150); });
document.addEventListener('visibilitychange', () => { if (open && gl && !document.hidden) last = performance.now(); });
$('#last-words').textContent = SAY.join(' '); paint();
const note = n => have.stars.length === 3 ? 'You found all three of today’s stories. The sky hides three more tomorrow.' : `${have.stars.includes(n) ? 'That is one of them. Still hiding' : 'Today the sky hides'}: ${among(left())}.`;
return { win, star, note, look: paint, get open() { return open; } };
})();
