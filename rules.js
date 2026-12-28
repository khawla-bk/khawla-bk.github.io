// Chess rules and a small opponent. The board is 0x88: square = rank * 16 + file, a1 = 0.
// Pieces are 1 to 6 (pawn, knight, bishop, rook, queen, king), plus 8 for black.
const Chess = (() => {
  const KIND = 'pnbrqk', N = [31, 33, 14, 18, -31, -33, -14, -18], K = [1, -1, 16, -16, 15, 17, -15, -17], B = [15, 17, -15, -17], R = [1, -1, 16, -16];
  const name = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1), square = q => q.charCodeAt(0) - 97 + (q[1] - 1) * 16;
  const load = fen => {
    const [b, t, c, e, h] = fen.split(' '), s = { b: new Int8Array(128), t: t === 'w' ? 0 : 8, c: 0, e: -1, h: +h || 0, k: [0, 0] };
    b.split('/').forEach((row, i) => { let f = 0; for (const x of row) if (+x) f += +x; else { const p = KIND.indexOf(x.toLowerCase()) + 1, w = x !== x.toLowerCase(), q = (7 - i) * 16 + f++; s.b[q] = p + (w ? 0 : 8); if (p === 6) s.k[w ? 0 : 1] = q; } });
    [...'KQkq'].forEach((x, i) => { if (c.includes(x)) s.c |= 1 << i; }); if (e !== '-') s.e = square(e);
    return s;
  };
  const hit = (s, q, by) => { // is square q attacked by side `by`?
    const b = s.b, p = by ? 16 : -16;
    for (const d of [p - 1, p + 1]) { const x = q + d; if (!(x & 136) && b[x] === 1 + by) return true; }
    for (const d of N) { const x = q + d; if (!(x & 136) && b[x] === 2 + by) return true; }
    for (let i = 0; i < 8; i++) { const d = K[i]; let x = q + d, n = 1; while (!(x & 136)) { const o = b[x]; if (o) { if ((o & 8) === by) { const k = o & 7; if (k === 5 || k === (i < 4 ? 4 : 3) || k === 6 && n === 1) return true; } break; } x += d; n++; } }
    return false;
  };
  // A move is [from, to, promotion, flag]; flag 1 = en passant, 2 = castling
  const pseudo = (s, only) => {
    const m = [], b = s.b, t = s.t, up = t ? -16 : 16;
    for (let q = 0; q < 120; q++) {
      if (q & 136) { q += 7; continue; } const p = b[q]; if (!p || (p & 8) !== t) continue; const k = p & 7;
      if (k === 1) {
        const end = (q + up >> 4) === (t ? 0 : 7), add = (x, f = 0) => { if (end) for (const z of [5, 2, 4, 3]) m.push([q, x, z, 0]); else m.push([q, x, 0, f]); };
        if (!b[q + up] && (!only || end)) { add(q + up); if (!end && (q >> 4) === (t ? 6 : 1) && !b[q + 2 * up]) add(q + 2 * up); }
        for (const d of [up - 1, up + 1]) { const x = q + d; if (x & 136) continue; if (b[x] && (b[x] & 8) !== t) add(x); else if (x === s.e) add(x, 1); }
      } else {
        const slide = k > 2 && k < 6;
        for (const d of k === 2 ? N : k === 3 ? B : k === 4 ? R : K) { let x = q + d; while (!(x & 136)) { if (b[x]) { if ((b[x] & 8) !== t) m.push([q, x, 0, 0]); break; } if (!only) m.push([q, x, 0, 0]); if (!slide) break; x += d; } }
        if (k === 6 && !only) {
          const r = t ? 2 : 0, o = 8 - t;
          if (s.c >> r & 1 && !b[q + 1] && !b[q + 2] && !hit(s, q, o) && !hit(s, q + 1, o)) m.push([q, q + 2, 0, 2]);
          if (s.c >> r & 2 && !b[q - 1] && !b[q - 2] && !b[q - 3] && !hit(s, q, o) && !hit(s, q - 1, o)) m.push([q, q - 2, 0, 2]);
        }
      }
    }
    return m;
  };
  const KEEP = { 0: ~2, 7: ~1, 112: ~8, 119: ~4, 4: ~3, 116: ~12 };
  const push = (s, [f, x, z, g]) => {
    const b = s.b, p = b[f], u = [b[x], s.c, s.e, s.h, s.k[0], s.k[1]];
    b[x] = z ? z + s.t : p; b[f] = 0; s.h = (p & 7) === 1 || u[0] ? 0 : s.h + 1; s.e = -1;
    if (g === 1) b[x + (s.t ? 16 : -16)] = 0;
    if (g === 2) { const a = x > f ? f + 3 : f - 4, c = x > f ? f + 1 : f - 1; b[c] = b[a]; b[a] = 0; }
    if ((p & 7) === 1 && Math.abs(x - f) === 32) s.e = f + x >> 1;
    if ((p & 7) === 6) s.k[s.t >> 3] = x;
    if (f in KEEP) s.c &= KEEP[f]; if (x in KEEP) s.c &= KEEP[x];
    s.t = 8 - s.t; return u;
  };
  const pop = (s, [f, x, z, g], u) => {
    const b = s.b; s.t = 8 - s.t; b[f] = z ? 1 + s.t : b[x]; b[x] = u[0];
    if (g === 1) b[x + (s.t ? 16 : -16)] = 1 + 8 - s.t;
    if (g === 2) { const a = x > f ? f + 3 : f - 4, c = x > f ? f + 1 : f - 1; b[a] = b[c]; b[c] = 0; }
    [, s.c, s.e, s.h, s.k[0], s.k[1]] = u;
  };
  const check = s => hit(s, s.k[s.t >> 3], 8 - s.t);
  const legal = s => pseudo(s).filter(m => { const u = push(s, m), ok = !hit(s, s.k[1 - (s.t >> 3)], s.t); pop(s, m, u); return ok; });
  const key = s => s.b.join('') + s.t + s.c + s.e;
  const uci = m => name(m[0]) + name(m[1]) + (m[2] ? KIND[m[2] - 1] : '');
  const san = (s, m) => {
    const all = legal(s), p = s.b[m[0]] & 7; let t;
    if (m[3] === 2) t = m[1] > m[0] ? 'O-O' : 'O-O-O';
    else {
      const x = s.b[m[1]] || m[3] === 1 ? 'x' : '', twin = all.filter(o => o[1] === m[1] && o[0] !== m[0] && (s.b[o[0]] & 7) === p);
      const from = p === 1 ? x && name(m[0])[0] : !twin.length ? '' : twin.every(o => (o[0] & 7) !== (m[0] & 7)) ? name(m[0])[0] : twin.every(o => o[0] >> 4 !== m[0] >> 4) ? name(m[0])[1] : name(m[0]);
      t = (p > 1 ? KIND[p - 1].toUpperCase() : '') + from + x + name(m[1]) + (m[2] ? '=' + KIND[m[2] - 1].toUpperCase() : '');
    }
    const u = push(s, m), c = check(s), n = legal(s).length; pop(s, m, u); return t + (c ? n ? '+' : '#' : '');
  };

  // The opponent: iterative deepening alpha-beta with a capture search, until its time runs out
  const WORTH = [0, 100, 320, 330, 500, 900, 0];
  const place = (k, r, f, late) => { // r counts from the piece's own side
    const mid = 3.5 - Math.abs(f - 3.5), c = mid + 3.5 - Math.abs(r - 3.5);
    return k === 1 ? (r > 3 ? r * r * 1.5 : 0) + (r > 1 ? mid > 2 ? r > 2 ? 26 : 14 : -6 : 0) : k === 2 ? c * 9 - 28 : k === 3 ? c * 4 - (r ? 6 : 18) : k === 4 ? (r === 6 ? 18 : 0) + mid * 3 : k === 5 ? c * 1.5 : late ? c * 8 : -r * 22 - mid * 14;
  };
  const value = s => { let v = 0, heavy = 0; const kings = []; for (let q = 0; q < 120; q++) { if (q & 136) { q += 7; continue; } const p = s.b[q]; if (!p) continue; const k = p & 7, w = !(p & 8), r = w ? q >> 4 : 7 - (q >> 4); if (k > 1 && k < 6) heavy += WORTH[k]; if (k === 6) kings.push([w, r, q & 7]); else v += (w ? 1 : -1) * (WORTH[k] + place(k, r, q & 7)); } for (const [w, r, f] of kings) v += (w ? 1 : -1) * place(6, r, f, heavy < 2600); return s.t ? -v : v; };
  const think = (s, ms, seen = {}, loose = 0) => {
    const stop = performance.now() + ms; let nodes = 0;
    const rank = m => (s.b[m[1]] ? 10 * WORTH[s.b[m[1]] & 7] - WORTH[s.b[m[0]] & 7] + 1e4 : 0) + (m[2] ? WORTH[m[2]] : 0);
    const sort = a => a.map(m => [rank(m), m]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
    const calm = (a, b) => { let v = value(s); if (v >= b) return v; if (v > a) a = v; for (const m of sort(pseudo(s, true))) { const u = push(s, m); if (hit(s, s.k[1 - (s.t >> 3)], s.t)) { pop(s, m, u); continue; } const x = -calm(-b, -a); pop(s, m, u); if (x > v) v = x; if (x > a) a = x; if (a >= b) break; } return v; };
    const dig = (d, a, b, ply) => {
      if ((++nodes & 255) === 0 && performance.now() > stop) throw 0;
      const c = check(s); if (d <= 0 && !c) return calm(a, b); if (s.h >= 100) return 0;
      let best = -1e6, any = false;
      for (const m of sort(pseudo(s))) { const u = push(s, m); if (hit(s, s.k[1 - (s.t >> 3)], s.t)) { pop(s, m, u); continue; } any = true; let v; try { v = -dig(d - 1, -b, -a, ply + 1); } finally { pop(s, m, u); } if (v > best) best = v; if (v > a) a = v; if (a >= b) break; }
      return any ? best : c ? -1e5 + ply : 0;
    };
    let list = sort(legal(s)), pick = list[0], depth = 0;
    try { for (let d = 1; d < 12; d++) { const out = []; let a = -1e6; for (const m of list) { const u = push(s, m); let v; try { v = seen[key(s)] ? -20 : -dig(d - 1, -1e6, -a + loose, 1); } finally { pop(s, m, u); } out.push([v, m]); if (v > a) a = v; } out.sort((x, y) => y[0] - x[0]); list = out.map(x => x[1]); depth = d; const fair = out.filter(x => x[0] >= out[0][0] - loose); pick = fair[Math.floor(Math.random() * fair.length)][1]; if (Math.abs(out[0][0]) > 9e4) { pick = list[0]; break; } } } catch (e) { if (e !== 0) throw e; }
    return { move: pick, depth, nodes };
  };
  return { load, legal, push, pop, check, key, uci, san, name, square, think, START: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1' };
})();
