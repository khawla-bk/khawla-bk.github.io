// The plan of the labyrinth: where the walls stand, and what hides behind them. Midnight moves everything,
// and the same day gives the same plan to everybody.
const Plan = (() => {
  const SIDE = 15, N = 19, START = [1, 1], DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]], at = (x, y) => y * N + x, is = (a, b) => a[0] === b[0] && a[1] === b[1];
  // Corridors are wide and the walls between them are not: odd cells measure 4.2 metres, even ones 1.8. Their middles still lie 3 apart.
  const U = 3, half = i => (i % 2 ? 2.1 : .9), cell = v => { const k = Math.round(v / 6) * 2, d = v - k * U; return Math.abs(d) <= .9 ? k : d > 0 ? k + 1 : k - 1; };
  const floodOn = wall => (x, y) => { const d = new Int16Array(N * N).fill(-1), q = [[x, y]]; d[at(x, y)] = 0; for (const [a, b] of q) for (const [i, j] of DIRS) { const k = at(a + i, b + j); if (!wall[k] && d[k] < 0) { d[k] = d[at(a, b)] + 1; q.push([a + i, b + j]); } } return d; };
  const inside = (x, y) => x > 0 && y > 0 && x < SIDE && y < SIDE, rooms = []; for (let y = 1; y < SIDE; y += 2) for (let x = 1; x < SIDE; x += 2) rooms.push([x, y]);
  const draw = dice => {
    const wall = new Uint8Array(N * N).fill(1), flood = floodOn(wall), open = (x, y) => DIRS.filter(([a, b]) => !wall[at(x + a, y + b)]), dig = (x, y, [a, b]) => { wall[at(x + a, y + b)] = 0; };
    const path = [START]; wall[at(...START)] = 0;
    while (path.length) { const [x, y] = path.at(-1), d = dice.mix(DIRS).find(([a, b]) => inside(x + 2 * a, y + 2 * b) && wall[at(x + 2 * a, y + 2 * b)]); if (!d) { path.pop(); continue; } dig(x, y, d); const p = [x + 2 * d[0], y + 2 * d[1]]; wall[at(...p)] = 0; path.push(p); }
    const far = flood(...START), ends = rooms.filter(r => !is(r, START) && open(...r).length === 1).sort((a, b) => far[at(...a)] - far[at(...b)]); if (ends.length < 9) return null;
    // Nine dead ends, spread from near to far, for the pictures; the rest get a second way out
    const near = Array.from({ length: 9 }, (_, i) => ends[Math.round(i * (ends.length - 1) / 8)]), no = (x, y) => near.some(n => is(n, [x, y]));
    for (const [x, y] of ends) if (!no(x, y)) { const d = dice.mix(DIRS).find(([a, b]) => wall[at(x + a, y + b)] && inside(x + 2 * a, y + 2 * b) && !no(x + 2 * a, y + 2 * b)); if (d) dig(x, y, d); }
    // Four more ways through, so that there is always another way round him
    let n = 0; for (const [x, y] of dice.mix(rooms)) { if (n === 4) break; if (no(x, y)) continue; const f = flood(x, y), d = dice.mix(DIRS).find(([a, b]) => { const X = x + 2 * a, Y = y + 2 * b; return inside(X, Y) && wall[at(x + a, y + b)] && !no(X, Y) && f[at(X, Y)] >= 8; }); if (d) { dig(x, y, d); n++; } }
    // Two corners where moly grows, far apart
    const g = flood(...START), free = rooms.filter(r => !is(r, START) && !no(...r)), a = free.filter(c => g[at(...c)] >= 10).sort((p, q) => g[at(...p)] - g[at(...q)])[0]; if (!a) return null;
    const f = flood(...a), herbs = [a, [...free].sort((p, q) => f[at(...q)] - f[at(...p)])[0]], bare = free.filter(r => !herbs.some(h => is(h, r)));
    // The secret room lies outside the east wall, at the end of a passage that seems to lead nowhere
    const doors = bare.filter(([x, y]) => x === SIDE - 2 && y > 1 && y < SIDE - 2 && g[at(x, y)] >= 8 && !wall[at(x - 1, y)]); if (!doors.length) return null; const door = dice.one(doors);
    // The key hangs away from both the entrance and its door
    const k = flood(...door), hooks = bare.filter(r => g[at(...r)] >= 6 && k[at(...r)] >= 10); if (hooks.length < 6) return null;
    for (const x of [SIDE, SIDE + 1, SIDE + 2]) for (const y of [-1, 0, 1]) wall[at(x, door[1] + y)] = 0;
    // Places for the things that can be found: the first one near the entrance, then each as far as possible from the others
    const spots = [[...bare].filter(r => !is(r, door) && g[at(...r)] >= 4).sort((p, q) => g[at(...p)] - g[at(...q)])[0]], rest = dice.mix(bare.filter(r => !is(r, door) && !is(r, spots[0]))), from = [flood(...START), flood(...spots[0])];
    while (rest.length) { let b = 0, best = -1; rest.forEach((r, i) => { const d = Math.min(...from.map(f => f[at(...r)])); if (d > best) { best = d; b = i; } }); const [r] = rest.splice(b, 1); spots.push(r); from.push(flood(...r)); }
    return { wall, nooks: dice.mix(near), herbs, door, hooks: dice.mix(hooks), spots };
  };
  return { SIDE, N, START, DIRS, U, half, cell, at, of(day) { for (let n = 0; ; n++) { const p = draw(Daily.dice('plan' + n, day)); if (p) return Object.assign(p, { tries: n + 1 }); } } };
})();
