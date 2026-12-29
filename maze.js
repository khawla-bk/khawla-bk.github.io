// The labyrinth: a torch, eight pictures, a red thread, and something with horns.
{
const $ = q => document.querySelector(q), pit = $('#pit'), cv = $('#maze3d'), chart = $('#chart').getContext('2d'), touch = matchMedia('(hover:none)').matches, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const WORKS = [
  ['lucifer', 'Games that fight back', 'Elden Ring, Bloodborne, Skyrim, The Darkness II, and Valorant or League of Legends when there’s company. Fail, work out why, change one thing, go again. It works on bugs too.', 'Lucifer, from Dante’s Inferno'],
  ['quixote', 'Books', 'Dan Brown first, for the puzzles. Then Bernard Werber, La formule de Dieu, Camus and Sherlock Holmes. Don Quixote read so much that it all came to life around him. I understand.', 'Don Quixote in his library'],
  ['titans', 'Greek myths', 'My favourite stories: proud, unfair and very human. Half the sky on this page is named after them, and so is this maze.', 'The Titans, from Dante’s Inferno'],
  ['raven', 'Norse myths', 'A close second. Odin traded an eye for wisdom, and still worried each day that his raven Memory wouldn’t come home. Anyone who keeps backups knows the feeling.', 'From Poe’s The Raven'],
  ['poets', 'Philosophy, history, psychology', 'Why we think what we think, and who thought it first. This is where Dante put the great minds who were born too early for heaven. It looks like good company.', 'Limbo, from Dante’s Inferno'],
  ['hoard', 'Making things', 'Pushing a weight uphill, again and again. Camus said we should imagine Sisyphus happy. If he was building something, I can.', 'The hoarders, from Dante’s Inferno'],
  ['albatross', 'Travel', 'Anywhere and everywhere, and some sport to earn the view. I’m no help at choosing a destination. Preferably one with less ice than this.', 'The Rime of the Ancient Mariner'],
  ['leonardo', 'Leonardo da Vinci', 'Painter, engineer, anatomist, and famous for not finishing things. He never picked one subject, and nobody asked him to. And yes, he leads straight back to Dan Brown.', 'Thought to be a self-portrait, about 1512']
];
// The same eight, for anyone who would rather not be hunted: a row of engravings that open one at a time
{
  const tag = (n, o) => Object.assign(document.createElement(n), o);
  const frames = WORKS.map(([name, title, text, from], i) => {
    const f = tag('article', { className: 'frame' }), img = tag('img', { alt: from }), b = tag('button', { textContent: title }), say = tag('div', { id: 'work-' + i });
    say.append(tag('h3', { textContent: title }), tag('p', { textContent: text }), tag('small', { textContent: from })); b.setAttribute('aria-controls', say.id); f.append(img, b, say);
    b.onclick = () => show(i); f.onpointerenter = e => { if (e.pointerType === 'mouse') show(i); }; f.onclick = () => show(i); return f;
  });
  const show = n => frames.forEach((f, i) => { f.classList.toggle('open', i === n); f.children[1].setAttribute('aria-expanded', i === n); });
  $('#hung').replaceChildren(...frames); show(0);
  $('#cheat').addEventListener('toggle', () => WORKS.forEach(([name], i) => Plates.get(name).then(p => { frames[i].firstChild.src = p.src; frames[i].classList.add('hung'); }, () => {})), { once: true });
}
$('#keys').textContent = touch ? 'Use the arrows on screen, or drag to look around.' : 'Arrow keys or WASD to walk and turn, drag to look around, Esc to leave.';

// Carve a 9 by 9 maze from a fixed seed, then open some dead ends so nobody gets cornered.
const N = 19, U = 3, wall = new Uint8Array(N * N).fill(1), at = (x, y) => y * N + x; let seed = 77;
const rnd = () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296; };
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const mix = a => { for (let i = a.length; i > 1;) { const j = Math.floor(rnd() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
{ const st = [[1, 1]]; wall[at(1, 1)] = 0; while (st.length) { const [x, y] = st.at(-1), d = mix([...DIRS]).find(([a, b]) => { const X = x + 2 * a, Y = y + 2 * b; return X > 0 && Y > 0 && X < N && Y < N && wall[at(X, Y)]; }); if (!d) { st.pop(); continue; } wall[at(x + d[0], y + d[1])] = 0; wall[at(x + 2 * d[0], y + 2 * d[1])] = 0; st.push([x + 2 * d[0], y + 2 * d[1]]); } }
const open = (x, y) => DIRS.filter(([a, b]) => !wall[at(x + a, y + b)]);
const flood = (x, y) => { const d = new Int16Array(N * N).fill(-1), q = [[x, y]]; d[at(x, y)] = 0; for (const [a, b] of q) for (const [i, j] of DIRS) { const k = at(a + i, b + j); if (!wall[k] && d[k] < 0) { d[k] = d[at(a, b)] + 1; q.push([a + i, b + j]); } } return d; };
const START = [1, 1], far = flood(...START), ends = [];
for (let y = 1; y < N; y += 2) for (let x = 1; x < N; x += 2) if ((x > 1 || y > 1) && open(x, y).length === 1) ends.push([x, y]);
ends.sort((a, b) => far[at(...a)] - far[at(...b)]);
// Eight dead ends spread from near to far; the rest get a second way out.
const nooks = WORKS.map((_, i) => ends[Math.round(i * (ends.length - 1) / (WORKS.length - 1))]);
for (const [x, y] of ends) if (!nooks.some(n => n[0] === x && n[1] === y)) { const d = mix([...DIRS]).find(([a, b]) => wall[at(x + a, y + b)] && x + 2 * a > 0 && y + 2 * b > 0 && x + 2 * a < N && y + 2 * b < N && !nooks.some(n => n[0] === x + 2 * a && n[1] === y + 2 * b)); if (d) wall[at(x + d[0], y + d[1])] = 0; }

let T, scene, cam, ren, torch, frames = [], beast, thread, on = false, raf = 0, then = 0, keys = {}, me, trail = [], seenCells = new Set(), found = new Set(), hunter, out = false, dying = 0, clock = 0, ratio = 1;

// Photographed stone: one image for colour, one for relief
const mat = async (name, rx, ry, depth) => {
  const [map, normalMap] = (await Promise.all([Plates.get(name), Plates.get(name + '-relief')])).map((img, i) => { const t = new T.Texture(img); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (!i) t.encoding = T.sRGBEncoding; t.needsUpdate = true; return t; });
  return new T.MeshStandardMaterial({ map, normalMap, normalScale: new T.Vector2(depth, depth), roughness: .88, metalness: .04 });
};

const build = async () => {
  T = window.THREE; const [walls, ground] = await Promise.all([mat('wall', 1, 1.4, 1.5), mat('floor', N * 1.2, N * 1.2, 1.3)]); ren = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); ratio = Math.min(1.5, devicePixelRatio || 1); ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.outputEncoding = T.sRGBEncoding;
  scene = new T.Scene(); scene.background = new T.Color('#050508'); scene.fog = new T.FogExp2('#050508', .13); cam = new T.PerspectiveCamera(68, 1, .05, 400); cam.rotation.order = 'YXZ'; scene.add(cam);
  let count = 0; for (const w of wall) count += w; const H = 4.4, blocks = new T.InstancedMesh(new T.BoxGeometry(U, H, U), walls, count), M = new T.Matrix4(); let i = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (wall[at(x, y)]) blocks.setMatrixAt(i++, M.setPosition(x * U, H / 2, y * U)); scene.add(blocks);
  const floor = new T.Mesh(new T.PlaneGeometry(N * U, N * U), ground); floor.rotation.x = -Math.PI / 2; floor.position.set((N - 1) * U / 2, 0, (N - 1) * U / 2); scene.add(floor);
  scene.add(new T.HemisphereLight('#53607e', '#0c0a0a', .3)); torch = new T.PointLight('#ff9a50', 1.7, 13, 2); cam.add(torch); torch.position.set(.45, -.35, -.55);
  // The labyrinth has no roof: these are the same stars as the map above.
  const P = []; for (const [ra, dec, mag] of STARS) { const a = ra * Math.PI / 180, d = dec * Math.PI / 180 + 1; if (mag < 4.6) P.push(300 * Math.cos(d) * Math.cos(a), Math.abs(300 * Math.sin(d)), 300 * Math.cos(d) * Math.sin(a)); }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); scene.add(new T.Points(pg, new T.PointsMaterial({ color: '#cfd4e6', size: 1.7, fog: false, sizeAttenuation: false })));
  // Engravings, each on the end wall of its nook
  WORKS.forEach(([name], k) => {
    const [x, y] = nooks[k], [dx, dy] = open(x, y)[0], g = new T.Group(); g.position.set((x - dx * .5) * U + dx * .06, 1.95, (y - dy * .5) * U + dy * .06); g.rotation.y = Math.atan2(dx, dy); scene.add(g);
    const f = { g, cell: [x, y], dir: [dx, dy], name, lit: 0 }; frames[k] = f;
    Plates.get(name).then(img => {
      const r = img.width / img.height, h = r > 1 ? 2.3 / r : 2.5, w = h * r, c = document.createElement('canvas'); c.width = Math.min(1024, img.width); c.height = c.width / r; const q = c.getContext('2d'); q.drawImage(img, 0, 0, c.width, c.height); q.globalCompositeOperation = 'multiply'; q.fillStyle = '#d8c6a4'; q.fillRect(0, 0, c.width, c.height);
      const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; f.mat = new T.MeshStandardMaterial({ map: t, emissive: '#ffcf8f', emissiveMap: t, emissiveIntensity: .05, roughness: .85 }); g.add(new T.Mesh(new T.PlaneGeometry(w, h), f.mat));
      const wood = new T.MeshStandardMaterial({ color: '#1a100a', roughness: .42, metalness: .5 }); for (const [a, b, X, Y] of [[w + .28, .14, 0, h / 2 + .07], [w + .28, .14, 0, -h / 2 - .07], [.14, h, w / 2 + .07, 0], [.14, h, -w / 2 - .07, 0]]) { const s = new T.Mesh(new T.BoxGeometry(a, b, .14), wood); s.position.set(X, Y, .02); g.add(s); }
    }, () => {});
  });
  thread = new T.InstancedMesh(new T.BoxGeometry(1, .025, .05), new T.MeshBasicMaterial({ color: '#a3131f', fog: true }), 400); thread.count = 0; thread.frustumCulled = false; scene.add(thread);
  // The Minotaur is mostly absence: a shape that eats the light, and two eyes.
  const sm = document.createElement('canvas'); sm.width = 256; sm.height = 384; { const g = sm.getContext('2d'); g.filter = 'blur(15px)'; g.fillStyle = '#020102'; g.beginPath(); g.ellipse(128, 270, 88, 130, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(128, 165, 104, 50, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(128, 112, 36, 52, 0, 0, 7); g.fill(); g.strokeStyle = '#020102'; g.lineCap = 'round'; for (const s of [-1, 1]) { g.lineWidth = 17; g.beginPath(); g.moveTo(128 + s * 24, 84); g.quadraticCurveTo(128 + s * 88, 86, 128 + s * 82, 44); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(128 + s * 82, 46); g.quadraticCurveTo(128 + s * 78, 26, 128 + s * 62, 14); g.stroke(); } }
  const ey = document.createElement('canvas'); ey.width = 256; ey.height = 384; { const g = ey.getContext('2d'); for (const s of [-1, 1]) { const r = g.createRadialGradient(128 + s * 15, 106, 0, 128 + s * 15, 106, 13); r.addColorStop(0, '#ffd9a0'); r.addColorStop(.25, '#ff3a1a'); r.addColorStop(1, 'rgba(120,0,0,0)'); g.fillStyle = r; g.fillRect(90, 80, 80, 60); } }
  beast = new T.Group(); for (const [c, fog] of [[sm, false], [ey, false]]) { const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, fog })); s.scale.set(2.7, 4.05, 1); s.position.y = 1.95; beast.add(s); } scene.add(beast);
  new ResizeObserver(size).observe(pit); size();
};
const size = () => { if (!ren) return; const w = pit.clientWidth, h = pit.clientHeight; ren.setPixelRatio(ratio); ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 82 : 68; cam.updateProjectionMatrix(); };
const cell = v => Math.round(v / U);
const home = () => { const d = open(...START)[0]; me = { x: START[0] * U, y: START[1] * U, a: Math.atan2(-d[0], -d[1]), p: 0, v: 0 }; trail = [[...START]]; string(); const b = ends.at(-1); hunter = { x: b[0] * U, y: b[1] * U, to: null, wake: 9 }; };
// The thread is wound back in when you retrace your steps, so it is always a way out.
const string = () => { const M = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0); let n = 0; for (let i = 1; i < trail.length; i++) { const [a, b] = [trail[i - 1], trail[i]]; q.setFromAxisAngle(up, a[0] === b[0] ? Math.PI / 2 : 0); thread.setMatrixAt(n++, M.compose(new T.Vector3((a[0] + b[0]) / 2 * U, .02, (a[1] + b[1]) / 2 * U), q, new T.Vector3(U + .05, 1, 1))); } thread.count = n; thread.instanceMatrix.needsUpdate = true; };
const free = (x, y) => { for (const [a, b] of [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]]) if (wall[at(cell(x + a), cell(y + b))]) return false; return true; };
const step = () => {
  const c = [cell(me.x), cell(me.y)], l = trail.at(-1); if (c[0] === l[0] && c[1] === l[1]) return; const i = trail.findIndex(t => t[0] === c[0] && t[1] === c[1]);
  if (i >= 0) trail.length = i + 1; else if (Math.abs(c[0] - l[0]) + Math.abs(c[1] - l[1]) === 1) trail.push(c); else return; seenCells.add(at(...c)); string();
  if (found.size === WORKS.length && c[0] === START[0] && c[1] === START[1]) { out = true; Seals.win('maze'); Keep.drop('maze'); $('#card').className = 'show'; $('#card').replaceChildren(Object.assign(document.createElement('b'), { textContent: 'You found your way out' }), Object.assign(document.createElement('span'), { textContent: 'Eight pictures, one thread, no Minotaur. Theseus had help and still forgot to say thank you. So: thank you for playing.' })); tell(); }
};
const tell = () => { $('#count').textContent = out ? 'Out of the labyrinth' : found.size === WORKS.length ? 'All eight found. Follow the thread back.' : `${found.size} of ${WORKS.length} found`; };
const map = () => {
  const k = 176 / N; chart.clearRect(0, 0, 176, 176); chart.fillStyle = '#0a090cd0'; chart.fillRect(0, 0, 176, 176); chart.fillStyle = '#857a63';
  for (const c of seenCells) chart.fillRect(c % N * k, Math.floor(c / N) * k, k + .5, k + .5); chart.strokeStyle = '#a3131f'; chart.lineWidth = 2; chart.beginPath(); trail.forEach(([x, y], i) => chart[i ? 'lineTo' : 'moveTo']((x + .5) * k, (y + .5) * k)); chart.stroke();
  chart.fillStyle = '#e9b765'; for (const i of found) { const [x, y] = nooks[i]; chart.beginPath(); chart.arc((x + .5) * k, (y + .5) * k, 4, 0, 7); chart.fill(); }
  chart.save(); chart.translate((me.x / U + .5) * k, (me.y / U + .5) * k); chart.rotate(-me.a); chart.fillStyle = '#f5e8cc'; chart.beginPath(); chart.moveTo(0, -7); chart.lineTo(5, 5); chart.lineTo(-5, 5); chart.fill(); chart.restore();
};
const hunt = dt => {
  const h = hunter, d = Math.hypot(h.x - me.x, h.y - me.y); if (!found.size || out) { beast.visible = false; return 99; } beast.visible = true; h.wake -= dt;
  const goal = flood(cell(me.x), cell(me.y)), c = [cell(h.x), cell(h.y)], steps = goal[at(...c)], angry = steps < 9 && h.wake < 0;
  if (!h.to || Math.hypot(h.to[0] * U - h.x, h.to[1] * U - h.y) < .08) { const o = open(...c).map(([a, b]) => [c[0] + a, c[1] + b]); h.to = angry ? o.sort((a, b) => goal[at(...a)] - goal[at(...b)])[0] : (o.filter(p => !h.from || p[0] !== h.from[0] || p[1] !== h.from[1])[Math.floor(Math.random() * Math.max(1, o.length - 1))] || o[0]); h.from = c; }
  const vx = h.to[0] * U - h.x, vy = h.to[1] * U - h.y, l = Math.hypot(vx, vy) || 1, s = Math.min(l, (angry ? 2.45 : 1.7) * dt); h.x += vx / l * s; h.y += vy / l * s; beast.position.set(h.x, Math.sin(clock * 5) * .04, h.y);
  if (d < 1.25 && !dying) { dying = 2.6; $('#dead').textContent = 'YOU DIED'; $('#dead').className = 'show'; }
  return d;
};
const look = dt => {
  let near = null; frames.forEach((f, i) => { const dx = f.g.position.x - me.x, dy = f.g.position.z - me.y, d = Math.hypot(dx, dy), face = (-Math.sin(me.a) * dx - Math.cos(me.a) * dy) / (d || 1), here = cell(me.x) === f.cell[0] && cell(me.y) === f.cell[1] || d < 4.4 && (cell(me.x) === f.cell[0] || cell(me.y) === f.cell[1]); if (here && face > .7) near = i; if (f.mat) { const want = near === i ? .5 : found.has(i) ? .2 : .05; f.mat.emissiveIntensity += (want - f.mat.emissiveIntensity) * Math.min(1, dt * 2.5); } });
  if (out) return; const c = $('#card'); if (near === null) { c.className = ''; look.last = null; return; } if (look.last === near) return; look.last = near;
  if (!found.has(near)) { found.add(near); Keep.set('maze', [...found]); Seals.look(); tell(); }
  const [, t, b, src] = WORKS[near]; c.replaceChildren(...[['b', t], ['span', b], ['small', src]].map(([k, x]) => Object.assign(document.createElement(k), { textContent: x }))); c.className = 'show';
};
const frame = now => {
  raf = 0; if (!on) return; const dt = Math.min(.05, (now - then) / 1000); then = now; clock += dt;
  if (dying) { dying -= dt; if (dying <= 0) { dying = 0; $('#dead').className = ''; $('#dead').textContent = ''; home(); tell(); } }
  else {
    const f = (keys.f ? 1 : 0) - (keys.b ? 1 : 0), r = (keys.l ? 1 : 0) - (keys.r ? 1 : 0); me.a += r * 2.1 * dt; me.v += (f * (keys.b ? 2 : 3.5) - me.v) * Math.min(1, dt * 9);
    const dx = -Math.sin(me.a) * me.v * dt, dy = -Math.cos(me.a) * me.v * dt; if (free(me.x + dx, me.y)) me.x += dx; if (free(me.x, me.y + dy)) me.y += dy; step();
  }
  const d = hunt(dt), bob = still ? 0 : Math.sin(clock * 9) * .035 * Math.min(1, Math.abs(me.v) / 3), fear = Math.max(0, 1 - d / 12);
  cam.position.set(me.x, 1.7 + bob, me.y); cam.rotation.set(me.p, me.a, 0); torch.intensity = (1.7 - fear * .9 + (still ? 0 : Pulse.high() * .9)) * (1 + (still ? 0 : .1 * Math.sin(clock * 11) * Math.sin(clock * 6.3) + fear * .35 * Math.sin(clock * 31)));
  look(dt); map(); ren.render(scene, cam); raf = requestAnimationFrame(frame);
};
const go = () => { if (!on || raf) return; then = performance.now(); raf = requestAnimationFrame(frame); };
const enter = async () => {
  const b = $('#descend'); b.disabled = true; b.textContent = 'Lighting the torch…';
  try {
    if (!window.THREE) await new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: 'vendor/three.min.js', onload: ok, onerror: no })));
    if (!ren) { await build(); const was = Keep.get('maze', []); if (Array.isArray(was)) was.slice(0, WORKS.length - 1).forEach(i => WORKS[i] && found.add(i)); home(); }
  } catch { b.textContent = 'The torch won’t light here'; $('#keys').textContent = 'This browser can’t draw the labyrinth, but all eight are described below.'; $('#cheat').open = true; ren = null; b.disabled = false; return; }
  if (out) { out = false; found.clear(); seenCells.clear(); $('#card').className = ''; home(); }
  pit.classList.add('in'); $('#leave').hidden = false; b.disabled = false; b.textContent = 'Go back in'; tell(); on = true; cv.focus({ preventScroll: true }); pit.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); go();
};
const leave = () => { on = false; keys = {}; pit.classList.remove('in'); $('#leave').hidden = true; $('#descend').focus({ preventScroll: true }); };
$('#descend').onclick = enter; $('#leave').onclick = leave;
const KEY = { ArrowUp: 'f', KeyW: 'f', KeyZ: 'f', ArrowDown: 'b', KeyS: 'b', ArrowLeft: 'l', KeyA: 'l', KeyQ: 'l', ArrowRight: 'r', KeyD: 'r' };
cv.addEventListener('keydown', e => { if (!on) return; if (e.code === 'Escape') return leave(); const k = KEY[e.code]; if (k && !e.ctrlKey && !e.metaKey) { keys[k] = true; e.preventDefault(); } });
addEventListener('keyup', e => { const k = KEY[e.code]; if (k) keys[k] = false; }); cv.addEventListener('blur', () => { if (!touch) keys = {}; });
document.querySelectorAll('#pad button').forEach(b => { b.onpointerdown = e => { e.preventDefault(); keys[b.dataset.m] = true; try { b.setPointerCapture(e.pointerId); } catch {} }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => keys[b.dataset.m] = false; b.oncontextmenu = e => e.preventDefault(); });
let drag = null;
cv.addEventListener('pointerdown', e => { if (!on) return; drag = [e.clientX, e.clientY]; cv.focus({ preventScroll: true }); try { cv.setPointerCapture(e.pointerId); } catch {} });
cv.addEventListener('pointermove', e => { if (!drag || !me) return; me.a += (e.clientX - drag[0]) * .0052; me.p = Math.max(-.7, Math.min(.9, me.p + (e.clientY - drag[1]) * .004)); drag = [e.clientX, e.clientY]; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => drag = null);
// Stop drawing when nobody is looking
new IntersectionObserver(([e]) => { if (!ren || !pit.classList.contains('in')) return; on = e.isIntersecting; keys = {}; go(); }).observe(pit);
document.addEventListener('visibilitychange', () => { if (!ren || !pit.classList.contains('in')) return; on = !document.hidden; keys = {}; go(); });
}
