// A card to keep after the labyrinth, or to send to somebody who thinks they would do better. It never gives away the name.
const Boast = (() => {
  const $ = q => document.querySelector(q), box = $('#boast'), cv = $('#boast-card'), said = $('#boast-said'); let it = null, words = '';
  const n = (k, w) => `${k || 'no'} ${w}${k === 1 ? '' : 's'}`;
  const time = ({ min, sec }) => `${min ? `${min} minute${min === 1 ? '' : 's'} and ` : ''}${sec} second${sec === 1 ? '' : 's'}`;
  // The labyrinth on the coins of Knossos: a cross, four corners and four dots, joined by eight arcs
  const knossos = (g, x, y, u) => {
    const P = (a, b) => [x + (a - 2.5) * u, y - (b - 4.75) * u], arc = (a, b, r, s, e) => { const [X, Y] = P(a, b); g.beginPath(); g.arc(X, Y, r * u, s * Math.PI / 2, e * Math.PI / 2); g.stroke(); }, seg = (...p) => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...P(...q))); g.stroke(); };
    seg([2, 0], [2, 4]); seg([0, 2], [4, 2]); seg([0, 1], [1, 1], [1, 0]); seg([4, 1], [3, 1], [3, 0]); seg([0, 3], [1, 3], [1, 4]); seg([4, 3], [3, 3], [3, 4]);
    for (let k = 0; k < 8; k++) arc(2.5, 4, k + .5, 2, 4); for (let k = 3; k < 8; k++) arc(0, 4, k - 2, 1, 2); for (let k = 2; k < 8; k++) arc(4, 4, k - 1, 0, 1); arc(0, 0, 1, 0, 1); arc(4, 0, 1, 1, 2); arc(4, 0, 2, 1, 2);
  };
  const draw = async () => {
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, skin = await Plates.get('vellum').catch(() => null); await document.fonts?.ready;
    g.fillStyle = '#cdb482'; g.fillRect(0, 0, W, H); if (skin) { const k = Math.max(W / skin.width, H / skin.height); g.globalCompositeOperation = 'multiply'; g.drawImage(skin, (W - skin.width * k) / 2, (H - skin.height * k) / 2, skin.width * k, skin.height * k); g.globalCompositeOperation = 'source-over'; }
    const v = g.createRadialGradient(W / 2, H / 2, H * .4, W / 2, H / 2, W * .62); v.addColorStop(0, '#3a1c0600'); v.addColorStop(1, '#2a1204b8'); g.fillStyle = v; g.fillRect(0, 0, W, H); g.strokeStyle = '#3a240f90'; g.lineWidth = 2; g.strokeRect(26, 26, W - 52, H - 52);
    g.save(); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = '#2c1a0ce0'; knossos(g, 300, 312, 32); g.restore();
    const x = 610, w = W - x - 70; g.textBaseline = 'alphabetic'; g.fillStyle = '#6d1720'; g.font = '30px "IM Fell English",serif'; g.fillText('The Labyrinth', x, 118); g.fillStyle = '#4a3420'; g.font = 'italic 27px "EB Garamond",serif'; g.fillText(it.date, x, 156);
    g.fillStyle = '#1d120a'; g.font = '44px "IM Fell English",serif'; g.fillText('They called me', x, 244); let s = 92; do g.font = `${s -= 2}px "IM Fell English",serif`; while (g.measureText(it.title).width > w); g.fillText(it.title, x - 3, 326);
    g.font = '29px "EB Garamond",serif'; [`Nine codes, in ${time(it)}.`, `${n(it.hints, 'hint')} and ${n(it.spent, 'ember')} used.`.replace(/^./, c => c.toUpperCase()), `${n(it.lost, 'candle')} lost to the Minotaur.`.replace(/^./, c => c.toUpperCase()), ...(it.winged ? ['And I left by the sky.'] : it.secret ? ['And I found the secret room.'] : [])].forEach((t, i) => g.fillText(t, x, 386 + i * 38));
    g.fillStyle = '#6d1720'; g.font = '27px "EB Garamond",serif'; g.fillText('khawlabenkadida.dev/#maze', x, 566);
    // The beast's wax
    g.save(); g.translate(W - 128, H - 128); g.rotate(-.12); g.shadowColor = '#1a0804b0'; g.shadowBlur = 18; g.shadowOffsetY = 7; g.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, r = 66 + 4 * Math.sin(a * 3 + 1) + 3 * Math.sin(a * 5 + 2) + 1.5 * Math.sin(a * 9); g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const m = g.createRadialGradient(-22, -26, 4, 0, 0, 76); const gold = it.winged, tint = gold ? ['#e3bd72', '#a67a31', '#53350c', '#6b4714', '#e8c98690', '#4a2d07', '#f0d49a', '#b88a3c'] : ['#b23a44', '#7c1a23', '#430b11', '#4c0d14', '#a8464e90', '#3d080e', '#c9656b', '#8d2731']; [0, .5, 1].forEach((k, i) => m.addColorStop(k, tint[i])); g.fillStyle = m; g.fill(); g.shadowColor = '#0000';
    g.lineWidth = 3; g.strokeStyle = tint[3]; g.beginPath(); g.arc(0, 0, 49, 0, 7); g.stroke(); g.strokeStyle = tint[4]; g.lineWidth = 1.5; g.beginPath(); g.arc(1, 2, 49, 0, 7); g.stroke(); g.textAlign = 'center'; g.font = '66px "Pirata One",serif'; g.fillStyle = tint[5]; g.fillText('K', 1, 21); g.fillStyle = tint[6]; g.fillText('K', 0, 23); g.fillStyle = tint[7]; g.fillText('K', 0, 22); g.restore();
  };
  $('#boast-keep').onclick = () => cv.toBlob(b => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(b), download: 'labyrinth.png' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); said.textContent = 'Saved with your downloads.'; });
  $('#boast-copy').onclick = async () => { try { await navigator.clipboard.writeText(words); said.textContent = 'Copied. Paste it to somebody brave.'; } catch { said.textContent = 'Your browser won’t let me copy. The picture still works.'; } };
  $('#boast-shut').onclick = () => box.close(); box.addEventListener('click', e => { if (e.target === box) box.close(); });
  return { show(what) {
    it = { ...what, date: new Date(what.day * 864e5).toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }) }; const fresh = what.day === Daily.of();
    words = `The labyrinth, ${it.date}. They called me ${it.title}. Nine codes in ${time(it)}, ${n(it.hints, 'hint')}, ${n(it.spent, 'ember')}, ${n(it.lost, 'candle')} lost.${it.winged ? ' I left by the sky.' : ''}\n${fresh ? 'The labyrinth is the same for everyone until midnight. Can you do better?' : 'Can you do better?'}\nhttps://khawlabenkadida.dev/#maze`;
    cv.setAttribute('aria-label', words.split('\n')[0]); said.textContent = it.winged ? 'A gold seal, for leaving by the sky. Don’t tell them how.' : fresh ? 'The labyrinth is the same for everyone until midnight. The name at the door stays your secret.' : 'The name at the door stays your secret.'; box.showModal(); return draw();
  } };
})();
