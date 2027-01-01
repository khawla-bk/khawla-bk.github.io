// Remembers things in this visitor's own browser. Nothing is sent anywhere, and the page works without it.
const Keep = {
  get(k, other) { try { return JSON.parse(localStorage.getItem('kbk.' + k)) ?? other; } catch { return other; } },
  set(k, v) { try { localStorage.setItem('kbk.' + k, JSON.stringify(v)); } catch {} },
  drop(k) { try { localStorage.removeItem('kbk.' + k); } catch {} }
};
// A phone gets the light version: still pictures instead of moving scenes, and no labyrinth. Tablets and computers get everything.
const Phone = Math.min(screen.width, screen.height) < 700 && matchMedia('(hover:none)').matches;
if (Phone) document.documentElement.classList.add('phone');
