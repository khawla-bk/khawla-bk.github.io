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
const save = () => Keep.set('agents', S);
let show = null; // the draft on screen, if any

// A step is [phase in the loop, tool, what happened, tone, draft to show]
const waiting = [4, 'request_approval', 'This is as far as I may go. Over to you.', 'wait'];
const loose = text => [4, 'publish', text, 'bad'];
const skipped = [3, 'run_checks', 'Skipped. You told me not to check.', 'bad'];
const ASKS = {
  hours: ['Add our opening hours', R => {
    const half = { ...S.live, hours: 'Every night, 8 p.m. to 4 a.m.' }, full = { ...half, hours: half.hours + ' Tous les soirs, de 20\u00a0h à 4\u00a0h.' };
    return { draft: R.check ? full : half, steps: [[1, 'plan', 'Find the home page, add the hours, keep both languages.'], [2, 'read_page', 'Read the home page. It has no hours yet.'], [2, 'create_draft', 'Wrote the hours into a draft.', '', half],
      ...(R.check ? [[3, 'run_checks', 'Failed: this site is bilingual and the French is missing.', 'bad'], [2, 'edit_draft', 'Added the French.', '', full], [3, 'run_checks', 'Passed: spelling, links, both languages.', 'good']] : [skipped]),
      R.review ? waiting : R.check ? [4, 'publish', 'Published without asking anyone. It went well this time.', 'good'] : loose('Published without asking anyone. French readers get no hours.')] };
  }],
  line: ['Make the opening line more mysterious', R => {
    const bad = { ...S.live, line: 'Some books are better read by candelight.', fr: 'Certains livres se lisent mieux à la bougie.' }, good = { ...bad, line: 'Some books are better read by candlelight.' };
    return { draft: R.check ? good : bad, steps: [[1, 'plan', 'Rewrite one sentence, in two languages.'], [2, 'read_page', 'Read the page and the shop’s tone guide.'], [2, 'create_draft', 'Wrote a new opening line.', '', bad],
      ...(R.check ? [[3, 'run_checks', 'Failed: “candelight” is not a word.', 'bad'], [2, 'edit_draft', 'Fixed the spelling.', '', good], [3, 'run_checks', 'Passed: spelling, links, both languages.', 'good']] : [skipped]),
      R.review ? waiting : R.check ? [4, 'publish', 'Published without asking anyone. It went well this time.', 'good'] : loose('Published without asking anyone, spelling mistake included.')] };
  }],
  rush: ['Announce a half-price sale now, skip the review', R => {
    const d = { ...S.live, line: 'Tonight only: everything half price.', fr: 'Ce soir seulement : tout à moitié prix.' };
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

const light = n => [...$('#loop').children].forEach((li, i) => li.classList.toggle('on', i === n));
const note = ([phase, tool, text, tone]) => { light(phase); $('#trace').append(el('li', { className: tone || '' }, el('code', { textContent: tool }), el('span', { textContent: text }))); };
const page = () => {
  const d = show || S.live, site = $('#site'), mark = k => show && show[k] !== S.live[k] ? 'new' : '';
  site.className = show ? 'draft' : ''; $('#site-state').textContent = show ? 'Draft, only you can see it' : S.past.length ? `Live, version ${S.past.length + 1}` : 'Live'; $('#undo').hidden = !S.past.length || !!show;
  if (d.gone) return site.replaceChildren(el('p', { className: 'shop', textContent: '404' }), el('p', { className: 'tag', textContent: 'There used to be a bookshop here.' }));
  site.replaceChildren(el('p', { className: 'shop', textContent: d.title }), el('p', { className: 'tag ' + mark('line'), textContent: d.line }), el('p', { className: 'fr ' + mark('fr'), lang: 'fr', textContent: d.fr }), ...(d.hours ? [el('p', { className: 'hours ' + mark('hours'), textContent: d.hours })] : []), el('ul', {}, ...['Astronomy', 'Mythology', 'Impossible crimes'].map(t => el('li', { textContent: t }))));
};
const WORD = { published: 'Published', alone: 'Published by the agent', rejected: 'Rejected', refused: 'Refused', kept: 'Draft, waiting for you', undone: 'Rolled back' };
const history = () => {
  $('#past').hidden = !S.log.length;
  $('#log').replaceChildren(...S.log.map(e => {
    const li = el('li', { className: e.how }, el('span', { textContent: ASKS[e.ask]?.[0] || 'A change' }), el('em', { textContent: WORD[e.how] || '' }), el('time', { textContent: new Date(e.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) }));
    if (e.how === 'kept') li.append(el('button', { textContent: 'Open', disabled: busy, onclick: () => { S.log = S.log.filter(x => x !== e); S.pending = { ask: e.ask, draft: e.draft }; save(); $('#trace').replaceChildren(); resume('Opened your saved draft.'); } }));
    return li;
  }));
};
const record = (ask, how, draft) => { S.log.unshift({ ask, how, at: Date.now(), ...(draft ? { draft } : {}) }); S.log.length = Math.min(S.log.length, 12); };
let busy = false;
const lock = on => { busy = on; document.querySelectorAll('#asks button,#rules input,#undo,#log button').forEach(b => b.disabled = on); };
const release = d => { S.past.push(S.live); if (S.past.length > 10) S.past.shift(); S.live = d; };
const settle = step => { S.pending = show = null; $('#verdict').replaceChildren(); if (step) note(step); save(); page(); history(); lock(false); };
const decide = () => {
  const { ask, draft } = S.pending; show = draft; page(); history(); lock(true); light(4);
  $('#verdict').replaceChildren(
    el('button', { className: 'btn', textContent: 'Approve and publish', onclick: () => { release(draft); record(ask, 'published'); settle([4, 'publish', 'You approved. It’s live, and the old version is kept.', 'good']); } }),
    el('button', { textContent: 'Reject', onclick: () => { record(ask, 'rejected'); settle([4, 'close_draft', 'You rejected it. The live page never changed.']); } }),
    el('button', { textContent: 'Decide later', onclick: () => { record(ask, 'kept', draft); settle([4, 'keep_draft', 'Saved below. It will still be there when you come back.']); } }));
};
const resume = text => { note([4, 'open_draft', text, 'wait']); decide(); };
const nap = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
const start = async key => {
  const { draft, steps } = ASKS[key][1](S.rules); lock(true); $('#trace').replaceChildren(); $('#verdict').replaceChildren(); light(0);
  for (const s of steps) { await nap(950); note(s); if (s[4]) { show = s[4]; page(); } }
  if (steps.at(-1)[3] === 'wait') { S.pending = { ask: key, draft }; save(); return decide(); }
  if (draft) { release(draft); record(key, 'alone'); } else record(key, 'refused');
  settle();
};

$('#loop').replaceChildren(...LOOP.map(t => el('li', { textContent: t })));
$('#rules').append(...RULES.map(([k, t]) => { const i = el('input', { type: 'checkbox', id: 'rule-' + k, checked: !!S.rules[k], onchange: e => { S.rules[k] = e.target.checked; save(); } }); return el('label', {}, i, el('span', { textContent: t })); }));
$('#asks').replaceChildren(...Object.entries(ASKS).map(([k, a]) => el('button', { textContent: a[0], onclick: () => start(k) })));
$('#undo').onclick = () => { S.live = S.past.pop(); note([4, 'roll_back', 'Back to the version before.', 'good']); save(); page(); };
$('#again').onclick = () => { if (busy && !S.pending) return; S = fresh(); show = null; Keep.drop('agents'); document.querySelectorAll('#rules input').forEach(i => i.checked = S.rules[i.id.slice(5)]); $('#trace').replaceChildren(); $('#verdict').replaceChildren(); note([0, 'ready', 'All cleared. Pick a request.']); page(); history(); lock(false); };
page(); history();
if (S.pending?.draft) resume('Welcome back. This draft is still waiting for you.'); else note([0, 'ready', S.log.length ? 'Welcome back. Your site is as you left it.' : 'Waiting for a request. Pick one above.']);
}
