window.PUNCH = ['friction', 'vanished', 'shoots', 'never', 'keeps', 'untie', 'nails', 'giant', 'stuck', 'nothing', 'shoe', 'throw', 'glide', 'rockets', 'only', 'one'];
const at = (l, i) => WORDS.filter(w => w.line === l)[i].s;      // start time of word i in script line l
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const SHOTS = [];
const ZERO = at(8, 3) + .1;                                     // the minute ends on "down"
const clock = t => t < at(0, 5) ? 60 : 60 * (1 - inv(at(0, 5), ZERO, t));
const hud = (ctx, t) => stopwatch(ctx, 152, 318, 74, clock(t), t);
const cutA = at(1, 0) - .06, cutA2 = at(1, 7) - .04, cutC = at(2, 0) - .08, cutD = at(3, 0) - .08, cutD2 = at(3, 3) - .1, cutE = at(4, 0) - .1, cutF = at(5, 0) - .12, cutF2 = at(5, 6) - .05, cutF3 = at(5, 9) - .05, cutG = at(6, 0) - .3, cutG2 = at(6, 5) - .06, cutH = at(6, 11) + .3, cutR = at(7, 10) - .12, cutI = at(8, 0) - .12;

// ---- A: mid-slip hook ----
SHOTS.push({ start: 0, end: cutA, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 5), slow = lt * .55, k = easeOut(clamp(lt / 2.1));
  const cam = { x: 560 + hh[0], y: 905 + hh[1] - k * 10, z: 1.16 - .1 * k, r: -.05 + .035 * k };
  const van = at(0, 3), edge = kf(lt, [[van - .1, 0], [van + .55, 1700]], easeOut);
  ctx.save(); ctx.filter = 'blur(2.5px)'; street(ctx, t, cam, { gloss: lt > van - .1 ? 1 : 0, edge, edgeX: 560, bx: 150 }); ctx.restore(); applyCam(ctx, cam, 0); ctx.fillStyle = lg(ctx, 0, 0, 0, 760, [[0, 'rgba(30,60,150,.5)'], [.6, 'rgba(40,80,170,.36)'], [1, 'rgba(40,80,170,0)']]); ctx.fillRect(-50, -50, 1200, 830);
  speedLines(ctx, 540, 1000, .4, t, 30, '255,255,255', 760);
  applyCam(ctx, cam, 1); const lift = Math.sin(slow * 1.1 + .5) * 60;
  const me = c => guy(c, { x: 560, y: 1262 - lift, s: 850, rot: -1.0 - slow * .16, pivot: [0, -.42], lean: -.12, neck: .42, hip: [0, -.37], f: { R: [.31, -.33 - .02 * Math.sin(t * 9), -.75], L: [.2, -.14 + .02 * Math.sin(t * 8), -.35] }, h: { R: [.2, -.14 + .03 * Math.sin(t * 13)], L: [-.2, -.13 + .03 * Math.cos(t * 12)] }, elbow: { R: -1, L: 1 }, spread: 1, face: { wide: 1, mouth: 'yell', brow: { up: 1.3, ang: -.25 }, look: [-.1, -.1 + .2 * Math.sin(t * 3)], pupil: .36 } });
  shadow(ctx, 560, 1226, 330, .3); if (lt > van) reflect(ctx, cam, 1222, .3 * clamp((lt - van) * 2), me); applyCam(ctx, cam, 1);
  me(ctx);
  coffee(ctx, 900 + slow * 40, 640 - slow * 60, 1.4, .7 + slow * 1.1, t); applyCam(ctx, cam, 1); drops(ctx, 880, 640, .22 + slow * .2, 8, '#8a5232', 12, 300, 380);
  applyCam(ctx, cam, 0); drawHookTitle(ctx, ['WHAT IF FRICTION', 'VANISHED FOR', '1 MINUTE?'], Math.max(lt, .22), { accentIndex: 2, holdUntil: 1.75, fadeDur: .25, y: 296, size: 104, lineH: 112, maxW: 900 });
  if (lt > 1.62) { const p = backOut(clamp((lt - 1.62) / .3)); stopwatch(ctx, 152, 318, 74, clock(t), t, { k: Math.max(.01, p), a: clamp((lt - 1.75) / .15) }); }
} });

// ---- B1: the step, shoe close-up ----
SHOTS.push({ start: cutA, end: cutA2, tr: 'cut', draw(ctx, lt, t) {
  const plant = at(1, 2) - cutA + .12, go = at(1, 5) - cutA - .02, q = Math.max(0, lt - go);
  const imp = Math.max(0, 1 - Math.abs(lt - plant) * 6), hh = handheld(t, 4), sh = shake(t, 26 * Math.max(0, 1 - q * 2.2) * (q > 0 ? 1 : 0), 3);
  const cam = { x: 540 + hh[0] + sh[0], y: 960 + hh[1] + sh[1] - imp * 8, z: 1.02 + lt * .03 + (q > 0 ? .05 : 0), r: q > 0 ? -.03 : 0 };
  ctx.save(); ctx.filter = 'blur(7px)'; street(ctx, t, { x: 540 + lt * 18, y: 900, z: 1.7, r: 0 }, { gloss: 1, bx: 700, trees: false }); ctx.restore();
  applyCam(ctx, cam, 1); const fy = 1190;
  ctx.fillStyle = lg(ctx, 0, 1085, 0, 1950, [[0, '#ffe9d2'], [.4, '#f7d3bd'], [1, '#d9a9b8']]); ctx.fillRect(-300, 1085, 1700, 1100); line(ctx, -300, 1085, 1400, 1085, 8);
  for (const X of [-60, 420, 900]) line(ctx, X + 100, 1088, X - 160, 1950, 7, 'rgba(150,90,90,.35)'); glossSheen(ctx, -200, 1089, 1300, 1950, t * 1.6, 1.15, .3);
  const y0 = kf(lt, [[0, 610], [plant, fy]], easeIn), x = 380 + 2500 * q * q + 420 * q, ang = kf(lt, [[0, -.5], [plant, 0]], ease) - Math.min(.6, q * 1.9), y = y0 - q * 420;
  const leg = c => { c.lineCap = 'round'; const hx = 300 + q * 900, hy = 250; for (const [w, col] of [[248, INK], [214, RED.pants], [40, 'rgba(255,255,255,.16)']]) { c.beginPath(); c.moveTo(hx + (w < 50 ? -60 : 0), hy - 900); c.quadraticCurveTo(hx - 30 + (w < 50 ? -55 : 0), hy + 120, x - 30 + (w < 50 ? -45 : 0), y - 390); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
    c.save(); c.translate(x - 40, y - 320); c.rotate(ang); c.beginPath(); c.roundRect(-92, -92, 184, 150, 20); fillStroke(c, '#fff', 15); line(c, -86, -40, 86, -40, 16, '#ff8fb0'); c.restore();
    c.save(); c.translate(x, y); c.scale(1 + imp * .05, 1 - imp * .07); sneaker(c, 0, 0, ang, 690, RED.shoe, { detail: 1 }); c.restore(); };
  reflect(ctx, cam, fy + 6, .4, leg); applyCam(ctx, cam, 1); shadow(ctx, x + 110, fy + 8, 420, .4 * clamp(1 - (fy - y) / 420));
  if (q > 0) { for (let i = 5; i > 0; i--) { ctx.save(); ctx.globalAlpha = .13 * (6 - i) / 2; const b = q - i * .02; if (b > 0) sneaker(ctx, 380 + 2500 * b * b + 420 * b, y0 - b * 420, -Math.min(.6, b * 1.9), 690, RED.shoe); ctx.restore(); } }
  leg(ctx);
  if (lt > plant && lt < plant + .4) { const p = (lt - plant) / .4; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line(ctx, 460 + s * (330 + p * 70), fy - 20 - i * 46, 460 + s * (380 + p * 130 + i * 10), fy - 40 - i * 78, 12 * (1 - p), '#fff'); }
  if (q > 0) { hStreaks(ctx, t, .8, 1, 620, 1230, 26, 5200); applyCam(ctx, cam, 1); if (q < .3) for (let i = 0; i < 9; i++) { const a = Math.PI * (.86 + i * .075), r = 120 + q * 900; line(ctx, 330 + Math.cos(a) * r, 1150 + Math.sin(a) * r, 330 + Math.cos(a) * (r + 130), 1150 + Math.sin(a) * (r + 130), 26 * (1 - q / .3), '#fff'); } }
  hud(ctx, t);
} });

// ---- B2: sprinting on the spot ----
SHOTS.push({ start: cutA2, end: cutC, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4), cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.24 + lt * .05, r: 0 };
  street(ctx, t, cam, { gloss: 1, bx: 1180 });
  const p = lt * 27, bob = Math.abs(Math.sin(p)) * 10, x = 500 + Math.sin(lt * 5) * 9;
  const me = c => { for (const [d, a] of [[-.9, .16], [-.5, .26]]) { c.save(); c.globalAlpha *= a; const F = runF(p + d, .19, .24); for (const k of ['L', 'R']) { const f = F[k], h = [0, -.33 * 780], an = [f[0] * 780, (f[1] - .055) * 780]; const [kn, e] = joint(h, an, .165 * 780, .165 * 780, -1); c.save(); c.translate(x, GY - bob); limb(c, h, kn, e, 48, RED.pants, 10); sneaker(c, e[0], e[1] + 43, f[2], 129, RED.shoe); c.restore(); } c.restore(); }
    guy(c, { x, y: GY - bob, s: 780, lean: .34 + Math.sin(p * .5) * .03, neck: -.1, f: runF(p, .19, .24), h: runH(p, .19), elbow: { R: 1, L: 1 }, face: { wide: 1, mouth: 'grit', look: [.6, .5], brow: { ang: .28, up: -.2 } } }); };
  shadow(ctx, x, GY + 6, 230, .3); reflect(ctx, cam, GY + 4, .34, me); applyCam(ctx, cam, 1); me(ctx);
  ctx.save(); ctx.globalAlpha = .55; for (let i = 0; i < 4; i++) { const a = p * .8 + i * TAU / 4; ctx.beginPath(); ctx.ellipse(x, GY - 90, 178, 96, 0, a, a + .85); ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore();
  for (let i = 0; i < 4; i++) { const q = (lt * 1.9 + i * .25) % 1; sweat(ctx, x - 90 - q * 190, 560 - Math.sin(q * 3) * 90 + i * 24, 22 * (1 - q * .4), 1 - q); }
  // a snail calmly slides past him
  const sx = lerp(1000, 420, lt / 1.6); const sn = c => { c.save(); c.translate(sx + 150, GY + 40); c.scale(-1.25, 1.25); c.beginPath(); c.moveTo(-80, 0); c.quadraticCurveTo(-30, -30, 40, -26); c.quadraticCurveTo(62, -70, 88, -66); c.quadraticCurveTo(112, -56, 92, -14); c.quadraticCurveTo(84, 0, 60, 0); c.closePath(); fillStroke(c, '#ffcf8f', 7); circle(c, -8, -52, 46); fillStroke(c, '#c86bd6', 7); c.beginPath(); for (let a = 0; a < 11; a += .3) { const r = a * 3.4; c.lineTo(-8 + Math.cos(a) * r, -52 + Math.sin(a) * r); } c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); for (const d of [0, 20]) { line(c, 84 + d * .5, -62, 88 + d, -98, 6); circle(c, 88 + d, -102, 11); fillStroke(c, '#fff', 5); circle(c, 90 + d, -100, 4); c.fillStyle = INK; c.fill(); } c.beginPath(); c.arc(88, -40, 13, .4, 2.2); c.lineWidth = 5; c.stroke(); c.restore(); };
  reflect(ctx, cam, GY + 44, .3, sn); applyCam(ctx, cam, 1); sn(ctx); hud(ctx, t);
} });

// ---- C: brakes ----
function wheel(ctx, x, y, r, a) { circle(ctx, x, y, r); fillStroke(ctx, '#3a3348', 11); circle(ctx, x, y, r * .66); fillStroke(ctx, '#e9eef8', 7); for (let i = 0; i < 5; i++) { const q = a + i * TAU / 5; line(ctx, x + Math.cos(q) * r * .14, y + Math.sin(q) * r * .14, x + Math.cos(q) * r * .56, y + Math.sin(q) * r * .56, 17, '#8d9bc2'); } circle(ctx, x, y, r * .17); fillStroke(ctx, '#ffd23a', 6); }
function cutCar(ctx, x, y, t, o = {}) {   // side cutaway, faces right; y = road
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.r || 0); const press = o.press || 0;
  const body = () => { ctx.beginPath(); ctx.moveTo(-470, -120); ctx.bezierCurveTo(-490, -250, -470, -330, -400, -345); ctx.bezierCurveTo(-350, -560, -250, -640, -60, -645); ctx.bezierCurveTo(130, -645, 220, -520, 285, -375); ctx.bezierCurveTo(400, -360, 490, -325, 495, -230); ctx.lineTo(500, -120); ctx.quadraticCurveTo(495, -80, 450, -80); ctx.lineTo(-430, -80); ctx.quadraticCurveTo(-468, -84, -470, -120); ctx.closePath(); };
  body(); ctx.fillStyle = lg(ctx, 0, -650, 0, -80, [[0, '#ffe27a'], [.45, '#ffb92e'], [1, '#f08a24']]); ctx.fill();
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-120, -628, 190, 16, -.05, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-480, -326, 1000, 14); ctx.fillStyle = 'rgba(120,40,10,.22)'; ctx.fillRect(-480, -150, 1000, 80); ctx.restore();
  body(); ctx.lineWidth = 13; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // cutaway cabin
  const cab = () => { ctx.beginPath(); ctx.moveTo(-335, -335); ctx.bezierCurveTo(-300, -520, -215, -592, -60, -595); ctx.bezierCurveTo(95, -595, 170, -500, 228, -372); ctx.lineTo(305, -330); ctx.lineTo(318, -140); ctx.quadraticCurveTo(316, -122, 296, -122); ctx.lineTo(-300, -122); ctx.quadraticCurveTo(-330, -122, -335, -160); ctx.closePath(); };
  cab(); ctx.fillStyle = lg(ctx, 0, -595, 0, -122, [[0, '#bfeeff'], [.5, '#8fd2f7'], [.52, '#6a5a86'], [1, '#43385f']]); ctx.fill();
  ctx.save(); cab(); ctx.clip();
  // seat
  ctx.save(); ctx.translate(-150, -150); ctx.rotate(-.16); rrect(ctx, -78, -262, 84, 270, 38); fillStroke(ctx, '#e8574a', 9); rrect(ctx, -68, -330, 64, 74, 24); fillStroke(ctx, '#e8574a', 9); ctx.restore(); rrect(ctx, -190, -196, 214, 62, 28); fillStroke(ctx, '#c9433c', 9);
  // dash + wheel + pedal
  path(ctx, [[190, -400], [330, -400], [330, -120], [262, -120], [236, -240], [180, -330]]); fillStroke(ctx, '#57497c', 9);
  const pa = -.62 - press * .5; ctx.save(); ctx.translate(252, -335); ctx.rotate(pa); line(ctx, 0, 0, -108, 6, 15, INK); line(ctx, 0, 0, -108, 6, 7, '#aab4d6'); ctx.save(); ctx.translate(-112, 6); rrect(ctx, -14, -44, 25, 88, 8); fillStroke(ctx, '#3fc6ff', 7); for (let i = -2; i <= 2; i++) line(ctx, -9, i * 13, 5, i * 13, 4, '#fff'); ctx.restore(); ctx.restore();
  const px = 252 - 118 * Math.cos(pa), py = -335 - 118 * Math.sin(pa);
  // driver
  const S = 560, hipx = -78, hipy = -190, lean = -.18 - press * .1 + Math.sin(t * 30) * .012 * press;
  guy(ctx, { x: hipx, y: hipy + .35 * S, s: S, c: GREEN, lean, neck: .1 + press * .1, f: { R: [(px - hipx - 26) / S, (py - hipy + 26) / S - .35, -1.0 + press * .3], L: [.44, -.12, -.5] }, h: { R: [.262, .02], L: [.262, -.03] }, elbow: { R: 1, L: 1 }, face: o.face });
  ctx.save(); ctx.translate(74, -372); ctx.rotate(-.42); ellipse(ctx, 0, 0, 17, 76); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 11; ctx.strokeStyle = '#8d7bbd'; ctx.stroke(); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.moveTo(20, -600); ctx.lineTo(90, -600); ctx.lineTo(-60, -340); ctx.lineTo(-130, -340); ctx.fill(); ctx.restore();
  cab(); ctx.lineWidth = 22; ctx.strokeStyle = '#fff'; ctx.stroke(); cab(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ellipse(ctx, 462, -262, 25, 38, .1); fillStroke(ctx, '#fff7c9', 8); rrect(ctx, -478, -280, 26, 70, 9); fillStroke(ctx, press > .3 ? '#ff3030' : '#c23b3b', 8);
  if (press > .3) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(ctx, -470, -245, 5, 190, [[0, 'rgba(255,60,40,.8)'], [1, 'rgba(255,40,40,0)']]); ctx.fillRect(-680, -440, 400, 400); ctx.restore(); }
  rrect(ctx, 432, -138, 84, 34, 14); fillStroke(ctx, '#e9eef8', 8); rrect(ctx, -500, -138, 84, 34, 14); fillStroke(ctx, '#e9eef8', 8);
  wheel(ctx, -290, -84, 92, o.spin || 0); wheel(ctx, 325, -84, 92, o.spin || 0); ctx.restore();
}
SHOTS.push({ start: cutC, end: cutD, tr: 'whip', draw(ctx, lt, t) {
  const st = at(2, 2) - cutC - .08, pr = clamp((lt - st) / .1), k = ease(inv(at(2, 3) - cutC - .28, at(2, 3) - cutC + .2, lt)), hit = Math.max(0, 1 - Math.abs(lt - st - .1) * 5);
  const sh = shake(t, 4 + hit * 16, 3), z = lerp(2.2, 1.0, k), px = 540 + lt * 14;
  const cam = { x: lerp(px + 4, 540, k) + sh[0], y: lerp(905, 940, k) + sh[1], z, r: lerp(.05, -.012, k) }, off = 1000 + lt * 2100;
  street(ctx, t, { x: 540 + sh[0], y: lerp(1000, 960, k), z: lerp(1.5, 1.05, k), r: cam.r * .5 }, { gloss: 1, scroll: off, blur: 150, trees: false });
  applyCam(ctx, cam, 1); const cy = 1215 + Math.sin(t * 26) * 2.5, ride = kf(lt, [[at(2, 5) - cutC, 0], [cutD - cutC, 90]], easeIn);
  const car = c => cutCar(c, px + ride, cy, t, { press: pr, spin: t * 24, r: -.012 * pr, face: pr < .5 ? { mouth: 'smirk', look: [.5, 0] } : { wide: 1, mouth: k > .4 ? 'yell' : 'grit', open: .85 + .15 * Math.sin(t * 24), look: [.55, k > .4 ? 0 : .6], brow: { up: 1, ang: -.25 } } });
  shadow(ctx, px + ride, 1222, 620, .5); reflect(ctx, cam, 1220, .32, car); applyCam(ctx, cam, 1); car(ctx);
  hStreaks(ctx, t, .55 * k + .15, -1, 260, 1240, 20, 5200);
  if (hit > 0 && lt > st) { applyCam(ctx, cam, 1); for (let i = 0; i < 6; i++) { const a = -2.6 + i * .42; line(ctx, px + 205 + Math.cos(a) * 74, 985 + Math.sin(a) * 74, px + 205 + Math.cos(a) * 112, 985 + Math.sin(a) * 112, 7 * hit, '#fff'); } }
  hud(ctx, t);
} });

// ---- D1: laces ----
SHOTS.push({ start: cutD, end: cutD2, tr: 'cut', draw(ctx, lt, t) {
  const u0 = at(3, 1) - cutD - .15, p = ease(inv(u0, u0 + 1.25, lt)), hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.03 + lt * .035, r: -.05 + lt * .012 };
  applyCam(ctx, cam, 1); ctx.fillStyle = lg(ctx, 0, 0, 1080, 1920, [[0, '#7fd8d0'], [.55, '#4fb6c9'], [1, '#3f86c4']]); ctx.fillRect(-300, -300, 1700, 2600);
  for (let i = -2; i < 9; i++) for (let j = -2; j < 14; j++) { ctx.save(); ctx.translate(i * 190 + (j % 2) * 95, j * 165); ctx.rotate(Math.PI / 4); rrect(ctx, -58, -58, 116, 116, 14); ctx.fillStyle = (i + j) % 3 ? 'rgba(255,255,255,.10)' : 'rgba(255,236,150,.20)'; ctx.fill(); ctx.restore(); } glossSheen(ctx, -200, -200, 1300, 2150, t * 1.3, .9, .2);
  // top view of the shoe, toe down
  ctx.save(); ctx.translate(576, 800); ctx.scale(1.04, 1.06);
  ctx.save(); ctx.translate(46, 54); ctx.filter = 'blur(22px)'; ctx.beginPath(); ctx.ellipse(0, 40, 300, 660, 0, 0, TAU); ctx.fillStyle = 'rgba(20,30,80,.4)'; ctx.fill(); ctx.restore();
  const out = (g = 0) => { ctx.beginPath(); ctx.moveTo(-215 - g, -480); ctx.bezierCurveTo(-225 - g, -700 - g, 225 + g, -700 - g, 215 + g, -480); ctx.bezierCurveTo(205 + g, -260, 262 + g, -40, 282 + g, 190); ctx.bezierCurveTo(300 + g, 470, 190, 690 + g, 0, 690 + g); ctx.bezierCurveTo(-190, 690 + g, -300 - g, 470, -282 - g, 190); ctx.bezierCurveTo(-262 - g, -40, -205 - g, -260, -215 - g, -480); ctx.closePath(); };
  out(26); fillStroke(ctx, '#fff', 14); out(0); ctx.fillStyle = rg(ctx, -120, 120, 60, 760, [[0, '#ffe08a'], [.5, '#ffc93c'], [1, '#ee9a24']]); ctx.fill(); ctx.save(); out(0); ctx.clip();
  ctx.beginPath(); ctx.ellipse(0, 640, 330, 270, 0, 0, TAU); ctx.fillStyle = '#fff8ea'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(60,30,20,.55)'; ctx.stroke(); ctx.setLineDash([16, 12]); ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 640, 306, 246, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); out(0); ctx.lineWidth = 13; ctx.strokeStyle = INK; ctx.stroke();
  // sock, opening, tongue
  ctx.beginPath(); ctx.ellipse(0, -470, 172, 178, 0, 0, TAU); fillStroke(ctx, '#7a4a1f', 12); ctx.beginPath(); ctx.ellipse(0, -480, 140, 146, 0, 0, TAU); fillStroke(ctx, RED.pants, 10); ctx.beginPath(); ctx.ellipse(-30, -520, 60, 40, -.3, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill();
  path(ctx, [[-112, -350], [112, -350], [92, 330], [0, 372], [-92, 330]]); fillStroke(ctx, lg(ctx, -100, 0, 100, 0, [[0, '#ff8a76'], [1, '#e2504a']]), 11);
  const spread = p * 26; for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * spread, 0); path(ctx, [[s * 210, -330], [s * 86, -330], [s * 74, 330], [s * 190, 380]]); fillStroke(ctx, '#ffb52e', 10); for (let i = 0; i < 6; i++) { circle(ctx, s * (122 - i * 2), -272 + i * 112, 21); fillStroke(ctx, '#fff', 8); circle(ctx, s * (122 - i * 2), -272 + i * 112, 9); ctx.fillStyle = INK; ctx.fill(); } ctx.restore(); }
  const lace = (P, w = 25) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; P(); ctx.lineWidth = w + 14; ctx.strokeStyle = INK; ctx.stroke(); P(); ctx.lineWidth = w; ctx.strokeStyle = '#fff'; ctx.stroke(); P(); ctx.setLineDash([5, 17]); ctx.lineWidth = w * .45; ctx.strokeStyle = 'rgba(90,120,210,.55)'; ctx.stroke(); ctx.setLineDash([]); };
  for (let i = 4; i >= 0; i--) { const q = clamp((p - .42 - i * .09) / .2), y1 = -272 + i * 112, y2 = y1 + 112; if (q >= 1) continue; for (const s of [-1, 1]) lace(() => { ctx.beginPath(); ctx.moveTo(-s * (120 + spread), y2); ctx.quadraticCurveTo(Math.sin(t * 14 + i) * 26 * q, (y1 + y2) / 2 + q * 60, lerp(s * (120 + spread), -s * 60, q), lerp(y1, y2 + 20, q)); }); }
  // the bow: loops shrink while the free ends snake outwards
  const L = 1 - clamp(p / .5), ky = -300, sl = clamp(p / .7);
  for (const s of [-1, 1]) { const wv = Math.sin(t * 12 + s) * 34 * sl; lace(() => { ctx.beginPath(); ctx.moveTo(0, ky); ctx.bezierCurveTo(s * 90, ky + 60 + 60 * sl, s * (150 + 160 * sl), ky + 60 + wv, s * (150 + 330 * sl), ky + 235 + 250 * sl - wv); }); if (L > .02) { const R = 232 * L; lace(() => { ctx.beginPath(); ctx.moveTo(0, ky); ctx.bezierCurveTo(s * R * .7, ky - 210 * L, s * R * 1.45, ky - 150 * L, s * R * 1.12, ky + 10); ctx.bezierCurveTo(s * R * .95, ky + 90 * L, s * R * .4, ky + 50 * L, 0, ky); }); } const ex = s * (150 + 330 * sl), ey = ky + 235 + 250 * sl - wv; ctx.save(); ctx.translate(ex, ey); ctx.rotate(-s * .6); rrect(ctx, -15, -6, 30, 62, 9); fillStroke(ctx, '#58c4ff', 8); ctx.restore(); }
  if (L > .05) { ctx.save(); ctx.translate(0, ky); ctx.rotate(p * 2); rrect(ctx, -40 * (.5 + L / 2), -32, 80 * (.5 + L / 2), 64, 24); fillStroke(ctx, '#fff', 11); ctx.restore(); }
  ctx.restore(); hud(ctx, t);
} });

// ---- D2: nails ----
SHOTS.push({ start: cutD2, end: cutE, tr: 'whip', draw(ctx, lt, t) {
  const n0 = .12, out = ease(inv(n0, at(3, 5) - cutD2, lt)), fall = Math.max(0, lt - (at(3, 5) - cutD2) - .12), hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 930 + hh[1] + Math.min(120, fall * 160), z: 1.08 + out * .06, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = lg(ctx, 0, 0, 1080, 1500, [[0, '#ff9fb2'], [1, '#ff7f8f']]); ctx.fillRect(-300, -400, 1700, 2600);
  for (let i = -3; i < 13; i++) { ctx.fillStyle = 'rgba(255,255,255,.13)'; ctx.fillRect(i * 130, -400, 62, 2600); for (let j = -3; j < 16; j++) { const X = i * 130 + 96, Y = j * 130 + (i % 2) * 65; circle(ctx, X, Y, 11); ctx.fillStyle = '#ffe3a0'; ctx.fill(); } }
  ctx.fillStyle = '#fff6ea'; ctx.fillRect(-300, 1500, 1700, 60); line(ctx, -300, 1500, 1400, 1500, 8); ctx.fillStyle = lg(ctx, 0, 1560, 0, 2100, [[0, '#c98a5a'], [1, '#8f5a3c']]); ctx.fillRect(-300, 1560, 1700, 800); line(ctx, -300, 1560, 1400, 1560, 8); glossSheen(ctx, -300, 1563, 1400, 2200, t, .8);
  ctx.fillStyle = 'rgba(255,240,200,.28)'; path(ctx, [[-100, 100], [380, -200], [820, -200], [100, 1500], [-300, 1500]]); ctx.fill();
  const nail = (x, y, o, f, s = 1) => { ctx.save(); ctx.translate(x + o * 34 * s, y + f * f * 2300 + o * 10); ctx.rotate(.18 + o * .35 + f * 7); ctx.scale(s, s); path(ctx, [[-20 - 74 * o, -7], [16, -7], [16, 7], [-20 - 74 * o, 7], [-42 - 74 * o, 0]]); fillStroke(ctx, '#c4cde6', 6); rrect(ctx, 12, -24, 17, 48, 6); fillStroke(ctx, '#e9eef8', 6); ctx.restore(); };
  const frame = (x, y, w, h, o, f, col, inner, rs) => { circle(ctx, x, y - h / 2 - 80, 7); ctx.fillStyle = '#5b2a38'; ctx.fill(); ctx.save(); ctx.globalAlpha = .16; rrect(ctx, x - w / 2, y - h / 2, w, h, 12); ctx.fillStyle = '#7a1f3a'; ctx.fill(); ctx.restore();
    const Y = y + f * f * 2300 + o * 8, r = Math.sin(t * 9) * .02 * o + rs * f * 2.4; ctx.save(); ctx.translate(x, Y); ctx.rotate(r); if (f < .02) { for (const s of [-1, 1]) line(ctx, s * w * .36, -h / 2, o * 30, -h / 2 - 78 + o * 12, 7, '#7a4a3a'); }
    ctx.save(); ctx.translate(20, 26); rrect(ctx, -w / 2, -h / 2, w, h, 16); ctx.fillStyle = 'rgba(90,10,50,.28)'; ctx.fill(); ctx.restore(); rrect(ctx, -w / 2, -h / 2, w, h, 16); fillStroke(ctx, lg(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#fff0b0'], [.4, col], [1, shadeColor(col, -.3)]]), 12); const m = 44; ctx.beginPath(); ctx.rect(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m); ctx.fillStyle = '#9be0ff'; ctx.fill(); ctx.save(); ctx.clip(); inner(w, h, f); ctx.fillStyle = 'rgba(255,255,255,.25)'; path(ctx, [[-w * .1, -h / 2], [w * .15, -h / 2], [-w * .25, h / 2], [-w * .5, h / 2]]); ctx.fill(); ctx.restore(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.strokeRect(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m); ctx.restore(); nail(x, y - h / 2 - 80, o, f, 1.35); };
  frame(196, 610, 250, 300, clamp(out * 1.1 - .1), Math.max(0, fall - .32), '#5aa9ff', (w, h) => { ctx.fillStyle = '#ffd98a'; ctx.fillRect(-200, -200, 400, 400); drawCloud(ctx, 0, -20, 50, 3); ctx.fillStyle = '#54c46a'; ctx.beginPath(); ctx.ellipse(0, 130, 170, 80, 0, 0, TAU); ctx.fill(); }, -1);
  frame(900, 560, 230, 280, clamp(out * 1.1 - .1), Math.max(0, fall - .2), '#35b266', () => { ctx.fillStyle = '#c5a4f0'; ctx.fillRect(-200, -200, 400, 400); star5(ctx, 0, 0, 52, 0, '#ffe14d'); }, 1);
  frame(550, 850, 560, 650, out, fall, '#ffbf3a', (w, h, f) => { ctx.fillStyle = lg(ctx, 0, -300, 0, 300, [[0, '#8fe0ff'], [1, '#e8fbff']]); ctx.fillRect(-400, -400, 800, 800); const sc = out > .55; guy(ctx, { x: 0, y: 560, s: 820, c: GREEN, face: sc ? { wide: 1, mouth: 'yell', turn: 0, look: [0, f > 0 ? .7 : -.7], brow: { up: 1.2, ang: -.3 } } : { mouth: 'grin', turn: 0, brow: { up: .3 }, look: [0, 0] }, h: { R: [.12, .2], L: [-.12, .2] } }); }, .35);
  hud(ctx, t);
} });

// ---- E: hill ----
function cow(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 3) * .05); ctx.scale(s, s); for (const [a, b] of [[-120, -200], [-70, -110], [84, 170], [124, 236]]) { line(ctx, a, -70, b, -8, 40, INK); line(ctx, a, -70, b, -8, 27, '#fff'); rrect(ctx, b - 22, -18, 44, 20, 7); fillStroke(ctx, '#5b4a52', 6); }
  ctx.beginPath(); ctx.moveTo(-168, -150); ctx.bezierCurveTo(-230, -180, -240, -110, -215 - 20 * Math.sin(t * 9), -90); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, -175, -205, 330, 165, 78); fillStroke(ctx, '#fffaf2', 10); ctx.save(); rrect(ctx, -175, -205, 330, 165, 78); ctx.clip(); ctx.fillStyle = '#4b3b4a'; ellipse(ctx, -90, -190, 74, 52, .3); ctx.fill(); ellipse(ctx, 40, -90, 62, 46, -.4); ctx.fill(); ctx.fillStyle = 'rgba(80,40,80,.14)'; ctx.fillRect(-200, -75, 400, 60); ctx.restore(); ellipse(ctx, -10, -42, 34, 20); fillStroke(ctx, '#ffb0bd', 7);
  ctx.save(); ctx.translate(176, -222); ctx.rotate(-.06); for (const q of [-1, 1]) { ctx.beginPath(); ctx.moveTo(q * 34, -58); ctx.quadraticCurveTo(q * 62, -76, q * 54, -108); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 11; ctx.strokeStyle = '#ffe3a0'; ctx.stroke(); ellipse(ctx, q * 84, -34, 34, 17, q * .35); fillStroke(ctx, '#4b3b4a', 7); }
  rrect(ctx, -62, -76, 124, 138, 54); fillStroke(ctx, '#fffaf2', 9); ellipse(ctx, 0, 44, 66, 40); fillStroke(ctx, '#ffb0bd', 9); for (const q of [-1, 1]) { ellipse(ctx, q * 23, 40, 8, 11); ctx.fillStyle = INK; ctx.fill(); circle(ctx, q * 27, -20, 19); fillStroke(ctx, '#fff', 6); circle(ctx, q * 27 + 4, -14, 9); ctx.fillStyle = INK; ctx.fill(); ctx.fillStyle = '#fffaf2'; ctx.fillRect(q * 27 - 24, -44, 48, 21); line(ctx, q * 27 - 20, -23, q * 27 + 20, -23, 7); } line(ctx, -18, 64, 18, 64, 6); ctx.restore();
  rrect(ctx, 128, -150, 46, 46, 10); fillStroke(ctx, '#ffd23a', 7); ctx.restore();
}
function cart(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 7) * .03); for (let i = 0; i < 11; i++) { circle(ctx, -110 + (i % 6) * 44 + (i > 5 ? 22 : 0), -196 - (i > 5 ? 36 : 0), 27); fillStroke(ctx, i % 3 ? '#ff9a2e' : '#ff5a4d', 7); } path(ctx, [[-165, -190], [165, -190], [130, -78], [-130, -78]]); fillStroke(ctx, lg(ctx, 0, -190, 0, -78, [[0, '#c98a5a'], [1, '#8f5a3c']]), 9); line(ctx, -150, -134, 150, -134, 6); for (const q of [-140, 140]) line(ctx, q, -185, q * .9, -400, 14, '#8f5a3c'); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-180 + i * 60, -400); ctx.lineTo(-120 + i * 60, -400); ctx.lineTo(-120 + i * 60, -352); ctx.arc(-150 + i * 60, -352, 30, 0, Math.PI); ctx.closePath(); fillStroke(ctx, i % 2 ? '#fffaf0' : '#35b266', 6); } wheel(ctx, -76, -46, 46, t * 9); wheel(ctx, 76, -46, 46, t * 9); ctx.restore(); }
SHOTS.push({ start: cutE, end: cutF, tr: 'whip', draw(ctx, lt, t) {
  const g0 = at(4, 4) - cutE - .1, q = Math.max(0, lt - g0), v = 1500 * Math.min(q, 1.1), d = q < 1.1 ? 750 * q * q : 907 + 1650 * (q - 1.1), S = .30, sh = shake(t, 3 + clamp(q) * 9, 2.4), zoom = lerp(1.12, .98, ease(clamp(lt / 2.6)));
  const cam = { x: 540 + sh[0], y: 960 + sh[1], z: zoom, r: 0 };
  applyCam(ctx, cam, .1); drawSky(ctx, '#38aef5', '#fff0c9', -200, 1300); drawSun(ctx, 250, 520, 96, t, 1.1); applyCam(ctx, cam, .2); drawCloud(ctx, 760 - d * .02, 360, 140, 2); drawCloud(ctx, 330 - d * .03, 250, 90, 4);
  for (const [c1, c2, y, a, f, k] of [['#a8dcd8', '#c8efe2', 900, 90, .0042, .05], ['#7fd0a0', '#a4e4ae', 1080, 110, .0036, .12]]) { ctx.beginPath(); ctx.moveTo(-200, 2100); for (let x = -200; x <= 1300; x += 30) ctx.lineTo(x, y + x * .12 - Math.sin((x + d * k * 3) * f) * a); ctx.lineTo(1300, 2100); ctx.closePath(); ctx.fillStyle = lg(ctx, 0, y - 120, 0, y + 400, [[0, c2], [1, c1]]); ctx.fill(); }
  applyCam(ctx, cam, 1); ctx.translate(540, 1070); ctx.rotate(S); // slope frame: y=0 is the grass line
  ctx.fillStyle = lg(ctx, 0, 0, 0, 1100, [[0, '#a4ec6a'], [.12, '#6fd35c'], [1, '#2f9c5c']]); ctx.fillRect(-1500, 0, 3000, 2000); line(ctx, -1500, 0, 1500, 0, 11);
  for (let i = -8; i < 16; i++) { const X = i * 260 - (d % 520); ctx.fillStyle = i % 2 ? 'rgba(255,255,170,.13)' : 'rgba(0,90,60,.07)'; path(ctx, [[X, 6], [X + 260, 6], [X + 60, 1500], [X - 200, 1500]]); ctx.fill(); }
  const R = rng(31); for (let i = 0; i < 46; i++) { const y = 40 + R() * 900, X = ((R() * 2800 - d * (1 + y * .0004)) % 2800 + 2800) % 2800 - 1400, c = ['#fff', '#ffe14d', '#ff8fb0'][i % 3]; for (let a = 0; a < 5; a++) { circle(ctx, X + Math.cos(a * 1.257) * 12, y + Math.sin(a * 1.257) * 12, 9); ctx.fillStyle = c; ctx.fill(); } circle(ctx, X, y, 7); ctx.fillStyle = '#ff9a2e'; ctx.fill(); }
  glossSheen(ctx, -1300, 6, 1300, 1500, t * 2, 1.05, .4);
  const flow = (a, b) => (a + d * b);                                                       // each rider drifts differently
  const slide = (x, y, o) => { shadow(ctx, x, y + 6, 150, .3); guy(ctx, Object.assign({ x, y: y + .235 * o.s, hip: [0, -.33], lean: -.35, neck: .3, f: { R: [.31, -.27 + .02 * Math.sin(t * 15), -.45], L: [.27, -.33 + .02 * Math.cos(t * 13), -.6] }, h: { R: [.12 + .05 * Math.sin(t * 11), -.22], L: [-.14, -.2 + .03 * Math.cos(t * 12)] }, elbow: { R: -1, L: 1 }, spread: 1 }, o)); };
  const stand = q <= 0;
  cart(ctx, flow(-560, .10) , 4, 1.12, t);
  for (let i = 0; i < 6; i++) { const rr = clamp(q * 1.4 - i * .12); if (rr > 0) { const X = -420 + d * .1 + i * 190 * rr, Y = -20 - Math.abs(Math.sin(t * 7 + i * 1.7)) * 90 * rr; ctx.save(); ctx.translate(X, Y); ctx.rotate(t * 9 + i); circle(ctx, 0, 0, 27); fillStroke(ctx, i % 2 ? '#ff9a2e' : '#ff5a4d', 7); line(ctx, -4, -25, 6, -36, 6, '#3f8f3f'); ctx.restore(); } }
  cow(ctx, flow(-150, -.03) , 60, 1.18, t);
  if (stand) guy(ctx, { x: 330, y: 0, s: 560, rot: -S * .9, pivot: [0, 0], face: { mouth: 'smile', look: [.6, 0] }, h: { R: [.13, .19], L: [-.1, .22] } });
  else slide(330 + Math.sin(t * 2) * 14, 0, { s: 600, face: { wide: 1, mouth: 'yell', open: .9 + .15 * Math.sin(t * 21), look: [.6, .2], brow: { up: 1.2, ang: -.25 } } });
  if (q > .25) { slide(lerp(-1050, -560, easeOut(clamp((q - .25) / .7))), 330, { s: 640, c: GREEN, face: { mouth: 'grin', shut: 1, brow: { up: 1.1 } } }); }
  if (q > .1) hStreaksRot(ctx, t, .7 * clamp(q), S); hud(ctx, t);
} });
function hStreaksRot(ctx, t, a, S) { ctx.save(); id(ctx); ctx.translate(540, 1000); ctx.rotate(S); const R = rng(5); for (let i = 0; i < 16; i++) { const y = -800 + R() * 1100, L = 200 + R() * 400, x = 900 - ((R() * 2000 + t * 3800 * (.7 + R() * .5)) % 2200); ctx.fillStyle = lg(ctx, x, 0, x + L, 0, [[0, `rgba(255,255,255,${a})`], [1, 'rgba(255,255,255,0)']]); ctx.fillRect(x, y, L, 4 + R() * 5); } ctx.restore(); }

// ---- F: stuck in the square, from above ----
const plaza = () => layer('plaza', 2400, 2400, c => {
  c.fillStyle = '#ffe3c2'; c.fillRect(0, 0, 2400, 2400); c.translate(1200, 1200); const pal = ['#ffd7ae', '#ffbf9a', '#fff0d8', '#8fd6cf', '#ffe9c8', '#ffcaa8', '#5fbfc0', '#fff0d8', '#ffc79a', '#ffdfba', '#8fd6cf', '#ffeccd', '#ffd0a6', '#ffe3c2', '#ffc59c', '#fff0d8', '#ffd7ae', '#ffbf9a', '#ffe9c8', '#8fd6cf', '#ffd7ae', '#fff0d8']; const R = rng(8);
  for (let r = 21; r >= 0; r--) { const r0 = r * 82, r1 = r0 + 82, n = Math.max(6, r * 6 + 6); for (let i = 0; i < n; i++) { const a0 = i / n * TAU + r * .13, a1 = a0 + TAU / n; c.beginPath(); c.arc(0, 0, r1, a0, a1); c.arc(0, 0, Math.max(.1, r0), a1, a0, true); c.closePath(); const h = R(); c.fillStyle = pal[r]; c.fill(); c.fillStyle = `rgba(${h > .5 ? '255,255,255' : '150,70,60'},${Math.abs(h - .5) * .22})`; c.fill(); c.lineWidth = 5; c.strokeStyle = 'rgba(160,95,80,.5)'; c.stroke(); } }
  star5(c, 0, 0, 74, 0, '#ff7a59');
});
function topGuy(ctx, x, y, s, rot, L, fc) { // L: limb angles/lengths {aL,aR,lL,lR:[ang,len]}
  const parts = (c, sh) => { const col = k => sh || k; for (const [k, sx, sy, w, cc] of [['lL', -.07, .2, .085, RED.pants], ['lR', .07, .2, .085, RED.pants], ['aL', -.15, .0, .06, SKIN], ['aR', .15, .0, .06, SKIN]]) { const [a, l] = L[k], ex = sx + Math.cos(a) * l, ey = sy + Math.sin(a) * l; line(c, sx, sy, ex, ey, w + .035, sh || INK); line(c, sx, sy, ex, ey, w, col(cc)); if (k[0] === 'l') { c.save(); c.translate(ex, ey); c.rotate(a); ellipse(c, .05, 0, .1, .055); fillStroke(c, col(RED.shoe), sh ? 0 : .018); c.restore(); } else { circle(c, ex, ey, .045); fillStroke(c, col(SKIN), sh ? 0 : .017); } }
    c.beginPath(); c.roundRect(-.19, -.12, .38, .4, .16); fillStroke(c, col(RED.shirt), sh ? 0 : .02); if (!sh) { c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(-.18, .1, .36, .05); } };
  { const M = ctx.getTransform(); id(OX); OX.globalAlpha = 1; OX.clearRect(0, 0, W, H); OX.setTransform(M); OX.translate(x + s * .2, y + s * .2); OX.rotate(rot); OX.scale(s, s); parts(OX, '#4a2360'); circle(OX, 0, -.12, .23); OX.fillStyle = '#4a2360'; OX.fill(); ctx.save(); id(ctx); ctx.globalAlpha = .25; ctx.drawImage(OFF, 0, 0); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); parts(ctx); head(ctx, 0, -.14, .235, 0, Object.assign({ turn: 0 }, fc)); ctx.restore();
}
function plazaBG(ctx, cam, t) { applyCam(ctx, cam, 1); ctx.fillStyle = '#ffe3c2'; ctx.fillRect(-2000, -2000, 5000, 6000); ctx.drawImage(plaza(), -1260, -700, 3600, 3600); ctx.save(); ctx.globalAlpha = .3; for (const [x, y, s, q] of [[100, 400, 260, 1], [900, 1500, 320, 2], [1300, 300, 200, 3]]) { cloudShape(ctx, x + t * 34 - 700, y, s, q); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore(); applyCam(ctx, cam, 0); glossSheen(ctx, 0, 0, W, H, t * .9, .85, .1); }
SHOTS.push({ start: cutF, end: cutF2, tr: 'cut', draw(ctx, lt, t) {
  const k = ease(clamp(lt / 1.9)), cam = { x: 540, y: lerp(1090, 1130, k), z: lerp(2.3, .62, k), r: lerp(-.16, .05, k) }; plazaBG(ctx, cam, t); applyCam(ctx, cam, 1);
  const w = Math.sin(t * 6) * .12; topGuy(ctx, 540, 1100, 360, .1, { aL: [2.75 + w, .24], aR: [.4 - w, .24], lL: [1.9, .24], lR: [1.24, .24] }, { wide: 1, mouth: 'wobble', look: [Math.sin(t * 3) * .7, -.2], brow: { up: .8, ang: -.4 } });
  if (lt > at(5, 5) - cutF) { const p = (lt - at(5, 5) + cutF); for (let i = 0; i < 3; i++) { const q = clamp(p * 1.1 - i * .16); if (q > 0 && q < 1) { circle(ctx, 540, 1100, 260 + q * 900); ctx.lineWidth = 14 * (1 - q); ctx.strokeStyle = `rgba(255,255,255,${1 - q})`; ctx.stroke(); } } } hud(ctx, t);
} });
SHOTS.push({ start: cutF2, end: cutF3, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 1080, z: 1.3 + lt * .05, r: .06 }; plazaBG(ctx, cam, t); applyCam(ctx, cam, 1); const p = t * 25, A = i => Math.sin(p + i);
  ctx.save(); ctx.globalAlpha = .5; for (let i = 0; i < 6; i++) { const a = p * .5 + i; ctx.beginPath(); ctx.arc(540, 1120, 236 + (i % 2) * 34, a, a + .5); ctx.lineWidth = 11; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore();
  topGuy(ctx, 540 + Math.sin(t * 41) * 4, 1030, 560, Math.sin(t * 5) * .06, { aL: [2.4 + A(0) * .7, .25], aR: [.7 + A(0) * .7, .25], lL: [1.75 + A(1) * .5, .2 + .1 * A(2)], lR: [1.4 - A(1) * .5, .2 - .1 * A(2)] }, { wide: 1, mouth: 'grit', look: [0, -.4], brow: { ang: .3 } }); hud(ctx, t);
} });
SHOTS.push({ start: cutF3, end: cutG, tr: 'cut', draw(ctx, lt, t) {
  const fl = clamp((lt - (at(5, 11) - cutF3 + .1)) / .25), cam = { x: 540, y: 1080, z: 1.3 + lt * .06, r: -.08 }; plazaBG(ctx, cam, t); applyCam(ctx, cam, 1); const p = t * 11, A = i => Math.sin(p + i) * (1 - fl);
  topGuy(ctx, 540, 1030, 560, .45 + lt * .12, { aL: [lerp(4.3 + A(0) * .5, 3.1, fl), .27], aR: [lerp(5.1 + A(2) * .5, .05, fl), .27], lL: [1.95 + A(1) * .4, .27], lR: [1.2 + A(3) * .4, .27] }, fl > .5 ? { lid: .45, mouth: 'flat', look: [0, 0], brow: { up: -.3 } } : { wide: 1, mouth: 'wobble', look: [0, -.6], brow: { ang: -.35, up: .6 } }); hud(ctx, t);
} });

// ---- G: the idea ----
SHOTS.push({ start: cutG, end: cutG2, tr: 'whip', draw(ctx, lt, t) {
  const idea = at(6, 2) - cutG, k = clamp((lt - idea) / .14), hh = handheld(t, 4); ctx.save(); ctx.filter = 'blur(9px)'; street(ctx, t, { x: 540, y: 800, z: 1.8, r: .02 }, { gloss: 1, bx: 1650, trees: false }); ctx.restore();
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0); if (k > 0) { ctx.save(); ctx.globalAlpha = .55 * k; ctx.translate(540, 900); ctx.rotate(t * .25); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); path(ctx, [[0, 0], [190, -1500], [-190, -1500]]); ctx.fillStyle = i % 2 ? '#fff2a0' : 'rgba(255,190,60,.7)'; ctx.fill(); } ctx.restore(); }
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .05 + .07 * backOut(k) * (k > 0 ? 1 : 0), r: lerp(.03, -.03, k) }; applyCam(ctx, cam, 1); const look = lt < .45 ? [-.6, .1] : k < 1 ? [.7, .1] : [.55, .95];
  guy(ctx, { x: 520, y: 2620, s: 2150, lean: .02, neck: lerp(-.08, .06, k), sy: 1 + .03 * Math.sin(k * Math.PI), h: { R: [.13, .2], L: [-.12, .22] }, face: k > 0 ? { wide: 1, mouth: 'grin', look, brow: { up: .8 }, turn: .14, blink: (lt > idea + .8 && lt < idea + .9) ? 1 : 0, pupil: .55 } : { mouth: 'frown', look, brow: { ang: -.3 }, turn: .1, lid: .28 } });
  if (k > 0) { applyCam(ctx, cam, 0); const s = backOut(k); ctx.save(); ctx.translate(846, 400); ctx.scale(s, s); ctx.rotate(.14 + Math.sin(t * 6) * .04); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(ctx, 0, -20, 10, 330, [[0, 'rgba(255,240,150,.9)'], [1, 'rgba(255,220,90,0)']]); ctx.fillRect(-340, -360, 680, 680); ctx.restore(); ctx.beginPath(); ctx.arc(0, -30, 92, Math.PI * .8, Math.PI * 2.2); ctx.quadraticCurveTo(46, 60, 42, 82); ctx.lineTo(-42, 82); ctx.quadraticCurveTo(-46, 60, -74, 24); ctx.closePath(); fillStroke(ctx, '#ffe86b', 11); ctx.beginPath(); ctx.moveTo(-26, 76); ctx.lineTo(-20, 0); ctx.lineTo(0, 26); ctx.lineTo(20, 0); ctx.lineTo(26, 76); ctx.lineWidth = 8; ctx.strokeStyle = '#e08a1e'; ctx.stroke(); rrect(ctx, -40, 84, 80, 52, 12); fillStroke(ctx, '#b8c2dd', 10); line(ctx, -36, 110, 36, 110, 7); ellipse(ctx, -34, -66, 20, 32, .5); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); ctx.restore(); }
  hud(ctx, t);
} });
SHOTS.push({ start: cutG2, end: cutH, tr: 'cut', draw(ctx, lt, t) {
  const th = at(6, 9) - cutG2, up = backOut(clamp((lt - .42) / .3)), w = ease(inv(th - .12, th + .22, lt)), f = easeIn(inv(at(6, 11) - cutG2 + .06, cutH - cutG2, lt)), hh = handheld(t, 4), cam = { x: 540 + hh[0] - w * 34 + f * 90, y: 960 + hh[1], z: 1.03 + w * .07, r: -w * .035 + f * .06 };
  street(ctx, t, { x: 540 + hh[0], y: 1000, z: 1.12, r: cam.r }, { gloss: 1, bx: 2200 }); applyCam(ctx, cam, 1);
  const S = 840, hR = lt < .42 ? [.16, .22] : [lerp(lerp(.12, .21, up), -.25, w) + f * .5, lerp(lerp(.2, -.12, up), .09, w) - f * .12];
  const me = c => guy(c, { x: 480, y: GY, s: S, lean: lt < .42 ? .5 : -.3 * w + f * .55, neck: lt < .42 ? .15 : .05, hip: [-.02 * w, -.345], bare: 'R', f: { R: [.11 + .05 * w, lt < .42 ? -.07 : -.02 * w, 0], L: [-.08, 0, 0] }, h: { R: hR, L: [lerp(-.1, .2, w) - f * .3, lerp(.2, -.02, w)] }, elbow: { R: w > .4 ? 1 : -1, L: 1 }, hold: { R: (q, p, a) => sneaker(q, p[0] + .02, p[1] + .03, lt < .42 ? 0 : -.3 - w * .7 + Math.sin(t * 6) * .05, .24, RED.shoe) }, face: lt < .42 ? { look: [.4, .9], mouth: 'smirk' } : w < .3 ? { mouth: 'grin', look: [.6, -.6], brow: { up: .8 } } : { mouth: 'grit', look: [.8, 0], brow: { ang: .35 } } });
  shadow(ctx, 490, GY + 6, 240, .3); reflect(ctx, cam, GY + 4, .34, me); applyCam(ctx, cam, 1); me(ctx);
  if (lt > .42 && lt < 1.05) { const a = Math.sin(inv(.42, 1.05, lt) * Math.PI); sparkle(ctx, 830, 470, 70 * a, a); sparkle(ctx, 720, 395, 42 * a, a); } hud(ctx, t);
} });

// ---- H: the throw, slow motion; both bodies pushed apart equally ----
SHOTS.push({ start: cutH, end: cutR, tr: 'cut', draw(ctx, lt, t) {
  const e = 1 - Math.exp(-lt * 1.5), sx = 690 + 46 * lt + 92 * e, gx = 486 - 26 * lt - 56 * e, hit = Math.max(0, 1 - lt * 5); const sh = shake(t, 20 * hit, 3), cam = { x: 540 + sh[0], y: 950 + sh[1], z: 1.0 + .05 * e, r: 0 };
  street(ctx, t, cam, { gloss: 1, scroll: -lt * 130, bx: 2200 }); if (lt < .5) speedLines(ctx, 560, 800, .7 * (1 - lt * 2), t, 30, '255,255,255', 480);
  applyCam(ctx, cam, 1); const sy = 795 - 30 * Math.sin(lt * .7), Lr = 1.16;
  const me = c => guy(c, { x: gx, y: GY, s: 790, lean: -.24 - .05 * Math.sin(t * 2), neck: .22, bare: 'R', hip: [-.02, -.33], f: { R: [.2, -.1 - .02 * Math.sin(t * 5), -.35], L: [.05, 0, 0] }, h: { R: [.255, -.03], L: [-.2, -.08 + .03 * Math.sin(t * 5)] }, elbow: { R: -1, L: 1 }, spread: 1, face: lt < .8 ? { mouth: 'grit', look: [.9, 0], brow: { ang: .3 } } : { wide: 1, mouth: 'grin', look: lt > at(7, 6) - cutH ? [-.8, 0] : [.9, 0], brow: { up: 1 }, pupil: .55 } });
  const shoe = c => sneaker(c, sx, sy + 40, -.35 + lt * 1.15, 210 * Lr, RED.shoe, { detail: 1 });
  shadow(ctx, gx, GY + 6, 220, .3); shadow(ctx, sx + 20, GY + 6, 130, .2); reflect(ctx, cam, GY + 4, .36, c => { me(c); shoe(c); }); applyCam(ctx, cam, 1);
  swoosh(ctx, Array.from({ length: 12 }, (_, i) => [lerp(650 + 40 * e, sx - 60, i / 11), lerp(800, sy, i / 11) + 8]), 90, 'rgba(255,240,150,.9)');
  ctx.save(); ctx.globalAlpha = .75; for (let i = 0; i < 3; i++) line(ctx, gx + 150 + i * 18, GY - 30 - i * 90, gx + 230 + i * 24 + e * 40, GY - 30 - i * 90, 9 - i * 2, '#fff'); ctx.restore(); me(ctx); shoe(ctx);
  if (lt < .3) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .2, r = 150 + lt * 700; line(ctx, 690 + Math.cos(a) * r, 800 + Math.sin(a) * r, 690 + Math.cos(a) * (r + 80), 800 + Math.sin(a) * (r + 80), 20 * (1 - lt / .3), i % 2 ? '#fff' : '#ffe14d'); }
  applyCam(ctx, cam, 0); arrowFat(ctx, 604, 350, 310, 78, '#ffc22e', backOut(clamp((lt - (at(7, 2) - cutH)) / .28))); arrowFat(ctx, 566, 350, -310, 78, '#3f8dff', backOut(clamp((lt - (at(7, 6) - cutH)) / .28))); hud(ctx, t);
} });

// ---- R: rocket, same picture, same arrows ----
SHOTS.push({ start: cutR, end: cutI, tr: 'cut', draw(ctx, lt, t) {
  const sh = shake(t, 9, 3), cam = { x: 540 + sh[0], y: 960 + sh[1], z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, .1); ctx.fillStyle = lg(ctx, 0, -100, 300, 2000, [[0, '#2b1c6e'], [.5, '#4a2f9e'], [1, '#a04fb8']]); ctx.fillRect(-300, -300, 1700, 2600);
  ctx.fillStyle = rg(ctx, 850, 380, 20, 760, [[0, 'rgba(255,130,200,.55)'], [1, 'rgba(255,130,200,0)']]); ctx.fillRect(-300, -300, 1700, 2600); const R = rng(14); for (let i = 0; i < 130; i++) { const d = .3 + R(), X = ((R() * 1500 + t * 260 * d) % 1500) - 200, Y = R() * 1900, r = d * 3.4; ctx.fillStyle = `rgba(255,255,255,${.4 + d * .45})`; ctx.beginPath(); ctx.roundRect(X, Y, r * 2 + 26 * d, r, r / 2); ctx.fill(); }
  applyCam(ctx, cam, .25); circle(ctx, 850, 2330, 1130); ctx.fillStyle = rg(ctx, 560, 1500, 60, 1300, [[0, '#8ff0ff'], [.4, '#38a9f0'], [1, '#1f4fb8']]); ctx.save(); ctx.shadowColor = '#8fe8ff'; ctx.shadowBlur = 90; ctx.fill(); ctx.restore(); ctx.save(); circle(ctx, 850, 2330, 1130); ctx.clip(); ctx.fillStyle = '#6fdc7a'; for (const [x, y, a, b, r] of [[420, 1500, 250, 110, -.35], [900, 1360, 200, 84, .2], [820, 1700, 330, 120, .1]]) { ellipse(ctx, x + t * 9 - 200, y, a, b, r); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.7)'; for (const [x, y, a] of [[620, 1420, 170], [980, 1560, 210], [330, 1650, 190]]) { ellipse(ctx, x + t * 16 - 250, y, a, 26, -.1); ctx.fill(); } ctx.restore();
  applyCam(ctx, cam, 1); const rx = 470 - lt * 26, ry = 800 + Math.sin(t * 5) * 7; ctx.save(); ctx.translate(rx, ry); ctx.rotate(-.05); ctx.scale(1.08, 1.08);
  for (let i = 0; i < 9; i++) { const q = ((t * 2.2 + i / 9) % 1), X = 300 + q * 620; ctx.globalAlpha = 1 - q; for (let j = 0; j < 4; j++) { circle(ctx, X + (j - 1.5) * 26, Math.sin(i * 9 + j * 2) * (20 + 50 * q), 24 + q * 62); ctx.fillStyle = q < .35 ? '#ffd9a0' : '#d9c8ff'; ctx.fill(); } ctx.globalAlpha = 1; }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(ctx, 260, 0, 10, 380, [[0, 'rgba(255,200,90,.9)'], [1, 'rgba(255,120,60,0)']]); ctx.fillRect(-140, -400, 800, 800); ctx.restore(); for (const [L, w, c] of [[330, 66, '#ff6b2e'], [250, 48, '#ffb52e'], [160, 29, '#fff6c4']]) { const l = L * (1 + .13 * Math.sin(t * 47 + L)); ctx.beginPath(); ctx.moveTo(190, -w); ctx.bezierCurveTo(230 + l * .4, -w * 1.25, 200 + l * .7, -w * .3, 200 + l, 0); ctx.bezierCurveTo(200 + l * .7, w * .3, 230 + l * .4, w * 1.25, 190, w); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(60, s * 86); ctx.quadraticCurveTo(170, s * 110, 226, s * 205); ctx.lineTo(190, s * 62); ctx.closePath(); fillStroke(ctx, '#f0453a', 11); } path(ctx, [[182, -56], [222, -72], [222, 72], [182, 56]]); fillStroke(ctx, '#7f8bb0', 11);
  const B = () => { ctx.beginPath(); ctx.moveTo(-330, 0); ctx.bezierCurveTo(-250, -92, -120, -112, 0, -110); ctx.bezierCurveTo(90, -108, 160, -92, 190, -66); ctx.lineTo(190, 66); ctx.bezierCurveTo(160, 92, 90, 108, 0, 110); ctx.bezierCurveTo(-120, 112, -250, 92, -330, 0); ctx.closePath(); }; B(); ctx.fillStyle = lg(ctx, 0, -110, 0, 110, [[0, '#fff'], [.55, '#eef2ff'], [1, '#a9b3dc']]); ctx.fill(); ctx.save(); B(); ctx.clip(); ctx.fillStyle = '#f0453a'; ctx.fillRect(-340, -120, 135, 240); ctx.fillRect(110, -120, 34, 240); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-300, -84, 480, 16); ctx.fillStyle = 'rgba(40,30,110,.16)'; ctx.fillRect(-340, 50, 560, 70); ctx.restore(); B(); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, -70, -8, 74); fillStroke(ctx, '#ffd23a', 11); ctx.save(); circle(ctx, -70, -8, 56); fillStroke(ctx, '#8fe0ff', 9); ctx.clip(); head(ctx, -70, 4, 53, 0, { mouth: 'grin', turn: -.18, look: [-.7, 0], brow: { up: .7 } }); ctx.restore(); circle(ctx, -70, -8, 56); ctx.lineWidth = 9; ctx.stroke(); ctx.beginPath(); ctx.arc(-70, -8, 44, 3.6, 4.5); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(); ctx.restore();
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0); arrowFat(ctx, 604, 350, 310, 78, '#ffc22e', 1); arrowFat(ctx, 566, 350, -310, 78, '#3f8dff', 1); hud(ctx, t);
} });

// ---- I: grip returns, he walks off in one shoe ----
SHOTS.push({ start: cutI, end: at(8, 11) + 1.2, tr: 'cut', draw(ctx, lt, t) {
  const z0 = ZERO - cutI, st = clamp((lt - z0) / .16), wk = at(8, 6) - cutI, q = Math.max(0, lt - z0), w = Math.max(0, lt - wk), turn = lt > wk - .1;
  const gx = lt < z0 ? 800 - 260 * (lt / z0) : 540 - 26 * easeOut(clamp(q / .35)), hit = Math.max(0, 1 - Math.abs(lt - z0 - .06) * 3.5) * (lt > z0 ? 1 : 0), sh = shake(t, 20 * hit, 3);
  const V = 480, wx = gx + V * w, cam = { x: 540 + sh[0] + kf(lt, [[wk, 0], [wk + 1.2, V * 1.2 - 60], [wk + 4, V * 4 - 60]], x => x), y: lerp(1000, 985, clamp(w)) + sh[1], z: lerp(1.08, 1.2, ease(clamp(lt / 3.5))), r: .02 * hit };
  street(ctx, t, cam, { gloss: 1 - st, scroll: 0, bx: 640 });
  if (lt >= z0 && lt < z0 + .7) { applyCam(ctx, cam, 1); const e = easeOut(q / .7) * 1500; for (const s of [-1, 1]) { const X = 540 + s * e; ctx.fillStyle = lg(ctx, X - 110, 0, X + 110, 0, [[0, 'rgba(255,200,90,0)'], [.5, `rgba(255,235,170,${.95 * (1 - q / .7)})`], [1, 'rgba(255,200,90,0)']]); ctx.fillRect(X - 110, 1120, 220, 1100); } }
  applyCam(ctx, cam, 1); const p = w * TAU, S = 800, bob = turn ? -Math.abs(Math.cos(p)) * 10 + (((w % 1) + 1) % 1 < .5 ? 7 : 0) : 0;
  const pose = lt < z0 ? { lean: -.24, neck: .2, hip: [-.02, -.33], f: { R: [.2, -.1 - .02 * Math.sin(t * 5), -.35], L: [.05, 0, 0] }, h: { R: [.23, -.06 + .03 * Math.sin(t * 6)], L: [-.2, -.08] }, elbow: { R: -1, L: 1 }, spread: 1, face: { mouth: 'grin', wide: 1, look: [-.6, .2], brow: { up: .9 }, pupil: .55 } }
    : !turn ? { lean: lerp(-.45, .05, elastic(clamp(q / .6))), neck: lerp(.1, .22, clamp(q * 2)), hip: [-.03, -.335], f: { R: [.13, 0, 0], L: [-.09, 0, 0] }, h: { R: [.2 - q * .1, .04 + q * .2], L: [-.2 + q * .1, .02 + q * .2] }, elbow: { R: -1, L: 1 }, face: q < .32 ? { wide: 1, mouth: 'o', look: [0, 0], brow: { up: 1.4 } } : { mouth: 'smirk', look: [.55, .95], brow: { up: .5, one: 1 } } }
      : { lean: .07, neck: Math.sin(p) * .05, hip: [0, -.345], f: { R: walkFoot(w), L: walkFoot(w + .5) }, h: { R: [Math.cos(p) * .13 + .02, .2], L: [-Math.cos(p) * .13 + .02, .2] }, elbow: { R: -1, L: -1 }, face: { mouth: 'grin', look: [.5, 0], brow: { up: .6 }, shut: w > .5 && w < 1.3 ? 1 : 0 } };
  const X = turn ? wx : gx, me = c => guy(c, Object.assign({ x: X, y: GY - bob, s: S, bare: 'R', sy: 1 - .06 * hit }, pose)); shadow(ctx, X, GY + 6, 220, .32); if (st < 1) { reflect(ctx, cam, GY + 4, .36 * (1 - st), me); applyCam(ctx, cam, 1); }
  me(ctx); if (lt > z0 && q < .75) dustPuffs(ctx, gx + 20, GY, q / .75, 1.15); if (turn) { const ph = (w * 2) % 1, n = Math.floor(w * 2); if (ph < .45) dustPuffs(ctx, gx + V * n * .5 + 120, GY + 4, ph / .45, .3, n + 3); }
  const c0 = clock(t); if (q < .9) stopwatch(ctx, 152, 318, 74, Math.max(0, c0), t, { k: 1 + .5 * hit, rot: hit * .3 * Math.sin(t * 60), a: 1 - clamp((q - .6) / .3) }); if (q > 0 && q < .5) { applyCam(ctx, cam, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = 120 + q * 160; line(ctx, 152 + Math.cos(a) * r, 318 + Math.sin(a) * r, 152 + Math.cos(a) * (r + 40), 318 + Math.sin(a) * (r + 40), 12 * (1 - q * 2), '#ffd23a'); } }
} });
