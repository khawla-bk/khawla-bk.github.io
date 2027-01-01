// Music, off until asked for, one piece after another wherever the visitor is: Satie's Gnossienne 1 and Gymnopédie 1,
// Chopin's Prelude in E minor, then Satie's Gnossienne 3.
// La Pianista plays the Gnossiennes and Robin Alciatore the Gymnopédie (public domain recordings), and Jeannette Fang the Prelude (Musopen, CC0). The number is the track in pulse.js.
{
const b = document.querySelector('#sound'), slider = document.querySelector('#vol'), LIST = [['music/gnossienne-1.mp3', 0], ['music/gymnopedie-1.mp3', 2], ['music/prelude-4.mp3', 3], ['music/gnossienne-3.mp3', 1]];
let audio, on = false, n = 0, level = Keep.get('volume', .4), ramp = 0;
if (!(level >= 0 && level <= 1)) level = .4;
slider.value = level * 100;
// Glide to a volume, so it never starts or stops with a jolt
const fade = (to, ms, then) => { clearInterval(ramp); const from = audio.volume, t0 = performance.now(); ramp = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); audio.volume = from + (to - from) * k; if (k === 1) { clearInterval(ramp); then?.(); } }, 40); };
// The star map brightens with the melody while music plays
const sky = document.querySelector('#sky'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let seen = false, glow = 0;
new IntersectionObserver(([e]) => seen = e.isIntersecting).observe(sky);
const shimmer = () => { if (calm) return; glow += (Pulse.high() - glow) * .3; if (seen) sky.style.filter = `brightness(${(1 + glow * .7).toFixed(3)})`; if (on) requestAnimationFrame(shimmer); else sky.style.filter = ''; };
const paint = () => { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Music on' : 'Music off'; slider.hidden = !on; };
b.onclick = async () => {
  if (on) { on = false; paint(); return fade(0, 900, () => on || audio.pause()); }
  if (!audio) { audio = new Audio(LIST[0][0]); audio.volume = 0; Pulse.follow(audio, 0); audio.onended = () => { n = (n + 1) % LIST.length; audio.src = LIST[n][0]; Pulse.follow(audio, LIST[n][1]); audio.play().catch(() => {}); }; }
  on = true; paint(); shimmer();
  try { await audio.play(); fade(level, 2500); } catch { on = false; paint(); b.textContent = 'No music here'; }
};
slider.oninput = () => { level = slider.value / 100; Keep.set('volume', level); clearInterval(ramp); if (audio) audio.volume = level; };
document.addEventListener('visibilitychange', () => { if (audio && on) document.hidden ? audio.pause() : audio.play().catch(() => {}); });
}
