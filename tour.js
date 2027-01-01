// The two-minute tour, for anyone in a hurry: a red thread that leads past the six things most worth seeing.
{
const $ = q => document.querySelector(q), bar = $('#tour'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const STOPS = [
  [() => document.querySelectorAll('.stop')[6], 'I lead seven developers', 'I joined as a frontend developer in December 2024, and have led the team since the end of July 2026. I mentor, review code, and I still build.'],
  [() => $('.area'), 'Old and new, on one page', 'I make new pages live inside an old system, so nothing has to stop while it’s rebuilt. Press a part of the page to rebuild it.', 1],
  [() => $('.toy-bar'), 'A light that stays on', 'When something breaks, people deserve to know. I build the page that tells them, and the console behind it. Press the button to delay a ferry.', 1],
  [() => $('.bench'), 'Agents, with rules', 'I build with AI agents, and I decide what they may never do alone. Change a rule, ask for something, and see what happens.'],
  [() => $('.skills'), 'What I’d bring to your team', 'Choose a chapter of my career, and the skills I used there turn to gold.'],
  [() => $('.deal'), 'Now it’s your turn', 'That’s the short version. Read the résumé, or sign the pact and I’ll write back. The labyrinth will wait for you.']
];
let at = -1, run = 0, back = null;
const el = (n, p, ...kids) => { const e = Object.assign(document.createElement(n), p); e.append(...kids); return e; };
const line = el('ol', { ariaLabel: 'Stops' }), head = el('b'), text = el('span'), say = el('p', {}, head, text), prev = el('button', { textContent: 'Back', onclick: () => go(at - 1) }), next = el('button', { className: 'btn', onclick: () => at === STOPS.length - 1 ? leave() : go(at + 1) }), cv = el('a', { className: 'btn', href: 'resume.html', textContent: 'Read the résumé', hidden: true }), shut = el('button', { className: 'shut', textContent: 'Leave', ariaLabel: 'Leave the tour', onclick: () => leave() });
say.setAttribute('aria-live', 'polite'); STOPS.forEach(([, name], i) => line.append(el('li', {}, el('button', { ariaLabel: `${i + 1}. ${name}`, onclick: () => go(i) })))); bar.append(line, say, el('div', { className: 'row' }, prev, next, cv, shut));
const top = () => {
  const e = STOPS[at][0](); if (!at) { return self.Rides.top(6); }
  const b = e.getBoundingClientRect(), head = $('header').offsetHeight + 10, room = innerHeight - head - bar.offsetHeight, y = b.top + scrollY; return STOPS[at][3] ? y + b.height - head - room + 26 : y - head - Math.max(0, (room - b.height) / 2); // some are best seen with what stands above them
};
const go = i => {
  if (i < 0 || i >= STOPS.length) return; at = i; const mine = ++run, [, name, words] = STOPS[i], end = i === STOPS.length - 1; head.textContent = name; text.textContent = words;
  bar.style.setProperty('--done', i / (STOPS.length - 1)); [...line.children].forEach((li, k) => { li.classList.toggle('past', k <= i); li.firstChild.toggleAttribute('aria-current', k === i); });
  prev.disabled = !i; next.textContent = end ? 'Stay and explore' : 'Next'; next.classList.toggle('btn', !end); cv.hidden = !end; shut.hidden = end;
  document.documentElement.style.setProperty('--tour', bar.offsetHeight + 'px'); scrollTo({ top: top(), behavior: still ? 'auto' : 'smooth' });
  // Pictures that load on the way can push the page about, so look again once it has settled
  let last = -1, calm = 0, tries = 0; const settle = () => { if (mine !== run || held) return; calm = Math.abs(scrollY - last) < 1 ? calm + 1 : 0; last = scrollY; if (calm < 3) return setTimeout(settle, 90); if (Math.abs(top() - scrollY) > 24 && tries++ < 3 && scrollY < document.documentElement.scrollHeight - innerHeight - 4) { scrollTo({ top: top(), behavior: still ? 'auto' : 'smooth' }); calm = 0; setTimeout(settle, 200); } }; held = false; setTimeout(settle, 300);
};
// Once the visitor scrolls by hand, the page is theirs
let held = false; for (const e of ['wheel', 'touchmove', 'pointerdown']) addEventListener(e, ev => { if (!bar.contains(ev.target)) held = true; }, { passive: true });
const start = e => { back = e.currentTarget; $('#chart-of').close(); bar.hidden = false; document.documentElement.classList.add('touring'); requestAnimationFrame(() => bar.classList.add('in')); go(0); next.focus({ preventScroll: true }); };
const leave = () => { run++; at = -1; bar.classList.remove('in'); document.documentElement.classList.remove('touring'); setTimeout(() => { if (at < 0) bar.hidden = true; }, still ? 0 : 500); back?.focus?.({ preventScroll: true }); };
document.querySelectorAll('.hurry').forEach(b => b.onclick = start);
addEventListener('resize', () => { if (at >= 0) document.documentElement.style.setProperty('--tour', bar.offsetHeight + 'px'); });
addEventListener('keydown', e => { if (at < 0 || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input,textarea,select,canvas,[role=slider]')) return; if (e.key === 'ArrowRight' && at < STOPS.length - 1) go(at + 1); else if (e.key === 'ArrowLeft') go(at - 1); else if (e.key === 'Escape') leave(); });
}
