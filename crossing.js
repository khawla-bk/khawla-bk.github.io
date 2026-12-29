// Charon's river. The engraving is cut into layers that slide apart as the boat moves, over water that carries rings and reflections.
// Units: the width of the engraving is 1, x goes right, y goes down. The horizon is at SEA and everything flows out of EYE.
const Crossing = (gl, layers, flat) => {
  const SEA = 1072 / 1500, EYE = .425, DROPS = 10, light = Math.min(screen.width, screen.height) < 700;
  const by = Object.fromEntries(layers.map(l => [l.name, l]));
  const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
  const FRAG = `#version 300 es
precision highp float;
uniform sampler2D noise, sky, shore, left, right, water, boat; uniform vec4 view, boxL, boxR, boxB, drops[${DROPS}];
uniform vec2 res, lamp, strike; uniform float p, time, travel, flash, beat, bass, eyes; out vec4 o;
const float SEA = ${SEA.toFixed(5)}, EYE = ${EYE};
const vec2 WIN[12] = vec2[12](vec2(.371, .368), vec2(.347, .372), vec2(.436, .422), vec2(.228, .640), vec2(.426, .640), vec2(.426, .774), vec2(.618, .365), vec2(.287, .530), vec2(.142, .655), vec2(.332, .238), vec2(.253, .417), vec2(.628, .464));
float hash(vec2 q){ q = fract(q * vec2(123.34, 456.21)); q += dot(q, q + 45.32); return fract(q.x * q.y); }
vec2 cloud(vec2 q){ return texture(noise, q * .25).rg; }
float inside(vec2 u){ vec2 a = step(vec2(0), u) * step(u, vec2(1)); return a.x * a.y; }
vec3 cold(float l){ return mix(vec3(.030, .028, .036), vec3(.72, .69, .64), l); }
vec3 warm(float l){ return mix(vec3(.040, .022, .016), vec3(1.1, .84, .52), l); }
// Sharpness is worked out from the height a layer covers: letting the card guess it draws a bright line along the horizon
vec4 tap(sampler2D T, vec2 u, float span, float blur){ return textureLod(T, u, max(0., log2(float(textureSize(T, 0).y) / span * view.w / res.y) - .25 + blur)); }
// Everything above the water. Returns the colour under a cold sky, and how much ink is there for the lantern to light.
vec3 back(vec2 P, float blur, out float ink){
  vec2 wash = blur > 0. ? vec2(2600., 4.5) : vec2(16000., 1.9);                             // windows shine wider in the water
  P.y = min(P.y, SEA - .001); float rise = SEA - P.y, near = p * sqrt(p);
  vec2 su = vec2((P.x - EYE) * .62 / (1. + p * .35) + .5 + time * .0022, 1. - rise * 1.05 / (1. + p * .35));
  float l = pow(tap(sky, su, (1. + p * .35) / 1.05, blur).r, 1.5); ink = l * .35;
  vec3 c = cold(l) * mix(.26, .86, p * p) * smoothstep(-.35, .5, rise / .8 + .25);
  float tall = .075 * pow(10.5, p * (1.8 - .8 * p)), wide = tall * ${(987 / 709).toFixed(4)};                                  // the castle on the far shore
  vec2 u = vec2((P.x - mix(.445, .37, p)) / wide + .37, 1. - rise / tall);
  float haze = mix(.72, .08, sqrt(p)); vec3 fog = vec3(.17, .165, .175) * mix(.55, 1., p);
  if (u.x < 1. && inside(u) > 0.) {
    vec4 t = tap(shore, u, tall, blur); float k = pow(t.r, 1.2); vec3 s = mix(cold(k) * mix(.4, 1.02, p), fog, haze); float lit = 0.;
    for (int i = 0; i < 12; i++) { vec2 d = (u - WIN[i]) * vec2(wide / tall, 1.); float f = .75 + .25 * sin(time * (2.1 + float(i) * .37) + float(i) * 2.4); float w = dot(d * vec2(1.9, 1.), d * vec2(1.9, 1.)); lit += f * (exp(-w * wash.x) * wash.y + exp(-dot(d, d) * 1500.) * .20); }
    s += vec3(1., .56, .2) * lit * (1. + beat * .8); c = mix(c, s, t.a); ink = mix(ink, k * (1. - haze) * .5, t.a);
  }
  c = mix(c, fog, exp(-max(rise, 0.) * 13.) * .5);
  vec2 R = vec2(EYE + (P.x - EYE - near * .44) / (1. + near * .9), SEA + (P.y - SEA) / (1. + near * .9)); u = (R - boxR.xy) / boxR.zw; if (u.x > 1.) u.x = 2. - u.x;
  if (inside(u) > 0.) { vec4 t = tap(right, u, boxR.w * (1. + near * .9), blur); float k = pow(t.r, 1.1); c = mix(c, mix(cold(k) * .5, fog, .2 * exp(-rise * 5.)), t.a); ink = mix(ink, k * .8, t.a); }
  vec2 L = vec2(EYE + (P.x - EYE + near * .75) / (1. + near * 1.5), SEA + (P.y - SEA) / (1. + near * 1.5)); u = (L - boxL.xy) / boxL.zw; if (u.x < 0.) u.x = -u.x;
  if (inside(u) > 0.) { vec4 t = tap(left, u, boxL.w * (1. + near * 1.5), blur); float k = pow(t.r, 1.25); c = mix(c, cold(k) * .4, t.a); ink = mix(ink, k, t.a); }
  return c;
}
// Engraved water that never stops coming: two copies grow out of the horizon, one always hiding while the other starts again
float surface(vec2 v, vec2 n){
  float T = travel, l = 0., pick = cloud(v * vec2(5., 11.) + 3.).r, a = fract(T), b = fract(T + .5), wa = 1. - abs(2. * a - 1.);
  vec2 ua = v / (.78 * exp2(a)) + vec2(EYE + floor(T) * .377, 0.), ub = v / (.78 * exp2(b)) + vec2(EYE + .6 + floor(T + .5) * .377, 0.);
  float x = texture(water, (ua + n) / vec2(1., .56533)).r, y = texture(water, (ub + n) / vec2(1., .56533)).r;
  return mix(y, x, smoothstep(-.12, .12, wa - mix(.2, .8, pick)));
}
void main(){
  vec2 s = gl_FragCoord.xy / res; s.y = 1. - s.y; float asp = res.x / res.y; vec2 P = view.xy + s * view.zw, lean = (lamp - .5) * vec2(.03, .012);
  vec2 e = (s - lamp) * vec2(asp, 1.), q = (s - strike) * vec2(asp, 1.); float r = length(e), flick = 1. + .07 * sin(time * 9.) * sin(time * 5.3) + .05 * sin(time * 17.) + beat * .6;
  float glow = flick * 1.35 * exp(-r * r * 9.), m = flash * 1.7 * exp(-dot(q, q) * 1.6); vec3 c; float ink;
  // The boat, riding the swell
  float a = .014 * sin(time * .62) + .006 * sin(time * 1.13 + 1.); vec2 mid = vec2(.55, .95), h = P + lean * .9 - mid - vec2(.004 * sin(time * .41), .007 * sin(time * .83) + .004 * sin(time * 1.31));
  h /= 1. + .05 * p; h = mat2(cos(a), -sin(a), sin(a), cos(a)) * h + mid; vec2 u = (h - boxB.xy) / boxB.zw;
  float spray = smoothstep(.62, .74, u.x) * smoothstep(.42, .52, u.y); vec2 g = cloud(h * vec2(16., 16.) + vec2(time * .5, time * .9)) - .5; float oar = smoothstep(.035, .06, abs(u.x - mix(.655, .845, (u.y - .37) / .57)));
  u += g * vec2(.02, .034) * spray * oar;
  vec4 hull = textureLod(boat, clamp(u, 0., 1.), max(0., log2(float(textureSize(boat, 0).y) / boxB.w * view.w / res.y) - .25)) * inside(u);
  float sea = SEA, d = P.y - sea;
  if (hull.a > .99) c = vec3(0);                                             // hidden behind the boat, so not worth drawing
  else if (d <= 0.) { c = back(P + lean * .35, 0., ink); c += warm(ink) * (glow + m) * smoothstep(0., .06, ink + .02); }
  else {
    float Z = .3 / max(d, .003), X = (P.x - EYE) * Z; vec2 n = vec2(0), rag = cloud(vec2(X, Z) * 2.2 + 5.) - .5;
    for (int i = 0; i < ${DROPS}; i++) {                                    // one soft swell for each touch, ragged like real water: even stripes look like an optical illusion
      vec4 k = drops[i]; if (k.w <= 0.) continue; vec2 g = vec2(X - k.x, Z - k.y); float far = length(g) + 1e-4, f = far - k.z * .34 + rag.x * .16, thin = 210. / (1. + k.z * 1.1); if (f * f * thin > 6.) continue;
      n += g / far * f * sqrt(thin) * 2.3 * exp(-f * f * thin) * k.w * exp(-k.z * .8) * smoothstep(0., .3, k.z) * (.55 + rag.y * 1.5);
    }
    n *= smoothstep(.04, .2, d) / (1. + length(n));
    float swell = sin(Z * 4.2 + travel * 9. + X * .8) * .6 + sin(Z * 2.3 + travel * 6. - X * 1.7 + 1.3) * .5 + sin(X * 3.1 + time * .7) * .25;
    vec2 v = vec2(P.x + lean.x - EYE, d) + vec2(sin(Z * 3. + time * .8) * .05, swell * .11 * (1. + bass * .5)) * d; vec2 tilt = n * vec2(.016, .010);
    float l = surface(v, tilt), low = clamp(l * 1.15 - .1, 0., 1.) * smoothstep(.002, .035, d);
    // What stands above the water, broken up by it
    vec2 sway = vec2(n.x * .05 + (l - .4) * .035 + swell * .006, n.y * .07 + (l - .4) * .14 * (.25 + d) + swell * .012); vec3 mirror = vec3(0); float t;
    for (int i = 0; i < ${light ? 2 : 3}; i++) { float j = (float(i) + hash(gl_FragCoord.xy + float(i))) * .33 - .5; mirror += back(vec2(P.x + lean.x * .35 + sway.x, sea - max(.001, d * (.92 + j * .5) + sway.y * (.3 + d * 2.))), 1.6, t); } mirror /= ${light ? '2.' : '3.'};
    float slant = 1. / (1. + d * 5.);
    c = cold(pow(low, 1.25)) * mix(.24, .40, smoothstep(0., .25, d)) * (1. + bass * .3) + mirror * (.5 + low * 1.25) * mix(.6, 1.2, slant);
    float edge = clamp(n.x * -clamp(e.x * 5., -1., 1.) * .6 - n.y * .8, -1., 1.); c *= 1. - .35 * max(0., -edge); c += cold(1.) * max(0., edge) * (.16 + .34 * low);
    c += warm(pow(low, 1.2)) * (glow + m) * (.8 + edge * 1.1);
    float off = (P.x - (view.x + lamp.x * view.z)) * 9. / (1. + d * 3.), path = exp(-off * off) * smoothstep(.55, .85, low + n.y * .4); c += vec3(1., .62, .28) * path * .16 * flick;  // the lantern's own path on the water
    c = mix(c, mirror, exp(-d * 34.) * .8);
    vec2 B = (vec2(P.x + sway.x * .6, 1.985 - P.y - sway.y * .4) - boxB.xy) / boxB.zw; if (inside(B) > 0.) c *= 1. - .62 * texture(boat, B, 3.).a * smoothstep(.98, .5, B.y);
  }
  if (inside(u) > 0.) {
    vec4 t = hull; float k = pow(t.r, 1.2), w = .012;
    vec2 slope = vec2(textureLod(boat, u + vec2(w, 0), 4.).r - textureLod(boat, u - vec2(w, 0), 4.).r, textureLod(boat, u + vec2(0, w), 4.).r - textureLod(boat, u - vec2(0, w), 4.).r);
    float face = 1. - clamp(dot(slope, normalize(e + 1e-4)) * 1.9, -.6, .6), shine = 1. + spray * oar * (cloud(h * 9. + vec2(-time * .3, time * .8)).r - .4) * 1.6;
    vec3 b = cold(k) * .5 * (1. + bass * .3) * shine + warm(k) * (glow * face + m) * shine;
    vec2 E1 = (h * 1500. - vec2(881., 685.)) / 3.4, E2 = (h * 1500. - vec2(906., 684.)) / 3.8;                                   // eyes like coals, as Dante says
    float f = eyes * (.8 + .2 * sin(time * 6.) * sin(time * 2.7) + beat * .5), z1 = dot(E1, E1), z2 = dot(E2, E2);
    b += vec3(1., .33, .07) * f * (1.5 * (exp(-z1) + exp(-z2)) + .32 * (exp(-z1 * .07) + exp(-z2 * .07)));
    c = mix(c, b, t.a);
  }
  o = vec4(sqrt(clamp(c, 0., 1.)), 1.);
}`;
  const prog = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(prog, x); }
  gl.bindAttribLocation(prog, 0, 'p'); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
  const U = new Proxy({}, { get: (o, n) => o[n] ??= gl.getUniformLocation(prog, n) });
  gl.useProgram(prog); gl.uniform1i(U.noise, 2);
  ['sky', 'shore', 'left', 'right', 'water', 'boat'].forEach((n, i) => {
    const x = gl.createTexture(), solid = n === 'sky' || n === 'water'; gl.activeTexture(gl.TEXTURE5 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    solid ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, by[n].img) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, by[n].img); gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, solid ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, solid ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.uniform1i(U[n], 5 + i);
  });
  gl.uniform4fv(U.boxL, by.left.box); gl.uniform4fv(U.boxR, by.right.box); gl.uniform4fv(U.boxB, by.boat.box);

  let buf, tex, W = 0, H = 0, view = [0, 0, 1, 1], travel = 0, was = 0, then = 0, eyes = .22, loud = 0, next = 0;
  const drops = Array.from({ length: DROPS }, () => ({ x: 0, z: 0, born: -99, by: 0, w: 0 })), pack = new Float32Array(DROPS * 4);
  const fit = (w, h) => {
    if (w === W && h === H) return; W = w; H = h; if (buf) { gl.deleteFramebuffer(buf); gl.deleteTexture(tex); }
    tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    buf = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, buf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    // Wide windows leave room for the words on the left; tall ones put the boat above them
    const asp = w / h, high = Math.max(1.04, .72 / asp), tall = Math.max(0, Math.min(1, (1.3 - asp) / .5)), fx = .67 - .17 * tall, fy = .57 - .15 * tall; view = [.55 - fx * high * asp, .74 - fy * high, high * asp, high];
  };
  const spot = (x, y) => [(x - view[0]) / view[2], (y - view[1]) / view[3]];
  // A drop in the water at a point of the window, 0 to 1 each way
  const drop = (sx, sy, w = 1) => {
    const x = view[0] + sx * view[2], d = view[1] + sy * view[3] - SEA; if (d < .02) return;
    Object.assign(drops[next = (next + 1) % DROPS], { x: (x - EYE) * .3 / d, z: .3 / d, born: then, by: travel, w });
  };
  const draw = (p, o) => {
    fit(o.w, o.h); const now = o.still ? 0 : o.time, dt = Math.max(0, Math.min(.1, now - then)); then = now;
    travel += dt * .045 + Math.max(-.2, Math.min(.2, p - was)) * 3.2; was = p; eyes += ((o.paid ? 1 : .22) - eyes) * (o.still ? 1 : 1 - Math.exp(-dt * 1.6));
    if (o.beat > loud + .12 && !o.still) drop(Math.random(), .72 + Math.random() * .26, .8); loud += (o.beat - loud) * .2;
    drops.forEach((k, i) => pack.set([k.x, k.z - (travel - k.by) * .5, now - k.born, now - k.born < 5 && now >= k.born && !o.still ? k.w : 0], i * 4));
    gl.bindFramebuffer(gl.FRAMEBUFFER, buf); gl.viewport(0, 0, o.w, o.h); gl.useProgram(prog); gl.bindVertexArray(flat);
    gl.uniform4fv(U.view, view); gl.uniform4fv(U['drops[0]'], pack); gl.uniform2f(U.res, o.w, o.h); gl.uniform2f(U.lamp, ...o.lamp); gl.uniform2f(U.strike, ...o.strike);
    for (const [k, v] of [['p', p], ['time', now], ['travel', travel % 64], ['flash', o.flash], ['beat', o.beat], ['bass', o.bass], ['eyes', eyes]]) gl.uniform1f(U[k], v);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return tex;
  };
  return { draw, drop, coin: [by.head.src, by.tail.src], hand: () => spot(1017 / 1500, 1080 / 1500) };
};
