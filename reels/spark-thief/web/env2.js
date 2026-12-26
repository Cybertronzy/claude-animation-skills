// ===== friction-vanished: richer character rig, glossy-world shaders, sets & props =====
const RED = { shirt: '#f0453a', pants: '#2f4a86', shoe: '#ffc93c' };
const GREEN = { shirt: '#35b266', pants: '#5a4334', shoe: '#ff7a59' };
const SKIN = '#fbf6ec', SKIN_SH = '#e2d6cb';
const id = ctx => ctx.setTransform(1, 0, 0, 1, 0, 0);
const lg = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([p, c]) => g.addColorStop(p, c)); return g; };
const rg = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([p, c]) => g.addColorStop(p, c)); return g; };
const _layers = {};
function layer(key, w, h, fn) { if (!_layers[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); _layers[key] = c; } return _layers[key]; }
const OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; const OX = OFF.getContext('2d');

// ---------- limbs ----------
function joint(p, q, l1, l2, bend) {
  let dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1e-4; const m = (l1 + l2) * .998;
  if (d > m) { dx *= m / d; dy *= m / d; q = [p[0] + dx, p[1] + dy]; d = m; }
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), b = Math.atan2(dy, dx);
  return [[p[0] + Math.cos(b + bend * a) * l1, p[1] + Math.sin(b + bend * a) * l1], q];
}
function limb(ctx, a, j, b, w, col, ow = .013) {
  const P = () => { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(lerp(a[0], j[0], .62), lerp(a[1], j[1], .62)); ctx.quadraticCurveTo(j[0], j[1], lerp(j[0], b[0], .38), lerp(j[1], b[1], .38)); ctx.lineTo(...b); };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  P(); ctx.lineWidth = w + ow * 2; ctx.strokeStyle = INK; ctx.stroke();
  P(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  ctx.save(); ctx.translate(-w * .2, -w * .16); P(); ctx.lineWidth = w * .24; ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.stroke(); ctx.restore();
}
// side-view sneaker. origin = sole under the ankle, toe toward +x, L = length
function sneaker(ctx, x, y, ang, L, col = '#ffc93c', o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(L, L);
  const up = () => { ctx.beginPath(); ctx.moveTo(-.3, -.1); ctx.bezierCurveTo(-.36, -.3, -.3, -.42, -.24, -.47); ctx.lineTo(.12, -.45); ctx.bezierCurveTo(.2, -.36, .3, -.3, .44, -.27); ctx.bezierCurveTo(.62, -.23, .7, -.16, .69, -.08); ctx.closePath(); };
  up(); ctx.fillStyle = lg(ctx, 0, -.47, .1, 0, [[0, shadeColor(col, .22)], [.5, col], [1, shadeColor(col, -.2)]]); ctx.fill();
  ctx.save(); up(); ctx.clip();
  ctx.beginPath(); ctx.moveTo(.4, -.35); ctx.quadraticCurveTo(.36, -.14, .46, 0); ctx.lineTo(.9, 0); ctx.lineTo(.9, -.4); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();          // toe cap
  ctx.beginPath(); ctx.moveTo(-.4, -.5); ctx.lineTo(-.16, -.5); ctx.quadraticCurveTo(-.2, -.25, -.12, 0); ctx.lineTo(-.4, 0); ctx.fillStyle = shadeColor(col, -.3); ctx.fill();                                     // heel panel
  ctx.beginPath(); ctx.moveTo(-.1, -.1); ctx.quadraticCurveTo(.12, -.12, .3, -.27); ctx.lineWidth = .06; ctx.strokeStyle = '#fff'; ctx.stroke();                                                                       // swoosh-free side stripe
  ctx.restore();
  up(); ctx.lineWidth = .05; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  for (let i = 0; i < 3; i++) line(ctx, .13 + i * .085, -.43 + i * .055, .07 + i * .09, -.31 + i * .045, .035, '#fff');
  ctx.beginPath(); ctx.roundRect(-.36, -.13, 1.08, .14, [.05, .08, .07, .06]); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = .05; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, -.31, -.045, .64, -.045, .025, shadeColor(col, -.1));
  if (o.detail) {
    ctx.save(); up(); ctx.clip(); ctx.setLineDash([.022, .018]); ctx.lineWidth = .008; ctx.strokeStyle = 'rgba(60,30,10,.6)';
    ctx.beginPath(); ctx.moveTo(-.14, -.47); ctx.quadraticCurveTo(-.18, -.25, -.1, -.1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(.42, -.29); ctx.quadraticCurveTo(.385, -.18, .47, -.1); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(-.06, -.47, .2, .035, .02, 0, TAU); ctx.fillStyle = shadeColor(col, -.45); ctx.fill(); ctx.lineWidth = .02; ctx.stroke();
    ctx.save(); ctx.globalAlpha = .5; ctx.beginPath(); ctx.ellipse(.52, -.2, .08, .025, .3, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function sock(ctx, x, y, ang, L) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(L, L);
  const s = () => { ctx.beginPath(); ctx.moveTo(-.2, -.45); ctx.lineTo(.1, -.45); ctx.bezierCurveTo(.1, -.25, .25, -.24, .45, -.2); ctx.bezierCurveTo(.6, -.16, .6, 0, .45, 0); ctx.lineTo(-.18, 0); ctx.bezierCurveTo(-.32, -.05, -.24, -.25, -.2, -.45); ctx.closePath(); };
  s(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.save(); s(); ctx.clip(); ctx.fillStyle = '#ff8fb0'; ctx.fillRect(.32, -.4, .5, .5); ctx.fillRect(-.4, -.36, .8, .07); ctx.fillStyle = 'rgba(40,20,60,.12)'; ctx.fillRect(-.4, -.08, 1.2, .1); ctx.restore();
  s(); ctx.lineWidth = .055; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
// ---------- face ---------- (r = head radius, already translated to the head centre)
function face(ctx, r, f = {}) {
  const tx = (f.turn == null ? .16 : f.turn) * r, ty = (f.tiltY || 0) * r;
  const ex = .36 * r, ey = -.04 * r + ty, er = (f.wide ? .27 : .235) * r, look = f.look || [0, 0], bl = f.blink || 0;
  if (f.blush !== false) { for (const s of [-1, 1]) { ellipse(ctx, tx + s * .55 * r, .3 * r + ty, .15 * r, .09 * r); ctx.fillStyle = 'rgba(255,110,110,.38)'; ctx.fill(); } }
  for (const s of [-1, 1]) {
    const x = tx + s * ex, ry = er * 1.18 * (1 - bl * .93);
    if (f.shut) { ctx.beginPath(); ctx.arc(x, ey + .06 * r * f.shut, er * .8, f.shut > 0 ? Math.PI * 1.1 : .1 * Math.PI, f.shut > 0 ? Math.PI * 1.9 : .9 * Math.PI); ctx.lineWidth = .075 * r; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); }
    else {
      ellipse(ctx, x, ey, er, ry); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.save(); ellipse(ctx, x, ey, er, ry); ctx.clip();
      const pr = (f.pupil || (f.wide ? .42 : .6)) * er, px = x + look[0] * er * .5, py = ey + look[1] * er * .55;
      circle(ctx, px, py, pr); ctx.fillStyle = '#241a22'; ctx.fill();
      circle(ctx, px - pr * .32, py - pr * .38, pr * .27); ctx.fillStyle = '#fff'; ctx.fill(); circle(ctx, px + pr * .3, py + pr * .35, pr * .11); ctx.fill();
      if (f.lid) { ctx.fillStyle = SKIN_SH; ctx.fillRect(x - er * 1.2, ey - ry * 1.2, er * 2.4, ry * 2.4 * f.lid); line(ctx, x - er, ey - ry * 1.2 + ry * 2.4 * f.lid, x + er, ey - ry * 1.2 + ry * 2.4 * f.lid, .05 * r); }
      ctx.restore(); ellipse(ctx, x, ey, er, ry); ctx.lineWidth = .06 * r; ctx.strokeStyle = INK; ctx.stroke();
    }
    if (f.brow !== null) { const b = f.brow || {}; const by = ey - er * 1.55 - (b.up || 0) * r * .16 - (b.one === s ? .14 * r : 0); ctx.save(); ctx.translate(x, by); ctx.rotate(s * (b.ang || 0)); ctx.beginPath(); ctx.moveTo(-.19 * r, .04 * r); ctx.quadraticCurveTo(0, -.08 * r, .19 * r, .04 * r); ctx.lineWidth = .1 * r; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  }
  const mx = tx * 1.05, my = .5 * r + ty * .7, m = f.mouth || 'smile', o = f.open == null ? 1 : f.open; ctx.lineWidth = .07 * r; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (m === 'smile') { ctx.beginPath(); ctx.arc(mx, my - .2 * r, .27 * r, .45, Math.PI - .45); ctx.stroke(); }
  else if (m === 'flat') line(ctx, mx - .2 * r, my, mx + .2 * r, my, .07 * r);
  else if (m === 'frown') { ctx.beginPath(); ctx.arc(mx, my + .25 * r, .24 * r, Math.PI + .5, -.5); ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(mx - .2 * r, my + .02 * r); ctx.quadraticCurveTo(mx + .08 * r, my + .13 * r, mx + .28 * r, my - .1 * r); ctx.stroke(); }
  else if (m === 'wobble') { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const x = mx - .26 * r + i / 12 * .52 * r, y = my + Math.sin(i * 1.55) * .05 * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  else if (m === 'o') { ellipse(ctx, mx, my, .11 * r, .15 * r); fillStroke(ctx, '#6d1f2c', .06 * r); }
  else {
    const w = m === 'yell' ? .27 * r : .33 * r, h = (m === 'yell' ? .36 : .27) * r * o;
    const mp = () => { ctx.beginPath(); if (m === 'yell') { ctx.ellipse(mx, my + h * .15, w, h, 0, 0, TAU); } else if (m === 'grit') { ctx.roundRect(mx - w, my - .1 * r, w * 2, .22 * r, .08 * r); } else { ctx.moveTo(mx - w, my - .1 * r); ctx.quadraticCurveTo(mx, my - .02 * r, mx + w, my - .1 * r); ctx.quadraticCurveTo(mx + w * .85, my + h, mx, my + h); ctx.quadraticCurveTo(mx - w * .85, my + h, mx - w, my - .1 * r); ctx.closePath(); } };
    mp(); ctx.fillStyle = m === 'grit' ? '#fff' : '#6d1f2c'; ctx.fill(); ctx.save(); mp(); ctx.clip();
    if (m === 'grit') { line(ctx, mx - w, my + .01 * r, mx + w, my + .01 * r, .035 * r); for (let i = -2; i <= 2; i++) line(ctx, mx + i * w * .38, my - r, mx + i * w * .38, my + r, .03 * r); }
    else { ellipse(ctx, mx, my + h * 1.02, w * .72, h * .5); ctx.fillStyle = '#ff7d8c'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(mx - w, my - (m === 'yell' ? h * .85 : .14 * r), w * 2, m === 'yell' ? h * .3 : .13 * r); }
    ctx.restore(); mp(); ctx.stroke();
  }
}
function head(ctx, x, y, r, rot, f) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  circle(ctx, 0, 0, r); ctx.fillStyle = rg(ctx, -r * .35, -r * .45, r * .1, r * 1.5, [[0, '#fff'], [.5, SKIN], [.82, SKIN_SH], [1, '#c9b8b4']]); ctx.fill();
  ctx.lineWidth = r * .085; ctx.strokeStyle = INK; ctx.stroke();
  ellipse(ctx, -r * .42, -r * .62, r * .22, r * .1, -.6); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
  face(ctx, r, f); ctx.restore();
}
function hand(ctx, x, y, ang, k = 1, open = 0) {   // mitten; open spreads the fingers
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(k, k); ctx.lineCap = 'round';
  const F = open ? [[-.8, .055], [-.3, .068], [.2, .066], [1.15, .05]] : [[1.3, .042]];
  for (const [ink, c] of [[1, INK], [0, SKIN]]) { F.forEach(([a, l]) => line(ctx, 0, 0, Math.cos(a) * l, Math.sin(a) * l, ink ? .046 : .024, c)); circle(ctx, 0, 0, ink ? .043 : .032); ctx.fillStyle = c; ctx.fill(); }
  ctx.restore();
}
// ---------- full character. local units: 1 = body height, feet at y=0, faces +x ----------
function guy(ctx, o) {
  const s = o.s, c = o.c || RED; ctx.save(); ctx.translate(o.x, o.y);
  const pv = o.pivot || [0, -.45]; ctx.scale(s * (o.flip || 1) * (o.sx || 1), s * (o.sy || 1));
  ctx.translate(pv[0], pv[1]); ctx.rotate(o.rot || 0); ctx.translate(-pv[0], -pv[1]);
  const hip = o.hip || [0, -.35], ln = o.lean || 0, tl = .25;
  const ch = [hip[0] + Math.sin(ln) * tl, hip[1] - Math.cos(ln) * tl], nk = o.neck || 0;
  const hd = [ch[0] + Math.sin(ln + nk * .6) * .2, ch[1] - Math.cos(ln + nk * .6) * .2];
  const leg = (k, side) => {
    const f = (o.f && o.f[k]) || [side * .05, 0, 0]; const a = [f[0] - Math.sin(-f[2]) * 0, f[1] - .055]; const h = [hip[0] + side * .035, hip[1]];
    const [kn, an] = joint(h, a, .165, .165, (o.knee && o.knee[k]) || -1);
    const col = side < 0 ? shadeColor(c.pants, -.22) : c.pants; limb(ctx, h, kn, an, .062, col);
    const L = .165, dy = an[1] - a[1], dx = an[0] - a[0];
    if (o.bare === k) sock(ctx, f[0] + dx, f[1] + dy, f[2] || 0, L); else sneaker(ctx, f[0] + dx, f[1] + dy, f[2] || 0, L, c.shoe);
  };
  const arm = (k, side) => {
    const sh = [ch[0] + side * .055, ch[1] + .045]; const H = (o.h && o.h[k]) || [side * .1, .24]; const t = [sh[0] + H[0], sh[1] + H[1]];
    const [el, w] = joint(sh, t, .135, .135, (o.elbow && o.elbow[k]) || 1);
    limb(ctx, sh, el, w, .038, SKIN); limb(ctx, sh, [lerp(sh[0], el[0], .35), lerp(sh[1], el[1], .35)], [lerp(sh[0], el[0], .72), lerp(sh[1], el[1], .72)], .058, side < 0 ? shadeColor(c.shirt, -.2) : c.shirt);
    if (o.hold && o.hold[k]) o.hold[k](ctx, w, Math.atan2(w[1] - el[1], w[0] - el[0]));
    hand(ctx, w[0], w[1], Math.atan2(w[1] - el[1], w[0] - el[0]), 1, o.spread);
  };
  arm('L', -1); leg('L', -1); leg('R', 1);
  // torso
  ctx.save(); ctx.translate(...hip); ctx.rotate(ln);
  const T = () => { ctx.beginPath(); ctx.moveTo(-.085, .035); ctx.bezierCurveTo(-.125, -.08, -.125, -.2, -.085, -.255); ctx.quadraticCurveTo(0, -.3, .085, -.255); ctx.bezierCurveTo(.125, -.2, .13, -.08, .09, .035); ctx.quadraticCurveTo(0, .075, -.085, .035); ctx.closePath(); };
  T(); ctx.fillStyle = lg(ctx, -.12, -.2, .13, -.05, [[0, shadeColor(c.shirt, .2)], [.45, c.shirt], [1, shadeColor(c.shirt, -.24)]]); ctx.fill();
  ctx.save(); T(); ctx.clip(); ctx.fillStyle = c.pants; ctx.fillRect(-.2, -.005, .4, .2); ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(-.2, -.012, .4, .014);
  ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillRect(-.2, -.165, .4, .038); ctx.restore();
  T(); ctx.lineWidth = .015; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
  (o.headFn || head)(ctx, hd[0], hd[1], .172, ln * .4 + nk, o.face);
  arm('R', 1); ctx.restore();
}
const runF = (p, a = .17, up = .17) => ({ R: [-Math.cos(p) * a, -Math.max(0, Math.sin(p)) * up, Math.sin(p) > 0 ? .5 * Math.sin(p) : -.1], L: [Math.cos(p) * a, -Math.max(0, -Math.sin(p)) * up, -Math.sin(p) > 0 ? -.5 * Math.sin(p) : -.1] });
const runH = (p, a = .15) => ({ R: [Math.cos(p) * a + .05, .1 - Math.abs(Math.cos(p)) * .05], L: [-Math.cos(p) * a + .05, .1 - Math.abs(Math.cos(p)) * .05] });

// planted foot moves back at exactly ground speed, so walking never skates. u = cycle 0..1, returns [x, y, angle]
const walkFoot = (u, a = .15, up = .085) => { u = ((u % 1) + 1) % 1; if (u >= .5) return [lerp(a, -a, (u - .5) * 2), 0, 0]; const q = u * 2; return [-a * Math.cos(q * Math.PI), -Math.sin(q * Math.PI) * up, q < .6 ? .42 * Math.sin(q / .6 * Math.PI) : -.28 * Math.sin((q - .6) / .4 * Math.PI)]; };

// ---------- glossy world ----------
// reflection of whatever fn draws, mirrored about world y=gy
function reflect(ctx, cam, gy, alpha, fn) {
  if (alpha <= .01) return; id(OX); OX.globalAlpha = 1; OX.clearRect(0, 0, W, H); applyCam(OX, cam, 1); OX.translate(0, 2 * gy); OX.scale(1, -1); fn(OX);
  OX.save(); id(OX); const sy = screenPos(cam, 1, 540, gy)[1]; OX.globalCompositeOperation = 'destination-in'; OX.fillStyle = lg(OX, 0, sy, 0, sy + 620, [[0, 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,0)']]); OX.fillRect(0, 0, W, H); OX.restore();
  ctx.save(); id(ctx); ctx.globalAlpha = alpha; ctx.drawImage(OFF, 0, 0); ctx.restore();
}
function glossSheen(ctx, x0, y0, x1, y1, t, a = 1, seed = 0) {   // soft moving streaks + faint oil-film colour
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lg(ctx, x0, y0, x1, y1, [[0, `rgba(120,240,255,${.22 * a})`], [.35, `rgba(255,190,240,${.2 * a})`], [.65, `rgba(255,240,170,${.16 * a})`], [1, `rgba(130,220,255,${.24 * a})`]]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const w = x1 - x0, h = y1 - y0;
  for (let i = 0; i < 6; i++) { const p = ((i * .173 + seed + t * .07) % 1) * 1.4 - .2, x = x0 + p * w, bw = (i % 3 + 1) * w * .013; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + bw, y0); ctx.lineTo(x + bw - h * .45, y1); ctx.lineTo(x - h * .45, y1); ctx.closePath(); ctx.fillStyle = `rgba(255,255,255,${(.12 + (i % 2) * .1) * a})`; ctx.fill(); }
  ctx.restore();
}
function sunFlare(ctx, x, y, a = 1) { ctx.save(); id(ctx); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg(ctx, x, y, 10, 1300, [[0, `rgba(255,240,190,${.6 * a})`], [.25, `rgba(255,220,150,${.22 * a})`], [1, 'rgba(255,200,120,0)']]); ctx.fillRect(0, 0, W, H); ctx.restore(); }
function speedLines(ctx, cx, cy, a, t, n = 34, col = '255,255,255', r0 = 620) { ctx.save(); id(ctx); const R = rng(9 + Math.floor(t * 15)); for (let i = 0; i < n; i++) { const an = i / n * TAU + R() * .12, r = r0 + R() * 240, w = .006 + R() * .016; ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); ctx.lineTo(cx + Math.cos(an - w) * 1900, cy + Math.sin(an - w) * 1900); ctx.lineTo(cx + Math.cos(an + w) * 1900, cy + Math.sin(an + w) * 1900); ctx.closePath(); ctx.fillStyle = `rgba(${col},${a * (.35 + R() * .5)})`; ctx.fill(); } ctx.restore(); }
function hStreaks(ctx, t, a, dir = -1, y0 = 0, y1 = H, n = 22, sp = 3800) { ctx.save(); id(ctx); const R = rng(77); for (let i = 0; i < n; i++) { const y = lerp(y0, y1, R()), L = 180 + R() * 460, ph = R() * 1800, w = 3 + R() * 7; const x = ((ph + t * sp * (.7 + R() * .6)) % 1900) - 500; const X = dir < 0 ? W - x : x; ctx.fillStyle = lg(ctx, X, 0, X - dir * L, 0, [[0, `rgba(255,255,255,${a})`], [1, 'rgba(255,255,255,0)']]); ctx.beginPath(); ctx.roundRect(Math.min(X, X - dir * L), y, L, w, w / 2); ctx.fill(); } ctx.restore(); }
function swoosh(ctx, pts, w, col) { // tapered trail through points (tail first)
  ctx.save(); ctx.lineCap = 'round'; for (let i = 1; i < pts.length; i++) { const k = i / pts.length; ctx.globalAlpha = k * .75; ctx.beginPath(); ctx.moveTo(...pts[i - 1]); ctx.lineTo(...pts[i]); ctx.lineWidth = w * k; ctx.strokeStyle = col; ctx.stroke(); } ctx.restore();
}
function arrowFat(ctx, x, y, len, th, col, p) { // horizontal; len<0 = left
  const L = len * p, d = Math.sign(len), hd = Math.min(Math.abs(L) * .5, th * 1.35); if (Math.abs(L) < 8) return;
  const A = () => path(ctx, [[x, y - th / 2], [x + L - d * hd, y - th / 2], [x + L - d * hd, y - th * 1.15], [x + L, y], [x + L - d * hd, y + th * 1.15], [x + L - d * hd, y + th / 2], [x, y + th / 2]]);
  ctx.save(); ctx.translate(0, 9); A(); ctx.fillStyle = 'rgba(20,20,50,.25)'; ctx.fill(); ctx.restore();
  A(); fillStroke(ctx, lg(ctx, 0, y - th, 0, y + th, [[0, shadeColor(col, .35)], [.5, col], [1, shadeColor(col, -.15)]]), 9);
}
// ---------- stopwatch HUD ----------
function stopwatch(ctx, x, y, r, sec, t, o = {}) {
  const hot = sec <= 10; const pul = hot ? 1 + .06 * Math.max(0, Math.sin(t * 16)) : 1;
  ctx.save(); id(ctx); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(pul * (o.k || 1), pul * (o.k || 1)); ctx.globalAlpha = o.a == null ? 1 : o.a;
  ellipse(ctx, 0, r * 1.12, r * .8, r * .1); ctx.fillStyle = 'rgba(20,20,50,.18)'; ctx.fill();
  rrect(ctx, -r * .17, -r * 1.38, r * .34, r * .34, r * .07); fillStroke(ctx, '#ffd23a', r * .08); ctx.save(); ctx.rotate(.7); rrect(ctx, -r * .1, -r * 1.27, r * .2, r * .24, r * .05); fillStroke(ctx, '#fff', r * .07); ctx.restore();
  circle(ctx, 0, 0, r); fillStroke(ctx, lg(ctx, -r, -r, r, r, [[0, '#ff7d62'], [1, '#e23a3a']]), r * .09); circle(ctx, 0, 0, r * .78); fillStroke(ctx, '#fffdf5', r * .05);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * .74, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(sec / 60)); ctx.closePath(); ctx.fillStyle = hot ? '#ffb3a6' : '#b9ecff'; ctx.fill();
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i / 12 * TAU); line(ctx, 0, -r * .7, 0, -r * .62, r * .045, '#9aa'); ctx.restore(); }
  text(ctx, o.label || String(Math.ceil(sec - .001)), 0, r * .05, r * .82, hot ? '#e23a3a' : INK, '#fff', r * .12, 'Poppins', 700); ctx.restore();
}
// ---------- street ----------
const GY = 1210;                                     // where feet stand
function facade(c, x, base, w, h, col, k, R) {
  c.fillStyle = lg(c, x, base - h, x + w, base, [[0, shadeColor(col, .18)], [.6, col], [1, shadeColor(col, -.14)]]); c.fillRect(x, base - h, w, h);
  c.fillStyle = 'rgba(40,20,70,.10)'; c.fillRect(x + w * .86, base - h, w * .14, h);
  c.fillStyle = shadeColor(col, -.28); c.fillRect(x - 12, base - h - 6, w + 24, 34); c.fillStyle = shadeColor(col, .4); c.fillRect(x - 18, base - h - 24, w + 36, 24); c.lineWidth = 6; c.strokeStyle = INK; c.strokeRect(x - 18, base - h - 24, w + 36, 24); c.strokeRect(x, base - h, w, h);
  const cols = Math.max(2, Math.round(w / 125)), cw = w / cols, shop = 330;
  for (let r = 0; base - h + 70 + r * 190 < base - shop - 150; r++) for (let i = 0; i < cols; i++) {
    const wx = x + cw * i + cw * .2, wy = base - h + 70 + r * 190, ww = cw * .6, wh = 125;
    c.fillStyle = '#fffaf0'; c.fillRect(wx - 8, wy - 8, ww + 16, wh + 16); c.strokeRect(wx - 8, wy - 8, ww + 16, wh + 16);
    c.fillStyle = lg(c, wx, wy, wx + ww, wy + wh, [[0, '#8fdcff'], [.5, '#4fa9e4'], [.51, '#6cc0f2'], [1, '#2f7fc4']]); c.fillRect(wx, wy, ww, wh);
    if (R() < .45) { c.fillStyle = ['#ffe9b8', '#ffd0d0', '#d6ffe4'][Math.floor(R() * 3)]; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + ww * .42, wy); c.quadraticCurveTo(wx + ww * .3, wy + wh * .5, wx, wy + wh); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(wx + ww * .55, wy); c.lineTo(wx + ww * .75, wy); c.lineTo(wx + ww * .3, wy + wh); c.lineTo(wx + ww * .1, wy + wh); c.fill();
    line(c, wx + ww / 2, wy, wx + ww / 2, wy + wh, 6, '#fffaf0'); c.lineWidth = 6; c.strokeStyle = INK;
    if (R() < .5) { c.fillStyle = '#a8542f'; c.fillRect(wx - 12, wy + wh + 4, ww + 24, 22); c.strokeRect(wx - 12, wy + wh + 4, ww + 24, 22); for (let q = 0; q < 7; q++) { circle(c, wx - 4 + q * (ww + 8) / 6, wy + wh - 2 - (q % 2) * 8, 13); c.fillStyle = ['#ff6b8a', '#54c46a', '#ffd23a', '#54c46a'][q % 4]; c.fill(); } }
  }
  // shop front
  const sy = base - shop; c.fillStyle = shadeColor(k.trim, -.1); c.fillRect(x + 14, sy + 40, w - 28, shop - 40); c.strokeRect(x + 14, sy + 40, w - 28, shop - 40);
  const dw = 110, gx = x + 36, gw = w - 72 - dw - 22; c.fillStyle = lg(c, gx, sy, gx + gw, base, [[0, '#fff3c9'], [1, '#ffcf7a']]); c.fillRect(gx, sy + 100, gw, 160); c.strokeRect(gx, sy + 100, gw, 160);
  for (let i = 0; i < Math.floor(gw / 62); i++) { const px = gx + 34 + i * 62; c.fillStyle = ['#ff6f61', '#3fb8a8', '#7a5cd6', '#ffb12e'][(i + k.s) % 4]; if (k.kind === 'pots') { c.beginPath(); c.roundRect(px - 18, sy + 205, 36, 48, 8); c.fill(); c.stroke(); circle(c, px, sy + 190, 22); c.fillStyle = '#54c46a'; c.fill(); c.stroke(); } else if (k.kind === 'books') { c.fillRect(px - 20, sy + 170 + (i % 3) * 12, 18, 84 - (i % 3) * 12); c.fillStyle = '#fff'; c.fillRect(px + 2, sy + 184, 16, 70); } else { circle(c, px, sy + 232, 22); c.fill(); c.lineWidth = 5; c.stroke(); } c.lineWidth = 6; }
  c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(gx + gw * .6, sy + 100); c.lineTo(gx + gw * .8, sy + 100); c.lineTo(gx + gw * .55, sy + 260); c.lineTo(gx + gw * .35, sy + 260); c.fill();
  const dx = x + w - 36 - dw; c.fillStyle = k.door; c.fillRect(dx, sy + 90, dw, shop - 90); c.strokeRect(dx, sy + 90, dw, shop - 90); c.fillStyle = '#9fe0ff'; c.fillRect(dx + 20, sy + 112, dw - 40, 90); c.strokeRect(dx + 20, sy + 112, dw - 40, 90); circle(c, dx + 20, sy + 238, 8); c.fillStyle = '#ffd23a'; c.fill();
  // striped awning
  const n = Math.round(w / 52), aw = (w + 20) / n; for (let i = 0; i < n; i++) { const ax = x - 10 + i * aw; c.beginPath(); c.moveTo(ax + (n / 2 - i) * 3, sy + 14); c.lineTo(ax + aw + (n / 2 - i - 1) * 3, sy + 14); c.lineTo(ax + aw, sy + 88); c.arc(ax + aw / 2, sy + 88, aw / 2, 0, Math.PI); c.closePath(); c.fillStyle = i % 2 ? '#fffaf0' : k.awn; c.fill(); c.lineWidth = 5; c.stroke(); }
  c.fillStyle = k.trim; c.beginPath(); c.roundRect(x + w * .14, sy - 52, w * .72, 62, 14); c.fill(); c.lineWidth = 6; c.stroke(); text(c, k.name, x + w / 2, sy - 20, 40, '#fff', INK, 0, 'Poppins', 700);
}
const STREETW = 3000;
const streetStrip = () => layer('street', STREETW, 1500, c => {
  const R = rng(4); const B = [[0, 430, 1120, '#ff9b85', { name: 'BAKERY', awn: '#e8453c', trim: '#c23b4e', door: '#2f8f83', s: 0 }], [430, 380, 900, '#ffd36e', { name: 'BOOKS', awn: '#3f6fd8', trim: '#3a55a8', door: '#c2543a', s: 1, kind: 'books' }], [810, 470, 1230, '#8ed8c8', { name: 'FLOWERS', awn: '#ff7fa5', trim: '#2f8577', door: '#8a4fb0', s: 2, kind: 'pots' }], [1280, 400, 980, '#c5a4f0', { name: 'TOYS', awn: '#ffb12e', trim: '#6d48b8', door: '#e8574a', s: 3 }], [1680, 450, 1160, '#ffb27a', { name: 'COFFEE', awn: '#7a4a34', trim: '#8a4a2c', door: '#3a8fb8', s: 1, kind: 'pots' }], [2130, 400, 920, '#9fd0ff', { name: 'MUSIC', awn: '#35b266', trim: '#2a62a8', door: '#ffb12e', s: 0 }], [2530, 470, 1080, '#ffc2cf', { name: 'CAKES', awn: '#e8457c', trim: '#b8336a', door: '#4a7f5a', s: 2 }]];
  B.forEach(b => facade(c, b[0], 1500, b[1], b[2], b[3], b[4], R));
});
const skyline = () => layer('sky', 1800, 900, c => { const R = rng(21); for (let i = 0; i < 16; i++) { const x = i * 116, h = 280 + R() * 520, w = 100 + R() * 60; c.fillStyle = lg(c, 0, 900 - h, 0, 900, [[0, '#9fd3f5'], [1, '#cfeafb']]); c.fillRect(x, 900 - h, w, h); c.fillStyle = 'rgba(255,255,255,.35)'; for (let y = 900 - h + 30; y < 880; y += 44) for (let q = 0; q < 4; q++) c.fillRect(x + 12 + q * w / 4, y, w / 9, 20); } });
function tree(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-8, -130, -14, -230); ctx.lineTo(14, -230); ctx.quadraticCurveTo(8, -130, 18, 0); ctx.closePath(); fillStroke(ctx, lg(ctx, -16, 0, 18, 0, [[0, '#a86a42'], [1, '#75432b']]), 6);
  const sw = Math.sin(t * 1.4 + x) * 5; const B = [[-70, -270, 74], [70, -280, 78], [0, -360, 92], [-30, -300, 80], [40, -330, 76]];
  ctx.beginPath(); B.forEach(([a, b, r]) => { ctx.moveTo(a + sw + r, b); ctx.arc(a + sw, b, r, 0, TAU); }); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = lg(ctx, -100, -430, 90, -210, [[0, '#8be37a'], [.5, '#4fbf5e'], [1, '#2c8f52']]); ctx.fill();
  ctx.fillStyle = 'rgba(235,255,180,.5)'; [[-60, -310, 26], [-10, -405, 34], [50, -340, 22]].forEach(([a, b, r]) => { ellipse(ctx, a + sw, b, r, r * .6, -.4); ctx.fill(); }); ctx.restore();
}
function lampPost(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -9, -520, 18, 520, 6); fillStroke(ctx, '#3f4f78', 6); rrect(ctx, -26, -36, 52, 36, 8); fillStroke(ctx, '#3f4f78', 6); path(ctx, [[-36, -600], [36, -600], [24, -520], [-24, -520]]); fillStroke(ctx, '#fff2b8', 6); path(ctx, [[-46, -598], [46, -598], [0, -640]]); fillStroke(ctx, '#3f4f78', 6); ctx.restore(); }
// scroll: world px the street has moved left. gloss 0..1. blur: horizontal smear in px
function street(ctx, t, cam, o = {}) {
  const sc = o.scroll || 0, g = o.gloss || 0, bl = o.blur || 0;
  applyCam(ctx, cam, .08); drawSky(ctx, '#2f9df0', '#d8f3ff', -300, 1100); applyCam(ctx, cam, .1); drawSun(ctx, 860, 180, 76, t, 1);
  applyCam(ctx, cam, .16); drawCloud(ctx, 160 + t * 7, 330, 130, 1); drawCloud(ctx, 900 + t * 5, 520, 96, 2); drawCloud(ctx, 430 + t * 6, 130, 84, 3);
  const strip = (img, y, off, depth, flip, al) => { applyCam(ctx, cam, depth); const w = img.width; let x = -(((off % w) + w) % w) - 700; const n = bl > 4 ? 7 : 1; ctx.save(); if (flip) { ctx.translate(0, 2 * flip); ctx.scale(1, -1); } for (let k = 0; k < n; k++) { ctx.globalAlpha = al / (k + 1); const dx = n > 1 ? (k / (n - 1) - .5) * bl * depth : 0; for (let q = x; q < 2400; q += w) ctx.drawImage(img, q + dx, y); } ctx.restore(); };
  strip(skyline(), 330, sc * .25 + 200, .35, 0, .9);
  const bx = (o.bx || 0) + sc; strip(streetStrip(), 1160 - 1500, bx, .85, 0, 1);
  applyCam(ctx, cam, .85); ctx.fillStyle = lg(ctx, 0, 0, 0, 1160, [[0, 'rgba(214,240,255,.34)'], [1, 'rgba(255,244,226,.2)']]); ctx.fillRect(-1200, -500, 3600, 1662);
  applyCam(ctx, cam, 1);
  if (o.trees !== false) for (const q of [-260, 640, 1500, 2400, 3300]) { const X = (((q - sc) % 3600) + 3600) % 3600 - 700; if (X < 2000) { if ((q / 20 | 0) % 2) lampPost(ctx, X, 1168, .95); else tree(ctx, X, 1168, 1.15, t); } }
  // pavement
  ctx.fillStyle = lg(ctx, 0, 1150, 0, 1262, [[0, '#f3dcc0'], [1, '#ffeeda']]); ctx.fillRect(-1200, 1150, 3500, 112); line(ctx, -1200, 1150, 2300, 1150, 6);
  for (let i = -10; i < 20; i++) { const X = i * 180 - (((sc % 180) + 180) % 180); line(ctx, X, 1152, X - 34 + (X - 540) * .05, 1260, 4, 'rgba(150,100,80,.4)'); }
  ctx.fillStyle = '#d9c3b4'; ctx.fillRect(-1200, 1262, 3500, 34); line(ctx, -1200, 1262, 2300, 1262, 5); line(ctx, -1200, 1296, 2300, 1296, 6);
  ctx.fillStyle = lg(ctx, 0, 1296, 0, 2100, [[0, '#6f7fb0'], [1, '#4a5587']]); ctx.fillRect(-1200, 1296, 3500, 1100);
  for (let i = -8; i < 14; i++) { const X = i * 330 - (((sc % 330) + 330) % 330); path(ctx, [[X, 1590], [X + 190, 1590], [X + 178, 1622], [X - 14, 1622]]); ctx.fillStyle = '#ffe07a'; ctx.fill(); }
  if (g > 0) {
    ctx.save(); applyCam(ctx, cam, 1); const ex = o.edge == null ? 4000 : o.edge, ox = o.edgeX || 540; ctx.beginPath(); ctx.rect(ox - ex, 1150, ex * 2, 1300); ctx.clip();
    strip(streetStrip(), 1160 - 1500, bx, .85, 1163, .34 * g); applyCam(ctx, cam, 1); ctx.fillStyle = lg(ctx, 0, 1150, 0, 1950, [[0, 'rgba(190,240,255,.05)'], [1, `rgba(150,220,255,${.34 * g})`]]); ctx.fillRect(-1200, 1150, 3500, 1200);
    glossSheen(ctx, -500, 1150, 1600, 2100, t, g); ctx.restore(); applyCam(ctx, cam, 1);
    if (o.edge != null && o.edge < 1500) for (const s of [-1, 1]) { const X = ox + s * o.edge; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lg(ctx, X - 90, 0, X + 90, 0, [[0, 'rgba(120,230,255,0)'], [.5, 'rgba(255,255,255,.95)'], [1, 'rgba(120,230,255,0)']]); ctx.fillRect(X - 90, 1120, 180, 1100); ctx.restore(); }
  }
  applyCam(ctx, cam, 1);
}
function shadow(ctx, x, y, w, a = .28) { ctx.save(); ctx.translate(x, y); ctx.scale(1, .16); ctx.fillStyle = rg(ctx, 0, 0, w * .1, w, [[0, `rgba(30,20,60,${a})`], [.6, `rgba(30,20,60,${a * .6})`], [1, 'rgba(30,20,60,0)']]); ctx.fillRect(-w, -w, w * 2, w * 2); ctx.restore(); }
function coffee(ctx, x, y, s, r, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); path(ctx, [[-34, -50], [34, -50], [25, 55], [-25, 55]]); fillStroke(ctx, '#fff8ea', 7); path(ctx, [[-31, -16], [31, -16], [27, 26], [-27, 26]]); fillStroke(ctx, '#c97a48', 5); rrect(ctx, -40, -66, 80, 20, 8); fillStroke(ctx, '#5b3a2c', 6); ctx.restore(); }
function drops(ctx, x, y, t, n, col, seed, v = 620, up = 900) { const R = rng(seed); for (let i = 0; i < n; i++) { const a = (R() - .5) * 2, q = .5 + R() * .7, r = 9 + R() * 17; const px = x + a * v * t, py = y - up * q * t + 900 * t * t; ellipse(ctx, px, py, r, r * 1.25, a); fillStroke(ctx, col, 5); } }
function dustPuffs(ctx, x, y, p, s = 1, seed = 3, col = '#fff4e2') { for (let i = 0; i < 5; i++) { const a = Math.PI * (1.08 + i * .21), d = (60 + p * 190) * s * (i % 2 ? 1 : .75); const r = (30 + 46 * Math.sin(Math.min(1, p * 2.2) * Math.PI / 2)) * s * (1 - p * p); if (r > 2) puff(ctx, x + Math.cos(a) * d * 1.3, y + Math.sin(a) * d * .45, r, 0, col, seed + i, 1); } }
