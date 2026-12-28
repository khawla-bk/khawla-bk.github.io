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
const show = () => {
  const [head, tone, next, tram] = STEPS[n];
  $('#toy-head').textContent = head; if (STEPS[n][4]) $('#toy-head').append(' ', Object.assign(document.createElement('small'), { textContent: STEPS[n][4][1] })); $('#toy-head').className = tone; $('#toy-go').textContent = next;
  $('#storm').dataset.tone = tone;
  $('#toy-list').innerHTML = [['Ferry', tram], ['Star map', 'Operational'], ['Labyrinth', 'Operational'], ['This status page', 'Always lit']].map(([a, b]) => `<li class="${b === 'Delayed' ? 'bad' : ''}">${a}<b>${b}</b></li>`).join('');
  $('#toy-log').innerHTML = n ? STEPS.slice(1, n + 1).reverse().map(s => `<li><b>${s[4][0]}.</b> ${s[4][1]}</li>`).join('') : '<li>Nothing to report. Want to see what happens when there is?</li>';
};
$('#toy-go').onclick = () => { n = (n + 1) % STEPS.length; show(); };
show();
}
