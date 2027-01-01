// The monitoring system as a lighthouse: Bell Rock in a storm, drawn by Turner and engraved in 1824.
// The weather follows the toy console in projects.js. The ferry's lantern can go out. The lighthouse never does.
{
const art = document.querySelector('#storm'), canvas = art.querySelector('canvas');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const LEVEL = { bad: 1, mid: .5 };

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D ink; uniform vec2 size; uniform float t, sea, storm, ferry, bolt, side, dense, beat; out vec4 o;
const float WIDE = 1349./900.; const vec2 LAMP = vec2(.6185,.170);
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
float blob(vec2 u, vec2 c, vec2 r){ vec2 d=(u-c)/r; return exp(-dot(d,d)); }
void main(){
  vec2 s = vec2(gl_FragCoord.x, size.y-gl_FragCoord.y)/size, u; float shape = size.x/size.y;
  vec2 part = shape>WIDE ? vec2(1.,WIDE/shape) : vec2(shape/WIDE,1.); u = s*part + (1.-part)*vec2(.42,.14);
  // Where everything drifts: clouds sideways, spray up and over, water along the swell. The tower stands still.
  float tower = smoothstep(.030,.050,abs(u.x-.624-(u.y-.4)*.03)) , solid = mix(tower,1.,smoothstep(.53,.62,u.y));
  float water = smoothstep(.64,.74,u.y);
  vec2 flow = vec2(.020,.002)*(1.-water)*smoothstep(.62,.45,u.y);
  flow += vec2(.016,-.050)*blob(u,vec2(.82,.55),vec2(.12,.13)) + vec2(-.004,-.050)*blob(u,vec2(.575,.45),vec2(.028,.18)) + vec2(.030,-.034)*blob(u,vec2(.69,.32),vec2(.045,.14)) + vec2(.022,-.034)*blob(u,vec2(.39,.57),vec2(.05,.09));
  flow += vec2(.026,.006*sin(u.x*11.+1.))*water;
  flow *= solid*(.45+.55*storm);
  float swell = water*(.0035+.0075*storm); vec2 w = u + swell*vec2(.6*sin(u.x*13.-sea*1.3+u.y*9.), sin(u.x*8.-sea*1.7)+.5*sin(u.x*17.-sea*2.3+2.));
  float p = fract(sea*.16), q = fract(p+.5), k = abs(p*2.-1.);
  float a = mix(texture(ink,w-flow*(p-.5)*1.5).r, texture(ink,w-flow*(q-.5)*1.5).r, k), soft = textureLod(ink,w,5.).r;
  // The engraved lightning only shows when it strikes
  float right = smoothstep(.30,.33,u.x)*smoothstep(.50,.47,u.x)*smoothstep(.225,.19,u.y), left = smoothstep(.14,.11,u.x)*smoothstep(.40,.43,u.y)*smoothstep(.64,.61,u.y);
  float strike = bolt*mix(left,right,side);
  a = mix(a, min(a,soft*1.05), max(right,left)*(1.-strike)); 
  float quiet = pow(a/(1.+(1.-storm)*.75*a), mix(1.25,1.12,storm))*mix(.66,.90,storm);
  vec3 c = mix(vec3(.74,.80,.90), vec3(.86,.88,.90), a)*quiet;
  c += vec3(.72,.82,1.)*bolt*(a*.38*(1.-water*.5)*exp(-2.*abs(u.x-mix(.08,.42,side))) + strike*smoothstep(.45,.8,a)*1.1);
  // The lamp, and the two beams it turns through the weather
  vec2 v = (u-LAMP)*vec2(WIDE,1.); float r = length(v); vec3 warm = vec3(1.,.78,.44);
  float turn = t*.55, air = .30+.70*a+.35*n(u*vec2(9.,14.)+vec2(sea*.3,0.));
  for (int i=0;i<2;i++) { float g = turn+float(i)*3.14159, x = cos(g), z = sin(g); vec2 d = normalize(vec2(x,.10*z+.02)); float along = dot(v,d), off = abs(dot(v,vec2(-d.y,d.x))), open = .010+max(along,0.)*(.085+.05*abs(z));
    c += warm*step(0.,along)*smoothstep(open,open*.15,off)*exp(-max(along,0.)*(1.5+1.2*abs(z)))*(.30+.70*abs(x))*air*(.42+.34*storm+beat*.4); }
  float toward = pow(max(abs(sin(turn)),0.),14.);
  c += warm*(exp(-r*r*2600.)*(1.0+.5*toward) + exp(-r*16.)*(.30+.35*toward) + exp(-r*4.5)*.09*(1.+toward))*(1.+beat*.5);
  // The ferry's lantern
  vec2 f = (u-vec2(.2275,.603)-swell*0.)*vec2(WIDE,1.); float fr = length(f);
  c += vec3(1.,.66,.30)*ferry*(exp(-fr*fr*16000.)*1.3 + exp(-fr*34.)*.34)*(1.+.12*sin(t*7.)*sin(t*4.1)) + warm*ferry*.22*blob(u,vec2(.2275+.004*sin(sea*2.+u.y*90.),.71),vec2(.012,.05))*(.4+a);
  // Rain
  vec2 px = s*size/dense; for (int i=0;i<2;i++) { float z = 1.+float(i)*.7; vec2 g = vec2(px.x+px.y*.22, px.y)/z; float col = floor(g.x/7.), run = g.y/150. - t*(2.6+h(vec2(col,z))*1.2) + h(vec2(col,z+3.))*9.; float drop = step(.72,h(vec2(col,floor(run))))*smoothstep(0.,.5,fract(run))*step(fract(run),.52)*smoothstep(.09,.0,abs(fract(g.x/7.)-.5)); c += vec3(.62,.70,.80)*drop*.16*storm/z*(1.+bolt); }
  vec2 e = min(s,1.-s)*size/dense; float fade = smoothstep(0.,min(120.,size.x/dense*.12),e.x)*smoothstep(0.,90.,e.y);
  c = mix(vec3(.039,.039,.047), c, fade); o = vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1);
}`;

const start = async () => {
  const img = await Plates.get('bellrock'), gl = canvas.getContext('webgl2', { antialias: false }); if (!gl) return;
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) return console.error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const now = { t: 1, sea: 1, storm: 0, ferry: 1, bolt: 0, side: 1, dense: 1, beat: 0 }, U = Object.fromEntries(['size', ...Object.keys(now)].map(n => [n, gl.getUniformLocation(p, n)]));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  let on = false, id = 0, last = 0, next = 2; const want = () => LEVEL[art.dataset.tone] || 0;
  const paint = () => { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(U.size, canvas.width, canvas.height); for (const k in now) gl.uniform1f(U[k], now[k]); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const fit = () => { now.dense = Math.min(devicePixelRatio || 1, 1.5); canvas.width = Math.round(art.clientWidth * now.dense); canvas.height = Math.round(art.clientHeight * now.dense); paint(); };
  const tick = at => {
    id = 0; if (!on) return; const dt = Math.min(.05, (at - last) / 1000); last = at; const w = want();
    now.t += dt; now.storm += (w - now.storm) * (1 - Math.exp(-dt * 1.1)); now.sea += dt * (.45 + 1.25 * now.storm); now.ferry += ((w === 1 ? 0 : 1) - now.ferry) * (1 - Math.exp(-dt * 3)); now.beat += (Pulse.high() - now.beat) * .35;
    // One soft flash at a time, seconds apart
    now.bolt *= Math.exp(-dt * 3.2); if (w === 1 && (next -= dt) < 0) { now.bolt = 1; now.side = +(Math.random() < .6); next = 3.5 + Math.random() * 4; } if (w < 1) next = .7;
    paint(); id = requestAnimationFrame(tick);
  };
  if (calm) new MutationObserver(() => { const w = want(); now.storm = w; now.ferry = w === 1 ? 0 : 1; paint(); }).observe(art, { attributeFilter: ['data-tone'] });
  if (calm) { now.storm = want(); now.t = 5.4; }
  canvas.addEventListener('webglcontextlost', () => { on = false; art.classList.remove('alive'); });
  art.classList.add('alive'); fit(); new ResizeObserver(fit).observe(art);
  if (!calm) new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }).observe(art);
};
if (!Phone) new IntersectionObserver((es, eye) => { if (es.some(e => e.isIntersecting)) { eye.disconnect(); start().catch(() => art.classList.remove('alive')); } }, { rootMargin: '900px' }).observe(art);
}
