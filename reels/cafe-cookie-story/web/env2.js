// ---------- cafe-cookie-story: environment & props (env2.js) ----------

// warm interior backdrop: cream wall, terracotta trim, soft window light
function drawCafeWall(ctx, t) {
  const g = ctx.createLinearGradient(0, -400, 0, 1100);
  g.addColorStop(0, '#f3e6d4'); g.addColorStop(1, '#ecd9c0');
  ctx.fillStyle = g; ctx.fillRect(-2000, -2400, 5080, 6200); // extends well past the floor line, no gap however the camera moves
  // terracotta wainscot band, lower wall tone below it down to the floor
  ctx.fillStyle = '#c97b52'; ctx.fillRect(-2000, 760, 5080, 60);
  ctx.fillStyle = '#e4cba8'; ctx.fillRect(-2000, 820, 5080, 2000);
}

// a soft window with light beams, gently drifting
function drawCafeWindow(ctx, x, y, w, h, t) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, 18); fillStroke(ctx, '#f7efe0', 8, '#8a6a4a');
  ctx.save(); rrect(ctx, x - w / 2 + 10, y - h / 2 + 10, w - 20, h - 20, 10); ctx.clip();
  const g = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
  g.addColorStop(0, '#cdeaf7'); g.addColorStop(1, '#eaf6ff');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  // soft light beam drifting
  const bx = x + Math.sin(t * .2) * w * .15;
  ctx.globalCompositeOperation = 'lighter';
  const bg = ctx.createLinearGradient(bx - 60, y - h / 2, bx + 60, y + h / 2);
  bg.addColorStop(0, 'rgba(255,245,210,0)'); bg.addColorStop(.5, 'rgba(255,245,210,.4)'); bg.addColorStop(1, 'rgba(255,245,210,0)');
  ctx.fillStyle = bg; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.restore();
  // mullions
  line(ctx, x, y - h / 2 + 10, x, y + h / 2 - 10, 10, '#8a6a4a');
  line(ctx, x - w / 2 + 10, y, x + w / 2 - 10, y, 10, '#8a6a4a');
  rrect(ctx, x - w / 2, y - h / 2, w, h, 18); fillStroke(ctx, null, 8, '#5a4028');
}

// hanging pendant lamp, gently swaying, with a warm glow
function drawPendantLamp(ctx, x, topY, s, t, seed = 1) {
  const sway = Math.sin(t * .9 + seed) * .05;
  ctx.save(); ctx.translate(x, topY); ctx.rotate(sway);
  line(ctx, 0, 0, 0, 90 * s, 4, '#4a3424');
  ctx.translate(0, 90 * s);
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 30 * s, 5, 0, 30 * s, 160 * s);
  g.addColorStop(0, 'rgba(255,230,160,.55)'); g.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = g; circle(ctx, 0, 30 * s, 160 * s); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.beginPath(); ctx.moveTo(-28 * s, 0); ctx.quadraticCurveTo(0, 55 * s, 28 * s, 0); ctx.closePath();
  fillStroke(ctx, '#caa15a', 3 * s, '#5a4028');
  circle(ctx, 0, 6 * s, 10 * s); ctx.fillStyle = '#fff3cf'; ctx.fill();
  ctx.restore();
}

// the cafe floor: a warm wood plane under everyone's feet, filling to the
// canvas bottom (and well past it) so there is never a black void below any
// furniture piece, whatever the camera does.
function drawCafeFloor(ctx, floorTop = 1680) {
  const g = ctx.createLinearGradient(0, floorTop, 0, floorTop + 300);
  g.addColorStop(0, '#caa06a'); g.addColorStop(1, '#b5885a');
  ctx.fillStyle = g; ctx.fillRect(-2000, floorTop, 5080, 3000);
  ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(-2000, floorTop, 5080, 14);
}

// a standalone service counter: a furniture box sitting flush on the floor,
// occupying [x0, x1]. Characters stand BESIDE it (not behind it), so there is
// no draw-order/occlusion dependency between the counter and the cast.
function drawServiceCounter(ctx, x0, x1, floorTop = 1680, h = 250) {
  const top = floorTop - h;
  rrect(ctx, x0, top, x1 - x0, h, 0); fillStroke(ctx, '#a9683e', 8, '#5a3a22');
  ctx.save(); rrect(ctx, x0, top, x1 - x0, h, 0); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(x0, top, x1 - x0, 26);
  ctx.fillStyle = 'rgba(40,15,0,.18)'; ctx.fillRect(x0, top + h - 26, x1 - x0, 26);
  ctx.restore();
  rrect(ctx, x0, top - 18, x1 - x0, 20, 6); fillStroke(ctx, '#e9c89a', 6, '#5a3a22');
  return top; // the counter's own top surface y, for placing props on it
}

// glass cookie jar: fill in [0,1] controls how many cookies are visible (1 = full, 0 = empty)
function drawCookieJar(ctx, x, y, s, fill = 1, t = 0, wobble = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = 1.4 + Math.sin(t * 2) * wobble * .02;
  ctx.rotate(Math.sin(t * 2 + 3) * wobble * .015);
  // jar body (glass)
  ctx.beginPath(); ctx.moveTo(-70 * w, 0); ctx.lineTo(-78 * w, -140); ctx.quadraticCurveTo(-78 * w, -160, -58 * w, -160);
  ctx.lineTo(58 * w, -160); ctx.quadraticCurveTo(78 * w, -160, 78 * w, -140); ctx.lineTo(70 * w, 0); ctx.closePath();
  fillStroke(ctx, 'rgba(210,230,240,.35)', 6, '#5a4028');
  // lid
  rrect(ctx, -66 * w, -186, 132 * w, 30, 10); fillStroke(ctx, '#c97b52', 5, '#5a3a22');
  circle(ctx, 0, -192, 10); fillStroke(ctx, '#a9683e', 4, '#5a3a22');
  // cookies stacked, count scales with fill
  const maxCookies = 6; const n = Math.round(maxCookies * clamp(fill));
  ctx.save(); ctx.beginPath(); ctx.moveTo(-70 * w, 0); ctx.lineTo(-78 * w, -140); ctx.quadraticCurveTo(-78 * w, -160, -58 * w, -160);
  ctx.lineTo(58 * w, -160); ctx.quadraticCurveTo(78 * w, -160, 78 * w, -140); ctx.lineTo(70 * w, 0); ctx.closePath(); ctx.clip();
  for (let i = 0; i < n; i++) {
    const cy = -18 - i * 24;
    const cx = (i % 2 ? 1 : -1) * 10 * w;
    circle(ctx, cx, cy, 34 * w); fillStroke(ctx, '#d9a066', 4, '#8a5a30');
    ctx.save(); circle(ctx, cx, cy, 34 * w); ctx.clip();
    for (let k = 0; k < 5; k++) { circle(ctx, cx - 20 + k * 10 * (k % 2 ? 1 : -1), cy - 10 + (k % 3) * 10, 4); ctx.fillStyle = '#5a3420'; ctx.fill(); }
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

// coffee machine with idle steam
function drawCoffeeMachine(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -70, -220, 140, 220, 14); fillStroke(ctx, '#6a4a3a', 7, '#3a2418');
  rrect(ctx, -50, -200, 100, 60, 8); fillStroke(ctx, '#2a2a2a', 4);
  circle(ctx, -30, -90, 12); fillStroke(ctx, '#caa15a', 3);
  circle(ctx, 10, -90, 12); fillStroke(ctx, '#caa15a', 3);
  rrect(ctx, -14, -40, 28, 40, 4); fillStroke(ctx, '#2a2a2a', 3);
  ctx.restore();
  // steam puffs, looping on a hidden-delay cycle
  for (let i = 0; i < 2; i++) {
    const cyc = (t * .25 + i * .5) % 1;
    const py = y - 240 * s - cyc * 90 * s;
    const pa = (1 - cyc) * .5;
    puff(ctx, x - 20 * s + Math.sin(t + i) * 8, py, 20 * s * (1 + cyc * .6), t, '#fdf8ee', 10 + i, pa);
  }
}

// small café door-bell, idle sway
function drawDoorBell(ctx, x, y, s, t) {
  const sway = Math.sin(t * 2.4) * .18;
  ctx.save(); ctx.translate(x, y); ctx.rotate(sway); ctx.scale(s, s);
  line(ctx, 0, -30, 0, 0, 3, '#5a4028');
  circle(ctx, 0, 8, 10); fillStroke(ctx, '#e8c04a', 3, '#8a6a20');
  ctx.restore();
}

// shelf with mugs along the back wall
function drawShelf(ctx, x, y, w) {
  rrect(ctx, x - w / 2, y, w, 16, 4); fillStroke(ctx, '#8a5a30', 5, '#4a2c1c');
  const n = 5;
  for (let i = 0; i < n; i++) {
    const mx = x - w / 2 + (i + .5) * (w / n);
    const col = ['#e0392f', '#2f8fc9', '#3fa35b', '#f2b52a', '#7a4bc4'][i % 5];
    rrect(ctx, mx - 16, y - 34, 32, 34, 6); fillStroke(ctx, col, 4, '#2a1c14');
    rrect(ctx, mx + 12, y - 24, 10, 14, 4); fillStroke(ctx, col, 3, '#2a1c14');
  }
}

// full cafe interior assembled at depth=1 (call after sky/window at lower depth).
// floorTop: the floor's top edge. withCounter: whether this shot's composition
// includes the service-counter cluster (counter + jar + machine), which lives
// entirely to the right of the cast so there is no overlap to manage.
function drawCafeInterior(ctx, t, o = {}) {
  const floorTop = o.floorTop || 1680;
  drawShelf(ctx, 300, 560, 420);
  drawPendantLamp(ctx, 760, 120, 1, t, 1);
  drawPendantLamp(ctx, 980, 80, .85, t, 2.4);
  drawCafeFloor(ctx, floorTop);
  if (o.withCounter) {
    const counterTop = drawServiceCounter(ctx, 700, 1120, floorTop);
    drawCoffeeMachine(ctx, 1000, counterTop, 1.05, t);
    drawCookieJar(ctx, 830, counterTop, 1.1, o.jarFill != null ? o.jarFill : 1, t, 1);
  }
}

// ---------- full-screen diagram: the invisible thread snapping ----------
// a heart icon (warmth/the giver) connected to a cookie icon (the gift) by a
// glowing thread; as lt progresses the thread frays and silently snaps,
// because the gift was never *named* as a gift. One-way progression driven by
// lt (shot-local time), per the engine's lt-vs-t convention.
function drawHeartIcon(ctx, x, y, r, col = '#e0556a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(r / 60, r / 60);
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.bezierCurveTo(-60, -34, -22, -74, 0, -28);
  ctx.bezierCurveTo(22, -74, 60, -34, 0, 18);
  ctx.closePath();
  fillStroke(ctx, col, 6, '#6a1a28');
  ctx.restore();
}
function drawCookieIcon(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#d9a066', 6, '#8a5a30');
  ctx.save(); circle(ctx, x, y, r); ctx.clip();
  const R = rng(9);
  for (let k = 0; k < 8; k++) { circle(ctx, x + (R() - .5) * r * 1.4, y + (R() - .5) * r * 1.4, r * .11); ctx.fillStyle = '#5a3420'; ctx.fill(); }
  ctx.restore();
}
function drawThreadDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  // backdrop
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6ecd9'); g.addColorStop(1, '#efd9ba');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'A GIFT, UNNAMED', W / 2, 310, 72, '#3a2418', '#fff', 10, 'Poppins', 800);

  const p = clamp(lt / dur); // 0 -> freshly given, 1 -> fully snapped
  const hx = 330, cx = 750, cy = 900;
  drawHeartIcon(ctx, hx, cy, 130, '#e0556a');
  drawCookieIcon(ctx, cx, cy, 110);
  text(ctx, 'WARMTH', hx, cy + 200, 44, '#3a2418', '#fff', 7);
  text(ctx, 'EXPECTATION', cx, cy + 200, 44, '#3a2418', '#fff', 7);

  // thread: starts whole, frays into strands, then a final snap gap opens
  const fray = clamp(p / .7);
  const snapGap = clamp((p - .75) / .25) * 90;
  const midx = (hx + cx) / 2, leftEdge = hx + 140, rightEdge = cx - 120;
  const strands = 5;
  for (let i = 0; i < strands; i++) {
    const wob = Math.sin(t * 3 + i * 1.7) * fray * 14;
    const yOff = (i - (strands - 1) / 2) * (6 + fray * 16);
    ctx.beginPath();
    ctx.moveTo(leftEdge, cy + yOff);
    const gapHalf = snapGap / 2;
    ctx.lineTo(midx - gapHalf - wob, cy + yOff + wob * .4);
    ctx.stroke();
    if (snapGap > 1) {
      ctx.beginPath();
      ctx.moveTo(midx + gapHalf + wob, cy + yOff - wob * .4);
      ctx.lineTo(rightEdge, cy + yOff);
    }
    ctx.lineWidth = 5; ctx.strokeStyle = `rgba(230,180,90,${1 - fray * .35})`; ctx.lineCap = 'round'; ctx.stroke();
  }
  // glow along the thread, dimming as it frays
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const glowA = (1 - fray * .6) * .5;
  const gg = ctx.createLinearGradient(leftEdge, cy, rightEdge, cy);
  gg.addColorStop(0, `rgba(255,220,140,${glowA})`); gg.addColorStop(1, `rgba(255,220,140,${glowA})`);
  ctx.strokeStyle = gg; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(leftEdge, cy); ctx.lineTo(rightEdge, cy); ctx.stroke();
  ctx.restore();

  const readout = p < .5 ? 'STILL HOLDING' : (p < .9 ? 'FRAYING QUIETLY' : 'SNAPPED');
  text(ctx, readout, W / 2, 1470, 56, p < .5 ? '#3a8a52' : (p < .9 ? '#c97b22' : '#c0392b'), '#fff', 8, 'Poppins', 800);
}
