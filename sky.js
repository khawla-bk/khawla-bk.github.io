// Live star map for Tunis. Positions: sidereal time for the stars, JPL approximate elements
// for the planets (valid 1800 to 2050), and a short lunar series good to about a degree.
const Sky = (() => {
  const R = Math.PI / 180, LAT = 36.8 * R, LON = 10.18, sin = Math.sin, cos = Math.cos;
  const mod = x => ((x % 360) + 360) % 360, jd = t => t / 864e5 + 2440587.5;
  const altaz = (ra, dec, t) => {
    const d = jd(t) - 2451545, H = mod(280.46061837 + 360.98564736629 * d + LON - ra) * R, D = dec * R;
    const alt = Math.asin(sin(D) * sin(LAT) + cos(D) * cos(LAT) * cos(H));
    const az = Math.atan2(-cos(D) * sin(H), sin(D) * cos(LAT) - cos(D) * sin(LAT) * cos(H));
    return [alt / R, mod(az / R)];
  };
  const equ = (x, y, z, T) => { const e = (23.43928 - .013 * T) * R, Y = y * cos(e) - z * sin(e), Z = y * sin(e) + z * cos(e); return [mod(Math.atan2(Y, x) / R), Math.atan2(Z, Math.hypot(x, Y)) / R]; };
  // a, e, I, L, perihelion, node, then their rates per century
  const EL = {
    Mercury: [.38709927, .20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593, .00000037, .00001906, -.00594749, 149472.67411175, .16047689, -.12534081],
    Venus: [.72333566, .00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, .0000039, -.00004107, -.0007889, 58517.81538729, .00268329, -.27769418],
    Earth: [1.00000261, .01671123, -.00001531, 100.46457166, 102.93768193, 0, .00000562, -.00004392, -.01294668, 35999.37244981, .32327364, 0],
    Mars: [1.52371034, .0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, .00001847, .00007882, -.00813131, 19140.30268499, .44441088, -.29257343],
    Jupiter: [5.202887, .04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -.00011607, -.00013253, -.00183714, 3034.74612775, .21252668, .20469106],
    Saturn: [9.53667594, .05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -.0012506, -.00050991, .00193609, 1222.49362201, -.41897216, -.28867794]
  };
  const helio = (n, T) => {
    const E0 = EL[n], [a, e, I, L, w, O] = [0, 1, 2, 3, 4, 5].map(i => E0[i] + E0[i + 6] * T), M = mod(L - w) * R;
    let E = M; for (let i = 0; i < 8; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E));
    const x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E), p = (w - O) * R, o = O * R, i = I * R;
    return [(cos(p) * cos(o) - sin(p) * sin(o) * cos(i)) * x + (-sin(p) * cos(o) - cos(p) * sin(o) * cos(i)) * y,
      (cos(p) * sin(o) + sin(p) * cos(o) * cos(i)) * x + (-sin(p) * sin(o) + cos(p) * cos(o) * cos(i)) * y, sin(p) * sin(i) * x + cos(p) * sin(i) * y];
  };
  const bodies = t => {
    const T = (jd(t) - 2451545) / 36525, E = helio('Earth', T), out = {};
    out.Sun = equ(-E[0], -E[1], -E[2], T);
    for (const n of ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']) { const p = helio(n, T); out[n] = equ(p[0] - E[0], p[1] - E[1], p[2] - E[2], T); }
    const q = (a, b) => (a + b * T) * R;
    const l = 218.32 + 481267.881 * T + 6.29 * sin(q(135, 477198.87)) - 1.27 * sin(q(259.3, -413335.36)) + .66 * sin(q(235.7, 890534.22)) + .21 * sin(q(269.9, 954397.74)) - .19 * sin(q(357.5, 35999.05)) - .11 * sin(q(186.5, 966404.03));
    const b = 5.13 * sin(q(93.3, 483202.02)) + .28 * sin(q(228.2, 960400.89)) - .28 * sin(q(318.3, 6003.15)) - .17 * sin(q(217.6, -407332.21));
    // Bring the series' equinox of date back to J2000 so it matches the other bodies.
    const lj = l - 1.397 * T;
    out.Moon = equ(cos(b * R) * cos(lj * R), cos(b * R) * sin(lj * R), sin(b * R), T);
    out.phase = mod(lj - Math.atan2(-E[1], -E[0]) / R);
    return out;
  };
  return { altaz, bodies };
})();

if (typeof document !== 'undefined') {
  const $ = q => document.querySelector(q), cv = $('#sky'), g = cv.getContext('2d'), R = Math.PI / 180;
  let off = 0, hot = null, told = null, trace = 1, hits = [], S = 0; // hot is under the pointer, told is the chosen one
  const time = () => Date.now() + off * 6e4;
  const xy = ([alt, az]) => { const r = (90 - alt) / 90 * (S / 2 - 24); return [S / 2 - r * Math.sin(az * R), S / 2 - r * Math.cos(az * R)]; };
  const tint = b => b < 0 ? '#c4d6ff' : b < .6 ? '#fff' : b < 1.2 ? '#fff0c4' : '#ffc79a';
  const called = n => (n === 'Bootes' ? 'Boötes' : n.replace('Maior', 'Major'));
  const mine = []; let drawing = false, turn = null;
  const label = (t, x, y, c, size = 17) => { g.font = `600 ${size}px "EB Garamond",serif`; g.textAlign = 'center'; const w = g.measureText(t).width / 2 + 4; x = Math.max(w, Math.min(S - w, x)); g.lineWidth = 4; g.strokeStyle = '#060608'; g.lineJoin = 'round'; g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); };
  const draw = () => {
    S = cv.clientWidth; if (!S) return;
    const d = Math.min(2, devicePixelRatio || 1), t = time(); cv.width = cv.height = S * d; g.scale(d, d);
    const B = Sky.bodies(t), sun = Sky.altaz(...B.Sun, t)[0];
    g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 24, 0, 7); g.fillStyle = sun > 0 ? '#1d1f26' : sun > -12 ? '#121518' : '#060608'; g.fill(); g.save(); g.clip();
    hits = [];
    for (const [en, c, lines, rank] of CONS) {
      const p = xy(Sky.altaz(...c, t)), up = Sky.altaz(...c, t)[0], segs = [];
      for (const l of lines) for (let i = 1; i < l.length; i++) { const a = Sky.altaz(...l[i - 1], t), b = Sky.altaz(...l[i], t); if (a[0] > 0 || b[0] > 0) segs.push([xy(a), xy(b)]); }
      if (segs.length) hits.push([en, up, up > 5 ? p : segs[0][0], rank, up, segs]); if (en === told) continue;
      g.strokeStyle = en === hot ? '#e3c58c' : '#a08a5c'; g.globalAlpha = en === hot ? .95 : .42; g.lineWidth = en === hot ? 1.8 : 1;
      for (const [a, b] of segs) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
    }
    const parts = hits.filter(h => h[0] === told); if (parts[1]) { parts[0][6] = parts[0][5]; parts[0][5] = parts.flatMap(h => h[5]); } // the Serpent is in two pieces
    const chosen = parts[0]; // planets come later, and get a ring instead
    g.globalAlpha = 1; const k = Math.max(.75, S / 620), named = [];
    for (const [ra, dec, m, bv, n] of STARS) { const a = Sky.altaz(ra, dec, t); if (a[0] < 0) continue; const p = xy(a); g.fillStyle = tint(bv); g.beginPath(); g.arc(...p, Math.max(.5, (4.9 - m) * .72) * k, 0, 7); g.fill(); if (n && m < 1.1) named.push([n, p]); }
    // The chosen figure, traced star by star in gold
    if (chosen) {
      g.strokeStyle = g.fillStyle = '#ffcf7d'; g.lineCap = 'round'; g.shadowColor = '#e9a23b'; g.shadowBlur = 16 * d; g.lineWidth = 2.8;
      const n = trace * chosen[5].length; chosen[5].forEach(([a, b], i) => { const f = Math.min(1, n - i); if (f <= 0) return; g.beginPath(); g.moveTo(...a); g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); g.stroke(); for (const s of f < 1 ? [a] : [a, b]) { g.beginPath(); g.arc(...s, 3.6 * k, 0, 7); g.fill(); } });
      g.shadowBlur = 0; g.lineCap = 'butt';
    }
    g.restore();
    // Brass rim, engraved like an astrolabe
    g.strokeStyle = '#8a6c38'; for (const [r, w] of [[23, 1.5], [4, 1.5]]) { g.lineWidth = w; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - r, 0, 7); g.stroke(); }
    const spin = off / 1440 * 360; for (let i = 0; i < 360; i += 5) { if (i % 90 < 6 || i % 90 > 84) continue; const a = i * R, l = i % 15 ? 5 : 10; g.lineWidth = 1; g.beginPath(); g.moveTo(S / 2 + Math.cos(a) * (S / 2 - 22), S / 2 + Math.sin(a) * (S / 2 - 22)); g.lineTo(S / 2 + Math.cos(a) * (S / 2 - 22 + l), S / 2 + Math.sin(a) * (S / 2 - 22 + l)); g.stroke(); }
    { const a = (-90 - spin) * R, r = S / 2 - 29; g.fillStyle = '#c23a40'; g.beginPath(); g.arc(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r, 5, 0, 7); g.fill(); }
    // The visitor's own constellation, tied to real stars so it moves with them
    if (mine.length) { const P = mine.map(i => Sky.altaz(STARS[i][0], STARS[i][1], t)); g.strokeStyle = g.fillStyle = '#e9b765'; g.lineWidth = 2; g.beginPath(); P.forEach((a, i) => a[0] > 0 && i && P[i - 1][0] > 0 && (g.moveTo(...xy(P[i - 1])), g.lineTo(...xy(a)))); g.stroke(); P.forEach(a => { if (a[0] > 0) { g.beginPath(); g.arc(...xy(a), 4.5, 0, 7); g.fill(); } }); }
    // Names keep out of each other's way: below, above, right, then left
    const taken = [], put = (n, [x, y], r, c, size, first) => {
      g.font = `600 ${size}px "EB Garamond",serif`; const w = g.measureText(n).width + 8, spots = [[x, y + r + size * .9], [x, y - r - 6], [x + r + w / 2 + 3, y + size * .3], [x - r - w / 2 - 3, y + size * .3]]; if (first) spots.unshift(spots.splice(1, 1)[0]);
      const box = ([a, b]) => { a = Math.max(w / 2, Math.min(S - w / 2, a)); return [a - w / 2, b - size * .85, a + w / 2, b + size * .3]; }, free = s => { const q = box(s); return !taken.some(o => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1]); };
      const s = spots.find(free) || spots[0]; taken.push(box(s)); label(n, ...s, c, size);
    };
    const big = [chosen, hits.find(x => x[0] === hot)].filter((h, i, a) => h?.[5] && a.indexOf(h) === i); big.forEach((h, i) => put(called(h[0]), [h[6] ? h[6].flat().sort((a, b) => a[1] - b[1])[0][0] : h[2][0], Math.max(40, Math.min(...(h[6] || h[5]).flat().map(q => q[1])) - 24)], 0, i || h[0] !== told ? '#e3c58c' : '#ffcf7d', 22));
    const seen = [], late = [];
    for (const n of ['Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Sun']) {
      const a = Sky.altaz(...B[n], t); if (a[0] < 0) continue; if (n !== 'Sun') seen.push(n === 'Moon' ? 'the Moon' : n);
      const p = xy(a); hits.push([n, a[0], p, 9, a[0]]); const r = n === 'Moon' || n === 'Sun' ? 10 * k : 5 * k;
      g.fillStyle = n === 'Moon' ? '#d8d0ba' : '#e9b765'; g.beginPath(); g.arc(...p, r, 0, 7); g.fill(); if (n === told || n === hot) { g.strokeStyle = n === told ? '#ffcf7d' : '#e3c58c'; g.lineWidth = n === told ? 2.8 : 1.5; g.beginPath(); g.arc(...p, r + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (n === told ? trace : 1)); g.stroke(); } late.push([n, p, r]);
    }
    late.reverse().forEach(([n, p, r]) => put(n, p, r, '#e9b765', 17)); named.forEach(([n, p]) => put(n, p, 5, '#cfc4ae', 15, true));
    [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([n, a]) => { const r = S / 2 - 10; g.font = '600 17px "EB Garamond",serif'; g.textAlign = 'center'; g.fillStyle = '#c9a863'; g.fillText(n, S / 2 - r * Math.sin(a * R), S / 2 - r * Math.cos(a * R) + 5); });
    const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
    const cons = hits.filter(x => +x[3] === 1 && x[4] > 30).sort((a, b) => b[4] - a[4]).slice(0, 3).map(x => called(x[0]));
    const lead = sun > -.8 ? 'The Sun is up in Tunis, so these stars are hidden behind the blue. ' : sun > -12 ? 'It is twilight in Tunis. ' : 'It is dark in Tunis. ';
    $('#up').textContent = lead + (cons.length ? `High up: ${list(cons)}. ` : '') + (seen.length ? `Also above the horizon: ${list(seen)}.` : '');
    $('#clock').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Tunis', weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(t) + ', Tunis';
  };
  const tell = (n, quiet) => {
    const m = MYTHS[n]; if (!m) return; told = n; if (!quiet) Seals.star(n); $('#myth-t').textContent = `${called(n)}, ${m[0]}`; $('#myth-b').textContent = m[1]; $('#myth-n').textContent = m[2] || ''; $('#hunt').textContent = Seals.note(n); cv.setAttribute('aria-label', `Live map of the stars above Tunis, with ${called(n)} marked in gold`);
    if (calm) return draw(); const from = performance.now(), id = ++going; const step = at => { if (id !== going) return; trace = Math.max(0, Math.min(1, (at - from) / 900)); draw(); if (trace < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
  };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let going = 0;
  const heard = new Set(), another = quiet => { let up = hits.filter(h => MYTHS[h[0]] && h[4] > 15 && h[0] !== told && !heard.has(h[0])).sort((a, b) => (a[3] === 3) - (b[3] === 3) || b[4] - a[4]); if (!up.length) { heard.clear(); up = hits.filter(h => MYTHS[h[0]] && h[0] !== told); } if (up[0]) { heard.add(up[0][0]); tell(up[0][0], quiet); } };
  const away = (x, y, a, b) => { const u = b[0] - a[0], v = b[1] - a[1], f = Math.max(0, Math.min(1, ((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v || 1))); return Math.hypot(a[0] + u * f - x, a[1] + v * f - y); };
  const point = e => { const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best = 34, n = null;
    for (const h of hits) { const d = h[5] ? Math.min(...h[5].map(([a, b]) => away(x, y, a, b))) : Math.hypot(h[2][0] - x, h[2][1] - y) - 14; if (d < best) { best = d; n = h[0]; } }
    if (!n) { best = 70; for (const h of hits) { const d = Math.hypot(h[2][0] - x, h[2][1] - y); if (d < best) { best = d; n = h[0]; } } } if (n !== hot) { hot = n; draw(); } return n; };
  const ang = e => { const b = cv.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) / R; };
  const set = m => { off = ((m % 1440) + 1440) % 1440; $('#hour').value = off; };
  cv.addEventListener('pointerdown', e => {
    if (drawing) {
      const b = cv.getBoundingClientRect(), t = time(); let best = 26, n = -1;
      STARS.forEach((s, i) => { if (s[2] > 3.8) return; const a = Sky.altaz(s[0], s[1], t); if (a[0] < 0) return; const p = xy(a), d = Math.hypot(p[0] - e.clientX + b.left, p[1] - e.clientY + b.top); if (d < best) { best = d; n = i; } });
      if (n >= 0) { mine.push(n); $('#wipe').hidden = false; draw(); } return;
    }
    turn = [ang(e), off, e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch {}
  });
  cv.addEventListener('pointerleave', () => { if (!turn && hot) { hot = null; draw(); } });
  let due = 0;
  cv.addEventListener('pointermove', e => {
    if (!turn) return drawing || point(e);
    // The sky turns anticlockwise on this map, so an anticlockwise drag moves time forward.
    let d = ang(e) - turn[0]; d = ((d + 540) % 360) - 180; turn[0] = ang(e); turn[1] -= d * 4; set(turn[1]);
    if (!due) due = requestAnimationFrame(() => { due = 0; draw(); });
  });
  cv.addEventListener('pointerup', e => { if (turn && Math.hypot(e.clientX - turn[2], e.clientY - turn[3]) < 8) { const n = point(e); if (n) tell(n); } turn = null; });
  cv.addEventListener('pointercancel', () => turn = null);
  $('#tale').onclick = () => another();
  $('#draw').onclick = e => { drawing = !drawing; hot = null; e.currentTarget.setAttribute('aria-pressed', drawing); e.currentTarget.textContent = drawing ? 'Done drawing' : 'Draw your own constellation'; draw(); };
  $('#wipe').onclick = e => { mine.length = 0; e.currentTarget.hidden = true; draw(); };
  $('#hour').oninput = e => { off = +e.target.value; draw(); };
  $('#now').onclick = () => { off = 0; $('#hour').value = 0; draw(); };
  let first = true; new ResizeObserver(() => { draw(); if (first && S) { first = false; another(true); } }).observe(cv);
  setInterval(draw, 6e4); document.fonts?.ready.then(draw);
}
