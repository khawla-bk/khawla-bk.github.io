// What you can hear in the labyrinth: your steps, water, and him. Headphones tell you which way he is.
// Off until asked for, unless the music is already playing. The recordings are in music/echoes.js.
const Echoes = (() => {
  const buttons = [...document.querySelectorAll('.hear')]; let ctx, out, wet, far, bank, wanted = Keep.get('echoes', null), on = false, inside = false, loading, foot = 0, was = [0, 0], tread = 0, breath = 2, drop = 1, springs = [];
  const R = (a, b) => a + Math.random() * (b - a), one = a => a[Math.floor(Math.random() * a.length)];
  const paint = () => buttons.forEach(b => { b.setAttribute('aria-pressed', on); b.firstChild.data = on ? 'Echoes on' : 'Echoes off'; });
  const load = () => loading ||= (async () => {
    if (!self.ECHOES_READY) await new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: 'music/echoes.js?v=0101a', onload: ok, onerror: no })));
    out = ctx.createGain(); out.gain.value = 0; const cap = ctx.createDynamicsCompressor(); out.connect(cap).connect(ctx.destination);
    // The room answers: a long stone corridor, darker as the sound dies away
    const n = ctx.sampleRate * 2.4, ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let low = 0; for (let i = 0; i < n; i++) { const k = i / n; low += ((Math.random() * 2 - 1) - low) * (.5 * (1 - k) ** 2 + .04); d[i] = i < 500 ? 0 : low * (1 - k) ** 3.2; } }
    wet = ctx.createConvolver(); wet.buffer = ir; far = ctx.createGain(); far.gain.value = .85; wet.connect(far).connect(out);
    // The bank opens only once every sound is in it: the labyrinth is already walking while they load
    const all = {}; for (const [k, list] of Object.entries(ECHOES)) all[k] = await Promise.all(list.map(s => ctx.decodeAudioData(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer)));
    bank = all;
  })();
  // One sound, somewhere around the head. side: -1 left, 1 right; front: 1 ahead, -1 behind; muffle: highest pitch that gets through
  const play = (kind, { loud = 1, rate = 1, side = 0, front = 1, muffle = 9000, room = .4 }) => {
    if (!on || !bank?.[kind]?.length || loud < .01) return; const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(), p = ctx.createPanner(), w = ctx.createGain();
    s.buffer = one(bank[kind]); s.playbackRate.value = rate; f.type = 'lowpass'; f.frequency.value = muffle; g.gain.value = loud; w.gain.value = room; p.panningModel = 'HRTF'; p.rolloffFactor = 0;
    p.positionX.value = side; p.positionY.value = kind === 'step' ? -.5 : 0; p.positionZ.value = -front; s.connect(f).connect(g).connect(p).connect(out); p.connect(w).connect(wet); s.start(); s.onended = () => { p.disconnect(); w.disconnect(); }; Echoes.count[kind] = (Echoes.count[kind] || 0) + 1;
  };
  const rise = () => { if (!out) return; const v = Keep.get('volume', .4); out.gain.setTargetAtTime(on && inside ? Math.min(1, (v >= 0 && v <= 1 ? v : .4) * 1.7) : 0, ctx.currentTime, .25); };
  const set = async (yes, keep) => {
    on = yes; if (keep) Keep.set('echoes', yes); paint(); if (!yes) return rise();
    try { ctx ||= new AudioContext(); await ctx.resume(); await load(); rise(); } catch { on = false; loading = null; paint(); buttons.forEach(b => b.firstChild.data = 'No echoes here'); }
  };
  buttons.forEach(b => b.onclick = () => { set(!on, true); wanted = on; if (inside) document.querySelector('#maze3d').focus({ preventScroll: true }); });
  // Where something is, seen from the visitor
  const from = (me, x, y) => { const dx = x - me.x, dy = y - me.y, d = Math.hypot(dx, dy) || 1; return { d, side: (dx * Math.cos(me.a) - dy * Math.sin(me.a)) / d, front: (-Math.sin(me.a) * dx - Math.cos(me.a) * dy) / d }; };
  paint();
  return {
    count: {}, get on() { return on; },
    enter() { inside = true; if (wanted ?? document.querySelector('#sound').getAttribute('aria-pressed') === 'true') set(true); else rise(); },
    leave() { inside = false; rise(); setTimeout(() => { if (!inside) ctx?.suspend(); }, 1200); },
    wake() { if (on && inside) { ctx.resume(); rise(); } },
    // near: how many corridors away he is. Sound follows the corridors, so a wall between you makes him duller, not silent.
    tick(dt, me, him, quiet) {
      if (!on || !bank) return;
      foot += Math.hypot(me.x - was[0], me.y - was[1]); if (foot > 6) foot = 0; was = [me.x, me.y]; if (foot > 1.38) { foot = 0; tread = 1 - tread; play('step', { loud: .34, rate: R(.88, 1.02), side: tread ? .3 : -.3, front: .2, room: .5 }); }
      if ((drop -= dt) < 0) { drop = R(2.6, 7.5); if (!springs.length) springs = Array.from({ length: 9 }, () => [R(3, 42), R(3, 42)]); const s = springs.map(p => from(me, ...p)).sort((a, b) => a.d - b.d)[Math.floor(R(0, 3))]; play('drip', { loud: .5 / (1 + s.d * .12), rate: R(.8, 1.05), side: s.side, front: s.front, room: 1.1 }); }
      if (quiet || !him || him.near > 13) return; const p = from(me, him.x, him.y), k = (1 - him.near / 14) ** 1.6, muffle = 380 + 5200 * k * (p.front > 0 ? 1 : .6);
      him.trod = (him.trod || 0) + him.moved; if (him.trod > 1.15) { him.trod = 0; play('step', { loud: 1.5 * k, rate: R(.42, .48), side: p.side, front: p.front, muffle: Math.min(1500, muffle), room: 1 }); }
      if ((breath -= dt) < 0) { const cross = him.angry && him.near < 7; breath = cross ? R(1.1, 1.8) : R(2.4, 4.6); play(cross && Math.random() < .55 ? 'snort' : 'breath', { loud: 1.15 * k, rate: R(.58, .68), side: p.side, front: p.front, muffle, room: .8 }); }
    }
  };
})();
