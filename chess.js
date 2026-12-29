// The chessboard: ten new problems every day, or a whole game against the Turk.
{
const $ = q => document.querySelector(q), KIND = 'pnbrqk', WORD = ['pawn', 'knight', 'bishop', 'rook', 'queen', 'king'];
const PIECES = {
  k: '<path d="M21 4h3v3h3v3h-3v5h-3v-5h-3V7h3z"/><path d="M22.5 18c4-6 14-4 13 4-.6 4-4 6-5 10H14.500c-1-4-4.400-6-5-10-1-8 9-10 13-4z"/><path d="M11 33h23v6H11z"/>',
  q: '<path d="M8 13l7 9 1-13 6.500 12L29 9l1 13 7-9-4 19H12z"/><circle cx="8" cy="12" r="2.500"/><circle cx="16" cy="8" r="2.500"/><circle cx="29" cy="8" r="2.500"/><circle cx="37" cy="12" r="2.500"/><path d="M11 33h23v6H11z"/>',
  r: '<path d="M12 8h5v4h3V8h5v4h3V8h5v9l-4 3v10l3 3H13l3-3V20l-4-3z"/><path d="M10 33h25v6H10z"/>',
  b: '<circle cx="22.500" cy="7.500" r="2.800"/><path d="M22.500 11c7 5 9 11 4.500 16h-9c-4.500-5-2.500-11 4.500-16z"/><path d="M17 28h11l3 5H14z"/><path d="M11 33h23v6H11z"/>',
  n: '<path d="M14 33c0-8 9-9 8-15-3 2-5 4-8 4-1 2-4 3-6 0 2-4 4-10 8-13l1-5 5 4c10 1 14 11 12 25z"/><circle cx="19" cy="13" r="1.300" class="eye"/><path d="M11 33h25v6H11z"/>',
  p: '<circle cx="22.500" cy="14" r="6"/><path d="M18 20h9c-1 5 3 8 5 13H13c2-5 6-8 5-13z"/><path d="M11 33h23v6H11z"/>'
};
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="ivory" x1="0" x2="1"><stop offset="0" stop-color="#8f8266"/><stop offset=".4" stop-color="#ece2ca"/><stop offset="1" stop-color="#93866a"/></linearGradient><linearGradient id="ebony" x1="0" x2="1"><stop offset="0" stop-color="#0c0a0b"/><stop offset=".38" stop-color="#5a4a45"/><stop offset="1" stop-color="#0d0b0c"/></linearGradient></defs></svg>');
const board = $('#chessboard'), says = $('#talk'), bar = $('#chess-b');
let s, turk = false, sel = null, last = [], flip = false, busy = false, over = false, no = 0, line = [], step = 0, tips = 0, seen = {}, log = [], past = [], job = 0, asked = 0;
// Today's ten: the same for everyone, changing at the visitor's own midnight
const dayOf = (d = new Date()) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;
const solved = new Set(); let day = 0, set = [];
const draw = () => {
  day = dayOf(); set = Object.entries(PUZZLES).map(([kind, all]) => { const w = all[day % all.length].split(' '); return { kind, fen: w.slice(0, 4).join(' ') + ' 0 1', came: w[4], line: w.slice(5) }; });
  const was = Keep.get('won'); solved.clear(); if (was?.day === day && Array.isArray(was.done)) was.done.forEach(i => set[i] && solved.add(i)); if (solved.size) Seals.win('chess', true);
  $('#daily').textContent = `Ten problems for ${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, from hard to cruel. New ones at midnight.`;
};
draw();
const talk = t => says.textContent = t;
const button = (t, f, main) => { const b = Object.assign(document.createElement('button'), { textContent: t, onclick: f }); if (main) b.className = 'btn'; return b; };

const paint = focus => {
  const can = sel === null ? [] : Chess.legal(s).filter(m => m[0] === sel).map(m => m[1]), red = Chess.check(s) ? s.k[s.t >> 3] : -1;
  if (!board.children.length) board.innerHTML = '<button></button>'.repeat(64);
  [...board.children].forEach((b, i) => {
    const r = flip ? i >> 3 : 7 - (i >> 3), f = flip ? 7 - (i & 7) : i & 7, q = r * 16 + f, p = s.b[q], n = Chess.name(q);
    b.dataset.q = q; b.className = [(r + f) % 2 ? '' : 'd', q === sel && 'sel', last.includes(q) && 'last', can.includes(q) && (p ? 'take' : 'can'), q === red && 'check'].filter(Boolean).join(' ');
    b.innerHTML = p ? `<svg viewBox="0 0 45 45" class="p${p & 8 ? 'b' : 'w'}" aria-hidden="true">${PIECES[KIND[(p & 7) - 1]]}</svg>` : '';
    b.setAttribute('aria-label', n + (p ? ` ${p & 8 ? 'black' : 'white'} ${WORD[(p & 7) - 1]}` : '') + (can.includes(q) ? ', can move here' : ''));
    if (q === focus) b.focus({ preventScroll: true });
  });
};
const play = m => { last = [m[0], m[1]]; sel = null; Chess.push(s, m); };

// The problem, the position in it and the game against the Turk all survive a refresh
const save = () => { if (turk) Keep.set('turk', { hard, moves: past.map(p => Chess.uci(p[0])) }); Keep.set('chess', { turk, day, no, step: turk || over ? 0 : step }); };

// Problems
const GOAL = { mateIn1: 'Mate in one', mateIn2: 'Mate in two', mateIn3: 'Mate in three', mateIn4: 'Mate in four', fork: 'Attack two things at once', pin: 'Use a piece that can’t move away', skewer: 'Attack one piece to win the one behind it', discoveredAttack: 'Move one piece to unleash another', deflection: 'Lure a defender from its post', sacrifice: 'Give something up to win more', quietMove: 'The strongest move is a quiet one' };
const tally = (struck = -1) => {
  $('#tally').replaceChildren(...set.map((p, i) => { const li = document.createElement('li'), b = button(i + 1, () => puzzle(i)); b.className = (solved.has(i) ? 'done' : '') + (i === no ? ' at' : '') + (i === struck ? ' struck' : ''); b.setAttribute('aria-label', `Problem ${i + 1}, ${GOAL[p.kind].toLowerCase()}${solved.has(i) ? ', solved' : ''}`); li.append(b); return li; }));
};
const puzzle = i => {
  clearTimeout(job); cover(); if (day !== dayOf()) { draw(); i = 0; } turk = false; no = i; const { fen, came, kind } = set[i]; s = Chess.load(fen); line = set[i].line; step = tips = 0; play(find(came)); busy = over = false; flip = s.t === 8;
  $('#blurb').textContent = `${GOAL[kind]}. You play ${flip ? 'black' : 'white'}.`; talk(solved.size ? `${solved.size} of today’s ${set.length} solved.` : 'Pick a piece, then a square.');
  bar.replaceChildren(button('Give me a hint', hint), button('Start this one over', () => puzzle(no)), button('Next problem', () => puzzle((no + 1) % set.length))); if (solved.size === set.length) bar.append(button('See today’s picture', () => reveal(27, true))); $('#moves').textContent = ''; $('#tally').hidden = $('#daily').hidden = false; tally(); paint(); save();
};
const find = u => Chess.legal(s).find(m => Chess.uci(m) === u);
const hint = () => {
  if (over || busy) return; const m = find(line[step]);
  if (!tips++) { talk(`Look at your ${WORD[(s.b[m[0]] & 7) - 1]} on ${Chess.name(m[0])}.`); sel = m[0]; } else talk(`The move is ${Chess.san(s, m)}.`); paint();
};
const attempt = m => {
  const u = Chess.push(s, m), mate = Chess.check(s) && !Chess.legal(s).length; Chess.pop(s, m, u);
  if (Chess.uci(m) !== line[step] && !mate) { const n = Chess.san(s, m); sel = null; paint(m[0]); return talk(`${n} is legal, but it lets them off. Look again.`); }
  const n = Chess.san(s, m); play(m); step++; tips = 0; save();
  if (mate || step >= line.length) { over = true; solved.add(no); Seals.win('chess'); const all = solved.size === set.length; Keep.set('won', { day, done: [...solved] }); tally(no); talk(`${n}. ${mate ? 'Checkmate.' : 'That wins.'} ${all ? 'That’s all ten, and the board gives up its picture.' : `${solved.size} of today’s ${set.length} solved.`}`); bar.children[2].className = 'btn'; save(); paint(m[1]); return celebrate(mate ? s.k[s.t >> 3] : m[1], mate, all); }
  busy = true; talk(`${n}. Good. Now the reply…`); paint(m[1]);
  job = setTimeout(() => { const r = find(line[step]), t = Chess.san(s, r); play(r); step++; busy = false; save(); talk(`They answer ${t}. ${step >= line.length - 1 ? 'Finish it.' : 'Keep going.'}`); paint(); }, 800);
};

const pickUp = n => { for (let k = 0; k < n + n % 2 && k < line.length - 1; k++) { const m = find(line[k]); if (!m) return puzzle(no); play(m); step++; } talk('Welcome back. You were in the middle of this one.'); save(); paint(); };

// Under the board lies an engraving, a different one each day. Every win lets it show for a moment, and all ten uncover it.
const UNDER = [['raven', 'From Poe’s The Raven'], ['quixote', 'Don Quixote in his library'], ['lucifer', 'Lucifer, from Dante’s Inferno'], ['titans', 'The Titans, from Dante’s Inferno'], ['poets', 'Limbo, from Dante’s Inferno'], ['hoard', 'The hoarders, from Dante’s Inferno'], ['albatross', 'The Rime of the Ancient Mariner'], ['charon', 'Charon, from Dante’s Inferno']];
const under = $('#under'), still = matchMedia('(prefers-reduced-motion:reduce)').matches; let turn = 0;
const cover = () => { turn++; under.hidden = true; };
const reveal = async (q, stay) => {
  const id = ++turn, [name, title] = UNDER[day % UNDER.length], img = await Plates.get(name).catch(() => null); if (!img || id !== turn || still && !stay) return;
  const N = Math.round(board.clientWidth * Math.min(2, devicePixelRatio || 1) / 8) * 8, c = N / 8, pic = document.createElement('canvas'), g = under.getContext('2d'), p = pic.getContext('2d'), side = Math.min(img.width, img.height);
  under.width = under.height = pic.width = pic.height = N; p.drawImage(img, (img.width - side) / 2, (img.height - side) * .4, side, side, 0, 0, N, N); p.globalCompositeOperation = 'multiply'; p.fillStyle = '#e6c793'; p.fillRect(0, 0, N, N);
  under.hidden = false; if (stay) talk(`${title}, engraved after Gustave Doré. Tomorrow hides another.`);
  if (still) return g.drawImage(pic, 0, 0);
  const col = flip ? 7 - (q & 7) : q & 7, row = flip ? q >> 4 : 7 - (q >> 4), from = performance.now(), ease = x => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x));
  const frame = at => {
    if (id !== turn) return; g.clearRect(0, 0, N, N); let busy = false;
    for (let i = 0; i < 64; i++) {
      const x = i & 7, y = i >> 3, t = (at - from) / 1000 - Math.hypot(x - col, y - row) * .085, back = stay ? 1 : 1 - ease((t - 1.5) / .45), dark = ease(t / .16) * (stay ? 1 : 1 - ease((t - 1.75) / .3)), open = ease((t - .12) / .42) * back; if (t < (stay ? .6 : 2.1)) busy = true; if (dark <= 0) continue;
      g.globalAlpha = dark; g.fillStyle = '#0a090c'; g.fillRect(x * c, y * c, c, c); const w = c * open; if (w < .5) continue;
      g.globalAlpha = 1; g.drawImage(pic, x * c, y * c, c, c, x * c + (c - w) / 2, y * c, w, c); // each square turns over like a tile
      const hot = Math.max(0, 1 - Math.abs(t - .34) / .34); if (hot) { g.globalAlpha = hot * .6; g.fillStyle = '#ffc266'; g.fillRect(x * c + (c - w) / 2, y * c, w, c); }
    }
    g.globalAlpha = 1; if (busy) requestAnimationFrame(frame); else if (!stay) under.hidden = true;
  };
  requestAnimationFrame(frame);
};
const celebrate = (q, mate, all) => {
  if (mate) [...board.children].find(b => +b.dataset.q === q)?.firstChild?.classList.add('fallen'); // the beaten king goes down
  const id = turn; setTimeout(() => { if (id === turn && over && !turk) reveal(q, all); }, mate ? 750 : 150);
};

// The Turk
const BOOK = { e2e4: ['e7e5', 'c7c5', 'e7e6', 'c7c6'], d2d4: ['d7d5', 'g8f6'], g1f3: ['d7d5', 'g8f6'], c2c4: ['e7e5', 'g8f6'] };
let hard = false;
const sheet = () => { $('#moves').textContent = log.reduce((t, m, i) => t + (i % 2 ? ' ' : `${i ? '  ' : ''}${i / 2 + 1}. `) + m, ''); };
const ended = () => {
  const stuck = !Chess.legal(s).length, k = Chess.key(s), left = [...s.b].filter(p => p && (p & 7) !== 6).map(p => p & 7); seen[k] = (seen[k] || 0) + 1;
  if (stuck) { over = true; if (s.t && Chess.check(s)) Seals.win('chess'); talk(!Chess.check(s) ? 'Stalemate. Nobody wins, and the Turk rolls his eyes.' : s.t ? 'Checkmate. You beat the Turk, which is more than Napoleon managed.' : 'Checkmate. The Turk bows. Napoleon lost to him too, so you’re in good company.'); }
  else if (s.h >= 100 || seen[k] > 2 || !left.length || left.length === 1 && (left[0] === 2 || left[0] === 3)) { over = true; talk('A draw. The Turk accepts it with a nod.'); }
  return over;
};
const reply = () => {
  busy = true; talk('The Turk is thinking…'); paint(); const id = ++asked;
  job = setTimeout(() => {
    if (id !== asked || !turk) return; const b = log.length === 1 && BOOK[Chess.uci(past[0][0])];
    const m = b ? find(b[Math.floor(Math.random() * b.length)]) : Chess.think(s, hard ? 900 : 140, seen, hard ? 0 : 22).move, n = Chess.san(s, m); past.push([m, Chess.push(s, m), last]); last = [m[0], m[1]]; log.push(n); sheet(); busy = false; save();
    if (!ended()) talk(`The Turk plays ${n}.${Chess.check(s) ? ' Check.' : ''} Your move.`); paint();
  }, 420);
};
const game = () => {
  clearTimeout(job); cover(); asked++; turk = true; s = Chess.load(Chess.START); sel = null; last = []; log = []; past = []; seen = {}; flip = busy = over = false; $('#tally').hidden = $('#daily').hidden = true; sheet();
  $('#blurb').textContent = 'The Turk was a chess-playing machine built in 1770. It toured Europe and beat Napoleon, with a person hidden inside. This one is only JavaScript.'; talk('You have white. The Turk waits.');
  const level = button(hard ? 'He’s playing seriously' : 'He’s going easy on you', e => { hard = !hard; e.currentTarget.textContent = hard ? 'He’s playing seriously' : 'He’s going easy on you'; save(); }); level.title = 'Switch strength';
  bar.replaceChildren(level, button('Take back a move', () => { if (busy || past.length < 2) return; over = false; const k = Chess.key(s); if (seen[k]) seen[k]--; const n = past.length % 2 ? 1 : 2; for (let i = 0; i < n; i++) { const [m, u, l] = past.pop(); Chess.pop(s, m, u); last = l; log.pop(); } sel = null; sheet(); save(); talk('He pretends not to notice. Your move.'); paint(); }), button('New game', () => { game(); save(); })); paint();
};
const comeBack = () => {
  const was = Keep.get('turk'); hard = !!was?.hard; game(); if (!Array.isArray(was?.moves) || !was.moves.length) return save();
  for (const u of was.moves) { const m = find(u); if (!m) { game(); return save(); } log.push(Chess.san(s, m)); past.push([m, Chess.push(s, m), last]); last = [m[0], m[1]]; if (ended()) break; }
  sheet(); paint(); save(); if (over) return; if (s.t) reply(); else talk('The Turk kept the board exactly as you left it. Your move.');
};

board.onclick = e => {
  const b = e.target.closest('button'); if (!b || busy || over) return; const q = +b.dataset.q, p = s.b[q];
  if (p && (p & 8) === s.t) { sel = q === sel ? null : q; return paint(q); }
  if (sel === null) return talk(p ? 'That one isn’t yours to move.' : 'Pick one of your pieces first.');
  const want = Chess.legal(s).filter(m => m[0] === sel && m[1] === q); if (!want.length) { talk('That piece can’t go there.'); sel = null; return paint(q); }
  const m = !turk && want.find(x => Chess.uci(x) === line[step]) || want[0]; // pawns become queens unless the problem needs otherwise
  if (!turk) return attempt(m);
  log.push(Chess.san(s, m)); past.push([m, Chess.push(s, m), last]); last = [m[0], m[1]]; sel = null; sheet(); save(); if (ended()) paint(q); else reply();
};
board.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key], i = [...board.children].indexOf(document.activeElement); if (d && board.children[i + d]) { e.preventDefault(); board.children[i + d].focus(); } });
const mode = t => { $('#m-puz').setAttribute('aria-pressed', !t); $('#m-turk').setAttribute('aria-pressed', t); if (t) comeBack(); else { asked++; puzzle([...set.keys()].find(i => !solved.has(i)) ?? 0); } };
$('#m-puz').onclick = () => mode(false); $('#m-turk').onclick = () => mode(true);
{ const was = Keep.get('chess'); if (was?.turk) mode(true); else { mode(false); if (was?.day === day && set[was.no]) { puzzle(was.no); if (was.step > 0) pickUp(was.step); } } }

// Someone who left the page open overnight finds the new ten waiting
document.addEventListener('visibilitychange', () => { if (!document.hidden && !turk && day !== dayOf()) puzzle(0); });

$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('parley@khawlabenkadida.dev'); b.textContent = 'Copied'; } catch { b.textContent = 'Select it above to copy'; }
  setTimeout(() => b.textContent = 'Copy the address', 2000);
};
}
