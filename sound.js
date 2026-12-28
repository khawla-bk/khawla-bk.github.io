// Music, off until asked for: two Gnossiennes by Erik Satie, played by La Pianista (public domain recordings).
{
const b = document.querySelector('#sound'), slider = document.querySelector('#vol'), LIST = ['music/gnossienne-1.mp3', 'music/gnossienne-3.mp3'];
let audio, on = false, n = 0, level = Keep.get('volume', .4), ramp = 0;
if (!(level >= 0 && level <= 1)) level = .4;
slider.value = level * 100;
// Glide to a volume, so it never starts or stops with a jolt
const fade = (to, ms, then) => { clearInterval(ramp); const from = audio.volume, t0 = performance.now(); ramp = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); audio.volume = from + (to - from) * k; if (k === 1) { clearInterval(ramp); then?.(); } }, 40); };
const paint = () => { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Music on' : 'Music off'; slider.hidden = !on; };
b.onclick = async () => {
  if (on) { on = false; paint(); return fade(0, 900, () => on || audio.pause()); }
  if (!audio) { audio = new Audio(LIST[0]); audio.volume = 0; audio.onended = () => { audio.src = LIST[n = (n + 1) % LIST.length]; audio.play().catch(() => {}); }; }
  on = true; paint();
  try { await audio.play(); fade(level, 2500); } catch { on = false; paint(); b.textContent = 'No music here'; }
};
slider.oninput = () => { level = slider.value / 100; Keep.set('volume', level); clearInterval(ramp); if (audio) audio.volume = level; };
document.addEventListener('visibilitychange', () => { if (audio && on) document.hidden ? audio.pause() : audio.play().catch(() => {}); });
}
