// What can be found in the labyrinth, and what can be made of it: a mirror, a needle, and the three things
// that alchemists thought everything was made of. They are mixed at a bench in the room that is on no map.
const Satchel = (() => {
  const KINDS = {
    mirror: ['A hand mirror', 'Silvered glass, in bronze. An old master wrote a note that can only be read in one of these.'],
    needle: ['Ariadne’s needle', 'It doesn’t care for the north. It points at the nearest thing you haven’t found.'],
    salt: ['Salt', 'The body of things, said the alchemists. It needs company, and a bench.'],
    sulphur: ['Sulphur', 'The soul of things, and the smell of this place. It needs company, and a bench.'],
    silver: ['Quicksilver', 'The spirit of things. It won’t stay still, and it needs a bench.'],
    fire: ['Greek fire', 'Three minutes of a greater torch. It never needs to rest, and he can’t bear it.'],
    shade: ['The helm of Hades', 'Drink it, and for three minutes he can’t see you, even if you stand in his way.'],
    sight: ['Owl’s water', 'Athena’s own bird drank this. The whole labyrinth opens in your head, and stays there.'],
    stone: ['The philosopher’s stone', 'They looked for it for a thousand years. Stand before any locked picture and use it: that code opens without an answer. Or keep it for the lock at the end, where it turns three rings. It works once.']
  };
  const ORDER = ['needle', 'mirror', 'salt', 'sulphur', 'silver', 'sulphur', 'silver', 'salt'], RAW = ['salt', 'sulphur', 'silver'], LAST = 180;
  // Which pair makes which potion changes at midnight. The wall of the secret room says it in the alchemists' own words:
  // salt is the body, sulphur the soul and quicksilver the spirit, as the cards of the three jars tell whoever reads them.
  const DOES = { fire: 'a greater fire', shade: 'an unseen man', sight: 'an open eye' }, PAIR = [['salt+sulphur', 'Body and soul'], ['salt+silver', 'Body and spirit'], ['silver+sulphur', 'Soul and spirit']];
  const TURNS = [['fire', 'shade', 'sight'], ['sight', 'fire', 'shade'], ['fire', 'sight', 'shade'], ['shade', 'fire', 'sight'], ['sight', 'shade', 'fire'], ['shade', 'sight', 'fire']]; // all six, so never the same two days running
  let MIX = {}, VERSE = ''; const recipes = day => { const to = Daily.pick(TURNS, day); MIX = { 'salt+silver+sulphur': 'stone' }; PAIR.forEach(([k], i) => MIX[k] = to[i]); VERSE = [...PAIR.map(([, w], i) => `${w}: ${DOES[to[i]]}.`), 'All three at once, and no lock holds.'].join('\n'); };
  const $ = q => document.querySelector(q), el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
  const blank = () => ({ has: {}, taken: [], gift: false, fire: 0, shade: 0, sight: false }); let S = blank(), X, T, things = [], faces = {}, bench = null, picks = [], brew = 0, made = null, turn = 0, got = 0, shown = '';

  // ---- Things made of glass, bronze and light
  const TINT = { salt: '#d9d3c4', sulphur: '#c08a1e', silver: '#b9bdc6', fire: '#d4481a', shade: '#3b3466', sight: '#a9b8d8', stone: '#7d1016' };
  const lin = c => new T.Color(c).convertSRGBToLinear(), lathe = (pts, n = 28) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), n);
  const make = kind => {
    const g = new T.Group(), put = (geo, m, x = 0, y = 0, z = 0, rx = 0, rz = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); g.add(o); return o; };
    const bronze = new T.MeshStandardMaterial({ color: lin('#8a6432'), roughness: .36, metalness: .75, emissive: lin('#1a0f04'), fog: false }), glass = new T.MeshStandardMaterial({ color: lin('#c9d2dc'), roughness: .06, metalness: .1, transparent: true, opacity: .26, side: T.DoubleSide, depthWrite: false, fog: false }), cork = new T.MeshStandardMaterial({ color: lin('#6b4a2b'), roughness: .95, fog: false });
    if (kind === 'mirror') {
      const ring = put(new T.TorusGeometry(.15, .022, 12, 48), bronze, 0, .34); ring.scale.y = 1.18; const face = put(new T.CircleGeometry(.145, 40), new T.MeshStandardMaterial({ color: lin('#aeb6c6'), roughness: .12, metalness: .9, emissive: lin('#39415a'), fog: false }), 0, .34, .004); face.scale.y = 1.18; const back = put(new T.CircleGeometry(.15, 40), bronze, 0, .34, -.012); back.scale.y = 1.18; back.rotation.y = Math.PI;
      put(new T.CylinderGeometry(.02, .026, .24, 14), bronze, 0, .05); put(new T.SphereGeometry(.033, 16, 12), bronze, 0, -.08); put(new T.SphereGeometry(.028, 16, 12), bronze, 0, .545); g.position.y = .1;
    } else if (kind === 'needle') {
      put(new T.CylinderGeometry(.17, .17, .05, 40), bronze, 0, .22, 0, Math.PI / 2 - .35); put(new T.TorusGeometry(.165, .018, 10, 40), bronze, 0, .222, .025, -.35); const dial = put(new T.CircleGeometry(.15, 40), new T.MeshStandardMaterial({ color: lin('#d3c199'), roughness: .7, fog: false }), 0, .23, .03, -.35);
      const pin = new T.Group(); for (const [s, c] of [[1, '#7a1620'], [-1, '#241a12']]) { const m = new T.Mesh(new T.ConeGeometry(.022, .12, 4), new T.MeshStandardMaterial({ color: lin(c), roughness: .5, fog: false })); m.position.y = s * .06; if (s < 0) m.rotation.z = Math.PI; pin.add(m); } pin.position.z = .012; dial.add(pin); g.pin = pin; put(new T.TorusGeometry(.035, .01, 8, 20), bronze, 0, .41, -.05);
    } else if (kind === 'stone') {
      const geo = new T.IcosahedronGeometry(.13, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .16 * Math.sin(p.getX(i) * 41 + p.getY(i) * 23 + p.getZ(i) * 31); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 1.15, p.getZ(i) * k); } geo.computeVertexNormals(); put(geo, new T.MeshStandardMaterial({ color: lin('#8c1219'), roughness: .18, metalness: .25, emissive: lin('#5a0509'), flatShading: true, fog: false }), 0, .2);
    } else {
      const raw = RAW.includes(kind), m = new T.MeshStandardMaterial({ color: lin(TINT[kind]), roughness: kind === 'silver' ? .12 : raw ? .9 : .25, metalness: kind === 'silver' ? .95 : 0, emissive: lin(TINT[kind]).multiplyScalar(raw ? .10 : .55), fog: false });
      if (raw) { put(lathe([[0, .02], [.082, .02], [.088, .05], [.088, .21], [.07, .225], [0, .23]]), m); put(lathe([[0, 0], [.095, 0], [.102, .03], [.102, .27], [.085, .31], [.045, .335], [.042, .38], [.056, .392]]), glass); put(new T.CylinderGeometry(.042, .036, .07, 18), cork, 0, .405); }
      else { put(lathe([[0, .02], [.06, .025], [.115, .075], [.128, .13], [.116, .165], [0, .168]]), m); put(lathe([[0, 0], [.065, .005], [.13, .065], [.145, .14], [.12, .215], [.055, .265], [.038, .3], [.036, .39], [.05, .4]]), glass); put(new T.CylinderGeometry(.036, .03, .07, 18), cork, 0, .41); put(new T.TorusGeometry(.04, .007, 8, 24), bronze, 0, .33, 0, Math.PI / 2); }
    }
    return g;
  };
  // A portrait of each, drawn once, for the bag at the bottom of the screen
  const portraits = () => {
    const sc = new T.Scene(), c = new T.PerspectiveCamera(26, 1, .1, 10), l = new T.PointLight('#ffdcae', 3.2, 9), l2 = new T.PointLight('#8fa4d8', 2.2, 9), W = 176; sc.background = new T.Color('#000'); c.position.set(0, .3, 1.45); c.lookAt(0, .22, 0); l.position.set(.9, 1.2, 1.5); l2.position.set(-1.3, .1, .9); sc.add(l, l2); X.ren.setPixelRatio(1); X.ren.setSize(W, W, false);
    for (const name of [...Object.keys(KINDS), 'dial']) { const k = name === 'dial' ? 'needle' : name, g = make(k); g.rotation.y = k === 'mirror' ? .25 : .3; if (g.pin) { g.pin.visible = name === 'needle'; g.pin.rotation.z = -.7; } if (k === 'mirror') { g.scale.setScalar(.82); g.position.y = .06; } sc.add(g); X.ren.render(sc, c); sc.remove(g); const f = faces[name] = document.createElement('canvas'), q = f.getContext('2d', { willReadFrequently: true }); f.width = f.height = W; q.drawImage(X.cv, 0, 0, W, W, 0, 0, W, W); const d = q.getImageData(0, 0, W, W); for (let i = 0; i < d.data.length; i += 4) d.data[i + 3] = Math.min(255, Math.max(d.data[i], d.data[i + 1], d.data[i + 2]) * 6); q.putImageData(d, 0, 0); g.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); }
  };
  const face = k => { const c = document.createElement('canvas'); c.width = c.height = 176; c.getContext('2d').drawImage(faces[k], 0, 0); c.setAttribute('aria-hidden', 'true'); return c; };

  // ---- Where they stand: on a stone shelf, each against a wall with nothing else on it
  const places = () => {
    const free = c => X.stone.faces.find(f => f.cell[0] === c[0] && f.cell[1] === c[1] && !f.say && !f.bones && !f.torch && !f.picture), out = [];
    for (const c of X.spots) { if (out.length === ORDER.length) break; if (c[0] === X.key[0] && c[1] === X.key[1]) continue; const f = free(c); if (f) out.push([c, f]); }
    things = out.map(([c, f], i) => {
      const k = ORDER[i], g = new T.Group(), it = make(k); g.position.set(f.X + f.n[0] * .52, 1.16, f.Z + f.n[1] * .52); g.rotation.y = Math.atan2(f.n[0], f.n[1]);
      const ledge = new T.Mesh(new T.BoxGeometry(.72, .13, .56), X.stone.slab.clone()), prop = new T.Mesh(new T.BoxGeometry(.3, .3, .34), ledge.material); ledge.material.color.multiplyScalar(.8); ledge.position.y = -.07; prop.position.set(0, -.28, -.1); ledge.receiveShadow = true;
      const glow = new T.Sprite(X.stone.sheen(k === 'silver' || k === 'mirror' ? '#9db0dc' : '#ffb765', .34)); glow.scale.setScalar(1.7); glow.position.set(0, .26, .02); it.scale.setScalar(1.15); g.add(ledge, prop, glow, it); g.it = it; g.glow = glow; X.scene.add(g); return { k, c, g, i, seen: false };
    });
    look();
  };
  const look = () => things.forEach(t => { t.g.it.visible = t.g.glow.visible = !S.taken.includes(t.i); });

  // ---- The bench, against the north wall of the secret room
  const furnish = () => {
    const { INSIDE, EAST, ZD, DEEP } = X.stone.room, x = (INSIDE + EAST) / 2, z = ZD - DEEP + .95, g = new T.Group(), slab = X.stone.slab, add = (geo, m, a, b, c, ry = 0) => { const o = new T.Mesh(geo, m); o.position.set(a, b, c); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    g.position.set(x, 0, z); const pale = slab.clone(); pale.color.multiplyScalar(.9); add(new T.BoxGeometry(2.9, .14, .95), pale, 0, .95, 0); for (const s of [-1, 1]) for (const [y, w] of [[.13, .56], [.4, .48], [.68, .54]]) add(new T.BoxGeometry(w, .27, .72), slab, s * 1.02, y, 0, s * y * .05);
    const iron = new T.MeshStandardMaterial({ color: lin('#231d19'), roughness: .5, metalness: .6 }), glass = new T.MeshStandardMaterial({ color: lin('#cfd8e6'), roughness: .05, metalness: .1, transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false });
    for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .5, leg = add(new T.CylinderGeometry(.012, .012, .36, 8), iron, Math.cos(a) * .15, 1.19, Math.sin(a) * .15); leg.rotation.set(Math.sin(a) * .16, 0, -Math.cos(a) * .16); } const ring = add(new T.TorusGeometry(.125, .013, 8, 30), iron, 0, 1.365, 0); ring.rotation.x = Math.PI / 2;
    // The flask over the flame, the helm on top of it, and the long neck that leads to a second flask
    const ink = new T.MeshStandardMaterial({ color: lin('#6b6258'), roughness: .2, emissive: lin('#000'), transparent: true, opacity: .93 }), pool = add(new T.SphereGeometry(.172, 32, 20, 0, 6.3, 1.45, 1.7), ink, 0, 1.53, 0), skin = add(new T.CircleGeometry(.17, 32), ink, 0, 1.55, 0); skin.rotation.x = -Math.PI / 2; pool.castShadow = false;
    const neck = lathe([[0, -.195], [.09, -.175], [.165, -.1], [.195, 0], [.165, .1], [.085, .17], [.06, .22], [.058, .42], [.1, .46], [.12, .53], [.09, .61], [0, .64]], 36); add(neck, glass, 0, 1.55, 0);
    const pipe = new T.CatmullRomCurve3([[.08, 2.1, 0], [.3, 2.06, .02], [.55, 1.78, .03], [.74, 1.42, .03]].map(p => new T.Vector3(...p))); add(new T.TubeGeometry(pipe, 30, .022, 10), glass, 0, 0, 0); add(lathe([[0, 0], [.075, .005], [.12, .07], [.1, .16], [.045, .21], [.04, .36]], 28), glass, .76, 1.02, .03); const drip = new T.MeshStandardMaterial({ color: lin('#8a6432'), roughness: .2, emissive: lin('#1b1006') }); add(lathe([[0, .012], [.07, .016], [.105, .06], [.1, .09], [0, .092]], 24), drip, .76, 1.02, .03);
    // Three jars, a mortar and a candle
    const jars = {}; RAW.forEach((k, i) => { const j = make(k); j.position.set(-1.18 + i * .3, 1.02, .08 - (i % 2) * .12); j.scale.setScalar(.95); g.add(j); jars[k] = j; }); add(lathe([[0, 0], [.07, 0], [.06, .03], [.1, .06], [.125, .15], [.11, .15], [.08, .06], [0, .05]], 26), slab, 1.2, 1.02, .12); const pestle = add(new T.CylinderGeometry(.014, .026, .26, 12), slab, 1.23, 1.2, .1); pestle.rotation.z = -.5;
    const spark = k => { const s = new T.Sprite(new T.SpriteMaterial({ map: X.stone.flame, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); s.position.set((k - 1) * .05, 1.14, .02); g.add(s); return s; }, flames = [0, 1, 2].map(spark), glow = new T.Sprite(X.stone.sheen('#ffae5a', .12)); glow.scale.setScalar(1.8); glow.position.set(0, 1.5, .1); g.add(glow);
    const puffs = [...Array(26)].map((_, i) => { const s = new T.Sprite(X.stone.sheen('#fff', 0)); s.r = [Math.random(), Math.random(), Math.random(), i < 14]; g.add(s); return s; });
    // The recipes, cut into the wall across from it
    const c = document.createElement('canvas'); c.width = 768; c.height = 352; X.stone.carve(c.getContext('2d'), VERSE); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const board = new T.Mesh(new T.BoxGeometry(3.6, 1.65, .2), new T.MeshStandardMaterial({ map: t, roughness: .85, color: lin('#c9bda8') })); board.position.set(x, 2.2, ZD + DEEP - .26); board.rotation.y = Math.PI; X.scene.add(board);
    X.scene.add(g); bench = { g, x, z, ink, drip, flames, glow, puffs, jars, lit: 0, from: lin('#6b6258'), to: lin('#6b6258') };
  };
  // Daedalus left one jar of each on his bench, so the stone is always within reach. Once they are in the bag, they only stand there while somebody works
  let working = false; const shelf = () => { if (bench) for (const k of RAW) bench.jars[k].visible = !S.gift || working && (S.has[k] || 0) > 0 && !picks.includes(k); };

  // ---- The bag at the bottom of the screen
  const own = () => Object.keys(KINDS).filter(k => S.has[k]);
  const bag = () => {
    const now = own(), sig = now.map(k => k + S.has[k]).join(); if (sig === shown) return; const was = new Set(shown.split(',').map(s => s.replace(/\d+$/, ''))); shown = sig;
    $('#bag').replaceChildren(...now.map((k, i) => { const b = el('button', { onclick: () => { use(k); X.cv.focus({ preventScroll: true }); } }, face(k === 'needle' ? 'dial' : k)); b.dataset.k = k; b.title = KINDS[k][0]; b.setAttribute('aria-label', `${KINDS[k][0]}${S.has[k] > 1 ? `, ${S.has[k]}` : ''}`); if (k === 'needle') b.append(el('i', { className: 'pin' })); if (S.has[k] > 1) b.append(el('b', { textContent: S.has[k] })); if (!X.touch) b.append(el('kbd', { textContent: i + 1 })); if (!was.has(k)) b.classList.add('new'); return b; }));
  };
  const show = (k, words) => { const g = $('#got'); g.replaceChildren(face(k), el('div', {}, el('b', { textContent: KINDS[k][0] }), el('span', { textContent: words || KINDS[k][1] }))); g.classList.remove('in'); void g.offsetWidth; g.classList.add('in'); got = 6.5; };
  const give = k => { S.has[k] = (S.has[k] || 0) + 1; bag(); show(k); shelf(); X.save(); };
  const spend = k => { S.has[k]--; if (!S.has[k]) delete S.has[k]; bag(); shelf(); X.save(); };
  const use = k => {
    if (!S.has[k] || X.stuck()) return; if (k === 'fire') { spend(k); S.fire = LAST; X.whisper('The torch roars. Let him come.'); X.flare(); }
    else if (k === 'shade') { spend(k); S.shade = LAST; X.whisper('Your hands fade first. He can’t see you now.'); }
    else if (k === 'sight') { spend(k); S.sight = true; X.whisper('Every corridor opens behind your eyes.'); }
    else if (k === 'stone') { if (!X.melt()) show(k, 'Keep it for the code you can’t break. Stand before that picture, and use it there.'); return; } else show(k, RAW.includes(k) ? `${KINDS[k][1]}${X.opened() ? '' : ' There’s one behind a wall in here, and an iron key that opens it.'}` : KINDS[k][1]); X.save();
  };

  // ---- Working at the bench
  const say = t => $('#brew-said').textContent = t;
  const jars = () => {
    $('#jars').replaceChildren(...RAW.map(k => { const n = S.has[k] || 0, on = picks.includes(k), b = el('button', { disabled: !n || brew > 0, onclick: () => { on ? picks.splice(picks.indexOf(k), 1) : picks.push(k); jars(); pour(); } }, face(k), el('span', { textContent: KINDS[k][0] }), el('b', { textContent: n - (on ? 1 : 0) })); b.setAttribute('aria-pressed', on); return b; })); $('#light').disabled = !picks.length || brew > 0; shelf();
  };
  const pour = () => { const c = lin('#6b6258'); if (picks.length) { c.setRGB(0, 0, 0); for (const k of picks) c.add(lin(TINT[k]).multiplyScalar(1 / picks.length)); } bench.from.copy(bench.ink.color); bench.to.copy(c); say(picks.length ? picks.length === 1 ? `${KINDS[picks[0]][0]} goes into the flask. Something else, perhaps?` : 'They touch, and begin to turn. Light the fire.' : 'Put something in the flask.'); };
  const light = () => { if (brew || !picks.length) return; if (picks.length === 1) { say('One thing alone only gets hot. The verse behind you says what belongs together.'); return; } made = MIX[[...picks].sort().join('+')]; brew = .001; bench.from.copy(bench.ink.color); bench.to.copy(lin(TINT[made])); say('The fire takes. Don’t breathe in.'); jars(); };
  const open = () => { const gift = !S.gift; if (gift) { S.gift = true; for (const k of RAW) S.has[k] = (S.has[k] || 0) + 1; bag(); X.save(); } working = true; picks = []; brew = 0; made = null; const any = RAW.some(k => S.has[k]); $('#brew').classList.add('in'); jars(); bench.ink.color.copy(lin('#6b6258')); pour(); if (gift) say('Daedalus left one jar of each, and now they’re yours. Two make a potion. All three make the philosopher’s stone.'); else if (!any) say('You have nothing to mix yet. Salt, sulphur and quicksilver stand on shelves around the labyrinth, two of each.'); (any ? $('#jars button:not(:disabled)') : $('#step-back')).focus({ preventScroll: true }); };
  const close = () => { if (brew) return false; working = false; picks = []; $('#brew').classList.remove('in'); shelf(); return true; };
  const boil = (dt, clock) => {
    const b = bench, hot = brew > 0; if (hot) brew += dt; const k = hot ? Math.min(1, brew / 3.6) : 1, still = X.still; b.lit += ((hot ? 1 : .25) - b.lit) * Math.min(1, dt * 3); b.ink.color.copy(b.from).lerp(b.to, hot ? k * k : Math.min(1, dt * 3)); if (!hot) b.from.copy(b.ink.color); b.ink.emissive.copy(b.ink.color).multiplyScalar(hot ? .1 + .5 * k : .08);
    b.flames.forEach((f, i) => { const s = still ? 1 : 1 + .2 * Math.sin(clock * (9 + i * 2) + i); f.material.opacity = b.lit; f.scale.set(.1 * (2 - s) * (.5 + b.lit * .5), (.2 - Math.abs(i - 1) * .06) * s * (.4 + b.lit * .7), 1); }); b.glow.material.opacity = .1 + .3 * b.lit * (hot ? 1 : .3);
    b.puffs.forEach(p => { const [u, v, w, drop] = p.r, t = ((still ? 0 : clock) * (drop ? .9 : .35) * (.7 + v * .6) + u) % 1, a = w * 6.28; p.material.opacity = hot ? (drop ? .85 : .2) * Math.sin(t * Math.PI) * k : 0; if (drop) { p.position.set(Math.cos(a) * .1 * v, 1.42 + t * .14, .05 + Math.sin(a) * .1 * v); p.scale.setScalar(.018 + .02 * w); } else { p.position.set(Math.cos(a + t * 3) * .05 + t * .1, 2.1 + t * .9, 0); p.scale.setScalar(.2 + t * .7); } });
    if (hot && brew > 3.9) { const k2 = made; brew = 0; for (const p of picks) { S.has[p]--; if (!S.has[p]) delete S.has[p]; } picks = []; X.flare(); give(k2); b.from.copy(b.ink.color); b.to.copy(lin('#6b6258')); say(`${KINDS[k2][0]}. ${RAW.some(r => S.has[r]) ? 'There is something left to mix.' : 'That was the last of it.'}`); jars(); $('#step-back').focus({ preventScroll: true }); }
  };
  const clockOf = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  return {
    KINDS, get mix() { return MIX; }, get state() { return S; }, has: k => !!S.has[k], left: () => things.filter(t => !S.taken.includes(t.i)), raw: () => S.taken.filter(i => RAW.includes(ORDER[i])).length, get working() { return brew > 0; }, get bench() { return bench; },
    build(ctx) { X = ctx; T = ctx.T; shown = ''; recipes(ctx.day); portraits(); places(); furnish(); bag(); shelf(); },
    load(s) { S = Object.assign(blank(), s && typeof s === 'object' ? { has: Object.fromEntries(Object.entries(s.has || {}).filter(([k, n]) => KINDS[k] && n > 0).map(([k, n]) => [k, Math.min(9, n | 0)])), taken: (Array.isArray(s.taken) ? s.taken : []).filter(i => ORDER[i]), fire: +s.fire || 0, shade: +s.shade || 0, sight: !!s.sight, gift: !!s.gift } : {}); if (X) { shown = '?'; bag(); look(); shelf(); } },
    reset() { this.load(null); $('#power').textContent = ''; $('#got').classList.remove('in'); }, use, spend, open, close, light,
    key(n) { const k = own()[n - 1]; if (k) use(k); },
    // Every frame: what stands on the shelves, what is running out, and where the needle points
    tick(dt, clock, me, steps, goals, busy) {
      if (got > 0 && (got -= dt) <= 0) $('#got').classList.remove('in');
      for (const t of things) { if (S.taken.includes(t.i)) continue; const d = Math.hypot(t.g.position.x - me.x, t.g.position.z - me.y); if (!X.still) { t.g.it.rotation.y = Math.sin(clock * .6 + t.i) * .5; t.g.glow.material.opacity = .28 + .1 * Math.sin(clock * 1.9 + t.i); } if (busy) continue; if (d < 8 && steps(t.c) < 3) t.seen = true; if (d < 1.95 && steps(t.c) < 2) { S.taken.push(t.i); look(); give(t.k); X.took(t.k); } }
      if (X.stone.lamp.intensity > 0) boil(dt, clock);
      if (!busy) for (const k of ['fire', 'shade']) if (S[k] > 0) { S[k] = Math.max(0, S[k] - dt); if (!S[k]) { X.whisper(k === 'fire' ? 'The torch is only a torch again.' : 'You can see your hands again. So can he.'); X.save(); } }
      const words = [S.fire && `Greek fire ${clockOf(S.fire)}`, S.shade && `Unseen ${clockOf(S.shade)}`].filter(Boolean).join('   '), p = $('#power'); if (p.textContent !== words) p.textContent = words;
      if (S.has.needle) { const g = goals.map(([x, y]) => [x - me.x, y - me.y]).sort((a, b) => Math.hypot(...a) - Math.hypot(...b))[0], pin = $('#bag .pin'); if (pin) { const want = g ? Math.atan2(g[0], -g[1]) + me.a : clock * 2; turn += Math.atan2(Math.sin(want - turn), Math.cos(want - turn)) * Math.min(1, dt * 4); pin.style.transform = `rotate(${(turn + (X.still ? 0 : Math.sin(clock * 3.1) * .05)).toFixed(3)}rad)`; } }
    }
  };
})();
