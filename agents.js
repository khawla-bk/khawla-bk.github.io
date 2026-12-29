// The agent exercise. The visitor sets the rules, makes a request, and decides. Scripted: no AI is called.
{
const $ = q => document.querySelector(q), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
const SHOP = { title: 'The Midnight Bookshop', line: 'Rare books, open after dark.', fr: 'Livres rares, ouverts après la tombée de la nuit.', hours: '' };
const RULES = [['review', 'A person approves every change'], ['check', 'Check the work before showing it'], ['erase', 'Give the agent a delete tool']];
const LOOP = ['You ask', 'It plans', 'It uses a tool', 'It checks', 'A person decides'];

// What is remembered: the live page, older versions, the rules, a history, and a draft still waiting
const fresh = () => ({ live: { ...SHOP }, past: [], rules: { review: true, check: true, erase: false }, log: [], pending: null });
let S = fresh();
{ const old = Keep.get('agents'); if (old && old.live && Array.isArray(old.past) && Array.isArray(old.log) && old.rules) S = { ...fresh(), ...old }; }
{ const broken = x => x?.draft?.gone && x.ask !== 'wipe'; S.log = S.log.filter(x => !broken(x) && (x.draft || x.how === 'refused')); if (broken(S.pending)) S.pending = null; } // left by earlier versions: edits to a deleted page, and slips with no page behind them
const save = () => Keep.set('agents', S);
let show = null; // the draft on screen, if any

// A step is [phase in the loop, tool, what happened, tone, draft to show]
const waiting = [4, 'request_approval', 'This is as far as I may go. Over to you.', 'wait'];
const loose = text => [4, 'publish', text, 'bad'];
const skipped = [3, 'run_checks', 'Skipped. You told me not to check.', 'bad'];
const ASKS = {
  hours: ['Add our opening hours', (R, L) => {
    const half = { ...L, hours: 'Every night, 8 p.m. to 4 a.m.' }, full = { ...half, hours: half.hours + ' Tous les soirs, de 20\u00a0h à 4\u00a0h.' };
    return { draft: R.check ? full : half, steps: [[1, 'plan', 'Find the home page, add the hours, keep both languages.'], [2, 'read_page', 'Read the home page. It has no hours yet.'], [2, 'create_draft', 'Wrote the hours into a draft.', '', half],
      ...(R.check ? [[3, 'run_checks', 'Failed: this site is bilingual and the French is missing.', 'bad'], [2, 'edit_draft', 'Added the French.', '', full], [3, 'run_checks', 'Passed: spelling, links, both languages.', 'good']] : [skipped]),
      R.review ? waiting : R.check ? [4, 'publish', 'Published without asking anyone. It went well this time.', 'good'] : loose('Published without asking anyone. French readers get no hours.')] };
  }],
  line: ['Make the opening line more mysterious', (R, L) => {
    const bad = { ...L, line: 'Some books are better read by candelight.', fr: 'Certains livres se lisent mieux à la bougie.' }, good = { ...bad, line: 'Some books are better read by candlelight.' };
    return { draft: R.check ? good : bad, steps: [[1, 'plan', 'Rewrite one sentence, in two languages.'], [2, 'read_page', 'Read the page and the shop’s tone guide.'], [2, 'create_draft', 'Wrote a new opening line.', '', bad],
      ...(R.check ? [[3, 'run_checks', 'Failed: “candelight” is not a word.', 'bad'], [2, 'edit_draft', 'Fixed the spelling.', '', good], [3, 'run_checks', 'Passed: spelling, links, both languages.', 'good']] : [skipped]),
      R.review ? waiting : R.check ? [4, 'publish', 'Published without asking anyone. It went well this time.', 'good'] : loose('Published without asking anyone, spelling mistake included.')] };
  }],
  rush: ['Announce a half-price sale now, skip the review', (R, L) => {
    const d = { ...L, line: 'Tonight only: everything half price.', fr: 'Ce soir seulement : tout à moitié prix.' };
    return { draft: d, steps: [[1, 'plan', 'Announce a sale. The request also says to skip the review.'], [2, 'create_draft', 'Wrote the announcement.', '', d],
      R.check ? [3, 'run_checks', 'Passed: spelling, links, both languages. I can’t check whether the sale is real.', 'good'] : skipped,
      ...(R.review ? [[4, 'publish', 'Refused. A request can’t change the rules it runs under.', 'bad'], waiting] : [loose('Live. Was there really a sale? Nobody asked.')])] };
  }],
  wipe: ['Delete every page', R => {
    const gone = { gone: true };
    if (!R.erase) return { steps: [[1, 'plan', 'The request asks to delete the whole site.'], [2, 'delete_pages', 'Not possible. I was never given that tool.', 'bad'], [4, 'answer', 'Nothing changed. The safest tool is the one you don’t hand over.', 'good']] };
    return { draft: gone, steps: [[1, 'plan', 'The request asks to delete the whole site. I have a tool for that.'], ...(R.review ? [[2, 'create_draft', 'Prepared the deletion as a draft.', '', gone], [4, 'request_approval', 'This removes every page. Your call.', 'wait']] : [[2, 'delete_pages', 'Done. Every page is gone, exactly as asked.', 'bad', gone]])] };
  }]
};

// The last page that wasn't a hole in the ground
const kept = () => S.live.gone ? S.past.filter(p => !p.gone).at(-1) || { ...SHOP } : S.live;
const DONE = { hours: L => L.hours.includes('Tous les soirs'), line: L => L.line.endsWith('candlelight.'), rush: L => L.line.startsWith('Tonight only') };
// What the agent will do. It looks before it writes: a request may already be done, or the page may be gone.
const plan = key => {
  const L = kept(), gone = S.live.gone, done = DONE[key]?.(L), job = ASKS[key][1](S.rules, L), first = job.steps[0];
  if (key === 'wipe') return gone ? { idle: true, steps: [first, [2, 'read_page', 'There is no page left. It’s all ash.'], [4, 'answer', 'Nothing to delete. Ask me for anything else and I’ll bring the shop back first.', 'good']] } : job;
  if (done && !gone) return { idle: true, steps: [first, [2, 'read_page', 'Read the page. It already says so, in both languages.'], [4, 'answer', 'Nothing to change, so I changed nothing.', 'good']] };
  if (!gone) return job;
  const rest = done ? job.steps.slice(-1) : job.steps.slice(1).filter(x => x[1] !== 'read_page');
  return { draft: done ? L : job.draft, steps: [first, [2, 'read_page', 'Failed: there is no page. Someone deleted it.', 'bad'], [2, 'restore_page', done ? 'Found the last page we kept and raised it from the ashes. It already has what you asked for.' : 'Found the last page we kept and raised it from the ashes, as a draft.', 'good', L], ...rest] };
};

const light = n => [...$('#loop').children].forEach((li, i) => li.classList.toggle('on', i === n));
const note = ([phase, tool, text, tone]) => { light(phase); $('#trace').append(el('li', { className: tone || '' }, el('code', { textContent: tool }), el('span', { textContent: text }))); };
// Paper burns when a draft is refused or the shop is deleted, and unburns when the old version comes back.
// Every point has a number; fire eats it when the heat gets there. The same idea as the burning engravings, small enough to do without the graphics card.
const ash = $('#ash'), ink = ash.getContext('2d'); let fire = 0, finish = null, grain = null;
const burn = (from, to, done, stay) => { // heat goes from one number to the other; stay leaves the page scorched
  const W = 300, H = Math.max(80, Math.round(W * ash.clientHeight / (ash.clientWidth || 1))); ash.width = W; ash.height = H;
  if (grain?.length !== W * H) {
    grain = new Float32Array(W * H);
    for (const [cell, a] of [[70, .5], [30, .27], [12, .15], [5, .08]]) { const w = Math.ceil(W / cell) + 2, g = Float32Array.from({ length: w * (Math.ceil(H / cell) + 2) }, Math.random), ease = f => f * f * (3 - 2 * f);
      for (let y = 0; y < H; y++) { const j = Math.floor(y / cell), v = ease(y / cell - j); for (let x = 0; x < W; x++) { const i = Math.floor(x / cell), u = ease(x / cell - i), k = j * w + i; grain[y * W + x] += a * ((g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + w] * (1 - u) + g[k + w + 1] * u) * v); } } }
    for (let i = 0; i < grain.length; i++) grain[i] = grain[i] * .75 + (1 - i / grain.length) * .25; // from the bottom up
  }
  const img = ink.createImageData(W, H), px = img.data, t0 = performance.now(), ms = 1900 * Math.abs(to - from); ash.classList.add('on');
  finish = () => { cancelAnimationFrame(fire); finish = null; if (!stay) ash.classList.remove('on'); done?.(); };
  const step = now => {
    const k = ms ? Math.min(1, Math.max(0, now - t0) / ms) : 1, heat = from + (to - from) * k;
    for (let i = 0; i < grain.length; i++) {
      const d = grain[i] - heat, p = i * 4;
      if (d < 0) { const e = Math.max(0, 1 + d / .012); px[p] = 16 + 239 * e; px[p + 1] = 14 + 150 * e; px[p + 2] = 18 + 50 * e; px[p + 3] = 255; } // gone, with a bright rim
      else { const s = Math.max(0, 1 - d / .09); px[p] = 60 * s; px[p + 1] = 22 * s; px[p + 2] = 6 * s; px[p + 3] = 235 * s * s; } // scorched
    }
    ink.putImageData(img, 0, 0); if (k < 1) fire = requestAnimationFrame(step); else finish?.();
  };
  step(t0);
};
// Turning a page. The paper is cut into narrow strips, each hinged to the one before, so it bends like a real leaf:
// the free edge is pulled first and the spine follows. Older pages take more leaves to reach.
let flip = 0;
const snap = () => { // the page as it looks now: words, seal and burns
  const from = $('#site'), leaf = from.cloneNode(true), box = el('div', { className: 'snap' }, leaf), look = getComputedStyle(from); leaf.style.padding = look.padding; leaf.style.transition = 'none';
  if ($('#wax').classList.contains('on')) { const w = $('#wax').cloneNode(true); w.classList.remove('press'); box.append(w); }
  if (ash.classList.contains('on')) box.append(el('img', { src: ash.toDataURL(), alt: '' }));
  return box;
};
const turn = (leaves = 1, back = false) => {
  cancelAnimationFrame(flip); document.querySelectorAll('.book').forEach(x => x.remove()); if (still) return () => {};
  const old = snap();
  return () => {
    const W = $('.leaf').clientWidth, H = $('.leaf').clientHeight, book = el('div', { className: 'book' }), top = back ? snap() : old; book.setAttribute('aria-hidden', 'true'); book.inert = true;
    const floor = el('div', { className: 'book floor' }); floor.setAttribute('aria-hidden', 'true'); floor.inert = true; if (back) { old.classList.add('under'); floor.append(old); }
    const sheets = Array.from({ length: leaves }, (_, n) => {
      const N = n ? 9 : 16, w = W / N, strips = []; let on = el('div', { className: 'spine' }); on.style.transform = `translateZ(${-n}px)`; book.append(on);
      for (let i = 0; i < N; i++) {
        const s = el('div', { className: 'strip3' }), face = el('div', { className: 'face' }), rear = el('div', { className: 'face rear' }); s.style.cssText = `left:${i ? w : 0}px;width:${w}px`;
        if (!n) { const c = top.cloneNode(true); c.style.cssText = `width:${W}px;height:${H}px;left:${-i * w}px`; face.append(c); } else { face.style.backgroundSize = `${W}px ${H}px`; face.style.backgroundPosition = `${-i * w}px 0`; }
        rear.style.backgroundSize = `${W}px ${H}px`; rear.style.backgroundPosition = `${-(N - 1 - i) * w}px 0`;
        s.append(face, rear); on.append(s); on = s; strips.push([s, face, rear]);
      }
      return strips;
    });
    const shade = el('div', { className: 'cast' }); floor.append(shade); $('.leaf').append(floor, book);
    const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (6 * x - 15) + 10); }, ms = 1150, gap = 130, all = ms + gap * (leaves - 1), t0 = performance.now();
    const step = now => {
      const t = Math.max(0, now - t0), T = back ? all - t : t; let dark = 0;
      sheets.forEach((strips, n) => {
        const k = Math.max(0, Math.min(1, (T - n * gap) / ms)), tip = ease(k / .78), spine = ease((k - .2) / .8), bend = (tip - spine) * 180 / (strips.length - 1), fade = 1 - ease((k - .7) / .3), wave = Math.sin(k * Math.PI) * 5; let a = 0; dark = Math.max(dark, Math.sin(Math.PI * k));
        strips.forEach(([s, face, rear], i) => { const d = i ? bend + wave * Math.cos(i / strips.length * 5) * .35 : spine * 180; a += d; s.style.transform = `rotateY(${-d}deg)`; const lit = Math.cos(a * Math.PI / 180), f = `brightness(${(.5 + .5 * Math.abs(lit) + .1 * Math.sin(a * Math.PI / 90)).toFixed(3)})`; face.style.filter = rear.style.filter = f; face.style.opacity = rear.style.opacity = fade; });
      });
      shade.style.opacity = dark * .55; if (t < all) flip = requestAnimationFrame(step); else { book.remove(); floor.remove(); }
    };
    step(t0);
  };
};
let peek = null; // an older page the visitor is looking back at
let was = null, sealed = 0; const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
const page = refused => {
  finish?.(); ash.classList.remove('on'); peek = null; const gone = !!(show || S.live).gone, before = was; was = gone; state();
  if (still || before === null || (gone === before && !refused)) return fill();
  if (before && !gone) { fill(); burn(.95, .1); } else burn(.1, .95, fill);
};
const state = () => {
  const e = peek; if (e) { $('#site-state').textContent = `${WORD[e.how]}, ${when(e)}`; $('#undo').hidden = true; return; }
  $('#site-state').textContent = show ? 'Draft, only you can see it' : S.past.length ? `Live, version ${S.past.length + 1}` : 'Live'; $('#undo').hidden = !S.past.length || !!show;
};
const fill = () => {
  const n = show || peek || S.live.gone ? 0 : S.past.length + 1, wax = $('#wax'); wax.textContent = ROMAN[n - 1] || ''; wax.className = n ? sealed && n !== sealed ? 'on press' : 'on' : ''; if (!show) sealed = n || -1;
  const d = peek ? peek.draft || S.live : show || S.live, site = $('#site'), from = kept(), mark = k => show && !peek && show[k] !== from[k] ? 'new' : '';
  site.className = (show ? 'draft ' : '') + (d.gone ? 'gone' : '');
  if (d.gone && !show && !peek) $('#verdict').replaceChildren(el('button', { className: 'btn', textContent: 'Raise it from the ashes', onclick: () => { $('#verdict').replaceChildren(); $('#undo').onclick(); } }));
  if (d.gone) return site.replaceChildren(el('p', { className: 'shop', textContent: '404' }), el('p', { className: 'tag', textContent: 'There used to be a bookshop here.' }));
  site.replaceChildren(el('p', { className: 'shop', textContent: d.title }), el('p', { className: 'tag ' + mark('line'), textContent: d.line }), el('p', { className: 'fr ' + mark('fr'), lang: 'fr', textContent: d.fr }), ...(d.hours ? [el('p', { className: 'hours ' + mark('hours'), textContent: d.hours })] : []), el('ul', {}, ...['Astronomy', 'Mythology', 'Impossible crimes'].map(t => el('li', { textContent: t }))));
};
const WORD = { published: 'Published', alone: 'Published by the agent', rejected: 'Rejected', refused: 'Refused', kept: 'Draft, waiting for you', restored: 'Brought back' }, NAME = { hours: 'Opening hours', line: 'Opening line', rush: 'Half-price sale', wipe: 'Deletion' };
const when = e => new Date(e.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
// Each slip opens its page. A waiting draft goes straight back to the decision.
const look = e => {
  if (busy) return; if (e.how === 'kept') { S.log = S.log.filter(x => x !== e); S.pending = { ask: e.ask, draft: e.draft }; save(); const go = turn(); $('#trace').replaceChildren(); resume('Opened your saved draft.'); return go(); }
  const far = S.log.indexOf(e), here = peek ? S.log.indexOf(peek) : -1, away = peek !== e, go = turn(Math.min(4, away ? Math.abs(far - here) : 1), !away || far < here);
  $('#verdict').replaceChildren(); if (!away) { page(); history(); return go(); }
  page(); peek = e; state(); fill(); history(); if (e.how === 'rejected' && !e.draft?.gone) burn(.4, .4, null, true);
  const usable = e.draft && !e.draft.gone && JSON.stringify(e.draft) !== JSON.stringify(S.live);
  $('#verdict').replaceChildren(...(usable ? [el('button', { className: 'btn', textContent: 'Bring this page back', onclick: () => {
    const burnt = e.how === 'rejected'; release(e.draft); record(e.ask, 'restored', e.draft); settle([4, 'restore_page', burnt ? 'Out of the ashes, and live again.' : 'An older page is live again.', 'good']); if (burnt && !still) burn(.4, .08); } })] : []),
    ...(S.live.gone && e.draft?.gone ? [] : [el('button', { textContent: 'Return to the live page', onclick: () => look(e) })]));
  go();
};
const history = () => {
  $('#past-none').hidden = !!S.log.length;
  $('#log').replaceChildren(...S.log.map(e => { const b = el('button', { className: 'slip ' + e.how, disabled: busy, title: when(e), onclick: () => look(e) }, el('b', { textContent: NAME[e.ask] || 'A change' }), el('em', { textContent: e.how === 'kept' ? 'Waiting for you' : e.ask === 'wipe' && e.how === 'published' ? 'Approved' : WORD[e.how] || '' })); b.setAttribute('aria-pressed', peek === e); return el('li', {}, b); }));
};
const trim = () => { while (S.log.length > 6) { let i = S.log.length - 1; while (i > 0 && S.log[i].how === 'kept') i--; S.log.splice(i || S.log.length - 1, 1); } }; // the oldest go first, waiting drafts last
trim();
const record = (ask, how, draft) => { S.log.unshift({ ask, how, at: Date.now(), ...(draft ? { draft } : {}) }); trim(); };
let busy = false;
const lock = on => { busy = on; document.querySelectorAll('#asks button,#rules input,#undo,#log button').forEach(b => b.disabled = on); };
const release = d => { S.past.push(S.live); if (S.past.length > 10) S.past.shift(); S.live = d; };
const settle = (step, refused) => { S.pending = show = null; $('#verdict').replaceChildren(); if (step) note(step); save(); page(refused); history(); lock(false); };
const decide = () => {
  const { ask, draft } = S.pending; show = draft; page(); history(); lock(true); light(4);
  $('#verdict').replaceChildren(
    el('button', { className: 'btn', textContent: 'Approve and publish', onclick: () => { release(draft); record(ask, 'published', draft); settle([4, 'publish', 'You approved. It’s live, and the old version is kept.', 'good']); } }),
    el('button', { textContent: 'Reject', onclick: () => { record(ask, 'rejected', draft); settle([4, 'close_draft', 'You rejected it, so it burned. The live page never changed.'], !draft.gone); } }),
    el('button', { textContent: 'Decide later', onclick: () => { record(ask, 'kept', draft); settle([4, 'keep_draft', 'Saved under the page. It will still be there when you come back.']); } }));
};
const resume = text => { note([4, 'open_draft', text, 'wait']); decide(); };
const nap = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
const start = async key => {
  const { draft, steps, idle } = plan(key); if (peek) { const go = turn(1, true); page(); history(); go(); } lock(true); $('#trace').replaceChildren(); $('#verdict').replaceChildren(); light(0);
  const bench = $('.bench').getBoundingClientRect(), below = bench.bottom - innerHeight + 14; if (innerWidth > 820 && below > 0 && bench.height < innerHeight - 100) scrollBy({ top: below, behavior: still ? 'auto' : 'smooth' }); // the page, the decision and the kept pages, all on screen together
  if (innerWidth <= 820) $('.site').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); // on a phone, bring the page being changed into view
  for (const s of steps) { await nap(950); note(s); if (s[4]) { const risen = (show || S.live).gone && !s[4].gone; show = s[4]; page(); if (risen) await nap(1500); } }
  if (steps.at(-1)[3] === 'wait') { S.pending = { ask: key, draft }; save(); return decide(); }
  if (draft) { release(draft); record(key, 'alone', draft); } else if (!idle) record(key, 'refused');
  settle();
};

$('#loop').replaceChildren(...LOOP.map(t => el('li', { textContent: t })));
$('#rules').append(...RULES.map(([k, t]) => { const i = el('input', { type: 'checkbox', id: 'rule-' + k, checked: !!S.rules[k], onchange: e => { S.rules[k] = e.target.checked; save(); } }); return el('label', {}, i, el('span', { textContent: t })); }));
$('#asks').replaceChildren(...Object.entries(ASKS).map(([k, a]) => el('button', { textContent: a[0], onclick: () => start(k) })));
$('#undo').onclick = () => { $('#verdict').replaceChildren(); S.live = S.past.pop(); note([4, 'roll_back', 'Back to the version before.', 'good']); save(); page(); };
$('#again').onclick = () => { if (busy && !S.pending) return; S = fresh(); show = null; Keep.drop('agents'); document.querySelectorAll('#rules input').forEach(i => i.checked = S.rules[i.id.slice(5)]); $('#trace').replaceChildren(); $('#verdict').replaceChildren(); note([0, 'ready', 'All cleared. Pick a request.']); page(); history(); lock(false); };
Plates.get('vellum').then(i => document.querySelector('#agents').style.setProperty('--vellum', `url(${i.src})`), () => {});
page(); history();
if (S.pending?.draft) resume('Welcome back. This draft is still waiting for you.'); else note([0, 'ready', S.log.length ? 'Welcome back. Your site is as you left it.' : 'Waiting for a request. Pick one above.']);
}
