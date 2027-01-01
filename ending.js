// The way out: Doré's last plate of the Inferno, where Dante and Virgil see the stars again.
// The engraving has a depth map, so the poets stand in front of the sky. Around it are the real stars over Tunis, right now.
{
const foot = document.querySelector('footer'), canvas = foot.querySelector('canvas'), plate = foot.querySelector('img');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D ink, deep, sky; uniform vec2 size, look, hand; uniform vec4 box, trail; uniform float t, rise, dense, beat, bass; out vec4 o;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
void main(){
  vec2 css = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y)/dense, whole = size/dense, u0 = (css - box.xy)/box.zw, u = u0;
  // Near things move more than far ones
  for (int i=0;i<4;i++) u = u0 + look*(texture(deep,clamp(u,0.,1.)).r - .5);
  float d = texture(deep,clamp(u,0.,1.)).r, far = 1.-smoothstep(.24,.36,d);
  // The path of light on the water
  float sea = smoothstep(.525,.54,u.y)*(1.-smoothstep(.66,.70,u.y))*(1.-smoothstep(.02,.09,abs(u.x-.355)))*(1.-smoothstep(.20,.30,d));
  u.x += sea*.0035*sin(u.y*420. - t*2.1 + 3.*n(vec2(u.y*60.,t*.6)));
  float a = texture(ink,u).r, wide = textureLod(ink,u,4.5).r;
  float glow = exp(-dot((u-vec2(.36,.46))*vec2(2.6,5.),(u-vec2(.36,.46))*vec2(2.6,5.)));
  float light = .34 + .20*rise + glow*(.42 + .10*sin(t*.5) + bass*.45)*rise;
  float v = pow(a,1.25)*light*(1. + .75*smoothstep(.36,.5,d)*(1.-smoothstep(.45,.62,u.y))); v += sea*a*(.35*n(vec2(u.x*90.,u.y*260.-t*1.6)) + beat*.4)*rise;
  vec3 c = mix(vec3(.78,.84,1.), vec3(1.,.90,.74), clamp(glow*1.1+sea,0.,1.))*v;
  // The stars that Doré cut, now alight. Each one flickers at its own pace.
  float high = 1.-smoothstep(.20,.27,u.y), who = n(floor(u*vec2(34.,43.))*7.3), wink = .55+.45*sin(t*(1.+who*2.6)+who*40.);
  float star = smoothstep(.10,.34,textureLod(ink,u,1.6).r - wide)*high, halo = smoothstep(.05,.16,textureLod(ink,u,3.2).r - textureLod(ink,u,5.5).r)*high;
  c += vec3(.86,.92,1.)*(star*(.35+.65*wink) + halo*.16*wink)*(1.+beat*1.2)*rise;
  // The picture melts into the night at its edges
  vec2 e = smoothstep(vec2(0), vec2(whole.x>820.?.46:.02,.16), u0); float seen = e.x*e.y*step(u0.x,1.)*(1.-smoothstep(.62,.98,(css.y-box.y)/min(box.w,whole.y-box.y)));
  vec3 night = vec3(.039,.035,.047) + vec3(.010,.016,.034)*rise*(1.-smoothstep(0.,.7,css.y/whole.y));
  vec3 real = texture(sky,css/whole).rgb; float mine = n(floor(css/9.)*3.1), near = exp(-dot(css-hand,css-hand)/26000.);
  float out_ = smoothstep(mine*.8,mine*.8+.2,rise);
  c = mix(night, c, seen) + real*out_*(.62+.38*sin(t*(.8+mine*2.4)+mine*50.) + near*1.1 + beat*.9)*(1.-seen*.9)*(1.-(1.-far)*seen);
  // Now and then, one falls
  vec2 q = css-trail.xy, w = normalize(vec2(-.90,.43)); float along = dot(q,-w), side = abs(dot(q,vec2(-w.y,w.x)));
  c += vec3(.88,.93,1.)*trail.z*step(0.,along)*exp(-max(along,0.)/70.)*exp(-side*side/1.4)*mix(1.,far,seen);
  c = mix(vec3(.039,.035,.047), c, smoothstep(0.,130.,css.y));
  o = vec4(c + (h(gl_FragCoord.xy)-.5)/255., 1);
}`;

const start = async () => {
  const [ink, deep] = await Promise.all([Plates.get('stars'), Plates.get('stars-depth'), document.fonts?.ready]);
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false }); if (!gl) return;
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) return console.error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['size', 'look', 'hand', 'box', 'trail', 't', 'rise', 'dense', 'beat', 'bass'].map(n => [n, gl.getUniformLocation(p, n)]));
  const tex = ['ink', 'deep', 'sky'].map((n, i) => { gl.uniform1i(gl.getUniformLocation(p, n), i); return gl.createTexture(); });
  const fill = (i, img) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); };
  fill(0, ink); fill(1, deep);
  const sky = document.createElement('canvas'), g = sky.getContext('2d'); let W = 0, H = 0, dense = 1, box = [0, 0, 1, 1], clock = 0, rise = calm ? 1 : 0;
  const measure = () => {
    const f = foot.getBoundingClientRect(), r = plate.getBoundingClientRect(); W = f.width; H = f.height; box = [r.left - f.left, r.top - f.top, r.width, r.height];
    dense = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.6e6 / (W * H)), 4096 / Math.max(W, H)); for (const x of [canvas, sky]) { x.width = Math.round(W * dense); x.height = Math.round(H * dense); }
    // The southern sky over Tunis, with the horizon where the sea ends. No star sits behind a word.
    const words = [...foot.querySelectorAll('h2,p,details')].map(x => x.getBoundingClientRect()), sea = box[1] + box[3] * .53, now = Date.now(), wide = Math.max(70, Math.min(150, W / 9));
    g.setTransform(dense, 0, 0, dense, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    for (const [ra, dec, mag, bv] of STARS) {
      const [alt, az] = Sky.altaz(ra, dec, now); if (alt < 3) continue; const x = W / 2 + (az - 180) / wide * W, y = sea * (1 - alt / 82);
      if (x < 0 || x > W || y < 0 || words.some(r => x > r.left - f.left - 8 && x < r.right - f.left + 8 && y > r.top - f.top - 6 && y < r.bottom - f.top + 6)) continue;
      const big = Math.max(.7, (5 - mag) * .5); g.fillStyle = bv < 0 ? '#c4d6ff' : bv < .6 ? '#fff' : bv < 1.2 ? '#fff0d4' : '#ffd3ae'; g.globalAlpha = Math.min(1, .55 + (5 - mag) * .16);
      g.beginPath(); g.arc(x, y, big, 0, 7); g.fill(); if (mag < 1.6) { g.globalAlpha = .12; g.beginPath(); g.arc(x, y, big * 3.4, 0, 7); g.fill(); }
    }
    g.globalAlpha = 1; fill(2, sky);
  };
  const look = [0, 0], aim = [0, 0], hand = [-999, -999]; let on = false, id = 0, last = 0, beat = 0, bass = 0, fall = 5, from = [0, 0];
  const paint = () => {
    const life = calm ? 1 : (clock - fall) / 1.1, go = life > 0 && life < 1, way = go ? life : 0; if (life >= 1 && !calm) { fall = clock + 9 + Math.random() * 9; from = [W * (.35 + Math.random() * .6), box[1] + 40 + Math.random() * 130]; }
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(U.size, canvas.width, canvas.height); gl.uniform2f(U.look, look[0] * .034, look[1] * .02); gl.uniform2fv(U.hand, hand); gl.uniform4fv(U.box, box);
    gl.uniform4f(U.trail, from[0] - way * 380, from[1] + way * 182, go ? Math.sin(life * Math.PI) * .9 : 0, 0); gl.uniform1f(U.t, clock); gl.uniform1f(U.rise, rise); gl.uniform1f(U.dense, dense); gl.uniform1f(U.beat, beat); gl.uniform1f(U.bass, bass); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = now => {
    id = 0; if (!on) return; if (Seals.open) return void (id = requestAnimationFrame(tick)); const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt;
    const r = foot.getBoundingClientRect(), shown = Math.min(1, Math.max(0, (innerHeight - r.top) / Math.min(innerHeight, r.height) * 1.25 - .25)); rise += (shown - rise) * (1 - Math.exp(-dt * 1.6));
    for (const i of [0, 1]) look[i] += (aim[i] + .22 * Math.sin(clock * (.21 + i * .1)) - look[i]) * (1 - Math.exp(-dt * 2.6));
    beat += (Pulse.high() - beat) * .35; bass += (Pulse.low() - bass) * .25; paint(); id = requestAnimationFrame(tick);
  };
  if (!calm) foot.addEventListener('pointermove', e => { const r = foot.getBoundingClientRect(); hand[0] = e.clientX - r.left; hand[1] = e.clientY - r.top; aim[0] = hand[0] / r.width * 2 - 1; aim[1] = hand[1] / r.height * 2 - 1; }, { passive: true });
  canvas.addEventListener('webglcontextlost', () => { on = false; foot.classList.remove('dawn'); });
  foot.classList.add('dawn'); measure(); from = [W * .8, box[1] + 60]; paint();
  foot.querySelector('details').addEventListener('toggle', () => { measure(); paint(); });
  new ResizeObserver(() => { if (Math.abs(foot.clientWidth - W) < 1 && Math.abs(foot.offsetHeight - H) < 1) return; measure(); paint(); }).observe(foot);
  if (!calm) new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }).observe(foot);
};
if (!Phone) new IntersectionObserver((es, eye) => { if (es.some(e => e.isIntersecting)) { eye.disconnect(); start().catch(() => foot.classList.remove('dawn')); } }, { rootMargin: '900px' }).observe(foot);
}
