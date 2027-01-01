{
const $ = q => document.querySelector(q);
// Toy console: declare, update, resolve
const STEPS = [
  ['All services are operational', '', 'Declare an incident', 'Operational', null],
  ['The ferry is delayed', 'bad', 'Post an update', 'Delayed', ['Investigating', 'Charon can’t find his oar.']],
  ['The ferry is delayed', 'mid', 'Mark it resolved', 'Delayed', ['Monitoring', 'Oar found. A three-headed dog was sitting on it.']],
  ['All services are operational', '', 'Start again', 'Operational', ['Resolved', 'Crossings are running normally. Please have your coin ready.']]
];
let n = 0;
// Four things are watched. Every few seconds each one is asked whether it still answers, and the last thirty answers stay on show.
const WATCHED = [['Ferry', '', 41], ['Star map', 'Operational', 12], ['Labyrinth', 'Operational', 27], ['This page', 'Always lit', 8]], MANY = 30, el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
const rows = WATCHED.map(([name, word, ms]) => { const say = el('b'), line = el('i', { className: 'beats' }, ...Array.from({ length: MANY }, () => el('s'))), took = el('em'), li = el('li', {}, el('span', { textContent: name }), say, line, took); line.setAttribute('aria-hidden', 'true'); $('#toy-list').append(li); return { name, word, ms, say, line, took, li }; });
const check = () => rows.forEach(r => { const sick = r.name === 'Ferry' && (n === 1 ? 2 : n === 2 ? 1 : 0), ms = Math.round(r.ms * (sick ? sick * 9 : 1) * (.8 + Math.random() * .5)), s = r.line.firstChild; s.className = sick === 2 ? 'bad' : sick ? 'mid' : ''; s.style.setProperty('--h', Math.min(1, .34 + ms / (sick ? 700 : 110)).toFixed(2)); r.line.append(s); r.took.textContent = sick === 2 ? 'no answer' : `${ms} ms`; });
const show = () => {
  const [head, tone, next, tram] = STEPS[n];
  $('#toy-head').textContent = head; if (STEPS[n][4]) $('#toy-head').append(' ', Object.assign(document.createElement('small'), { textContent: STEPS[n][4][1] })); $('#toy-head').className = tone; $('#toy-go').textContent = next;
  $('#storm').dataset.tone = tone;
  const state = { Ferry: n === 1 ? 'Delayed' : n === 2 ? 'Recovering' : 'Operational' }; for (const r of rows) { const b = state[r.name] || r.word; r.say.textContent = b; r.li.className = b === 'Delayed' ? 'bad' : b === 'Recovering' ? 'mid' : ''; }
  $('#toy-log').innerHTML = n ? STEPS.slice(1, n + 1).reverse().map(s => `<li><b>${s[4][0]}.</b> ${s[4][1]}</li>`).join('') : '<li>Nothing to report. Want to see what happens when there is?</li>';
};
$('#toy-go').onclick = () => { n = (n + 1) % STEPS.length; show(); check(); };
show(); for (let i = 0; i < MANY; i++) check();
let watch = 0; new IntersectionObserver(([e]) => { clearInterval(watch); if (e.isIntersecting) watch = setInterval(() => document.hidden || check(), 1600); }).observe($('#toy-list'));
}
