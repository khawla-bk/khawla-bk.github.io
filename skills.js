// The skills, carved into a slab. The words stay ordinary text on the page; this draws them again as cuts in the stone,
// at the same places, and pours gold into the ones that belong to the chosen chapter.
{
const wall = document.querySelector('#skills'), canvas = wall.querySelector('canvas'), items = [...wall.querySelectorAll('li[data-at]')];
const chapters = [...wall.querySelectorAll('#chapters button')], told = document.querySelector('#chapter-said');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TOLD = {
  gogeo: 'An employee dashboard, an online shop, and the APIs behind both.',
  pulp: 'Online stores with secure payments, custom WordPress plugins, and pages that search engines could find.',
  irwise: 'Serverless backends, a Raspberry Pi gateway sending live data, and pipelines that test before they ship.',
  now: 'Old and new systems on one page, monitoring, and agents that follow rules. First as a frontend developer, now leading a team of seven.',
  own: 'Health OS and Pulse, built for myself, in my own time.'
};
let pick = '', pour = () => {};
const choose = at => {
  pick = pick === at ? '' : at; chapters.forEach(b => b.setAttribute('aria-pressed', b.dataset.at === pick));
  items.forEach(li => li.classList.toggle('lit', !!pick && li.dataset.at.split(' ').includes(pick)));
  told.textContent = pick ? TOLD[pick] : 'Choose a chapter, and the skills I used there turn to gold.';
  // Said aloud by screen readers, since gold can't be heard
  if (pick) told.append(Object.assign(document.createElement('span'), { className: 'aside', textContent: ' Skills used there: ' + items.filter(li => li.classList.contains('lit')).map(li => li.textContent).join(', ') + '.' }));
  pour();
};
chapters.forEach(b => b.onclick = () => choose(b.dataset.at));

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D stone, relief, cut, gold; uniform vec2 size, lamp; uniform float t, run, dense, beat, bass; out vec4 o;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
void main(){
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y), u = px/size, css = px/dense, s = css/1040.;
  float albedo = texture(stone, s).r; vec3 r = texture(relief, s).rgb*2.-1.; r.y = -r.y;
  // The cut: edges lean inwards, the floor stays flat
  vec2 e = 1./size; float ink = texture(cut,u).r, soft = textureLod(cut,u,1.2).r;
  vec2 lean = vec2(textureLod(cut,u+vec2(e.x*1.6,0),1.).r-textureLod(cut,u-vec2(e.x*1.6,0),1.).r, textureLod(cut,u+vec2(0,e.y*1.6),1.).r-textureLod(cut,u-vec2(0,e.y*1.6),1.).r);
  vec3 nor = normalize(vec3(r.xy*1.15*(1.-ink*.7) + lean*2.6, max(r.z,.25)));
  vec3 to = vec3(lamp*size/dense - css, 170.); float d = length(to); to /= d;
  float flick = 1. + .05*sin(t*9.)*sin(t*5.3) + .04*sin(t*17.) + beat*.55, fall = 1./(1.+d*d/(120000.*(1.+bass*.35)));
  float face = max(dot(nor,to),0.), shine = pow(max(dot(nor,normalize(to+vec3(0,0,1))),0.),26.);
  vec3 warm = vec3(1.,.70,.40);
  vec3 c = vec3(.92,.90,.96)*(.018+.085*albedo) + (.03+.95*albedo)*warm*face*fall*flick*.72 + warm*shine*fall*.05*albedo;
  c *= 1. - .5*max(soft-ink*.25,0.);
  c *= 1. - .80*smoothstep(.0,.20,textureLod(cut,u,3.8).r); // the stone is darker around words, so they stay readable under the lantern
  // Worn pale paint keeps every word readable, even far from the lantern
  float worn = .82+.18*n(css*.35);
  c = mix(c, (vec3(.86,.81,.715)+vec3(.30,.24,.14)*face*fall*flick)*worn, ink*.93);
  // Gold runs down from the top of each word
  vec2 g = texture(gold,u).rg; float spill = smoothstep(0.,.16, run*1.5 - fract(css.x*.0009)*.3 - n(css*vec2(.05,.02))*.35);
  float lit = mix(g.r,g.g,spill), front = 4.*spill*(1.-spill)*max(g.g-g.r,0.);
  float wave = n(css*vec2(.018,.05)+vec2(t*.25,-t*.12)), glint = pow(n(css*.09+t*.35),5.);
  vec3 metal = mix(vec3(.78,.42,.10), vec3(1.,.80,.42), wave)*(.92+beat*.4) + vec3(1.,.9,.65)*(glint*.9+shine*fall*.8);
  c = mix(c, metal + vec3(1.,.45,.1)*front, ink*lit);
  float halo = textureLod(cut,u,4.2).r*.55 + textureLod(cut,u,5.6).r*.75;
  c += vec3(1.,.46,.13)*halo*lit*(.30+.22*face)*(1.-ink)*(1.+beat*.8);
  float fade = smoothstep(0.,150.,css.y)*smoothstep(0.,150.,size.y/dense-css.y); c = mix(vec3(.039,.039,.047), c, max(fade, ink*.95));
  o = vec4(c + (h(gl_FragCoord.xy)-.5)/255., 1);
}`;

const start = async () => {
  const [stone, relief] = await Promise.all([Plates.get('slab'), Plates.get('slab-relief'), document.fonts?.ready]);
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false }); if (!gl) return;
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) return console.error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = n => gl.getUniformLocation(p, n), U = Object.fromEntries(['size', 'lamp', 't', 'run', 'dense', 'beat', 'bass'].map(n => [n, at(n)]));
  const tex = ['stone', 'relief', 'cut', 'gold'].map((n, i) => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(at(n), i); return x; });
  const fill = (i, img, tile) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, tile ? gl.REPEAT : gl.CLAMP_TO_EDGE); };
  fill(0, stone, 1); fill(1, relief, 1);
  const cut = document.createElement('canvas'), gold = document.createElement('canvas'), c = cut.getContext('2d'), k = gold.getContext('2d');
  const words = [...wall.querySelectorAll('h2,dt,li[data-at]')]; let dense = 1, W = 0, H = 0, was = '', run = 1, clock = 0;
  const carve = () => { // the same words, in the same places
    const box = wall.getBoundingClientRect(); W = box.width; H = box.height; dense = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(3.2e6 / (W * H)), 4096 / Math.max(W, H));
    for (const x of [canvas, cut]) { x.width = Math.round(W * dense); x.height = Math.round(H * dense); }
    c.fillStyle = '#000'; c.fillRect(0, 0, cut.width, cut.height); c.fillStyle = '#fff'; c.textBaseline = 'alphabetic'; const range = document.createRange();
    for (const el of words) {
      const f = getComputedStyle(el); c.font = `${f.fontStyle} ${f.fontWeight} ${parseFloat(f.fontSize) * dense}px ${f.fontFamily}`; const node = el.firstChild, up = c.measureText('x').fontBoundingBoxAscent;
      for (const m of node.data.matchAll(/\S+/g)) { range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length); const r = range.getBoundingClientRect(); c.fillText(m[0], (r.left - box.left) * dense, (r.top - box.top) * dense + up); }
    }
    fill(2, cut); gild();
  };
  const gild = () => {
    const box = wall.getBoundingClientRect(), z = .25; gold.width = Math.round(W * z); gold.height = Math.round(H * z); k.globalCompositeOperation = 'source-over'; k.fillStyle = '#000'; k.fillRect(0, 0, gold.width, gold.height); k.globalCompositeOperation = 'lighter';
    for (const li of items) { const a = li.dataset.at.split(' '), r = li.getBoundingClientRect(); for (const [who, ink] of [[was, '#f00'], [pick, '#0f0']]) if (who && a.includes(who)) { k.fillStyle = ink; k.fillRect((r.left - box.left - 9) * z, (r.top - box.top - 2) * z, (r.width + 18) * z, (r.height + 4) * z); } }
    fill(3, gold);
  };
  const lamp = [.5, .4], aim = [.5, .4]; let own = 0, on = false, id = 0, last = 0, beat = 0, bass = 0;
  const paint = () => { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(U.size, canvas.width, canvas.height); gl.uniform2fv(U.lamp, lamp); gl.uniform1f(U.t, clock); gl.uniform1f(U.run, run); gl.uniform1f(U.dense, dense); gl.uniform1f(U.beat, beat); gl.uniform1f(U.bass, bass); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const tick = now => {
    id = 0; if (!on) return; const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt; run = Math.min(1, run + dt / 1.5);
    if (now - own > 6000) { aim[0] = .5 + .34 * Math.sin(clock * .23); aim[1] = .5 + .24 * Math.sin(clock * .31 + 1); }
    for (const i of [0, 1]) lamp[i] += (aim[i] - lamp[i]) * (1 - Math.exp(-dt * 5)); beat += (Pulse.high() - beat) * .35; bass += (Pulse.low() - bass) * .25;
    paint(); id = requestAnimationFrame(tick);
  };
  pour = () => { run = calm ? 1 : 0; gild(); was = pick; if (calm) paint(); };
  const follow = e => { const r = wall.getBoundingClientRect(); aim[0] = (e.clientX - r.left) / r.width; aim[1] = (e.clientY - r.top) / r.height; own = performance.now(); };
  if (!calm) { wall.addEventListener('pointermove', follow, { passive: true }); wall.addEventListener('pointerdown', follow, { passive: true }); }
  canvas.addEventListener('webglcontextlost', () => { on = false; wall.classList.remove('carved'); pour = () => {}; });
  wall.classList.add('carved'); carve(); paint(); let wide = W, tall = H;
  new ResizeObserver(() => { if (Math.abs(wall.clientWidth - wide) < 1 && Math.abs(wall.offsetHeight - tall) < 1) return; carve(); wide = W; tall = H; paint(); }).observe(wall);
  if (!calm) new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }).observe(wall);
};
if (!Phone) new IntersectionObserver((es, eye) => { if (es.some(e => e.isIntersecting)) { eye.disconnect(); start().catch(() => wall.classList.remove('carved')); } }, { rootMargin: '900px' }).observe(wall);
}
