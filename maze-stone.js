// The stonework of the labyrinth. Every wall is built from the depth of a real photographed wall, so the stones
// stand out and catch the torch; then come corner stones, arches, tablets, and walls of bone from under Paris.
const Masonry = {
  async build(T, scene, haze, { N, SIDE, U, H, wall, at, nooks, herbs, door, clues, start, walls, light, still }) {
    let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, M = new T.Matrix4(), Q = new T.Quaternion(), V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0), DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const depth = async name => { const i = await Plates.get(name), c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height, m = n => (n % 1 + 1) % 1;
      return (u, v) => { const x = m(u) * w, y = m(1 - v) * h, a = Math.floor(x), b = Math.floor(y), p = (i, j) => d[((b + j) % h * w + (a + i) % w) * 4], s = x - a, t = y - b; return ((p(0, 0) * (1 - s) + p(1, 0) * s) * (1 - t) + (p(0, 1) * (1 - s) + p(1, 1) * s) * t) / 255; }; };
    const [stone, bone, boneImg, slabImg, slabRelief] = await Promise.all([depth('wall-height'), depth('bones-height'), Plates.get('bones'), Plates.get('slab'), Plates.get('slab-relief')]);
    const tex = (img, colour) => { const t = new T.Texture(img); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (colour) t.encoding = T.sRGBEncoding; t.needsUpdate = true; return t; }, same = (a, b) => a[0] === b[0] && a[1] === b[1];

    // The passage behind the secret door is built like any other, and then closed with a slab of the same stone
    const gate = at(SIDE - 1, door[1]); wall[gate] = 0;
    // Every face of wall that somebody can stand in front of
    const faces = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!wall[at(x, y)]) for (const [a, b] of DIRS) if (wall[at(x + a, y + b)]) faces.push({ cell: [x, y], a, b, n: [-a, -b], X: (x + a / 2) * U, Z: (y + b / 2) * U, end: !wall[at(x - a, y - b)], picture: nooks.some(n => same(n, [x, y]) && !wall[at(x - a, y - b)]) });
    const shut = [{ cell: door, a: 1, b: 0, n: [-1, 0], X: (SIDE - 1.5) * U, Z: door[1] * U }, { cell: [SIDE, door[1]], a: -1, b: 0, n: [1, 0], X: (SIDE - .5) * U, Z: door[1] * U }];
    // Tablets go where a corridor ends and people look up; bones wherever there is a quiet stretch
    const taken = [], far = (f, d) => taken.every(t => Math.hypot(t.X - f.X, t.Z - f.Z) > d), plain = f => !f.picture && f.cell[0] < SIDE - 1 && f.cell[0] % 2 && f.cell[1] % 2 && ![...nooks, ...herbs, start, door].some(c => same(c, f.cell)), order = faces.map(f => [rnd(), f]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
    let first = [...start]; const go = DIRS.find(([a, b]) => !wall[at(start[0] + a, start[1] + b)]); while (!wall[at(first[0] + go[0], first[1] + go[1])]) first = [first[0] + go[0], first[1] + go[1]];
    const SAYINGS = ['Abandon all hope,\nye who enter here', ...clues], opening = faces.find(f => same(f.cell, first) && f.a === go[0] && f.b === go[1]);
    if (opening) { opening.say = SAYINGS[0]; taken.push(opening); } let n = 1; for (const f of order) if (n < SAYINGS.length && plain(f) && f.end && far(f, 8)) { f.clue = n - 1; f.say = SAYINGS[n++]; taken.push(f); }
    n = 0; for (const f of order) if (n < 9 && plain(f) && !f.say && far(f, 5.5)) { f.bones = true; n++; taken.push(f); }

    const nx = light ? 16 : 28, ny = light ? 22 : 38, parts = {}, w2 = 1.16, lo = .82, hi = 2.18;
    const sheet = (parts, key) => parts[key] ||= { p: [], u: [], c: [], i: [] };
    for (const f of [...faces, ...shut]) {
      const g = sheet(parts, shut.includes(f) ? 'door' : `${Math.floor(f.cell[0] / 5)}-${Math.floor(f.cell[1] / 5)}`), tx = f.n[1], tz = -f.n[0], line = (f.a ? f.X : f.Z) / U, base = g.p.length / 3;
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
        const s = (i / nx - .5) * U, h = j / ny * H, along = (f.a ? f.Z + tz * s : f.X + tx * s), u = along / 4 + line * .37, v = h / 4 + line * .21, k = stone(u, v), slow = Math.sin(along * .9 + line * 3) * Math.sin(h * 1.3 + line);
        let d = f.picture ? k * .03 : .03 + k * .24 + slow * .04; if (f.bones && Math.abs(s) < w2 && h > lo && h < hi) d = -.42;
        g.p.push(f.X + tx * s + f.n[0] * d, h, f.Z + tz * s + f.n[1] * d); g.u.push(u, v);
        const damp = Math.min(1, .5 + h / 2.4 + slow * .14), dark = (.3 + .62 * k ** .8) * damp * (.9 + .1 * Math.sin(along * .37 + h * .6)); g.c.push(dark * (.93 + .07 * damp), dark * (.95 + .03 * damp), dark);
        if (i < nx && j < ny) { const o = base + j * (nx + 1) + i; g.i.push(o, o + 1, o + nx + 2, o, o + nx + 2, o + nx + 1); }
      }
    }
    walls.vertexColors = true; const mesh = (g, m) => { const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(g.p, 3)); b.setAttribute('uv', new T.Float32BufferAttribute(g.u, 2)); if (g.c.length) b.setAttribute('color', new T.Float32BufferAttribute(g.c, 3)); b.setIndex(g.i); b.computeVertexNormals(); const o = new T.Mesh(b, m); o.castShadow = o.receiveShadow = true; scene.add(o); return o; };
    const slide = new T.Group(); scene.add(slide); for (const k in parts) { const m = mesh(parts[k], walls); if (k === 'door') { slide.add(m); m.castShadow = false; } }

    // Bones, set back into the wall behind a frame of cut stone
    const boneMat = new T.MeshStandardMaterial({ map: tex(boneImg, true), roughness: .8, color: '#a3978a' }), B = { p: [], u: [], c: [], i: [] }, bx = light ? 60 : 110, by = light ? 34 : 64;
    const cut = [], block = (x, y, z, turn, tilt, sx, sy, sz, shade) => cut.push([x, y, z, turn, tilt, sx, sy, sz, shade ?? .55 + rnd() * .3]);
    for (const f of faces) if (f.bones) {
      const tx = f.n[1], tz = -f.n[0], base = B.p.length / 3, turn = Math.atan2(f.n[0], f.n[1]), flip = rnd() < .5, on = (s, h, d, ...r) => block(f.X + tx * s + f.n[0] * d, h, f.Z + tz * s + f.n[1] * d, turn, 0, ...r);
      for (let j = 0; j <= by; j++) for (let i = 0; i <= bx; i++) { const u = i / bx, v = j / by, s = (u - .5) * w2 * 2.04, h = lo + (hi - lo) * v, U2 = (flip ? 1 - u : u) * .98 + .01, d = -.13 + (bone(U2, Math.min(.995, v)) + bone(U2 + .012, Math.min(.98, v + .015)) + bone(U2 - .012, Math.max(.01, v - .015))) / 3 * .1; B.p.push(f.X + tx * s + f.n[0] * d, h, f.Z + tz * s + f.n[1] * d); B.u.push(U2, v); if (i < bx && j < by) { const o = base + j * (bx + 1) + i; B.i.push(o, o + 1, o + bx + 2, o, o + bx + 2, o + bx + 1); } }
      for (const e of [-1, 0, 1]) { on(e * .96, hi + .13 + (e ? 0 : .04), .02, .94, e ? .3 : .38, e ? .66 : .74); on(e * .94, lo - .1, .08, .925, .2, .74); } for (const e of [-1, 1]) for (let r = 0; r < 3; r++) on(e * (w2 + .1), lo + (r + .5) * (hi - lo) / 3, .02, .26 + (r % 2) * .07, (hi - lo) / 3 - .015, .62);
    }
    mesh(B, boneMat);

    // Corner stones, laid long and short in turn
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (wall[at(x, y)]) for (const a of [-1, 1]) for (const b of [-1, 1]) if (x + a >= 0 && x + a < N && y + b >= 0 && y + b < N && !wall[at(x + a, y)] && !wall[at(x, y + b)]) for (let r = 0; r < 9; r++) { const s = .54 + rnd() * .05, l = r % 2 ? .3 : 0; block((x + a / 2) * U - a * l / 2, (r + .5) * .49, (y + b / 2) * U - b * (.3 - l) / 2, (rnd() - .5) * .05, 0, s + l, .475, s + .3 - l); }
    // A broken line of stones along the top of every wall
    for (const f of faces) { const tx = f.n[1], tz = -f.n[0], turn = Math.atan2(f.n[0], f.n[1]); for (let s = -1.5; s < 1.45;) { const l = Math.min(1.5 - s, .5 + rnd() * .6), h = .16 + rnd() ** 2 * .62, m = s + l / 2; block(f.X + tx * m - f.n[0] * .2, H + h / 2 - .08, f.Z + tz * m - f.n[1] * .2, turn + (rnd() - .5) * .08, (rnd() - .5) * .06, l * .98, h, .72); s += l; } }
    // Pointed arches: one before every picture, and some along the way
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      if (wall[at(x, y)] || (x % 2 && y % 2)) continue; const across = !!wall[at(x - 1, y)], chapel = x === SIDE - 1 || nooks.some(k => Math.abs(k[0] - x) + Math.abs(k[1] - y) === 1); if (x >= SIDE) continue; if (!chapel && rnd() > .3) continue;
      const turn = across ? 0 : Math.PI / 2, put = (s, h, tilt, sx, sy, sz) => block(x * U + (across ? s : 0), h, y * U + (across ? 0 : -s), turn, tilt, sx, sy, sz), R = 2.017, c = .517;
      for (const e of [-1, 1]) { for (let r = 0; r < 4; r++) put(e * 1.42, (r + .5) * .54, 0, .42 + (r % 2) * .06, .525, .62 + (r % 2) * .1); put(e * 1.38, 2.2, 0, .56, .12, .8); for (let r = 0; r < 6; r++) { const q = 1.27 * (r + .5) / 6; put(e * (Math.cos(q) * (R - .02) - c), 2.26 + Math.sin(q) * (R - .02), e * q, .4, .425, .6 + (r % 2) * .06); } } put(0, 4.22, 0, .34, .56, .76);
    }
    const slab = new T.MeshStandardMaterial({ map: tex(slabImg, true), normalMap: tex(slabRelief), roughness: .92, color: '#827e78' }), stones = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), slab, cut.length), tint = new T.Color();
    cut.forEach(([x, y, z, turn, tilt, a, b, c, shade], i) => { Q.setFromEuler(new T.Euler(0, turn, tilt, 'YXZ')); stones.setMatrixAt(i, M.compose(V(x, y, z), Q, V(a, b, c))); stones.setColorAt(i, tint.setRGB(shade, shade * .97, shade * .92)); }); stones.castShadow = stones.receiveShadow = true; stones.frustumCulled = false; scene.add(stones);
    const built = (x, y) => wall[at(x, y)] && (x < SIDE && y < SIDE || Math.abs(y - door[1]) < 3); let count = 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (built(x, y)) count++; const caps = new T.InstancedMesh(new T.BoxGeometry(U, .1, U), slab, count); let i = 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (built(x, y)) { caps.setColorAt(i, tint.set('#8a857c')); caps.setMatrixAt(i++, M.makeTranslation(x * U, H - .04, y * U)); } caps.castShadow = caps.receiveShadow = true; caps.frustumCulled = false; scene.add(caps);

    // Words cut into stone. The clues are cut again when the name changes.
    const carve = (g, say) => {
      g.drawImage(slabImg, 0, 0, slabImg.width, slabImg.height * .46, 0, 0, 768, 352); g.fillStyle = '#6d6252b0'; g.fillRect(0, 0, 768, 352); g.strokeStyle = '#1a1510a0'; g.lineWidth = 3; g.strokeRect(20, 20, 728, 312);
      const lines = say.split('\n'), size = lines.length > 1 ? 74 : 96; g.font = `${size}px "IM Fell English",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((l, k) => { const y = 180 + (k - (lines.length - 1) / 2) * size * 1.12; g.fillStyle = '#d9cbb080'; g.fillText(l, 386, y + 3); g.fillStyle = '#120d08'; g.fillText(l, 384, y); });
    };
    for (const f of faces) if (f.say) {
      const c = document.createElement('canvas'); c.width = 768; c.height = 352; carve(f.pen = c.getContext('2d'), f.say); const t = f.ink = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const o = new T.Mesh(new T.BoxGeometry(1.9, .87, .2), new T.MeshStandardMaterial({ map: t, roughness: .85, color: '#c9bda8' })); o.position.set(f.X + f.n[0] * .24, 1.95, f.Z + f.n[1] * .24); o.rotation.y = Math.atan2(f.n[0], f.n[1]); o.receiveShadow = true; scene.add(o);
    }

    // The slab that closes the passage: a cap on top, a keyhole in iron, and light that finds the cracks when the key is near
    const lid = new T.Mesh(new T.BoxGeometry(U, .1, U), slab); lid.position.set((SIDE - 1) * U, H - .04, door[1] * U); slide.add(lid);
    const kc = document.createElement('canvas'); kc.width = 96; kc.height = 160; { const g = kc.getContext('2d'); g.fillStyle = '#4a453d'; g.beginPath(); g.ellipse(48, 80, 42, 74, 0, 0, 7); g.fill(); for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? '#0000002c' : '#c9b48a18'; g.fillRect(rnd() * 96, rnd() * 160, 2, 2); } g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.ellipse(48, 80, 42, 74, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#17130e'; g.lineWidth = 4; g.beginPath(); g.ellipse(48, 80, 38, 70, 0, 0, 7); g.stroke(); g.fillStyle = '#030203'; g.beginPath(); g.arc(48, 66, 14, 0, 7); g.fill(); g.beginPath(); g.moveTo(43, 68); g.lineTo(53, 68); g.lineTo(60, 116); g.lineTo(36, 116); g.fill(); for (const y of [22, 138]) { g.beginPath(); g.arc(48, y, 5, 0, 7); g.fill(); } }
    const kt = new T.CanvasTexture(kc); kt.encoding = T.sRGBEncoding; const hole = new T.Mesh(new T.PlaneGeometry(.21, .35), new T.MeshStandardMaterial({ map: kt, transparent: true, roughness: .5, metalness: .4 })); hole.position.set((SIDE - 1.5) * U - .31, 1.5, door[1] * U); hole.rotation.y = -Math.PI / 2; slide.add(hole);
    const seam = new T.Group(); seam.material = new T.MeshBasicMaterial({ map: haze, color: '#8fa6dc', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, fog: false, side: T.DoubleSide }); for (const e of [-1, 1]) { const m = new T.Mesh(new T.PlaneGeometry(.34, 5.4), seam.material); m.position.set((SIDE - 1.5) * U - .33, 2, door[1] * U + e * 1.4); m.rotation.y = -Math.PI / 2; seam.add(m); } { const m = new T.Mesh(new T.PlaneGeometry(3.6, .5), seam.material); m.position.set((SIDE - 1.5) * U - .36, .1, door[1] * U); m.rotation.y = -Math.PI / 2; seam.add(m); } seam.visible = false; scene.add(seam);
    // Dust that falls while the slab goes down
    const grits = [...Array(light ? 10 : 18)].map(() => { const s = new T.Sprite(new T.SpriteMaterial({ map: haze, color: '#a39a8c', transparent: true, opacity: 0, depthWrite: false })); s.r = [rnd(), rnd(), rnd()]; s.visible = false; scene.add(s); return s; });
    // Candles in the room behind it, burnt down to different heights
    const wax = new T.MeshStandardMaterial({ color: '#cdb98f', roughness: .6, emissive: '#6b3c12', emissiveIntensity: .55 }), flames = [], spots = []; for (let i = 0; i < 26; i++) { const far = i < 12, e = i % 2 ? 1 : -1; spots.push(far ? [(SIDE + 1.5) * U - .55 - rnd() * .5, door[1] * U + e * (1.9 + rnd() * 2.1)] : [(SIDE - .2 + rnd() * 1.4) * U, door[1] * U + e * (1.5 * U - .45 - rnd() * .45)]); }
    const sticks = new T.InstancedMesh(new T.CylinderGeometry(1, 1.08, 1, 14), wax, spots.length); sticks.frustumCulled = false; sticks.receiveShadow = true; scene.add(sticks);
    const fc = document.createElement('canvas'); fc.width = 64; fc.height = 128; { const g = fc.getContext('2d'), f = g.createRadialGradient(32, 92, 2, 32, 74, 56); f.addColorStop(0, '#fffbe8'); f.addColorStop(.3, '#ffd98a'); f.addColorStop(.62, '#f0862a'); f.addColorStop(1, '#a0300000'); g.fillStyle = f; g.filter = 'blur(2px)'; g.beginPath(); g.moveTo(32, 6); g.bezierCurveTo(40, 44, 54, 66, 50, 96); g.bezierCurveTo(47, 120, 17, 120, 14, 96); g.bezierCurveTo(10, 66, 24, 44, 32, 6); g.fill(); } const ft = new T.CanvasTexture(fc); ft.encoding = T.sRGBEncoding;
    spots.forEach(([x, z], i) => { const h = .12 + rnd() * .5, w = .035 + rnd() * .03; sticks.setMatrixAt(i, M.compose(V(x, h / 2, z), Q.set(0, 0, 0, 1), V(w, h, w))); const s = new T.Sprite(new T.SpriteMaterial({ map: ft, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); s.scale.set(.1, .2, 1); s.position.set(x, h + .1, z); s.k = rnd() * 9; scene.add(s); flames.push(s); if (i % 3 === 0) { const a = new T.Sprite(new T.SpriteMaterial({ map: haze, color: new T.Color('#ff9a3c').convertSRGBToLinear(), transparent: true, opacity: .3, depthWrite: false, blending: T.AdditiveBlending, fog: false, toneMapped: false })); a.scale.setScalar(1.5); a.position.set(x, h + .12, z); scene.add(a); flames.push(Object.assign(a, { halo: true, k: rnd() * 9 })); } });
    const lamp = new T.PointLight('#ffab5e', 0, 13, 1.8); lamp.position.set((SIDE + .55) * U, 1.9, door[1] * U); scene.add(lamp); wall[gate] = 1;

    // Moonlight, falling across the tops of the walls. Nothing it touches moves, so its shadows are drawn once.
    const mid = (SIDE - 1) * U / 2, moon = new T.DirectionalLight('#8da2d6', .5); moon.position.set(mid - 21, 34, mid - 12); moon.target.position.set(mid, 0, mid); moon.castShadow = true; moon.shadow.mapSize.setScalar(light ? 1536 : 3072); Object.assign(moon.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 1, far: 90 }); moon.shadow.bias = -.0008; moon.shadow.normalBias = .05; scene.add(moon, moon.target);
    // Mist along the ground, and dust in the light of the torch
    const mist = []; for (let k = 0; k < (light ? 14 : 30); k++) { const s = new T.Sprite(new T.SpriteMaterial({ map: haze, color: '#59627a', transparent: true, opacity: 0, depthWrite: false })); let x, y; do { x = Math.floor(rnd() * N); y = Math.floor(rnd() * N); } while (wall[at(x, y)]); s.home = [x * U, y * U, rnd() * 9]; s.scale.set(5 + rnd() * 3, 1.5 + rnd(), 1); s.position.set(x * U, .45, y * U); scene.add(s); mist.push(s); }
    const many = light ? 60 : 150, P = new Float32Array(many * 3), seeds = [...Array(many)].map(() => [rnd(), rnd(), rnd(), rnd() * 6]), dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(P, 3)); const dust = new T.Points(dg, new T.PointsMaterial({ map: haze, color: '#ffc78a', size: .035, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending })); dust.frustumCulled = false; scene.add(dust);
    return { moon, faces, door: slide, lamp, seam,
      write(lines) { for (const f of faces) if (f.clue !== undefined) { f.say = lines[f.clue]; carve(f.pen, f.say); f.ink.needsUpdate = true; } },
      grit(t, on) { for (const s of grits) { s.visible = on; const k = (t * .55 + s.r[0]) % 1; s.position.set((SIDE - 1.5) * U - .5 - s.r[1] * .7 * k, .15 + (1 - k) * (.4 + s.r[2] * 3.4), door[1] * U + (s.r[1] - .5) * U); s.scale.setScalar(.6 + k * 1.7); s.material.opacity = Math.sin(k * Math.PI) * .16; } },
      tick(clock, me, away) {
      if (lamp.intensity > 0) for (const s of flames) { const t = still ? 0 : clock; if (s.halo) s.material.opacity = .26 + .05 * Math.sin(t * 5 + s.k); else s.scale.set(.1 + .012 * Math.sin(t * 7 + s.k), .2 + .03 * Math.sin(t * 9 + s.k * 2), 1); }
      dust.visible = !away; for (const s of mist) { s.visible = !away; const t = still ? 0 : clock; s.position.x = s.home[0] + Math.sin(t * .11 + s.home[2]) * .9; s.position.z = s.home[1] + Math.cos(t * .09 + s.home[2]) * .9; const d = Math.hypot(s.position.x - me.x, s.position.z - me.y); s.material.opacity = (.2 + .06 * Math.sin(t * .4 + s.home[2])) * Math.min(1, Math.max(0, d - 1) / 3); }
      if (away) return; const wrap = (v, o, w) => ((v - o) % w + w) % w + o; seeds.forEach(([a, b, c, d], k) => { const t = still ? 0 : clock; P[k * 3] = wrap(a * 7 + Math.sin(t * .2 + d) * .5, me.x - 3.5, 7); P[k * 3 + 1] = wrap(b * 3.4 - t * .035, 0, 3.4); P[k * 3 + 2] = wrap(c * 7 + Math.cos(t * .17 + d) * .5, me.y - 3.5, 7); }); dg.attributes.position.needsUpdate = true;
    } };
  }
};
