// The labyrinth: nine pictures, a red thread, three embers that know the way, three candles of life,
// something with horns that fears the light, a brass lock that opens to one word, and a room that is on no map.
// The walls are built in maze-stone.js, the nine codes are in maze-codes.js, and the names in maze-names.js.
{
const $ = q => document.querySelector(q), pit = $('#pit'), cv = $('#maze3d'), chart = $('#chart').getContext('2d'), touch = matchMedia('(hover:none)').matches, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const WORKS = [
  ['lucifer', 'Games that fight back', 'Elden Ring, Bloodborne, Skyrim, The Darkness II, and Valorant or League of Legends when there’s company. Fail, work out why, change one thing, go again. It works on bugs too.', 'Lucifer, from Dante’s Inferno'],
  ['quixote', 'Books', 'Dan Brown first, for the puzzles. Then Bernard Werber, La formule de Dieu, Camus and Sherlock Holmes. Don Quixote read so much that it all came to life around him. I understand.', 'Don Quixote in his library'],
  ['titans', 'Mythology', 'The Greeks first: proud, unfair and very human. Then the Norse, where Odin worried each day that his raven Memory wouldn’t come home. Anyone who keeps backups knows the feeling.', 'The Titans, from Dante’s Inferno'],
  ['poets', 'Philosophy', 'Why we think what we think, and who thought it first. This is where Dante put the great minds who were born too early for heaven. It looks like good company.', 'Limbo, from Dante’s Inferno'],
  ['ruins', 'History', 'Every empire was sure it would last. Here a traveller from the far future sits down to sketch the ruins of London. It’s also the best argument I know for writing documentation.', 'The New Zealander, from London: A Pilgrimage'],
  ['raven', 'Psychology', 'Why people do what they do, and why they’re sure it was for another reason. Poe’s narrator keeps asking a bird questions when he already knows the answer. We’ve all been there.', 'From Poe’s The Raven'],
  ['hoard', 'Making things', 'Pushing a weight uphill, again and again. Camus said we should imagine Sisyphus happy. If he was building something, I can.', 'The hoarders, from Dante’s Inferno'],
  ['albatross', 'Travel', 'Anywhere and everywhere, and some sport to earn the view. I’m no help at choosing a destination. Preferably one with less ice than this.', 'The Rime of the Ancient Mariner'],
  ['leonardo', 'Leonardo da Vinci', 'Painter, engineer, anatomist, and famous for not finishing things. He never picked one subject, and nobody asked him to. And yes, he leads straight back to Dan Brown.', 'Thought to be a self-portrait, about 1512']
];
// What the ember says when it sets off towards each of them, and the letter each one hides
const LEADS = ['something that fights back', 'the smell of old books', 'giants in chains', 'people who think too much', 'a city that thought it would last', 'the sound of black wings', 'those who push uphill', 'ice, and open sea', 'an old master'];
const LIVES = 3, EMBERS = 3, COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
// Every day has its own name, and hides its letters behind other pictures. A walk that has begun keeps its name until it ends.
let day, NAME, WORD, LETTERS; const dawn = d => { day = d; NAME = Daily.pick(NAMES, d); WORD = NAME[0]; LETTERS = Daily.dice('letters', d).mix([...WORD]).join(''); stone?.write(NAME[1]); };
// The same nine, for anyone who would rather not be hunted: a row of engravings that open one at a time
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
$('#keys').textContent = touch ? 'Use the arrows to walk. An ember shows the way, the torch drives him back.' : 'Arrow keys or WASD to walk, drag to look. Enter opens a code, E calls an ember, Space raises the torch, Esc leaves.';

// Carve a 7 by 7 maze from a fixed seed, chosen so that no two pictures are far apart, then open some dead ends so nobody gets cornered.
const SIDE = 15, N = 18, U = 3, wall = new Uint8Array(N * N).fill(1), at = (x, y) => y * N + x; let seed = 2386;
const rnd = () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296; };
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const mix = a => { for (let i = a.length; i > 1;) { const j = Math.floor(rnd() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
{ const st = [[1, 1]]; wall[at(1, 1)] = 0; while (st.length) { const [x, y] = st.at(-1), d = mix([...DIRS]).find(([a, b]) => { const X = x + 2 * a, Y = y + 2 * b; return X > 0 && Y > 0 && X < SIDE && Y < SIDE && wall[at(X, Y)]; }); if (!d) { st.pop(); continue; } wall[at(x + d[0], y + d[1])] = 0; wall[at(x + 2 * d[0], y + 2 * d[1])] = 0; st.push([x + 2 * d[0], y + 2 * d[1]]); } }
const open = (x, y) => DIRS.filter(([a, b]) => !wall[at(x + a, y + b)]);
const flood = (x, y) => { const d = new Int16Array(N * N).fill(-1), q = [[x, y]]; d[at(x, y)] = 0; for (const [a, b] of q) for (const [i, j] of DIRS) { const k = at(a + i, b + j); if (!wall[k] && d[k] < 0) { d[k] = d[at(a, b)] + 1; q.push([a + i, b + j]); } } return d; };
const START = [1, 1], far = flood(...START), ends = [];
for (let y = 1; y < SIDE; y += 2) for (let x = 1; x < SIDE; x += 2) if ((x > 1 || y > 1) && open(x, y).length === 1) ends.push([x, y]);
ends.sort((a, b) => far[at(...a)] - far[at(...b)]);
// Nine dead ends spread from near to far; the rest get a second way out.
const nooks = WORKS.map((_, i) => ends[Math.round(i * (ends.length - 1) / (WORKS.length - 1))]);
for (const [x, y] of ends) if (!nooks.some(n => n[0] === x && n[1] === y)) { const d = mix([...DIRS]).find(([a, b]) => wall[at(x + a, y + b)] && x + 2 * a > 0 && y + 2 * b > 0 && x + 2 * a < SIDE && y + 2 * b < SIDE && !nooks.some(n => n[0] === x + 2 * a && n[1] === y + 2 * b)); if (d) wall[at(x + d[0], y + d[1])] = 0; }

// Four more ways through, so that there is always another way round him, and two corners where moly grows
for (let n = 0, all = mix([...Array((SIDE >> 1) ** 2)].map((_, i) => [i % (SIDE >> 1) * 2 + 1, Math.floor(i / (SIDE >> 1)) * 2 + 1])); n < 4 && all.length;) {
  const [x, y] = all.shift(), no = (X, Y) => nooks.some(n => n[0] === X && n[1] === Y); if (no(x, y)) continue; const f = flood(x, y);
  const d = mix([...DIRS]).find(([a, b]) => { const X = x + 2 * a, Y = y + 2 * b; return X > 0 && Y > 0 && X < SIDE && Y < SIDE && wall[at(x + a, y + b)] && !no(X, Y) && f[at(X, Y)] >= 8; }); if (d) { wall[at(x + d[0], y + d[1])] = 0; n++; }
}
const HERBS = (() => {
  const g = flood(...START), cells = []; for (let y = 1; y < SIDE; y += 2) for (let x = 1; x < SIDE; x += 2) if ((x > 1 || y > 1) && !nooks.some(n => n[0] === x && n[1] === y)) cells.push([x, y]);
  const a = cells.filter(c => g[at(...c)] >= 10).sort((p, q) => g[at(...p)] - g[at(...q)])[0], f = flood(...a); return [a, cells.sort((p, q) => f[at(...q)] - f[at(...p)])[0]];
})();

// The secret room lies outside the east wall, behind stones that look like all the others. The key hangs somewhere else every day.
const DOOR = (() => { const g = flood(...START), c = []; for (let y = 3; y < SIDE - 2; y += 2) if (![...nooks, ...HERBS].some(n => n[0] === SIDE - 2 && n[1] === y)) c.push([SIDE - 2, y]); return c.sort((a, b) => (wall[at(a[0] - 1, a[1])] - wall[at(b[0] - 1, b[1])]) || g[at(...b)] - g[at(...a)])[0]; })();
const HOOKS = (() => { const g = flood(...START), f = flood(...DOOR), c = []; for (let y = 1; y < SIDE; y += 2) for (let x = 1; x < SIDE; x += 2) if (g[at(x, y)] >= 6 && f[at(x, y)] >= 10 && ![...nooks, ...HERBS].some(n => n[0] === x && n[1] === y)) c.push([x, y]); return c; })();
for (const x of [SIDE, SIDE + 1]) for (const y of [-1, 0, 1]) wall[at(x, DOOR[1] + y)] = 0;

let lives = LIVES, embers = EMBERS, picked = [false, false], herbs = [], spent = 0, lost = 0, played = 0, nudge = 32, locked = false, lock, slots = [], flight = 0, sky, haze, tone, stone, route = 0, busy = null, hints = 0, heard = new Set(), key = null, held = false, opened = false, secret = false, moving = 0, plate = null, by = null, mend = null, motes = [];
let T, scene, cam, ren, torch, frames = [], beast, thread, on = false, raf = 0, then = 0, keys = {}, me, trail = [], seenCells = new Set(), found = new Set(), hunter, ember, glint, sparks = [], since = 0, led = false, aim = -1, shine = 0, flare = 0, rest = 0, last = -1, woken = false, hush = 0, out = false, dying = 0, clock = 0, ratio = 1;

// Photographed stone: one image for colour, one for relief
const mat = async (name, rx, ry, depth) => {
  const [map, normalMap] = (await Promise.all([Plates.get(name), Plates.get(name + '-relief')])).map((img, i) => { const t = new T.Texture(img); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (!i) t.encoding = T.sRGBEncoding; t.needsUpdate = true; return t; });
  return new T.MeshStandardMaterial({ map, normalMap, normalScale: new T.Vector2(depth, depth), roughness: .88, metalness: .04 });
};

// A picture in its frame, darkened to the colour of old paper
const hang = (g, img, big, faint) => {
  const r = img.width / img.height, h = (r > 1 ? 2.3 / r : 2.5) * big, w = h * r, c = document.createElement('canvas'); c.width = Math.min(1024, img.width); c.height = c.width / r; const q = c.getContext('2d'); if (faint) q.filter = 'contrast(1.75) brightness(.72)'; q.drawImage(img, 0, 0, c.width, c.height); q.filter = 'none'; q.globalCompositeOperation = 'multiply'; q.fillStyle = '#d8c6a4'; q.fillRect(0, 0, c.width, c.height);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const m = new T.MeshStandardMaterial({ map: t, emissive: '#ffcf8f', emissiveMap: t, emissiveIntensity: .05, roughness: .85, fog: false }); g.add(new T.Mesh(new T.PlaneGeometry(w, h), m));
  const wood = new T.MeshStandardMaterial({ color: '#1a100a', roughness: .42, metalness: .5 }); for (const [a, b, X, Y] of [[w + .28, .14, 0, h / 2 + .07], [w + .28, .14, 0, -h / 2 - .07], [.14, h, w / 2 + .07, 0], [.14, h, -w / 2 - .07, 0]]) { const s = new T.Mesh(new T.BoxGeometry(a, b, .14), wood); s.position.set(X, Y, .02); g.add(s); } return m;
};
const build = async () => {
  T = window.THREE; const [walls, ground] = await Promise.all([mat('wall', 1, 1, 1.1), mat('floor', SIDE * 1.2, SIDE * 1.2, 1.3)]); ren = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); ratio = Math.min(1.5, devicePixelRatio || 1); ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.shadowMap.autoUpdate = false;
  scene = new T.Scene(); scene.background = new T.Color('#050508'); scene.fog = new T.FogExp2('#050508', .13); cam = new T.PerspectiveCamera(68, 1, .05, 400); cam.rotation.order = 'YXZ'; scene.add(cam);
  const floor = new T.Mesh(new T.PlaneGeometry(SIDE * U, SIDE * U), ground); floor.rotation.x = -Math.PI / 2; floor.position.set((SIDE - 1) * U / 2, 0, (SIDE - 1) * U / 2); floor.receiveShadow = true; scene.add(floor);
  { const g = new T.PlaneGeometry(3 * U, 5 * U), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3 / SIDE, uv.getY(i) * 5 / SIDE); const more = new T.Mesh(g, ground); more.rotation.x = -Math.PI / 2; more.position.set((SIDE + 1) * U, 0, DOOR[1] * U); more.receiveShadow = true; scene.add(more); }
  sky = new T.HemisphereLight('#53607e', '#0c0a0a', .3); scene.add(sky); torch = new T.PointLight('#ff9a50', 1.7, 13, 2); cam.add(torch); torch.position.set(.45, -.35, -.55);
  // The labyrinth has no roof: these are the same stars as the map above.
  const P = []; for (const [ra, dec, mag] of STARS) { const a = ra * Math.PI / 180, d = dec * Math.PI / 180 + 1; if (mag < 4.6) P.push(300 * Math.cos(d) * Math.cos(a), Math.abs(300 * Math.sin(d)), 300 * Math.cos(d) * Math.sin(a)); }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); scene.add(new T.Points(pg, new T.PointsMaterial({ color: '#cfd4e6', size: 1.7, fog: false, sizeAttenuation: false })));
  // Engravings, each on the end wall of its nook
  const soft = document.createElement('canvas'); soft.width = soft.height = 128; { const g = soft.getContext('2d'), c = g.createRadialGradient(64, 64, 0, 64, 64, 64); c.addColorStop(0, '#fff'); c.addColorStop(.18, '#ffffff8c'); c.addColorStop(.5, '#ffffff26'); c.addColorStop(1, '#fff0'); g.fillStyle = c; g.fillRect(0, 0, 128, 128); }
  haze = new T.CanvasTexture(soft); stone = await Masonry.build(T, scene, haze, { N, SIDE, U, H: 4.4, wall, at, nooks, herbs: HERBS, door: DOOR, clues: NAME[1], start: START, walls, light: touch || innerWidth < 821, still }); ren.shadowMap.needsUpdate = true; const lit = (color, opacity) => ({ map: haze, color: new T.Color(color).convertSRGBToLinear(), toneMapped: false, opacity, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false });
  WORKS.forEach(([name], k) => {
    const [x, y] = nooks[k], [dx, dy] = open(x, y)[0], g = new T.Group(); g.position.set((x - dx * .5) * U + dx * .1, 1.95, (y - dy * .5) * U + dy * .1); g.rotation.y = Math.atan2(dx, dy); scene.add(g);
    const f = { g, cell: [x, y], dir: [dx, dy], name, lit: 0 }; frames[k] = f;
    // A picture nobody has found yet glows, and its light spills along the floor and round the corner
    f.halo = new T.Sprite(new T.SpriteMaterial(lit('#ff9a3c', .4))); f.halo.scale.set(5.6, 5.6, 1); f.halo.position.z = .7; g.add(f.halo);
    f.pool = new T.Mesh(new T.PlaneGeometry(10, 10), new T.MeshBasicMaterial(lit('#ff8a2e', .5))); f.pool.rotation.x = -Math.PI / 2; f.pool.position.set(x * U + dx, .03, y * U + dy); scene.add(f.pool);
    Plates.get(name).then(img => { f.mat = hang(g, img, 1); }, () => {});
  });
  // Leonardo's wings, for the room behind the wall
  plate = new T.Group(); plate.position.set((SIDE + 1.5) * U - .38, 2.05, DOOR[1] * U); plate.rotation.y = -Math.PI / 2; scene.add(plate); Plates.get('flight').then(img => { plate.mat = hang(plate, img, 1.35, true); plate.mat.color.set('#8d806d'); }, () => {});
  thread = new T.InstancedMesh(new T.BoxGeometry(1, .025, .05), new T.MeshBasicMaterial({ color: '#a3131f', fog: true }), 600); thread.count = 0; thread.frustumCulled = false; scene.add(thread);
  // The ember: a spark with its own light, and the sparks it leaves behind
  ember = new T.Group(); const core = new T.Sprite(new T.SpriteMaterial(lit('#ffb04a', 1))); core.scale.set(1.5, 1.5, 1); glint = new T.PointLight('#ffb765', 0, 8, 2); ember.add(core, glint); ember.core = core; scene.add(ember);
  for (let i = 0; i < 14; i++) { const p = new T.Sprite(new T.SpriteMaterial(lit('#ff8a30', 0))); p.life = -i * .09; scene.add(p); sparks.push(p); }
  // Moly, the herb that Hermes gave Odysseus: a plate of 1809, standing in a corner with a little light of its own
  HERBS.forEach(([x, y], i) => { const g = new T.Group(), shut = DIRS.filter(([a, b]) => wall[at(x + a, y + b)]).slice(0, 2), h = { g, cell: [x, y], seen: false, away: 0 }; g.position.set(x * U + shut.reduce((n, d) => n + d[0], 0) * .75, 0, y * U + shut.reduce((n, d) => n + d[1], 0) * .75);
    const glow = new T.Sprite(new T.SpriteMaterial(lit('#c2c4da', .62))); glow.scale.set(2.7, 2.7, 1); glow.position.y = .75; g.add(glow); h.glow = glow; g.visible = !picked[i]; scene.add(g); herbs[i] = h;
    Plates.get('moly').then(img => { const t = new T.Texture(img); t.encoding = T.sRGBEncoding; t.needsUpdate = true; const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, color: '#cfc8ba', fog: false, toneMapped: false })); s.scale.set(.72, 1.255, 1); s.position.y = .64; s.renderOrder = 2; g.add(s); h.leaf = s; }, () => {}); });
  // What it turns into: motes of light that fly to the candles
  for (let i = 0; i < 44; i++) { const p = new T.Sprite(new T.SpriteMaterial({ ...lit('#fff', 0), depthTest: false })); p.visible = false; p.renderOrder = 5; p.rnd = [Math.random(), Math.random(), Math.random(), Math.random()]; scene.add(p); motes.push(p); }
  forge(); smith(lit);
  // The Minotaur is mostly absence: a shape that eats the light, and two eyes.
  const sm = document.createElement('canvas'); sm.width = 256; sm.height = 384; { const g = sm.getContext('2d'); g.filter = 'blur(15px)'; g.fillStyle = '#020102'; g.beginPath(); g.ellipse(128, 270, 88, 130, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(128, 165, 104, 50, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(128, 112, 36, 52, 0, 0, 7); g.fill(); g.strokeStyle = '#020102'; g.lineCap = 'round'; for (const s of [-1, 1]) { g.lineWidth = 17; g.beginPath(); g.moveTo(128 + s * 24, 84); g.quadraticCurveTo(128 + s * 88, 86, 128 + s * 82, 44); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(128 + s * 82, 46); g.quadraticCurveTo(128 + s * 78, 26, 128 + s * 62, 14); g.stroke(); } }
  const ey = document.createElement('canvas'); ey.width = 256; ey.height = 384; { const g = ey.getContext('2d'); for (const s of [-1, 1]) { const r = g.createRadialGradient(128 + s * 15, 106, 0, 128 + s * 15, 106, 13); r.addColorStop(0, '#ffd9a0'); r.addColorStop(.25, '#ff3a1a'); r.addColorStop(1, 'rgba(120,0,0,0)'); g.fillStyle = r; g.fillRect(90, 80, 80, 60); } }
  beast = new T.Group(); for (const [c, fog] of [[sm, false], [ey, false]]) { const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, fog })); s.scale.set(2.7, 4.05, 1); s.position.y = 1.95; beast.add(s); } scene.add(beast);
  new ResizeObserver(size).observe(pit); size();
};
const size = () => { if (!ren) return; const w = pit.clientWidth, h = pit.clientHeight; ren.setPixelRatio(ratio); ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 82 : 68; cam.updateProjectionMatrix(); };
const cell = v => Math.round(v / U);
// An old iron key on a nail, and its likeness for the corner of the screen
const smith = lit => {
  const iron = new T.MeshStandardMaterial({ color: '#332c25', roughness: .42, metalness: .6, emissive: '#070605', fog: false }), k = new T.Group(), add = (g, x, y, z = 0, rx = 0) => { const m = new T.Mesh(g, iron); m.position.set(x, y, z); m.rotation.x = rx; k.add(m); };
  for (const [x, y] of [[0, .115], [-.075, 0], [.075, 0]]) add(new T.TorusGeometry(.06, .017, 10, 28), x, y); add(new T.TorusGeometry(.034, .014, 10, 24), 0, .035); add(new T.CylinderGeometry(.034, .026, .05, 20), 0, -.065); add(new T.CylinderGeometry(.03, .03, .018, 20), 0, -.115); add(new T.CylinderGeometry(.018, .018, .46, 16), 0, -.31); add(new T.SphereGeometry(.021, 14, 10), 0, -.54);
  for (const [x, y, w, h] of [[.055, -.4, .1, .03], [.055, -.505, .1, .034], [.034, -.452, .05, .09], [.093, -.43, .024, .05], [.093, -.485, .024, .04]]) add(new T.BoxGeometry(w, h, .026), x, y);
  // Its portrait, drawn once
  const sc = new T.Scene(), c = new T.PerspectiveCamera(24, .5, .1, 10), own = k.clone(), l = new T.PointLight('#ffd9a8', 3.4, 9), l2 = new T.PointLight('#8fa4d8', 2, 9), out2 = document.querySelector('#held'), q = out2.getContext('2d'); own.rotation.y = .35; c.position.set(0, -.2, 2.25); l.position.set(1.2, 1.4, 2); l2.position.set(-1.5, -.6, 1.2); sc.add(own, l, l2); sc.background = new T.Color('#000'); ren.setPixelRatio(1); ren.setSize(120, 240, false); ren.render(sc, c); q.drawImage(cv, 0, 0, 120, 240, 0, 0, out2.width, out2.height);
  { const d = q.getImageData(0, 0, out2.width, out2.height); for (let i = 0; i < d.data.length; i += 4) d.data[i + 3] = Math.min(255, Math.max(d.data[i], d.data[i + 1], d.data[i + 2]) * 5); q.putImageData(d, 0, 0); }
  key = new T.Group(); const nail = new T.Mesh(new T.CylinderGeometry(.014, .02, .2, 10), iron); nail.rotation.x = Math.PI / 2; nail.position.set(0, .16, -.03); k.position.y = 0; key.k = k; key.glow = new T.Sprite(new T.SpriteMaterial(lit('#9db0dc', .3))); key.glow.scale.set(2.3, 2.3, 1); key.glow.position.set(0, -.12, -.06); key.lamp = new T.PointLight('#a9bbe6', .3, 4, 2); key.lamp.position.set(-.5, .5, .6); key.add(k, nail, key.glow, key.lamp); scene.add(key); lay();
};
// Which wall it hangs on today: a bare one, at the end of a passage if there is one
const lay = () => {
  const c = HOOKS[(day * 7 + 3) % HOOKS.length], f = stone.faces.filter(f => f.cell[0] === c[0] && f.cell[1] === c[1] && !f.say && !f.bones).sort((a, b) => b.end - a.end)[0]; key.cell = c; key.seen = false; if (f) { key.position.set(f.X + f.n[0] * .36, 1.72, f.Z + f.n[1] * .36); key.rotation.y = Math.atan2(f.n[0], f.n[1]); }
  key.visible = !held && !opened; pit.classList.toggle('keyed', held); $('#held').hidden = !held;
};
// A brass lock with nine rings of letters, after the ones in Dan Brown's books
const forge = () => {
  const tag = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
  const brass = (g, w, h, tone) => { g.fillStyle = tone; g.fillRect(0, 0, w, h); for (let i = 0; i < w * h / 160; i++) { g.fillStyle = Math.random() < .5 ? '#fff2c80d' : '#1a0d0014'; g.fillRect(Math.random() * w, Math.random() * h, 1, 4 + Math.random() * h * .5); } for (let i = 0; i < w / 14; i++) { g.fillStyle = '#2a170016'; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 22, 0, 7); g.fill(); } };
  const face = tag(26 * 72, 128, g => {
    brass(g, 26 * 72, 128, '#a3884f'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '64px "IM Fell English",serif';
    for (let i = 0; i < 26; i++) { g.fillStyle = '#3a220866'; g.fillRect(i * 72, 0, 2, 128); g.save(); g.translate((i + .5) * 72, 64); g.rotate(Math.PI / 2); const l = String.fromCharCode(65 + i); g.fillStyle = '#e9c98a90'; g.fillText(l, 1.5, 3.5); g.fillStyle = '#1d0f04'; g.fillText(l, 0, 2); g.restore(); }
    const e = g.createLinearGradient(0, 0, 0, 128); e.addColorStop(0, '#0008'); e.addColorStop(.12, '#0000'); e.addColorStop(.88, '#0000'); e.addColorStop(1, '#0008'); g.fillStyle = e; g.fillRect(0, 0, 26 * 72, 128);
  });
  const dark = tag(512, 64, g => brass(g, 512, 64, '#64512c')), metal = map => new T.MeshStandardMaterial({ map, roughness: .5, metalness: .3, fog: false }), M = metal(dark);
  tone = new T.Color(); lock = new T.Group(); lock.halves = [new T.Group(), new T.Group()]; lock.add(...lock.halves); lock.rings = []; const step = .235, tube = (r1, r2, h, m, x) => { const c = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 64), m); c.rotation.z = Math.PI / 2; c.position.x = x; return c; };
  for (let i = 0; i < 9; i++) { const x = (i - 4) * step, half = lock.halves[i < 4 ? 0 : 1], holder = new T.Group(), m = metal(face), ring = new T.Mesh(new T.CylinderGeometry(.36, .36, step - .03, 78, 1, true), m); holder.rotation.z = Math.PI / 2; holder.position.x = x; holder.add(ring); half.add(holder, tube(.375, .375, .03, M, x - step / 2)); ring.want = ring.rotation.y = turnTo(Math.floor(Math.random() * 26)); lock.rings.push(ring); }
  const end = step * 4.5; lock.halves[1].add(tube(.375, .375, .03, M, end)); for (const s of [-1, 1]) { const h = lock.halves[s < 0 ? 0 : 1]; h.add(tube(s < 0 ? .4 : .44, s < 0 ? .44 : .4, .12, M, s * (end + .07)), tube(s < 0 ? .2 : .4, s < 0 ? .4 : .2, .12, M, s * (end + .19)), tube(.1, .1, .08, M, s * (end + .28))); }
  // The reading line: two bright wires, and the word forms between them
  const wire = new T.MeshBasicMaterial({ color: new T.Color('#ffe0a0').convertSRGBToLinear(), fog: false, toneMapped: false }); for (const [h, a, b] of [[0, -end, -step / 2], [1, -step / 2, end]]) for (const y of [-.052, .052]) { const w = new T.Mesh(new T.BoxGeometry(b - a, .007, .007), wire); w.position.set((a + b) / 2, y, .378); lock.halves[h].add(w); }
  lock.lamp = new T.PointLight('#ffe2bd', 0, 5, 1.6); lock.lamp.position.set(0, .9, 1.7); lock.burst = new T.Sprite(new T.SpriteMaterial({ map: haze, color: new T.Color('#ffc466').convertSRGBToLinear(), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, depthTest: false, fog: false, toneMapped: false })); lock.add(lock.lamp, lock.burst); lock.visible = false; cam.add(lock);
};
const ink = high => { const m = thread.material; m.fog = m.toneMapped = !high; m.color.set(high ? '#c8141f' : '#a3131f'); if (high) m.color.convertSRGBToLinear(); m.needsUpdate = true; };
const turnTo = i => -(i + .5) / 26 * Math.PI * 2;
const next = ([x, y], g) => open(x, y).map(([a, b]) => [x + a, y + b]).find(p => g[at(...p)] === g[at(x, y)] - 1);
const isNook = (x, y) => x >= SIDE - 1 || nooks.some(n => n[0] === x && n[1] === y);
// Wake at the entrance, or beside the last picture found, with the thread laid out behind
const home = () => {
  const c = last < 0 ? START : nooks[last], d = open(...c)[0], g = flood(...START); me = { x: c[0] * U, y: c[1] * U, a: Math.atan2(-d[0], -d[1]), p: 0, v: 0 };
  trail = [[...c]]; while (g[at(...trail[0])] > 0) trail.unshift(next(trail[0], g)); string(); since = 0; nudge = 32; dismiss(); exile();
};
// He starts again from the far side, never in a dead end with a picture
const exile = () => { const g = flood(cell(me.x), cell(me.y)); let b = START; for (let y = 1; y < SIDE; y += 2) for (let x = 1; x < SIDE; x += 2) if (!isNook(x, y) && g[at(x, y)] > g[at(...b)]) b = [x, y]; hunter = { x: b[0] * U, y: b[1] * U, to: null, wake: 8, chase: 0, flee: 0 }; };
const whisper = t => { const w = $('#whisper'); w.textContent = t; w.className = 'show'; hush = 6; };
const save = () => { Keep.set('maze', [...found]); Keep.set('maze-run', { v: 5, day, held, opened, secret, hints, heard: [...heard], lives, embers, picked, spent, lost, played: Math.round(played) }); };
// Three embers, no more. Each one leads to the nearest picture and goes out there. The way home is free.
const call = () => {
  const home = found.size === WORKS.length; if (led || out || locked || dying || busy !== null) return; if (!home && !embers) return whisper('No embers left. Look for a glow on the stones.');
  const g = flood(cell(me.x), cell(me.y)); aim = home ? -1 : nooks.map((n, i) => i).filter(i => !found.has(i)).sort((a, b) => g[at(...nooks[a])] - g[at(...nooks[b])])[0];
  if (shine < .05) ember.position.set(me.x, 1.5, me.y); led = true; if (!home) { embers--; spent++; save(); } wares(); whisper(home ? 'The ember turns for home. Follow it back.' : `The ember leads to ${LEADS[aim]}.`);
};
const dismiss = () => { led = false; wares(); };
// What is left: candles, embers and the letters found so far
const wares = () => {
  $('#ember b').textContent = embers; $('#ember').setAttribute('aria-pressed', led); $('#ember').setAttribute('aria-label', `Call an ember, ${embers} left`); $('#ember').disabled = !embers && !led;
  $('#candles').setAttribute('aria-label', `${COUNT[lives]} of three candles burning`); [...$('#candles').children].forEach((c, i) => c.classList.toggle('lit', i < lives - (mend?.owe || 0))); $('#runes').textContent = [...found].map(i => LETTERS[i]).join('');
};
const fresh = () => { found.clear(); seenCells.clear(); lives = LIVES; embers = EMBERS; picked = [false, false]; spent = lost = played = hints = 0; heard.clear(); mend = by = null; motes.forEach(m => m.visible = false); held = opened = secret = false; moving = 0; bolt(); dawn(Daily.of()); lay(); pit.classList.remove('swift'); last = -1; woken = out = false; flight = route = 0; slots = []; frames.forEach(f => f.halo.position.z = .7); herbs.forEach(h => { h.g.visible = true; h.seen = false; h.away = 0; whole(h); }); pit.classList.remove('over', 'locked'); lock.visible = locked = false; sky.intensity = .3; stone.moon.intensity = .5; scene.fog.density = .13; ink(false); Keep.drop('maze'); Keep.drop('maze-run'); Seals.look(); home(); tell(); };
// Moly heals one lost candle. With all three burning it stays where it grows, for later.
// The plant comes apart into light, the light goes to the candles, and the candles burn again
const heal = (from, n) => { mend = { t: 0, from: from.clone(), owe: n, n }; wares(); if (still) lightUp(); };
const lightUp = () => { const n = mend.n; mend.owe = 0; wares(); flare = Math.max(flare, .55); for (let i = lives - n; i < lives; i++) { const c = $('#candles').children[i]; c?.classList.add('healed'); setTimeout(() => c?.classList.remove('healed'), 1700); } const m = $('#mend'); m.classList.remove('on'); void m.offsetWidth; m.classList.add('on'); };
const whole = h => { if (!h.leaf) return; h.leaf.scale.set(.72, 1.255, 1); h.leaf.position.y = .64; h.leaf.material.opacity = 1; h.leaf.material.color.set('#cfc8ba'); h.glow.material.opacity = .62; h.glow.material.depthTest = true; h.glow.scale.setScalar(2.7); };
const SILVER = [.62, .7, .95], GOLD = [1, .52, .14];
const knit = dt => {
  for (const h of herbs) if (h.away > 0 && h.g.visible) { h.away += dt; const k = Math.min(1, h.away / (still ? .1 : 1.1)); if (h.leaf) { h.leaf.position.y = .64 + k * k * .5; h.leaf.scale.set(.72 * (1 - k * .35), 1.255 * (1 + k * .15), 1); h.leaf.material.opacity = 1 - k; h.leaf.material.color.setRGB(.8 + k * 2.4, .78 + k * 2.6, .73 + k * 3); } h.glow.material.opacity = (.62 + Math.sin(k * Math.PI) * .2) * (1 - k); h.glow.scale.setScalar(2.7 - k * .8); if (k === 1) h.g.visible = false; }
  if (!mend) return; mend.t += dt; if (still) { mend = null; return; }
  // Each candle on the screen, as a place in front of the camera
  const a = cv.getBoundingClientRect(), to = [...Array(mend.n)].map((_, i) => { const b = $('#candles').children[lives - mend.n + i].getBoundingClientRect(); return new T.Vector3((b.left + b.width / 2 - a.left) / a.width * 2 - 1, 1 - (b.top - 8 - a.top) / a.height * 2, .9).unproject(cam).sub(cam.position).normalize().multiplyScalar(.8).add(cam.position); });
  motes.forEach((m, i) => { const [p, q, u, w] = m.rnd, t = (mend.t - .1 - p * .75) / (1.15 + q * .3); m.visible = t > 0 && t < 1; if (!m.visible) return; const e = t * t * (3 - 2 * t), far = Math.sin(e * Math.PI), turn = w * 6.28 + e * 5, end = to[i % to.length];
    m.position.set(mend.from.x + (u - .5) * .6, mend.from.y - .3 + q * 1.1, mend.from.z + (w - .5) * .6).lerp(end, e); m.position.x += Math.cos(turn) * .3 * far; m.position.y += .35 * far + Math.sin(turn) * .16 * far; m.position.z += Math.sin(turn) * .3 * far; m.scale.setScalar((.05 + .13 * (1 - e)) * (.6 + u * .8)); m.material.opacity = Math.min(1, t * 5) * (1 - e ** 6); m.material.color.setRGB(...SILVER.map((c, k) => c + (GOLD[k] - c) * e)); });
  if (mend.owe && mend.t > 1.35) lightUp(); if (mend.t > 2.5) { motes.forEach(m => m.visible = false); mend = null; }
};
const gather = () => herbs.forEach((h, i) => {
  if (picked[i] || mend) return; const d = Math.hypot(h.g.position.x - me.x, h.g.position.z - me.y); if (d < 5 && !h.seen && flood(cell(me.x), cell(me.y))[at(...h.cell)] < 3) { h.seen = true; if (lives === LIVES) whisper('Moly, the herb Hermes gave Odysseus. It can relight one lost candle. Remember this corner.'); }
  if (d < 1.5 && lives < LIVES) { picked[i] = true; h.away = .001; h.glow.material.depthTest = false; lives++; heal(h.g.position.clone().setY(.75), 1); save(); whisper('Moly, the herb Hermes gave Odysseus. A candle burns again.'); }
});
// The key, the wall that is not a wall, and the room behind it
const bolt = () => { wall[at(SIDE - 1, DOOR[1])] = opened ? 0 : 1; stone.door.position.y = opened ? -4.75 : 0; stone.lamp.intensity = opened ? 1.5 : 0; stone.seam.visible = false; ren.shadowMap.needsUpdate = true; };
const pry = dt => {
  if (!held && !opened) { const d = Math.hypot(key.position.x - me.x, key.position.z - me.y); key.k.rotation.z = still ? 0 : Math.sin(clock * 1.7) * .09; key.glow.material.opacity = still ? .3 : .26 + .08 * Math.sin(clock * 2.3);
    if (d < 1.55 && flood(cell(me.x), cell(me.y))[at(...key.cell)] < 2) { held = true; key.visible = false; pit.classList.add('keyed'); $('#held').hidden = false; save(); whisper('An iron key, cold as a well. It will warm up near its door. Which door?'); } }
  const g = flood(cell(me.x), cell(me.y)), n = g[at(...DOOR)]; if (held) { const near = Math.max(0, 1 - n / 14); $('#held').style.setProperty('--near', near.toFixed(2)); stone.seam.visible = near > .3; stone.seam.material.opacity = near * (still ? .34 : .28 + .12 * Math.sin(clock * 2.6)); if (n < 5 && !pry.told) { pry.told = true; whisper('The key is warm. Cold air comes through the stones here.'); } if (n > 8) pry.told = false; }
  if (moving) {
    moving += dt; const t = Math.min(1, moving / (still ? .2 : 4.2)), e = t * t * (3 - 2 * t); stone.door.position.set(still || t === 1 ? 0 : Math.sin(clock * 47) * .012, -4.75 * e, 0); stone.lamp.intensity = 1.5 * e; stone.grit(moving, t < 1 && !still); if (t > .72) wall[at(SIDE - 1, DOOR[1])] = 0; if (t === 1) { moving = 0; ren.shadowMap.needsUpdate = true; stone.grit(9, false); }
  }
  if (!secret && opened && cell(me.x) >= SIDE) { secret = true; const n = LIVES - lives; lives = LIVES; embers++; if (n) heal(plate.position, n); else wares(); save(); whisper(`Someone left ${n ? 'your candles burning, and ' : ''}one more ember here.`); }
};
const unlock = () => { if (!held || moving || opened) return; held = false; opened = true; moving = .001; stone.seam.visible = false; pit.classList.remove('keyed'); $('#held').hidden = true; $('#card').className = ''; save(); whisper('It turns. Something heavy begins to move.'); };
const lead = dt => {
  since += dt; if (!led && !out && !locked) { if (found.size === WORKS.length) { if (since > 1.5) call(); } else if (since > nudge && embers) { nudge = since + 45; whisper(`Lost? An ember knows the way${touch ? '' : ' (E)'}. You have ${COUNT[embers].toLowerCase()} left.`); } } if ((out || locked) && led) dismiss();
  shine += ((led ? 1 : 0) - shine) * Math.min(1, dt * 2.5); const flick = still ? 1 : .86 + .14 * Math.sin(clock * 9) * Math.sin(clock * 5.3); glint.intensity = shine * 1.5 * flick; ember.core.material.opacity = shine * flick;
  if (led) {
    // It keeps three steps ahead, follows the corridors, and waits
    const back = flood(...(aim < 0 ? START : nooks[aim])); let p = [cell(me.x), cell(me.y)]; for (let i = 0; i < 3 && back[at(...p)] > 0; i++) p = next(p, back);
    let c = [cell(ember.position.x), cell(ember.position.z)]; if (wall[at(...c)]) c = p; const g = flood(...p), t = g[at(...c)] > 0 ? next(c, g) : p, dx = t[0] * U - ember.position.x, dz = t[1] * U - ember.position.z, l = Math.hypot(dx, dz), s = Math.min(l, 6.5 * dt) / (l || 1); ember.position.x += dx * s; ember.position.z += dz * s;
  }
  ember.position.y = 1.5 + (still ? 0 : Math.sin(clock * 2.1) * .16);
  for (const p of sparks) { p.life += dt; if (p.life > 1.25) { p.life = 0; p.position.copy(ember.position); p.drift = [(Math.random() - .5) * .5, (Math.random() - .5) * .5]; } if (p.drift && !still) { p.position.x += p.drift[0] * dt; p.position.z += p.drift[1] * dt; p.position.y -= dt * .35; } const k = Math.max(0, 1 - p.life / 1.25); p.material.opacity = p.drift ? shine * k * .8 : 0; p.scale.setScalar(.1 + k * .2); }
};
// The torch, held high, drives him off for a while
const raise = () => {
  if (rest > 0 || dying || out || locked || busy !== null) return; flare = 1; rest = 7; $('#torch').disabled = true; if (!woken) return;
  if (flood(cell(me.x), cell(me.y))[at(cell(hunter.x), cell(hunter.y))] < 7) { hunter.flee = 6; hunter.wake = 12; hunter.chase = 0; hunter.to = null; whisper('He shrinks from the light.'); }
};
// All nine found and back at the entrance: the lock comes out of the dark
const bar = () => { locked = true; keys = {}; slots = Array(9).fill(null); lock.sure = Array(9).fill(false); lock.asked = 0; lock.told = ''; deal = mix2([...found]); lock.visible = true; lock.show = 0; lock.open = 0; lock.wrong = 0; lock.halves.forEach(h => h.position.x = 0); lock.burst.material.opacity = 0; lock.rings.forEach(r => { r.want = turnTo(Math.floor(Math.random() * 26)); }); $('#card').className = ''; $('#whisper').className = ''; pit.classList.add('locked'); $('#codex').className = '';
  $('#tiles').replaceChildren(...deal.map((p, i) => Object.assign(document.createElement('button'), { textContent: LETTERS[p], onclick: () => put(i) }))); $('#slots').replaceChildren(...slots.map((_, i) => Object.assign(document.createElement('button'), { onclick: () => lift(i) }))); recall(); riddle('Nine letters, one name. The tablets on the walls told you whose.'); tiles(); tell(); };
let deal = []; const mix2 = a => { for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// The lines you have read on the tablets. Those you walked past are missing.
const recall = all => { const lines = NAME[1].filter((c, i) => all || heard.has(i)).map(c => `“${c.replace(/\n/g, ' ')}.”`), more = NAME[1].length - lines.length; $('#walls').replaceChildren(...lines.map(textContent => Object.assign(document.createElement('span'), { textContent })), ...(more ? [Object.assign(document.createElement('em'), { textContent: lines.length ? `${more} more on the walls that you didn’t read.` : 'You walked past every tablet. A hint can read them to you.' })] : [])); };
const riddle = t => $('#riddle').textContent = t, letter = i => slots[i] === null ? null : LETTERS[deal[slots[i]]], right = i => letter(i) === WORD[i], count = () => WORD.split('').filter((_, i) => right(i)).length;
const tiles = () => { [...$('#tiles').children].forEach((b, i) => b.disabled = slots.includes(i)); [...$('#slots').children].forEach((b, i) => { const l = letter(i); b.textContent = l || ''; b.disabled = !l || lock.sure[i]; b.classList.toggle('sure', lock.sure[i]); b.setAttribute('aria-label', l ? `Ring ${i + 1}: ${l}. Take it back` : `Ring ${i + 1}, empty`); }); $('#unset').disabled = !slots.some((l, i) => l !== null && !lock.sure[i]); };
const spin = (i, l) => { const r = lock.rings[i], to = turnTo(l.charCodeAt(0) - 65), k = Math.PI * 2; r.want = to + Math.round((r.want - to) / k) * k - k; };
const shut = () => !locked || lock.open || lock.wrong > 0;
const put = t => { if (shut() || slots.includes(t)) return; const i = slots.indexOf(null); if (i < 0) return; slots[i] = t; spin(i, letter(i)); tiles(); if (!slots.includes(null)) setTimeout(judge, still ? 100 : 900); };
const type = l => { const t = deal.findIndex((p, i) => LETTERS[p] === l && !slots.includes(i)); if (t >= 0) put(t); };
const lift = i => { if (shut() || lock.sure[i]) return; slots[i] = null; tiles(); };
const unset = () => { if (shut()) return; for (let i = 8; i >= 0; i--) if (slots[i] !== null && !lock.sure[i]) { slots[i] = null; break; } tiles(); };
// It says how many rings are right, and never which ones
const judge = () => {
  if (!locked || lock.open || slots.includes(null)) return; const n = count(); if (n === 9) { lock.open = .001; $('#codex').className = 'opening'; riddle(`${NAME[0][0] + NAME[0].slice(1).toLowerCase()}. The door knows you now.`); return; }
  lock.wrong = .7; riddle(n ? `${['', 'One ring is', 'Two rings are', 'Three rings are', 'Four rings are', 'Five rings are', 'Six rings are', 'Seven rings are', 'Eight rings are'][n]} right. The lock won’t say which.` : 'Not one ring is right.'); tiles();
};
const help = () => {
  if (shut()) return; const n = lock.asked++; hints++; if (n === 0) { recall(true); return riddle('The tablets, all five of them. Whose name is it?'); } if (n === 1) return riddle(NAME[2]);
  const i = lock.sure.findIndex(x => !x); if (i < 0) return; const old = slots[i]; let t = slots.findIndex((x, k) => k !== i && !lock.sure[k] && x !== null && LETTERS[deal[x]] === WORD[i]); if (!right(i)) { if (t >= 0) { slots[i] = slots[t]; slots[t] = old; if (old !== null) spin(t, letter(t)); } else slots[i] = deal.findIndex((p, k) => LETTERS[p] === WORD[i] && !slots.includes(k)); spin(i, WORD[i]); }
  lock.sure[i] = true; riddle('One ring turns by itself, and stays.'); tiles(); if (!slots.includes(null)) setTimeout(judge, still ? 100 : 900);
};
const turnLock = dt => {
  // Turn towards the open passage, so the lock hangs in the dark and not inside a wall
  const [ox, oy] = open(...START)[0], e = still ? 1 : Math.min(1, dt * 3), da = Math.atan2(-ox, -oy) - me.a; me.a += Math.atan2(Math.sin(da), Math.cos(da)) * e; me.p -= me.p * e; me.x += (START[0] * U - me.x) * e; me.y += (START[1] * U - me.y) * e; me.v = 0;
  lock.show += (1 - lock.show) * Math.min(1, dt * 2.2); const wide = 2 * Math.tan(cam.fov * Math.PI / 360) * 2.3 * cam.aspect, k = Math.min(1.12, wide * .9 / 2.75); lock.scale.setScalar(k); lock.lamp.intensity = lock.show * 1.5; lock.lamp.distance = 5 * k;
  if (lock.wrong > 0) lock.wrong -= dt; lock.position.set(lock.wrong > 0 && !still ? Math.sin(clock * 55) * .03 * lock.wrong : 0, .22 - (1 - lock.show) * 1.6, -2.3); lock.rotation.set(.06 + (still ? 0 : Math.sin(clock * .7) * .03), still ? 0 : Math.sin(clock * .5) * .07, 0);
  lock.rings.forEach((r, i) => r.material.color.lerp(tone.set(lock.open ? '#ffe9bd' : lock.sure?.[i] ? '#ffdf9c' : slots[i] !== null ? '#fff' : '#76695a'), Math.min(1, dt * 5)));
  for (const r of lock.rings) r.rotation.y += (r.want - r.rotation.y) * Math.min(1, dt * (still ? 60 : 5));
  if (lock.open) { lock.open += dt; const o = Math.max(0, lock.open - .5), e = Math.min(1, o / 1.4); lock.halves[0].position.x = -e * e * .5; lock.halves[1].position.x = e * e * .5; lock.burst.position.x = -.12; lock.burst.material.opacity = Math.min(1, o * 1.2); lock.burst.scale.setScalar(.3 + o * o * 3.4); if (o > 1.7) finish(); }
};
// The end: up out of the labyrinth, to see it whole, with the thread drawn along every step of the way
const finish = () => {
  locked = false; out = true; flight = 0; pit.classList.remove('locked'); pit.classList.add('over'); lock.sure = null; Seals.win('maze'); Keep.drop('maze'); Keep.drop('maze-run');
  const way = [START]; for (const i of [...found, -1]) { const to = i < 0 ? START : nooks[i], g = flood(...to); while (g[at(...way.at(-1))] > 0) way.push(next(way.at(-1), g)); } string(way, 7); route = thread.count; thread.count = 0; ink(true);
  const [name, why] = !lost && !spent && !hints ? ['Daedalus', 'No ember, no hint, no candle lost. You walk it as if you had built it.'] : !hints ? ['Oedipus', 'You answered every riddle by yourself. The Sphinx would be worried.'] : !lost ? ['Theseus', 'In and out again, and not a candle lost.'] : !spent ? ['Ariadne', 'You needed nobody to show you the way.'] : ['Orpheus', 'You went down into the dark, and you came back.'], min = Math.floor(played / 60), sec = Math.round(played % 60), n = (k, w) => `${k ? COUNT[k] || k : 'No'} ${w}${k === 1 ? '' : 's'}`;
  $('#title').textContent = `They will call you ${name}`; $('#why-so').textContent = why; $('#score').textContent = `The name was ${NAME[0][0] + NAME[0].slice(1).toLowerCase()}, ${NAME[3]}. ${min ? `${min} minute${min === 1 ? '' : 's'} and ` : ''}${sec} second${sec === 1 ? '' : 's'}. ${n(spent, 'ember')} and ${n(hints, 'hint').toLowerCase()} used, ${n(lost, 'candle').toLowerCase()} lost. ${secret ? 'You also found the room that is on no map.' : 'From up here you can see a room you never found.'}`; stone.lamp.intensity = 1.5; tell();
};
const soar = dt => {
  flight += still && flight < 30 ? 30 : dt; const t = still ? 1 : Math.min(1, flight / 7), e = t * t * t * (t * (t * 6 - 15) + 10), mid = (SIDE - 1) * U / 2, tall = cam.aspect < 1, v = Math.tan(cam.fov * Math.PI / 360), high = (SIDE * U * .84) / (tall ? v * cam.aspect * .98 : Math.min(v * .98, v * cam.aspect * .62)), turn = still ? 0 : Math.sin(Math.max(0, flight - 5) * .12) * .3;
  if (!soar.from || flight <= dt * 1.5) { const p = cam.position.clone(); soar.from = { p, ahead: p.clone().add(new T.Vector3(0, 0, -5).applyQuaternion(cam.quaternion)) }; }
  const { p, ahead } = soar.from, to = new T.Vector3(mid + 2 + Math.sin(turn) * high * .3, high * .95, mid + Math.cos(turn) * high * .3);
  cam.position.lerpVectors(p, to, e); cam.lookAt(ahead.clone().lerp(new T.Vector3(mid + 2, 0, mid), Math.min(1, e * 2.2))); const h = 1000 / cam.aspect; cam.setViewOffset(1000, h, tall ? 0 : -190 * e, tall ? h * .235 * e : 0, 1000, h);
  if (flight > 5.5) pit.classList.add('swift');
  lock.lamp.intensity = Math.max(0, 1.5 - flight * 2); lock.burst.material.opacity = Math.max(0, 1 - flight / 1.6); if (flight > 1.7) lock.visible = false; lock.halves.forEach(h => h.visible = flight < .4);
  scene.fog.density = .13 * (1 - e) ** 6; sky.intensity = .3 + Math.min(1, e * 3) * .75; stone.moon.intensity = .5 + Math.min(1, e * 3) * .55; torch.intensity = 1.7 * (1 - e); thread.count = Math.round(route * Math.min(1, Math.max(0, (flight - 4.2) / 5)));
};
// The thread is wound back in when you retrace your steps, so it is always a way out.
const string = (trail_ = trail, fat = 1) => { const M = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0); let n = 0; for (let i = 1; i < trail_.length; i++) { const [a, b] = [trail_[i - 1], trail_[i]]; q.setFromAxisAngle(up, a[0] === b[0] ? Math.PI / 2 : 0); thread.setMatrixAt(n++, M.compose(new T.Vector3((a[0] + b[0]) / 2 * U, fat > 1 ? .2 : .02, (a[1] + b[1]) / 2 * U), q, new T.Vector3(U + .05 * fat, 1, fat))); } thread.count = n; thread.instanceMatrix.needsUpdate = true; };
const free = (x, y) => { for (const [a, b] of [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]]) if (wall[at(cell(x + a), cell(y + b))]) return false; return true; };
const step = () => {
  const c = [cell(me.x), cell(me.y)], l = trail.at(-1); if (c[0] === l[0] && c[1] === l[1]) return; const i = trail.findIndex(t => t[0] === c[0] && t[1] === c[1]);
  if (i >= 0) trail.length = i + 1; else if (Math.abs(c[0] - l[0]) + Math.abs(c[1] - l[1]) === 1) trail.push(c); else return; seenCells.add(at(...c)); string();
  if (found.size === WORKS.length && c[0] === START[0] && c[1] === START[1] && !locked && !out) bar();
};
const tell = () => { $('#count').textContent = out ? 'Out of the labyrinth' : found.size === WORKS.length ? locked ? 'The way out is locked' : 'All nine. Now get out.' : `${found.size} of ${WORKS.length} codes`; wares(); };
const map = () => {
  const k = 176 / (opened ? N : SIDE); chart.clearRect(0, 0, 176, 176); chart.fillStyle = '#0a090cd0'; chart.fillRect(0, 0, 176, 176); chart.fillStyle = '#857a63';
  for (const c of seenCells) chart.fillRect(c % N * k, Math.floor(c / N) * k, k + .5, k + .5); chart.strokeStyle = '#a3131f'; chart.lineWidth = 2; chart.beginPath(); trail.forEach(([x, y], i) => chart[i ? 'lineTo' : 'moveTo']((x + .5) * k, (y + .5) * k)); chart.stroke();
  if (woken && !out && hunter.near < 9) { chart.fillStyle = '#d8323a'; chart.beginPath(); chart.arc((hunter.x / U + .5) * k, (hunter.y / U + .5) * k, 5, 0, 7); chart.fill(); }
  if (shine > .1) { chart.fillStyle = '#ffd9a0'; chart.beginPath(); chart.arc((ember.position.x / U + .5) * k, (ember.position.z / U + .5) * k, 3, 0, 7); chart.fill(); }
  chart.fillStyle = '#e4e2ee'; herbs.forEach((h, i) => { if (h.seen && !picked[i]) { const [x, y] = h.cell; chart.fillRect((x + .5) * k - 4, (y + .5) * k - 1, 8, 2); chart.fillRect((x + .5) * k - 1, (y + .5) * k - 4, 2, 8); } });
  if (!held && !opened && key.seen) { const [x, y] = key.cell; chart.strokeStyle = '#e4e2ee'; chart.lineWidth = 1.5; chart.beginPath(); chart.arc((x + .5) * k - 3, (y + .5) * k, 2.5, 0, 7); chart.moveTo((x + .5) * k, (y + .5) * k); chart.lineTo((x + .5) * k + 6, (y + .5) * k); chart.lineTo((x + .5) * k + 6, (y + .5) * k + 3); chart.stroke(); }
  if (pry.hole && !secret) { chart.fillStyle = '#9db0dc'; chart.fillRect((SIDE - 1) * k, (DOOR[1] + .5) * k - 4, 3, 8); }
  chart.fillStyle = '#e9b765'; for (const i of found) { const [x, y] = nooks[i]; chart.beginPath(); chart.arc((x + .5) * k, (y + .5) * k, 4, 0, 7); chart.fill(); }
  chart.save(); chart.translate((me.x / U + .5) * k, (me.y / U + .5) * k); chart.rotate(-me.a); chart.fillStyle = '#f5e8cc'; chart.beginPath(); chart.moveTo(0, -7); chart.lineTo(5, 5); chart.lineTo(-5, 5); chart.fill(); chart.restore();
};
const hunt = dt => {
  const h = hunter; if (found.size < 2 || out || locked || !woken && hush > 0) { beast.visible = false; return 99; }
  if (!woken) { woken = true; exile(); whisper(`Something has woken. If it comes close, raise the torch${touch ? '' : ' with Space'}.`); } beast.visible = true; h.wake -= dt; h.flee -= dt;
  // He leaves people alone while they look at a picture, and gives up a chase after a few seconds
  const goal = flood(cell(me.x), cell(me.y)), c = [cell(h.x), cell(h.y)], steps = goal[at(...c)], fled = h.flee > 0, angry = !fled && steps < 7 && h.wake < 0 && look.last == null && !by; h.near = steps;
  if (angry && (h.chase += dt) > 8) { h.chase = 0; h.wake = 10; h.to = null; whisper('He has lost your scent.'); }
  if (!h.to || Math.hypot(h.to[0] * U - h.x, h.to[1] * U - h.y) < .08) { const all = open(...c).map(([a, b]) => [c[0] + a, c[1] + b]), o = all.filter(p => !isNook(...p)); if (!o.length) o.push(...all); h.to = fled || angry ? o.sort((a, b) => (goal[at(...a)] - goal[at(...b)]) * (fled ? -1 : 1))[0] : (o.filter(p => !h.from || p[0] !== h.from[0] || p[1] !== h.from[1])[Math.floor(Math.random() * Math.max(1, o.length - 1))] || o[0]); h.from = c; }
  const vx = h.to[0] * U - h.x, vy = h.to[1] * U - h.y, l = Math.hypot(vx, vy) || 1, s = Math.min(l, (fled ? 3.2 : angry ? 2.1 : 1.35) * dt); h.x += vx / l * s; h.y += vy / l * s; beast.position.set(h.x, still ? 0 : Math.sin(clock * 5) * .04, h.y);
  const d = Math.hypot(h.x - me.x, h.y - me.y); if (d < 1.2 && !dying && busy === null && !fled && look.last == null && !by) { dying = lives > 1 ? 3 : 4.5; lives--; lost++; dismiss(); save(); $('#dead').replaceChildren('YOU DIED', Object.assign(document.createElement('small'), { textContent: lives ? `${COUNT[lives]} candle${lives > 1 ? 's' : ''} left. ${last < 0 ? 'You wake at the entrance.' : 'You wake by the last picture.'}` : 'Your last candle is out. The labyrinth takes it all back.' })); $('#dead').className = 'show'; }
  return d;
};
// A red glow at the edge of sight, on the side he is on
const dread = d => { const e = $('#dread'), f = d > 90 ? 0 : Math.max(0, 1 - d / 11) * (hunter.near < 9 ? 1 : .35); if (!f) return e.style.opacity = 0; const dx = hunter.x - me.x, dy = hunter.y - me.y, side = (dx * Math.cos(me.a) - dy * Math.sin(me.a)) / d, front = (-Math.sin(me.a) * dx - Math.cos(me.a) * dy) / d; e.style.opacity = (f * (1 - .9 * Math.max(0, front) ** 2)).toFixed(2); e.style.setProperty('--x', `${50 + side * 62}%`); e.style.setProperty('--y', `${front > 0 ? 50 : 50 - front * 62}%`); };
// What hangs here, and either its code or the letter it gave up
const card = i => {
  const c = $('#card'), [, t, b, src] = WORKS[i], el = (k, p) => Object.assign(document.createElement(k), p); c.replaceChildren(el('b', { textContent: t }), el('span', { textContent: b }), el('small', { textContent: src }));
  if (found.has(i)) c.append(el('i', { textContent: LETTERS[i], ariaLabel: `Its letter: ${LETTERS[i]}` })); else { const k = el('button', { id: 'crack', textContent: 'Break its code', onclick: () => crack(i) }); if (!touch) k.append(el('kbd', { textContent: 'Enter' })); c.append(k); } c.className = 'show';
};
// The keyhole between the stones, and what hangs in the room behind them
const room = c => {
  const el = (k, p) => Object.assign(document.createElement(k), p); if (moving) return; if (by !== 'wings') pry.hole = true;
  if (by === 'wings') c.replaceChildren(el('b', { textContent: 'The workshop of Daedalus' }), el('span', { textContent: 'He built the labyrinth, and the king locked him inside it. So he looked up, and made wings. I like people who answer a wall like that.' }), el('small', { textContent: `The wings are Leonardo’s. Scratched under the frame: “It begins with ${WORD[0]}, and ends with ${WORD.at(-1)}.”` }));
  else { c.replaceChildren(el('b', { textContent: 'A keyhole, in a wall' }), el('span', { textContent: held ? 'The key is almost hot.' : 'The stones around it are cold. There must be a key somewhere.' })); if (held) { const k = el('button', { id: 'crack', textContent: 'Turn the key', onclick: () => { unlock(); cv.focus({ preventScroll: true }); } }); if (!touch) k.append(el('kbd', { textContent: 'Enter' })); c.append(k); } }
  c.className = 'show';
};
const crack = i => { if (busy !== null || found.has(i) || dying || locked) return; busy = i; keys = {}; me.v = 0; pit.classList.add('busy'); Codes.show($('#code'), i, LETTERS[i], () => { found.add(i); save(); Seals.look(); tell(); back(); card(i); if (found.size === 1) whisper('Keep the letters. You’ll need all nine at the door.'); }, back, () => { hints++; save(); }, Daily.of()); };
const back = () => { busy = null; pit.classList.remove('busy'); keys = {}; since = 0; cv.focus({ preventScroll: true }); if (touch) pit.scrollIntoView({ block: 'center' }); };
// A tablet counts as read once somebody has stood in front of it
const listen = () => { for (const f of stone.faces) if (f.clue !== undefined && !heard.has(f.clue)) { const dx = f.X - me.x, dy = f.Z - me.y, d = Math.hypot(dx, dy); if (d < 4.2 && (-Math.sin(me.a) * dx - Math.cos(me.a) * dy) / d > .86 && flood(cell(me.x), cell(me.y))[at(...f.cell)] < 2) { heard.add(f.clue); save(); whisper(heard.size === 1 ? 'A line about somebody. There are five of these, and you’ll need the name.' : `Another line about the same name. ${heard.size} of 5.`); } } };
const look = dt => {
  let near = null; frames.forEach((f, i) => { const dx = f.g.position.x - me.x, dy = f.g.position.z - me.y, d = Math.hypot(dx, dy), face = (-Math.sin(me.a) * dx - Math.cos(me.a) * dy) / (d || 1), here = cell(me.x) === f.cell[0] && cell(me.y) === f.cell[1] || d < 4.4 && (cell(me.x) === f.cell[0] || cell(me.y) === f.cell[1]); if (here && face > .7) near = i; if (f.mat) { const want = near === i ? .5 : found.has(i) ? .2 : .32; f.mat.emissiveIntensity += (want - f.mat.emissiveIntensity) * Math.min(1, dt * 2.5); } const hid = found.has(i) && !out ? 0 : still ? .9 : .8 + .2 * Math.sin(clock * 1.7 + i); f.lit += (hid - f.lit) * Math.min(1, dt * 2); f.halo.material.opacity = f.lit * .62; f.pool.material.opacity = f.lit * .8; });
  if (out || locked) return; const c = $('#card'), was = by;
  { const [x, y] = DOOR, dx = (x + .5) * U - me.x, dy = y * U - me.y, d = Math.hypot(dx, dy); by = !opened && cell(me.y) === y && d < 4 && (-Math.sin(me.a) * dx - Math.cos(me.a) * dy) / d > .8 ? held ? 'key' : 'hole' : opened && cell(me.x) >= SIDE && -Math.sin(me.a) > .55 ? 'wings' : null; }
  { const dx = key.position.x - me.x, dy = key.position.z - me.y, d = Math.hypot(dx, dy); if (!key.seen && !held && !opened && d < 7 && (-Math.sin(me.a) * dx - Math.cos(me.a) * dy) / d > .7 && flood(cell(me.x), cell(me.y))[at(...key.cell)] < 4) key.seen = true; }
  if (by) { look.last = null; if (by !== was || !c.className) room(c); return; }
  if (near === null) { c.className = ''; look.last = null; return; } if (look.last === near) return; look.last = near;
  last = near; since = 0; if (!found.has(near)) { dismiss(); Seals.look(); } card(near);
};
// On a slow machine, draw fewer pixels before the walk starts to stutter
let slow = 0, seen = 0; const pace = ms => { if (ms > 400) return; seen++; if (ms > 34) slow++; if (seen < 60) return; if (slow > 35 && ratio > .7) { ratio = Math.max(.7, ratio * .8); size(); } seen = slow = 0; };
const frame = now => {
  raf = 0; if (!on) return; const dt = Math.max(0, Math.min(.05, (now - then) / 1000)); pace(now - then); then = now; clock += dt;
  if (dying) { dying -= dt; if (dying <= 0) { dying = 0; $('#dead').className = ''; if (lives) { home(); tell(); } else { fresh(); whisper('Three new candles. Begin again.'); } } }
  else if (busy !== null) played += dt;
  else if (locked) turnLock(dt);
  else if (!out) {
    played += dt; gather(); listen(); pry(dt);
    const f = (keys.f ? 1 : 0) - (keys.b ? 1 : 0), r = (keys.l ? 1 : 0) - (keys.r ? 1 : 0); me.a += r * 2.05 * dt; me.v += (f * (keys.b ? 2 : 3.3) - me.v) * Math.min(1, dt * 6);
    const dx = -Math.sin(me.a) * me.v * dt, dy = -Math.cos(me.a) * me.v * dt; if (free(me.x + dx, me.y)) me.x += dx; if (free(me.x, me.y + dy)) me.y += dy; step();
  }
  if (hush > 0 && (hush -= dt) <= 0) $('#whisper').className = ''; if (rest > 0 && (rest -= dt) <= 0) $('#torch').disabled = false; flare *= Math.exp(-dt * 1.5);
  lead(dt); const d = busy !== null ? 99 : dying || locked || out ? (beast.visible = !!dying, 99) : hunt(dt), bob = still ? 0 : Math.sin(clock * 7.4) * .04 * Math.min(1, Math.abs(me.v) / 3), fear = Math.max(0, 1 - d / 12);
  knit(dt); stone.tick(clock, me, out); if (out) soar(dt); else { cam.clearViewOffset(); const quake = moving && !still ? .012 * Math.sin(clock * 61) : 0; cam.position.set(me.x + quake, 1.7 + bob + quake * .7, me.y); cam.rotation.set(me.p, me.a, 0); } dread(d); if (!out) { torch.distance = 13 + flare * 12; torch.intensity = flare * 1.6 + (1.7 - fear * .9 + (still ? 0 : Pulse.high() * .9)) * (1 + (still ? 0 : .1 * Math.sin(clock * 11) * Math.sin(clock * 6.3) + fear * .35 * Math.sin(clock * 31))); }
  look(dt); map(); ren.render(scene, cam); raf = requestAnimationFrame(frame);
};
const go = () => { if (!on || raf) return; then = performance.now(); raf = requestAnimationFrame(frame); };
const enter = async () => {
  const b = $('#descend'); b.disabled = true; b.textContent = 'Lighting the torch…';
  try {
    if (!window.THREE) await new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: 'vendor/three.min.js', onload: ok, onerror: no })));
    if (!ren) {
      const was = Keep.get('maze', []), run = Keep.get('maze-run'), begun = run && ([].concat(was).length || run.heard?.length || run.held || run.opened); held = !!run?.held; opened = secret = false; dawn(begun && run.day > 0 ? run.day | 0 : Daily.of()); await build();
      if (run && Array.isArray(was)) { was.forEach(i => WORKS[i] && found.add(i)); lives = Math.min(LIVES, Math.max(1, run.lives | 0)); opened = !!run.opened; secret = !!run.secret; embers = Math.min(EMBERS + 1, Math.max(0, run.embers | 0)); picked = [!!run.picked?.[0], !!run.picked?.[1]]; spent = run.spent | 0; lost = run.lost | 0; hints = run.hints | 0; (run.heard || []).forEach(i => heard.add(i)); played = +run.played || 0; herbs.forEach((h, i) => h.g.visible = !picked[i]); }
      bolt(); lay(); last = [...found].at(-1) ?? -1; home(); if (begun && day !== Daily.of()) whisper('You began this walk on another day. The codes have changed, but the name at the door has not.');
    }
  } catch { b.textContent = 'The torch won’t light here'; $('#keys').textContent = 'This browser can’t draw the labyrinth, but all nine are described below.'; $('#cheat').open = true; ren = null; b.disabled = false; return; }
  if (out) fresh();
  pit.classList.add('in'); $('#leave').hidden = false; b.disabled = false; b.textContent = 'Go back in'; tell(); on = true; cv.focus({ preventScroll: true }); pit.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); go();
};
const leave = () => { if (busy !== null) { Codes.hide(); back(); } on = false; keys = {}; pit.classList.remove('in'); $('#leave').hidden = true; $('#descend').focus({ preventScroll: true }); };
if (Keep.get('maze-run')?.v !== 5) { Keep.drop('maze-run'); Keep.drop('maze'); Seals.look(); } // a walk begun in the old labyrinth can’t go on in this one
$('#code').addEventListener('keydown', e => { if (e.key === 'Escape' && busy !== null) { Codes.hide(); back(); } });
Plates.get('vellum').then(i => $('#maze').style.setProperty('--vellum', `url(${i.src})`), () => {});
$('#descend').onclick = enter; $('#leave').onclick = leave;
const KEY = { ArrowUp: 'f', KeyW: 'f', KeyZ: 'f', ArrowDown: 'b', KeyS: 'b', ArrowLeft: 'l', KeyA: 'l', KeyQ: 'l', ArrowRight: 'r', KeyD: 'r' };
cv.addEventListener('keydown', e => { if (!on) return; if (e.code === 'Escape') return leave(); if (locked || out || busy !== null) return; if (e.code === 'Enter' && by === 'key') { e.preventDefault(); return unlock(); } if (e.code === 'Enter' && look.last != null) { e.preventDefault(); return crack(look.last); } const k = KEY[e.code]; if (e.ctrlKey || e.metaKey) return; if (k) { keys[k] = true; e.preventDefault(); } else if (e.code === 'KeyE' && !e.repeat) $('#ember').click(); else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) raise(); } });
$('#ember').onclick = () => { if (me) call(); cv.focus({ preventScroll: true }); };
addEventListener('keydown', e => { if (!locked || !on || e.target.closest?.('input,textarea,select,dialog') || e.ctrlKey || e.metaKey || e.altKey) return; if (/^[a-z]$/i.test(e.key)) type(e.key.toUpperCase()); else if (e.key === 'Backspace') { e.preventDefault(); unset(); } else if (e.key === 'Escape' && e.target !== cv) leave(); });
$('#unset').onclick = unset; $('#help').onclick = help; $('#over-again').onclick = () => { fresh(); cv.focus({ preventScroll: true }); };
$('#over-see').onclick = () => { leave(); $('#cheat').open = true; $('#cheat').scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); };
$('#torch').onclick = () => { raise(); cv.focus({ preventScroll: true }); };
addEventListener('keyup', e => { const k = KEY[e.code]; if (k) keys[k] = false; }); cv.addEventListener('blur', () => { if (!touch) keys = {}; });
document.querySelectorAll('#pad button').forEach(b => { b.onpointerdown = e => { e.preventDefault(); keys[b.dataset.m] = true; try { b.setPointerCapture(e.pointerId); } catch {} }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => keys[b.dataset.m] = false; b.oncontextmenu = e => e.preventDefault(); });
let drag = null;
cv.addEventListener('pointerdown', e => { if (!on) return; if (out && flight > 1) flight = Math.max(flight, 9.4); drag = [e.clientX, e.clientY]; cv.focus({ preventScroll: true }); try { cv.setPointerCapture(e.pointerId); } catch {} });
cv.addEventListener('pointermove', e => { if (!drag || !me || locked || out || busy !== null) return; me.a += (e.clientX - drag[0]) * .0052; me.p = Math.max(-.7, Math.min(.9, me.p + (e.clientY - drag[1]) * .004)); drag = [e.clientX, e.clientY]; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => drag = null);
// Stop drawing when nobody is looking
new IntersectionObserver(([e]) => { if (!ren || !pit.classList.contains('in')) return; on = e.isIntersecting; keys = {}; go(); }).observe(pit);
document.addEventListener('visibilitychange', () => { if (!ren || !pit.classList.contains('in')) return; on = !document.hidden; keys = {}; go(); });
}
