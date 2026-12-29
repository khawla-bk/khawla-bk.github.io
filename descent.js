// Turns the layered gate into a place: every layer is a sheet bent to its real depth, and a tunnel is cut behind the arch.
// Units: the eye starts at 0,0,0 looking along z, x goes right, y goes down. The cliff stands about 3.8 away.
const Descent = (gl, layers) => {
  const HIGH = .9, WIDE = HIGH * 1700 / 1366, FAR = 24;
  const away = d => 1 / (.06 + .94 * d), place = (u, v, z) => [(u - .5) * WIDE * z, (v - .5) * HIGH * z, z];
  const VERT = `#version 300 es
in vec3 at; in vec3 uv; uniform vec3 eye, right, down, ahead; uniform vec4 lens; out vec3 w; out vec3 t;
void main(){ vec3 p = at - eye, c = vec3(dot(p, right), dot(p, down), dot(p, ahead)); w = at; t = uv;
  gl_Position = vec4(c.x * lens.x + lens.z * c.z, -c.y * lens.y, c.z * 1.002 - .04, c.z); }`;
  // Keeps ink, distance and how squarely the surface faces the lantern. journey.js does the lighting.
  const FRAG = `#version 300 es
precision highp float; in vec3 w; in vec3 t; uniform sampler2D ink; uniform vec3 eye, ahead, lantern; out vec4 o;
void main(){
  vec4 c = texture(ink, t.xy); if (c.a < .5) discard;
  vec3 n = normalize(cross(dFdx(w), dFdy(w))), l = normalize(lantern - w); if (dot(n, eye - w) < 0.) n = -n;
  float z = clamp(dot(w - eye, ahead) / ${FAR}., 0., .9999) * 255.;
  o = vec4(c.r * t.z, floor(z) / 255., fract(z), .5 + .5 * dot(n, l)); }`;
  const prog = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(prog, x); }
  gl.bindAttribLocation(prog, 0, 'at'); gl.bindAttribLocation(prog, 1, 'uv'); gl.linkProgram(prog);
  const u = n => gl.getUniformLocation(prog, n), U = Object.fromEntries(['eye', 'right', 'down', 'ahead', 'lens', 'lantern', 'ink'].map(n => [n, u(n)]));

  const sheets = [];
  // f(i / nx, j / ny) gives [x, y, z, u, v, brightness]
  const sheet = (tex, nx, ny, f, name) => {
    const v = new Float32Array((nx + 1) * (ny + 1) * 6), e = new Uint32Array(nx * ny * 6); let k = 0;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) v.set(f(i / nx, j / ny, i, j), (j * (nx + 1) + i) * 6);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; e.set([a, a + 1, b, a + 1, b + 1, b], k); k += 6; }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, e, gl.STATIC_DRAW); gl.bindVertexArray(null);
    sheets.push([vao, e.length, tex, name, nx, ny]);
  };
  const paint = img => {
    const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const sharp = gl.getExtension('EXT_texture_filter_anisotropic'); if (sharp) gl.texParameteri(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return x;
  };
  const by = {};
  for (const l of layers) {
    const tex = by[l.name] = { ...l, tex: paint(l.img) }, [x0, y0, x1, y1] = l.box, un = (a, b) => [x0 + a * (x1 - x0), y0 + b * (y1 - y0)];
    if (l.poly) { const c = l.poly, d = tex.d = (x, y) => c[0] + c[1] * x + c[2] * y + c[3] * x * x + c[4] * x * y; sheet(tex.tex, 40, 24, (a, b) => { const p = un(a, b); return [...place(...p, away(d(...p))), a, b, 1]; }, l.name); }
    else if (l.grid) {
      const raw = Uint8Array.from(atob(l.grid), c => c.charCodeAt(0)), g = new Uint16Array(raw.buffer), [nx, ny] = l.n;
      sheet(tex.tex, nx - 1, ny - 1, (a, b, i, j) => [...place(...un(a, b), away(g[j * nx + i] / 65535)), a, b, 1], l.name);
    } else sheet(tex.tex, 8, 1, (a, b) => [...place(...un(a, b), away(l.flat) - (l.name === 'poets' ? .035 * Math.sin(Math.PI * a) : 0)), a, b, 1], l.name);
  }
  // The tunnel: the outline of the arch, pushed into the hill and roughened
  const cliff = by.cliff, half = [[540, 738], [580, 752], [620, 787], [660, 848], [685, 900], [697, 960], [697, 1046]];
  const ring = [[540, 1046], ...half.slice().reverse(), ...half.slice(1).map(([x, y]) => [1080 - x, y]), [540, 1046]], rim = [];
  ring.slice(1).forEach((p, i) => { for (let k = 0; k < 5; k++) rim.push([ring[i][0] + (p[0] - ring[i][0]) * k / 5, ring[i][1] + (p[1] - ring[i][1]) * k / 5]); }); rim.push(ring[0]);
  const rough = (a, b) => Math.sin(a * 1.9 + b * 2.7) * .5 + Math.sin(a * .7 - b * 1.3 + 2) * .5 + Math.sin(a * 3.7 + b * 4.1) * .25;
  const mid = place(540 / 1700, 910 / 1366, away(cliff.d(.318, .666)));
  const axis = s => [mid[0] - s * 1.45, mid[1] + s * .15, mid[2] + s * 5.2]; // the middle of the tunnel, s = 0 at the arch, 1 at the far end
  const sway = (a, b, x) => a + (b - a) * (1 - Math.abs(1 - x % 2)); // back and forth over a clean piece of cliff
  const nr = rim.length - 1;
  sheet(cliff.tex, nr, 72, (a, b, i, j) => {
    const [x, y] = rim[i], p = place(x / 1700, y / 1366, away(cliff.d(x / 1700, y / 1366))), s = b * b * .35 + b * .65, floor = y > 1000;
    const k = 1 - .1 * Math.min(1, b * 3) + (floor ? 0 : .1 * rough(i % nr, j * .37) * Math.min(1, b * 12));
    return [mid[0] + (p[0] - mid[0]) * k - s * 1.45, mid[1] + (p[1] - mid[1]) * k + s * .15, p[2] + s * 5.2, sway(.48, .98, a * 2), sway(.27, .6, s * 8), (.4 + .7 * Math.min(1, b * 9)) * Math.min(1, (1 - b) * 3)];
  }, 'tunnel');
  // Ground behind the crest of the slope, down to the threshold
  const slope = by.slope, sole = z => z < 3.05 ? .69 + (z - 2.3) * .06 : .735 + (z - 3.05) * .235;
  sheet(slope.tex, 24, 24, (a, b) => { const z = 1.9 + b * 2.3, x = -1.7 + a * 2; return [x, sole(z), z, .52 + a * .75, .62 + b * .7, .8]; }, 'ground');

  // Where the eye goes: down the slope, past the poets, under the arch
  const PATH = [[0, 0, 0], [.02, .05, .8], [.0, .2, 1.7], [-.14, .36, 2.5], [-.47, .5, 3.2], axis(.04), axis(.24), axis(.44), axis(.64), axis(.84), axis(1.04)];
  const LAST = PATH.length - 4; // the walk ends here; the points beyond only keep the eye aimed down the middle
  const along = t => {
    const n = PATH.length - 1, x = Math.max(0, Math.min(n - 1e-4, t * LAST)), i = Math.floor(x), f = x - i, P = k => PATH[Math.max(0, Math.min(n, k))];
    return [0, 1, 2].map(c => { const a = P(i - 1)[c], b = P(i)[c], d = P(i + 1)[c], e = P(i + 2)[c]; return b + .5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); });
  };
  const unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };

  let buf, tex, depth, W = 0, H = 0;
  const fit = (w, h) => {
    if (w === W && h === H) return; W = w; H = h; if (buf) { gl.deleteFramebuffer(buf); gl.deleteTexture(tex); gl.deleteRenderbuffer(depth); }
    tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    depth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depth); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    buf = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, buf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
  };
  // walk 0 to 1, lamp in screen units. Returns what the lighting needs.
  const draw = (walk, lamp, w, h) => {
    fit(w, h); const asp = w / h, zoom = 1.07, tx = (asp > WIDE / HIGH ? WIDE / 2 : HIGH / 2 * asp) / zoom, ty = tx / asp;
    const eye = along(walk), near = Math.max(0, 1 - walk * 1.7), step = 1 - walk * .75; eye[0] += (lamp[0] - .5) * .09 * near; eye[1] += (lamp[1] - .5) * .05 * near + Math.sin(walk * 62) * .007 * Math.min(1, walk * 8) * step;
    const to = along(walk + .16), turn = Math.min(1, walk * 2.4), k = turn * turn * (3 - 2 * turn), dir = unit([to[0] - eye[0], (to[1] - eye[1]) * .55, to[2] - eye[2]]);
    const ahead = unit([dir[0] * k, dir[1] * k, dir[2] * k + 1 - k]), right = unit([ahead[2], 0, -ahead[0]]);
    const down = [ahead[1] * right[2] - ahead[2] * right[1], ahead[2] * right[0] - ahead[0] * right[2], ahead[0] * right[1] - ahead[1] * right[0]];
    const shift = asp < 1 ? .12 / tx * (1 - k) * .45 : 0, reach = 1.7 - 1.15 * Math.min(1, walk * 1.35);
    const lx = ((lamp[0] - .5) * 2 - shift) * tx * reach, ly = (lamp[1] - .5) * 2 * ty * reach, lantern = [0, 1, 2].map(c => eye[c] + right[c] * lx + down[c] * ly + ahead[c] * reach);
    gl.bindFramebuffer(gl.FRAMEBUFFER, buf); gl.viewport(0, 0, w, h); gl.clearColor(0, .99, 0, .5); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
    gl.useProgram(prog); gl.uniform1i(U.ink, 0); gl.activeTexture(gl.TEXTURE0);
    gl.uniform3fv(U.eye, eye); gl.uniform3fv(U.right, right); gl.uniform3fv(U.down, down); gl.uniform3fv(U.ahead, ahead); gl.uniform3fv(U.lantern, lantern); gl.uniform4f(U.lens, 1 / tx, 1 / ty, shift, 0);
    for (const [vao, n, t] of sheets) { gl.bindVertexArray(vao); gl.bindTexture(gl.TEXTURE_2D, t); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); }
    gl.bindVertexArray(null); gl.disable(gl.DEPTH_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { tex, lens: [tx, ty, shift, FAR], light: [lx, ly, reach], inside: Math.max(0, Math.min(1, (walk - .5) / .18)) };
  };
  return { draw, sheets }; // anatomy.js takes the sheets apart
};
