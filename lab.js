// The laboratory: a shader lights an 1842 engraving with its own furnace, lamp and retort.
// Visitors put two things on the fire. What happens is real chemistry, and the picture shows it.
// Without WebGL2 the plain engraving stays in place.
{
const box = document.querySelector('#lab'), pic = box.querySelector('img'), canvas = box.querySelector('canvas');
const $ = q => document.querySelector(q), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const THINGS = ['Copper', 'Iron', 'Sulphur', 'Saltpetre', 'Charcoal', 'Vinegar'];
const ALONE = ['Copper, the metal of Venus. What goes with it?', 'Iron, the metal of Mars. What goes with it?', 'Sulphur. The Bible calls it brimstone. What goes with it?', 'Saltpetre, scraped from old cellar walls. What goes with it?', 'Charcoal, which every furnace eats. What goes with it?', 'Vinegar, wine that stayed too long. What goes with it?'];
// What each pair does, and how the picture shows it: [name, words, furnace, lamp, retort, smoke, sparks, flash, flame colour, colour in the glass]
const AMBER = [.80, .60, .34], FIRE = null;
const PAIRS = {
  '0-1': ['Two warm metals', 'Nothing. They lie there and glow a little. An experiment that fails politely is still an answer.', .55, .3, 0, 0, 0, 0, FIRE, AMBER],
  '0-2': ['A black bride', 'They glow by themselves once it starts, and the red copper comes out blue and black.', .9, .2, .4, .6, .2, 0, [.35, .45, 1], [.10, .12, .20]],
  '0-3': ['Two colours in one fire', 'Saltpetre burns violet, and copper turns the edge of a flame blue. Fireworks are made of this patience.', 1, .3, .3, .5, .5, .1, [.52, .34, 1], AMBER],
  '0-4': ['Nothing to win back', 'The copper only gets hot. Had it been copper ore, the charcoal would have stolen the oxygen and left you metal. That trick began an age.', .9, .2, 0, .3, .1, 0, FIRE, AMBER],
  '0-5': ['Verdigris', 'Wait a few weeks and the copper grows a blue crust. Painters scraped it off and called it verdigris. It was lovely, and it rarely lasted.', .25, .7, 1, .4, 0, 0, FIRE, [.20, .52, .62]],
  '1-2': ['It lights itself', 'Warm one corner, take the flame away, and the glow walks through the rest alone. What is left is neither iron nor sulphur.', 1, .1, .2, .7, .3, .15, [1, .25, .06], [.16, .12, .10]],
  '1-3': ['Gold rain', 'Iron filings in a fierce fire burn in the air and fall as golden sparks. Every sparkler does this.', 1, .2, 0, .5, 1, .25, [1, .72, .34], AMBER],
  '1-4': ['Steel', 'Keep the iron red among the coals for days, and it drinks a little of them. Too little is iron, too much is brittle, and just enough is a sword.', 1, 0, 0, .2, .35, 0, [1, .46, .16], AMBER],
  '1-5': ['Cabinetmaker’s black', 'Leave iron in vinegar overnight, brush it on oak, and the oak turns black. It’s older than most of the furniture it has faked.', .2, .8, .9, .3, 0, 0, FIRE, [.14, .11, .10]],
  '2-3': ['Too quick', 'It hisses, and burns faster than it should. There’s one more thing on this table that it shouldn’t meet, so I’m moving the charcoal.', 1, .5, .1, 1, .6, .5, [.62, .55, 1], AMBER],
  '2-4': ['A blue flame', 'Sulphur melts red and burns blue, and the whole room smells of struck matches. Miners once took it for a door to Hell.', .9, .1, .2, .9, 0, 0, [.22, .36, 1], [.50, .10, .05]],
  '2-5': ['They ignore each other', 'The sulphur floats about in the vinegar, and nothing else happens. Write it down anyway.', .3, .5, .5, .3, 0, 0, FIRE, [.78, .66, .28]],
  '3-4': ['The elixir', 'It flares white and violet. Chinese alchemists were looking for eternal life around here, and found gunpowder next door.', 1, .6, .1, .9, .8, .8, [.80, .62, 1], AMBER],
  '3-5': ['Cold by a fire', 'Saltpetre takes in heat when it dissolves, so the glass goes cold in your hand. In Renaissance Italy they cooled wine with it.', .1, .5, .9, .8, 0, 0, FIRE, [.50, .62, .80]],
  '4-5': ['A clean slate', 'The charcoal keeps the colour and the smell, and the vinegar drips out clear. Every water filter still works this way.', .3, .6, .9, .3, 0, 0, FIRE, [.66, .66, .64]]
};
const ALL = Object.keys(PAIRS), kept = Keep.get('tried', []), tried = new Set(Array.isArray(kept) ? kept.filter(k => PAIRS[k]) : []);
let picked = [], done = false; const fire = { heat: [0, 0, 0], puff: 0, spark: .08, flash: 0, dye: 0, hue: [1, .44, .15], brew: AMBER }, want = { ...fire, heat: [0, 0, 0] };
let draw = () => {};
const say = (t, words) => { $('#lab-t').textContent = t; $('#lab-said').textContent = words; };
const idle = () => say('The fire is waiting', tried.size === ALL.length ? 'You tried all fifteen pairs. Each gold mark below is one of them: press it, and it happens again.' : tried.size ? `You tried ${tried.size} of ${ALL.length} pairs. The gold marks below are your notes: press one to see it again. The dark ones are still waiting for you.` : 'Six things make fifteen pairs. One of them rains gold, one lights itself, and some do nothing at all, which counts too. Each pair you try leaves a mark below.');
const keys = THINGS.map((name, i) => { const b = Object.assign(document.createElement('button'), { textContent: name, onclick: () => put(i) }); $('#ideas').append(b); return b; });
const marks = ALL.map(k => { const li = document.createElement('li'), b = Object.assign(document.createElement('button'), { onclick: () => { picked = []; k.split('-').forEach(n => put(+n)); } }); li.append(b); $('#lab-log').append(li); return b; });
const show = now => {
  keys.forEach((b, i) => b.setAttribute('aria-pressed', picked.includes(i)));
  marks.forEach((b, i) => { const k = ALL[i], on = tried.has(k); b.disabled = !on; b.className = (on ? 'on' : '') + (k === now ? ' at' : ''); b.title = on ? PAIRS[k][0] : ''; b.setAttribute('aria-label', on ? `${PAIRS[k][0]}, do it again` : 'Not tried yet'); });
};
const put = i => {
  if (done) { picked = []; done = false; } if (picked.includes(i)) picked = []; else picked.push(i);
  if (!picked.length) { Object.assign(want, { heat: [0, 0, 0], puff: 0, spark: .08, dye: 0, brew: AMBER }); idle(); show(); return draw(); }
  if (picked.length === 1) { Object.assign(want, { heat: [.35, .25, .1], puff: 0, spark: .2, dye: 0 }); say(THINGS[i], `${ALONE[i].slice(THINGS[i].length + 2)} Choose a second thing, and watch the furnace.`); show(); return draw(); }
  done = true; const k = [...picked].sort().join('-'), [name, words, F, L, B, puff, spark, flash, hue, brew] = PAIRS[k], first = !tried.has(k); tried.add(k); Keep.set('tried', [...tried]);
  Object.assign(want, { heat: [F, L, B], puff, spark, dye: hue ? 1 : 0, brew }); if (hue) want.hue = hue; if (!calm) fire.flash = flash;
  const n = tried.size; say(name, `${words}${first && n === ALL.length ? ' That was the last one. Fifteen experiments, and the laboratory is still standing.' : ''}`); show(k); draw();
};
idle(); show();

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D art; uniform float t; uniform vec3 heat; uniform vec3 hand; uniform vec2 size; uniform float beat, puff, spark, flash, dye; uniform vec3 hue, brew; out vec4 o;
const float R = 1.112;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n(p); p=p*2.03+17.1; a*=.5; } return s; }
float far(vec2 u, vec2 c){ return length((u-c)*vec2(R,1)); }
float lamp(vec2 u, vec2 c, float k){ float d=far(u,c); return 1./(1.+d*d*k); }
float box(vec2 u, vec4 b, float s){ vec2 a=smoothstep(b.xy-s,b.xy+s,u)*(1.-smoothstep(b.zw-s,b.zw+s,u)); return a.x*a.y; }
// Flames inside an opening b = left, top, right, bottom
float fire(vec2 u, vec4 b, float seed, float strength){
  float y=(b.w-u.y)/(b.w-b.y); vec2 q=vec2(u.x*46.+seed,u.y*26.+t*1.9);
  float f=fbm(q+vec2(fbm(q*1.7+t)*1.3,0)), x=(u.x-b.x)/(b.z-b.x);
  float side=smoothstep(0.,.3,x)*smoothstep(1.,.7,x);
  return box(u,b,.004)*smoothstep(0.,.14,y)*smoothstep(.2,1.,f*1.35+strength*.16-y*(.85-strength*.25))*(.35+.65*side);
}
// Vapour climbing from a mouth at c
float steam(vec2 u, vec2 c, float tall, float wide){
  float y=(c.y-u.y)/tall; if(y<0.||y>1.) return 0.;
  float drift=(fbm(vec2(y*2.6-t*.22,c.x*31.))-.47)*.17*y;
  float w=wide*(.55+y*2.3), x=(u.x-c.x-drift)*R/w;
  float f=fbm(vec2(u.x*20.+c.x*50.,u.y*13.+t*.5)+fbm(u*24.+t*.16)*1.4);
  return exp(-x*x*2.2)*smoothstep(.28,.78,f)*smoothstep(0.,.07,y)*pow(1.-y,1.3);
}
float bubbles(vec2 u, vec2 c, vec2 r, float lots){
  float s=0.;
  for(int i=0;i<11;i++){ float k=float(i), a=h(vec2(k,3.7)), v=.16+.22*h(vec2(k,9.1)), p=fract(t*v+a);
    vec2 b=c+vec2((h(vec2(k,1.3))-.5)*1.3*r.x*sqrt(max(0.,1.-(p*1.5-.75)*(p*1.5-.75)))+sin(t*3.+k)*.0009, r.y*(.72-p*1.25));
    float z=.0016+.0022*h(vec2(k,5.)), d=far(u,b); s+=step(k,lots*11.)*(smoothstep(z*1.2,z*.3,d)*.22+smoothstep(z*.75,0.,far(u,b-vec2(z*.3,z*.45)))*.75)*smoothstep(1.,.88,p); }
  return s;
}
void main(){
  vec2 u=gl_FragCoord.xy/size; u.y=1.-u.y;
  float F=heat.x, L=heat.y, B=heat.z;
  // Hot air bends the picture above the coals and the bowl
  float haze=smoothstep(.16,0.,abs(u.x-.24))*smoothstep(.83,.7,u.y)*smoothstep(.45,.7,u.y)*F+smoothstep(.06,0.,abs(u.x-.617))*smoothstep(.7,.6,u.y)*smoothstep(.4,.6,u.y);
  vec2 w=u+vec2(fbm(vec2(u.x*30.,u.y*34.+t*2.2))-.47,0)*.004*haze;
  float g=texture(art,w).r; g=pow(g,1.12);
  float f1=.78+.44*n(vec2(t*5.1,1.)), f2=.8+.4*n(vec2(t*6.7,8.)), f3=.93+.14*n(vec2(t*3.1,4.)); f1+=beat*.55; f2+=beat*.55; f3+=beat*.6;
  float fl=.34+F*.95, ll=.12+L*1.15, bl=.16+B*.9;
  vec3 ember=mix(vec3(1.,.44,.15),hue,dye*.8), oil=vec3(1.,.74,.40);
  vec3 lit=vec3(.255,.245,.265);
  lit+=ember*fl*(f1*.95*lamp(u,vec2(.24,.80),26.)+f2*.55*lamp(u,vec2(.31,.60),75.)+f1*.4*lamp(u,vec2(.02,.84),60.));
  lit+=oil*ll*f3*(1.0*lamp(u,vec2(.737,.28),13.)+.35*lamp(u,vec2(.737,.28),130.));
  lit+=brew*bl*(.9*lamp(u,vec2(.565,.145),70.)+.55*lamp(u,vec2(.337,.447),260.));
  lit+=oil*.75*hand.z*lamp(u,hand.xy,38.);
  vec3 c=g*lit*1.15;
  float dark=1.-smoothstep(.12,.5,g);

  // Furnace mouths and coals
  float a=fire(u,vec4(.283,.675,.325,.815),2.,F)+fire(u,vec4(.0,.765,.053,.90),9.,F*.9)+.9*fire(u,vec4(.260,.553,.278,.602),5.,F)+.9*fire(u,vec4(.330,.553,.348,.580),7.,F);
  c+=mix(mix(vec3(.95,.20,.03),hue*.9,dye),mix(vec3(1.,.72,.30),hue*.5+.5,dye),smoothstep(.3,.95,a))*a*(.2+.8*dark)*(.6+F*.75);
  float bed=smoothstep(1.,.35,length((u-vec2(.243,.828))/vec2(.066,.034)));
  float coal=pow(fbm(u*vec2(95.,88.)+vec2(0,t*.05)),2.)*2.6*(.65+.5*n(u*40.+t*.7));
  c+=mix(vec3(1.,.27,.06),hue,dye*.45)*bed*coal*(.35+.65*dark)*(.45+F*.95)*f1;
  // Sparks
  for(int i=0;i<46;i++){ float k=float(i); if(k>1.+F*9.+spark*spark*36.) break; float p=fract(t*(.10+.09*h(vec2(k,2.)))*(1.+spark*1.6)+h(vec2(k,6.))), wide=spark*spark;
    vec2 s=vec2(.20+.09*h(vec2(k,floor(t*.1)))+sin(p*8.+k)*.012+p*(.03+(h(vec2(k,4.))-.5)*.34*wide),.81-p*.36*(1.+.5*wide)+p*p*.30*wide);
    c+=mix(vec3(1.,.5,.16),vec3(1.,.74,.36),wide)*smoothstep(.0022+.0014*wide,.0004,far(u,s))*(1.-p)*(1.+wide); }
  // A flare lights the whole room for a moment
  c+=g*mix(vec3(1.),hue,.35)*flash*1.7*lamp(u,vec2(.27,.74),7.)+mix(vec3(1.),hue,.25)*flash*.9*lamp(u,vec2(.27,.77),90.);

  // Oil flame in the glass chimney
  vec2 q=(u-vec2(.737,.296))*vec2(R,1); float up=-q.y/(.022+.016*L);
  float lean=(n(vec2(t*2.3,3.))-.5)*.004*max(up,0.);
  float wick=smoothstep(1.,.25,abs(q.x-lean)/(.0062*sqrt(max(up+.12,0.))*(1.-clamp(up,0.,1.))+.0004))*step(-.1,up)*step(up,1.);
  c+=mix(vec3(1.,.55,.16),vec3(1.,.93,.74),wick)*wick*(.45+L*.75);
  c+=oil*(.05+.4*L)*f3*exp(-pow(far(u,vec2(.737,.283))/.028,2.));

  // Something boiling in the retort, the flask and the small bottle
  vec2 rc=vec2(.565,.145), rr=vec2(.0285,.026);
  float in1=smoothstep(1.,.86,length((u-rc)/rr)), top=rc.y-.006+sin(u.x*230.+t*3.)*.0009*(.3+B);
  float wet=in1*smoothstep(top-.0015,top+.0015,u.y);
  c+=brew*wet*(.10+.34*B)*(.25+1.1*g)*(.4+.95*fbm(u*70.+vec2(0,t*.5)))*(1.25-.7*smoothstep(-.6,1.,(u.y-rc.y)/rr.y))+vec3(.9,.95,.7)*wet*bubbles(u,rc,rr,.25+B*.75)*(.2+.55*B);
  vec2 fc=vec2(.337,.447), fr=vec2(.0205,.0185); float in2=smoothstep(1.,.8,length((u-fc)/fr))*smoothstep(fc.y-.006,fc.y-.003,u.y);
  c+=brew*in2*(.07+.28*B)*(.3+g)+vec3(.9,.95,.7)*in2*bubbles(u,fc,fr,.2+B*.6)*(.15+.45*B);
  float in3=box(u,vec4(.0525,.463,.0665,.488),.0015); c+=vec3(.75,.33,.14)*in3*(.16+.4*F);

  // A drop falls from the tap
  float p=fract(t*(.42+F*.35)), fall=p<.45?0.:((p-.45)/.55)*((p-.45)/.55); vec2 d=vec2(.3795,.659+fall*.125);
  c+=vec3(.85,.82,.72)*smoothstep(1.,.3,length((u-d)*vec2(R,.62)/.0034))*(p<.45?p/.45:1.)*.75;

  float v=(1.+puff*1.5)*steam(u,vec2(.617,.703),.36,.040)*(.42+.2*(F+L+B)) + steam(u,vec2(.245,.335),.31,.034)*(.10+F*.42+puff*1.1) + steam(u,vec2(.505,.352),.26,.026)*(.08+F*.42) + steam(u,vec2(.337,.412),.2,.012)*(.1+B*.7);
  c+=(vec3(.40,.38,.37)+lit*.22)*v*.95;
  vec2 e=u*(1.-u); c*=.35+.65*smoothstep(0.,.055,e.x*e.y*1.6+.004);
  c=1.-exp(-c*1.55);
  o=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1);
}`;

const start = async () => {
  const img = await Plates.get('lab'), gl = canvas.getContext('webgl2', { antialias: false });
  if (!gl) return;
  const p = gl.createProgram();
  for (const [kind, src] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(kind); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) return console.error(gl.getShaderInfoLog(s));
  }
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  const at = Object.fromEntries(['t', 'heat', 'hand', 'size', 'beat', 'puff', 'spark', 'flash', 'dye', 'hue', 'brew'].map(k => [k, gl.getUniformLocation(p, k)]));
  const hand = [.5, .5, 0]; let near = 0, beat = 0, on = false, id = 0, last = 0, clock = 20, scale = Math.min(devicePixelRatio || 1, 1.75), slow = 0;
  const fit = () => {
    const w = Math.round(box.clientWidth * scale), h = Math.round(box.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  };
  const paint = () => {
    fit(); gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(at.t, clock); gl.uniform1f(at.beat, beat); gl.uniform3fv(at.heat, fire.heat); gl.uniform3fv(at.hue, fire.hue); gl.uniform3fv(at.brew, fire.brew); for (const k of ['puff', 'spark', 'flash', 'dye']) gl.uniform1f(at[k], fire[k]); gl.uniform3fv(at.hand, hand); gl.uniform2f(at.size, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = now => {
    id = 0; if (!on) return;
    const gap = now - last, dt = Math.min(gap / 1000, .05); last = now; clock += dt;
    // Drop the resolution on machines that can't keep up
    slow = gap > 28 && gap < 400 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 24 && scale > .75) { scale *= .8; slow = 0; }
    const ease = 1 - Math.exp(-dt * 1.8), near3 = k => { fire[k] = fire[k].map((v, i) => v + (want[k][i] - v) * ease); }; ['heat', 'hue', 'brew'].forEach(near3); for (const k of ['puff', 'spark', 'dye']) fire[k] += (want[k] - fire[k]) * ease; fire.flash *= Math.exp(-dt * 2.4);
    beat += (Pulse.high() - beat) * .35; hand[2] += (near - hand[2]) * (1 - Math.exp(-dt * 5));
    paint(); id = requestAnimationFrame(tick);
  };
  const wake = () => { if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } };
  box.onpointermove = e => { if (e.pointerType === 'touch') return; const r = box.getBoundingClientRect(); hand[0] = (e.clientX - r.left) / r.width; hand[1] = (e.clientY - r.top) / r.height; near = 1; };
  box.onpointerleave = () => near = 0;
  canvas.addEventListener('webglcontextlost', () => { on = false; canvas.classList.remove('in'); });
  if (calm) { // One still picture, redrawn when the fire changes
    draw = () => { Object.assign(fire, want, { flash: 0 }); paint(); };
    new ResizeObserver(draw).observe(box); canvas.classList.add('in'); return;
  }
  paint(); canvas.classList.add('in');
  new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); }).observe(box);
};
if (!Phone) new IntersectionObserver((es, eye) => { if (es.some(e => e.isIntersecting)) { eye.disconnect(); start().catch(() => {}); } }, { rootMargin: '700px' }).observe(box);
}
