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

// Pulse, in miniature, with an invented team. Each number is how many days ago a one-to-one took place.
const team = [['Ada', [12, 26, 41, 55, 69, 83]], ['Nikola', [38, 52, 80]], ['Hypatia', [3, 17, 31, 45, 59, 73, 87]], ['Edgar', [21, 49, 63]]];
const state = d => d <= 14 ? ['ok', 'On cadence'] : d <= 30 ? ['late', 'Drifting'] : ['bad', 'Overdue'];
const list = $('#pulse');
const draw = focus => {
  const old = new Map([...list.children].map(li => [li.dataset.n, li.offsetTop]));
  team.sort((a, b) => b[1][0] - a[1][0]);
  list.replaceChildren(...team.map(([n, d]) => {
    const [c, w] = state(d[0]), strip = el('i', { className: 'strip' }, ...d.map(x => { const t = el('b'); t.style.right = x / 90 * 100 + '%'; return t; })); strip.setAttribute('role', 'img'); strip.setAttribute('aria-label', `${d.length} one-to-ones in 90 days`);
    const li = el('li', { className: c }, el('span', { textContent: n }), strip, el('em', { textContent: d[0] ? `${w}, ${d[0]} days` : 'Just met' }), el('button', { textContent: 'We talked', disabled: !d[0], onclick: () => { d.unshift(0); draw(n); } })); li.dataset.n = n; return li;
  }));
  if (old.size && !still) for (const li of list.children) { const d = old.get(li.dataset.n) - li.offsetTop; if (d) li.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
  if (focus) (list.querySelector('button:not(:disabled)') || list).focus({ preventScroll: true });
};
draw();
}
