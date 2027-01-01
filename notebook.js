// The notebook: Leonardo's sheets, my notes in his mirror writing, and a mirror to read them with.
{
const $ = q => document.querySelector(q), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
// Notes: [centre x %, y %, text]
const NOTES = {
  vitruvian: [[36, 3.5, 'The model never guesses a calorie'], [74, 8.5, 'Unknown is never zero'], [25, 91.5, 'Show gaps as gaps'], [80, 91.5, 'Couscous counts'], [58, 96.5, 'Refuse rather than guess']],
  hoist: [[28, 7, 'Who needs me most?'], [28, 93, 'Ninety days at a glance'], [77, 93, 'One file, no database']]
};
document.querySelectorAll('.folio').forEach(f => {
  const name = f.dataset.sheet, notes = () => NOTES[name].map(([x, y, t]) => { const n = el('span', { textContent: t }); n.style.left = x + '%'; n.style.top = y + '%'; return n; });
  const dark = el('div', { className: 'sheet dark' }, el('img', { alt: '' }), ...notes()), pale = el('div', { className: 'sheet pale' }, el('img', { alt: '' }), ...notes()), glass = el('div', { className: 'glass' }, pale);
  const pad = el('div', { className: 'pad' }, dark, glass), turn = el('button', { textContent: 'Read without the mirror' });
  f.setAttribute('role', 'group'); f.append(pad, turn);
  pad.setAttribute('role', 'img'); pad.setAttribute('aria-label', `A drawing by Leonardo da Vinci with my notes in mirror writing: ${NOTES[name].map(n => n[2]).join('. ')}.`);
  let W = 0, x = 0, y = 0, X = 0, Y = 0, used = false, seen = false, raf = 0;
  const lay = () => { W = pad.clientWidth; pale.style.width = W + 'px'; pale.style.height = pad.clientHeight + 'px'; if (!used) { X = x = W * NOTES[name][0][0] / 100; Y = y = pad.clientHeight * NOTES[name][0][1] / 100 + 20; } put(); };
  // A real mirror flips what lies under it about its own centre line
  // The mirror may lean over the edge of the page, but never past the edge of the screen
  const put = () => { const r = glass.offsetWidth / 2, room = Math.min(r * .6, Math.max(0, pad.getBoundingClientRect().left - 8)); x = Math.max(r - room, Math.min(W - r + room, x)); y = Math.max(r * .35, Math.min(pad.clientHeight - r * .65, y)); glass.style.transform = `translate(${x - r}px,${y - r}px)`; pale.style.transform = `translate(${x + r - 3}px,${r - y - 3}px) scaleX(-1)`; };
  const move = now => {
    raf = 0; if (!seen) return;
    if (!used && !still) { const n = NOTES[name], k = now / 3400, a = n[Math.floor(k) % n.length], b = n[(Math.floor(k) + 1) % n.length], m = Math.max(0, Math.min(1, (k % 1 - .6) / .4)), s = m * m * (3 - 2 * m); X = W * (a[0] + (b[0] - a[0]) * s) / 100; Y = pad.clientHeight * (a[1] + (b[1] - a[1]) * s) / 100; }
    x += (X - x) * .2; y += (Y - y) * .2; put(); if (!used && !still || Math.hypot(X - x, Y - y) > .3) raf = requestAnimationFrame(move);
  };
  const go = () => raf ||= requestAnimationFrame(move);
  const aim = e => { const b = pad.getBoundingClientRect(); used = true; X = Math.max(0, Math.min(b.width, e.clientX - b.left)); Y = Math.max(0, Math.min(b.height, e.clientY - b.top)); go(); };
  pad.addEventListener('pointermove', aim); pad.addEventListener('pointerdown', aim);
  turn.onclick = () => { const on = f.classList.toggle('plain'); turn.textContent = on ? 'Give me the mirror back' : 'Read without the mirror'; };
  new ResizeObserver(lay).observe(pad);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }).observe(pad);
  Plates.get(name).then(i => { pad.style.aspectRatio = `${i.width}/${i.height / .78}`; pad.querySelectorAll('img').forEach(m => m.src = i.src); f.classList.add('in'); }, () => f.classList.add('plain'));
});

// Pulse, in miniature, with an invented team. Each line beats where a one-to-one took place.
{
// [name, days ago, last words, what was promised, whether it was kept, this week's four scores, and how they moved]
const ASKS = ['Happy', 'Productive', 'Engaged', 'Issues resolved'];
const team = [
  ['Ada', [12, 26, 41, 55, 69, 83], 'Ready to lead something from start to finish.', 'Give Ada the next project', false, [8, 8, 9, 7], [1, 0, 1, 0]],
  ['Nikola', [38, 52, 80], 'Sleeping badly. The alarms come at three in the morning.', 'Share the night shifts between us', false, [4, 7, 5, 5], [-3, 0, -2, -1]],
  ['Hypatia', [3, 17, 31, 45, 59, 73, 87], 'Likes teaching the newcomers. Wants more of it.', 'Move the workshop to Thursdays', true, [9, 8, 9, 8], [0, 1, 0, 0]],
  ['Edgar', [21, 49, 63], 'Waiting for a review since Tuesday, and too polite to say it twice.', 'Read it myself, today', false, [6, 4, 6, 4], [0, -3, 0, -2]]
].map(([name, days, words, vow, kept, now, move]) => ({ name, days, words, vow, kept, now, move, met: false }));
const state = d => d <= 14 ? ['ok', 'On cadence'] : d <= 30 ? ['late', 'Drifting'] : ['bad', 'Overdue'], TONE = { ok: [214, 190, 142], late: [233, 160, 70], bad: [214, 62, 66] };
const list = $('#pulse'), page = $('#chart-page'); let open = null, seen = false, raf = 0;
for (const p of team) { p.cv = el('canvas'); p.cv.setAttribute('aria-hidden', 'true'); p.say = el('em'); p.row = el('button', { className: 'line-of', onclick: () => turn(p) }, el('b', { textContent: p.name }), p.cv, p.say); p.born = 0; }
// A heartbeat: a small rise, the sharp one, and a slow wave after it. x is in days from the beat.
const wave = x => .12 * Math.exp(-((x + 1.9) ** 2) / .5) - .16 * Math.exp(-((x + .55) ** 2) / .06) + Math.exp(-(x ** 2) / .05) - .34 * Math.exp(-((x - .5) ** 2) / .07) + .2 * Math.exp(-((x - 2.2) ** 2) / .9);
const trace = (p, now) => {
  const c = p.cv, w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w) return; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext('2d'), rgb = TONE[state(p.days[0])[0]].join(','), head = still ? 2 : (now / 5200 + p.born) % 1.25; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = 'round';
  const at = i => { const day = 91 - i / w * 91; let y = 0; for (const b of p.days) { const x = b + .6 - day; if (Math.abs(x) < 5) y += wave(x); } return h * .68 - y * h * .54; };
  // The whole line, faintly, and then the light that runs along it
  g.beginPath(); for (let i = 0; i <= w; i += .75) g.lineTo(i, at(i)); g.strokeStyle = `rgba(${rgb},.34)`; g.lineWidth = 1.2; g.stroke();
  const x = Math.min(1, head) * w, long = w * .34, fade = Math.max(0, 1 - Math.max(0, head - 1) * 4), G = g.createLinearGradient(x - long, 0, x, 0); G.addColorStop(0, `rgba(${rgb},0)`); G.addColorStop(1, `rgba(${rgb},${still ? .9 : fade})`);
  g.beginPath(); for (let i = still ? 0 : Math.max(0, x - long); i <= x; i += .75) g.lineTo(i, at(i)); g.strokeStyle = still ? `rgba(${rgb},.9)` : G; g.lineWidth = 2; g.shadowColor = `rgba(${rgb},.9)`; g.shadowBlur = 9; g.stroke();
  if (!still && head < 1) { g.beginPath(); g.arc(x, at(x), 2.6, 0, 7); g.fillStyle = `rgba(255,240,214,${fade})`; g.fill(); } g.shadowBlur = 0;
};
const tick = now => { raf = 0; if (!seen) return; team.forEach(p => trace(p, now)); if (!still) raf = requestAnimationFrame(tick); };
const go = () => { raf ||= requestAnimationFrame(tick); };
const sort = () => {
  const old = new Map(team.map(p => [p, p.row.offsetTop])), first = !list.children.length; team.sort((a, b) => b.days[0] - a.days[0]); list.append(...team.map(p => p.row));
  for (const p of team) { const [c, w] = state(p.days[0]); p.row.className = `line-of ${c}`; p.row.setAttribute('aria-pressed', p === open); p.say.textContent = p.days[0] ? `${w}, ${p.days[0]} days` : 'Met today'; if (!first && !still) { const d = old.get(p) - p.row.offsetTop; if (d) p.row.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.3,.7,.2,1)' }); } } go();
};
const turn = p => {
  const fresh = open !== p; open = p; const low = p.now.some(n => n < 5), head = el('h4', { textContent: p.name }), when = el('p', { className: 'when', textContent: p.met ? 'Today' : `Last talk, ${p.days[0]} days ago` });
  const vow = el('label', { className: 'vow' }, el('input', { type: 'checkbox', checked: p.kept, onchange: e => { p.kept = e.target.checked; } }), el('span', { textContent: p.vow }));
  const marks = el('dl', {}, ...ASKS.map((q, i) => { const bar = el('i'); bar.style.setProperty('--v', p.now[i] / 10); const m = p.move[i]; return el('div', { className: p.now[i] < 5 ? 'low' : '' }, el('dt', { textContent: q }), el('dd', {}, bar, el('b', { textContent: p.now[i] }), el('small', { textContent: m ? (m > 0 ? `up ${m}` : `down ${-m}`) : 'same' }))); }));
  const foot = p.met ? el('p', { className: 'next' }, el('b', { textContent: low ? '“How can I help you get unstuck?”' : '“Is there anything else you want to talk about?”' }), low ? ' The page chose this question because a score fell.' : ' The page asks this when the week went well.') : el('p', { className: 'row' }, el('button', { className: 'btn', textContent: `Sit down with ${p.name}`, onclick: () => { p.met = true; p.days.unshift(0); p.born = -performance.now() / 5200 % 1.25 + .3; sort(); turn(p); p.row.focus({ preventScroll: true }); } }));
  page.replaceChildren(head, when, el('p', { className: 'words', textContent: `“${p.words}”` }), el('h5', { textContent: 'I promised' }), vow, el('h5', { textContent: 'This week, out of ten' }), marks, foot);
  if (fresh && !still) page.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'ease-out' }); for (const q of team) q.row.setAttribute('aria-pressed', q === p);
};
sort(); turn(team[0]); new ResizeObserver(go).observe(list);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }).observe(list);
Plates.get('vellum').then(i => page.style.setProperty('--vellum', `url(${i.src})`), () => {});
}
}
