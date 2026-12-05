// ---------- time-speeds-up: environment & props (env2.js) ----------

// warm cream study wall with a wainscot band
function drawStudyWall(ctx, t) {
  const g = ctx.createLinearGradient(0, -400, 0, 1100);
  g.addColorStop(0, '#f3e8d2'); g.addColorStop(1, '#e8d8b8');
  ctx.fillStyle = g; ctx.fillRect(-2000, -2400, 5080, 6200);
  ctx.fillStyle = '#b89368'; ctx.fillRect(-2000, 740, 5080, 40);
  ctx.fillStyle = '#d8c296'; ctx.fillRect(-2000, 780, 5080, 2000);
}

function drawStudyWindow(ctx, x, y, w, h, t) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, 16); fillStroke(ctx, '#f7efe0', 8, '#6a4a2a');
  ctx.save(); rrect(ctx, x - w / 2 + 10, y - h / 2 + 10, w - 20, h - 20, 8); ctx.clip();
  const g = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
  g.addColorStop(0, '#9fb6d8'); g.addColorStop(1, '#d8e4f0');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  // drifting dust motes in the light
  for (let i = 0; i < 6; i++) {
    const mx = x - w / 2 + ((t * 10 + i * 70) % w);
    const my = y - h / 2 + 30 + i * 28 + Math.sin(t * 1.1 + i) * 10;
    circle(ctx, mx, my, 2.4); ctx.fillStyle = `rgba(255,250,230,${.35 + .2 * Math.sin(t * 2 + i)})`; ctx.fill();
  }
  ctx.restore();
  line(ctx, x, y - h / 2 + 8, x, y + h / 2 - 8, 9, '#6a4a2a');
  rrect(ctx, x - w / 2, y - h / 2, w, h, 16); fillStroke(ctx, null, 8, '#4a3418');
}

function drawStudyFloor(ctx, floorTop = 1680) {
  const g = ctx.createLinearGradient(0, floorTop, 0, floorTop + 300);
  g.addColorStop(0, '#6a7fa0'); g.addColorStop(1, '#5a6d8c');
  ctx.fillStyle = g; ctx.fillRect(-2000, floorTop, 5080, 3000);
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-2000, floorTop, 5080, 12);
}

// bookshelf, placed clear of the cast's x-range
function drawBookshelf(ctx, x0, x1, floorTop = 1680, h = 520) {
  const top = floorTop - h;
  rrect(ctx, x0, top, x1 - x0, h, 8); fillStroke(ctx, '#6a4424', 7, '#3a2414');
  const shelves = 3, shelfH = h / shelves;
  const cols = ['#c0392b', '#2f8f5a', '#2f63c9', '#e9c878', '#7a4bc4', '#d97b2e'];
  let ci = 0;
  for (let s = 0; s < shelves; s++) {
    const sy = top + s * shelfH;
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(x0 + 6, sy + shelfH - 16, x1 - x0 - 12, 10);
    let bx = x0 + 16;
    while (bx < x1 - 26) {
      const bw = 16 + (ci % 3) * 6;
      rrect(ctx, bx, sy + 14, bw, shelfH - 30, 2); fillStroke(ctx, cols[ci % cols.length], 2, '#2a1c14');
      bx += bw + 6; ci++;
    }
  }
  return top;
}

// a cozy reading armchair, placed clear of the cast's x-range
function drawArmchair(ctx, x, floorTop = 1680, s = 1) {
  ctx.save(); ctx.translate(x, floorTop); ctx.scale(s, s);
  rrect(ctx, -110, -210, 220, 160, 24); fillStroke(ctx, '#8a4a3a', 7, '#4a241a');
  rrect(ctx, -130, -60, 260, 70, 18); fillStroke(ctx, '#8a4a3a', 7, '#4a241a');
  rrect(ctx, -135, -140, 30, 150, 14); fillStroke(ctx, '#7a3e30', 6, '#4a241a');
  rrect(ctx, 105, -140, 30, 150, 14); fillStroke(ctx, '#7a3e30', 6, '#4a241a');
  ctx.restore();
}

// swaying reading-lamp glow
function drawReadingLamp(ctx, x, y, t) {
  const sway = Math.sin(t * 1.3) * 6;
  line(ctx, x, y, x, y - 180, 6, '#3a2e22');
  ctx.save(); ctx.translate(x + sway, y - 190);
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.lineTo(28, -70); ctx.lineTo(-28, -70); ctx.closePath();
  fillStroke(ctx, '#e9c878', 4, '#8a6a20');
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 40, 10, 0, 40, 160);
  g.addColorStop(0, `rgba(255,230,150,${.3 + .05 * Math.sin(t * 2)})`); g.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 40, 160, 0, TAU); ctx.fill();
  ctx.restore();
}

// ticking wall clock
function drawWallClock(ctx, x, y, r, t) {
  circle(ctx, x, y, r); fillStroke(ctx, '#e9c878', 5, '#8a6a20');
  circle(ctx, x, y, r * .88); fillStroke(ctx, '#fff8e8', 3, '#8a6a20');
  const sec = t % 60, min = (t / 60) % 60;
  const ha = (min / 60) * TAU - Math.PI / 2, ma = (sec / 60) * TAU - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(ha) * r * .45, y + Math.sin(ha) * r * .45, r * .07, '#2a1c14');
  line(ctx, x, y, x + Math.cos(ma) * r * .68, y + Math.sin(ma) * r * .68, r * .035, '#8a2c1c');
  circle(ctx, x, y, r * .06); ctx.fillStyle = '#2a1c14'; ctx.fill();
}

// an open book on a side table, pages fluttering gently
function drawOpenBook(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -70, -8, 140, 14, 3); fillStroke(ctx, '#8a6a4a', 2, '#4a2c1c');
  const flutter = Math.sin(t * 3) * .06;
  ctx.save(); ctx.translate(0, -8); ctx.rotate(flutter);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-62, -4); ctx.lineTo(-62, -34); ctx.lineTo(0, -30); ctx.closePath();
  fillStroke(ctx, '#f7efe0', 2, '#c8b896');
  ctx.restore();
  ctx.save(); ctx.translate(0, -8); ctx.rotate(-flutter);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(62, -4); ctx.lineTo(62, -34); ctx.lineTo(0, -30); ctx.closePath();
  fillStroke(ctx, '#f7efe0', 2, '#c8b896');
  ctx.restore();
  ctx.restore();
}

// screen-locked HUD clock sticker with fast-sweeping hands (hero-shot teaser)
function drawFastClockHUD(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#fff8e8', 6, '#2a1c14');
  const spin = performance.now ? 0 : 0; // (unused, kept for clarity of intent)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    line(ctx, x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82, x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92, r * .05, '#2a1c14');
  }
}
function drawFastClockHands(ctx, x, y, r, t) {
  const ma = (t * 7) % TAU - Math.PI / 2; // fast minute hand
  const ha = (t * 1.6) % TAU - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(ha) * r * .45, y + Math.sin(ha) * r * .45, r * .08, '#c0392b');
  line(ctx, x, y, x + Math.cos(ma) * r * .68, y + Math.sin(ma) * r * .68, r * .04, '#2a1c14');
  circle(ctx, x, y, r * .07); ctx.fillStyle = '#2a1c14'; ctx.fill();
}

// a small travel/passport icon, standalone world-space prop (not propBehind)
function drawTravelIcon(ctx, x, y, s, t) {
  const bob = Math.sin(t * 2.2) * 6;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  rrect(ctx, -46, -62, 92, 124, 6); fillStroke(ctx, '#2f63c9', 5, '#15305a');
  circle(ctx, 0, -14, 22); fillStroke(ctx, '#e9c878', 3, '#15305a');
  text(ctx, '✈', 0, -10, 28, '#15305a', null, 0, 'Poppins', 800);
  for (let i = 0; i < 3; i++) line(ctx, -30, 30 + i * 14, 30, 30 + i * 14, 3, 'rgba(255,255,255,.4)');
  ctx.restore();
}

// full interior assembly at depth=1
function studyInterior(ctx, t, o = {}) {
  const floorTop = o.floorTop || 1680;
  drawStudyFloor(ctx, floorTop);
  drawWallClock(ctx, 860, 420, 86, t);
  if (o.shelf) drawBookshelf(ctx, 760, 1040, floorTop, 520);
  if (o.chair) drawArmchair(ctx, 150, floorTop, 1.05);
  if (o.lamp) drawReadingLamp(ctx, 870, floorTop - 420, t);
  if (o.book) drawOpenBook(ctx, 210, floorTop - 60, 1, t);
}

// ---------- full-screen diagram 1: proportional-year wedges (age 5 vs age 40) ----------
function drawProportionDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f3e8d2'); g.addColorStop(1, '#e0cc9e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'ONE YEAR OF YOUR LIFE', W / 2, 300, 64, '#3a2414', '#fff', 8, 'Poppins', 800);

  const p = clamp(lt / dur);
  function wedge(cx, cy, r, pct, label, col) {
    const sweep = pct * TAU * clamp(p * 1.3);
    circle(ctx, cx, cy, r); fillStroke(ctx, '#f7efe0', 5, '#8a6a4a');
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + sweep); ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
    text(ctx, label, cx, cy + r + 70, 40, '#3a2414', '#fff', 5, 'Poppins', 800);
    const pctNum = pct * 100, pctStr = (pctNum % 1 === 0) ? pctNum + '%' : pctNum.toFixed(1) + '%';
    text(ctx, pctStr, cx, cy, 50, '#2a1c14', '#fff', 6, 'Poppins', 800);
  }
  wedge(330, 950, 190, .20, 'AGE 5', '#c0392b');
  wedge(750, 950, 190, .025, 'AGE 40', '#2f63c9');

  const readout = p < .6 ? 'SAME ONE YEAR' : 'A SHRINKING SLICE OF LIFE';
  text(ctx, readout, W / 2, 1470, 54, '#3a2414', '#fff', 8, 'Poppins', 800);
}

// ---------- full-screen diagram 2: the brain stamps novel moments ----------
function drawMemoryStampDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e8f0f6'); g.addColorStop(1, '#cfe0ee');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'YOUR BRAIN TIMESTAMPS MEMORIES', W / 2, 300, 56, '#1c2a3a', '#fff', 7, 'Poppins', 800);

  const cx = 540, cy = 950, r = 300;
  // brain silhouette: lobed top, a stem beneath, split into two hemispheres
  ctx.beginPath();
  ctx.moveTo(cx - r * .98, cy + r * .1);
  ctx.bezierCurveTo(cx - r * 1.05, cy - r * .55, cx - r * .55, cy - r * .95, cx - r * .15, cy - r * .8);
  ctx.bezierCurveTo(cx + r * .05, cy - r * 1.0, cx + r * .55, cy - r * .9, cx + r * .7, cy - r * .5);
  ctx.bezierCurveTo(cx + r * 1.05, cy - r * .4, cx + r * 1.05, cy + r * .25, cx + r * .75, cy + r * .45);
  ctx.bezierCurveTo(cx + r * .7, cy + r * .78, cx + r * .3, cy + r * .95, cx + r * .05, cy + r * .78);
  ctx.bezierCurveTo(cx - r * .05, cy + r * .95, cx - r * .5, cy + r * .9, cx - r * .6, cy + r * .6);
  ctx.bezierCurveTo(cx - r * .95, cy + r * .5, cx - r * 1.05, cy + r * .3, cx - r * .98, cy + r * .1);
  ctx.closePath();
  fillStroke(ctx, '#f0c4ab', 7, '#8a5a3a');
  // brainstem
  rrect(ctx, cx - r * .09, cy + r * .72, r * .18, r * .3, r * .08); fillStroke(ctx, '#f0c4ab', 6, '#8a5a3a');
  // center fissure splitting the two hemispheres
  ctx.beginPath(); ctx.moveTo(cx, cy - r * .78); ctx.quadraticCurveTo(cx + r * .04, cy, cx, cy + r * .76);
  ctx.lineWidth = 6; ctx.strokeStyle = '#8a5a3a'; ctx.stroke();
  // a few curved gyrus/sulcus folds per hemisphere so it reads as a brain, not an egg
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(138,90,58,.55)';
  [[-1, -.5], [-1, -.1], [-1, .35], [1, -.55], [1, -.15], [1, .3]].forEach(([side, oy]) => {
    ctx.beginPath();
    ctx.moveTo(cx + side * r * .12, cy + r * oy);
    ctx.quadraticCurveTo(cx + side * r * .5, cy + r * oy - r * .1, cx + side * r * .78, cy + r * oy + r * .08);
    ctx.stroke();
  });

  const p = clamp(lt / dur);
  const seedPts = [[-.5, -.4], [.3, -.5], [-.3, .1], [.4, .2], [-.1, -.1], [.1, .45], [-.45, .35]];
  const nShow = Math.floor(p * seedPts.length);
  for (let i = 0; i < nShow; i++) {
    const [ox, oy] = seedPts[i];
    const sx = cx + ox * r, sy = cy + oy * r * .82;
    const pop = clamp((p * seedPts.length - i));
    const sc = lerp(0, 1, backOut(clamp(pop)));
    ctx.save(); ctx.translate(sx, sy); ctx.scale(sc, sc);
    burst(ctx, 0, 0, 26, 9, '#ffd23a', 10 + i);
    ctx.restore();
  }
  const readout = p < .5 ? 'NEW MOMENTS GET STAMPED' : 'ROUTINE ONES DON’T';
  text(ctx, readout, W / 2, 1470, 54, '#1c2a3a', '#fff', 8, 'Poppins', 800);
}

// ---------- full-screen diagram 3: a routine week compresses ----------
function drawRoutineWeekDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#dfe3e6'); g.addColorStop(1, '#c6cdd2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'A ROUTINE WEEK, LOOKING BACK', W / 2, 300, 50, '#2a2e32', '#fff', 7, 'Poppins', 800);

  const p = clamp(lt / dur);
  const fullW = 760, x0 = 540 - fullW / 2, y = 950, h = 120;
  const w = lerp(fullW, fullW * .12, easeOut(p));
  rrect(ctx, 540 - w / 2, y - h / 2, w, h, 14); fillStroke(ctx, '#9aa3a8', 5, '#4a5054');
  for (let i = 0; i < 7; i++) {
    const a = 1 - p;
    if (a <= 0) continue;
    const dx = 540 - w / 2 + (i + .5) * (w / 7);
    line(ctx, dx, y - h / 2 + 14, dx, y + h / 2 - 14, 2, `rgba(255,255,255,${.5 * a})`);
  }
  const readout = p < .5 ? 'SEVEN ORDINARY DAYS' : 'IT BARELY LEFT A MARK';
  text(ctx, readout, W / 2, 1470, 54, '#2a2e32', '#fff', 8, 'Poppins', 800);
}

// ---------- full-screen diagram 4: split-screen, routine vs. novel week ----------
function drawSplitWeekDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const p = clamp(lt / dur);
  // left half: compressed grey routine week
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
  const g1 = ctx.createLinearGradient(0, 0, 0, H); g1.addColorStop(0, '#dfe3e6'); g1.addColorStop(1, '#c6cdd2');
  ctx.fillStyle = g1; ctx.fillRect(0, 0, W / 2, H);
  const w1 = lerp(300, 60, easeOut(p));
  rrect(ctx, 270 - w1 / 2, 900, w1, 110, 12); fillStroke(ctx, '#9aa3a8', 5, '#4a5054');
  text(ctx, 'ROUTINE WEEK', 270, 1100, 36, '#2a2e32', '#fff', 5, 'Poppins', 800);
  ctx.restore();
  // right half: stretched bright novel week, stamped with sparks
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
  const g2 = ctx.createLinearGradient(0, 0, 0, H); g2.addColorStop(0, '#fff3d0'); g2.addColorStop(1, '#ffe2a0');
  ctx.fillStyle = g2; ctx.fillRect(W / 2, 0, W / 2, H);
  const w2 = lerp(300, 620, easeOut(p));
  rrect(ctx, 810 - w2 / 2, 900, w2, 110, 12); fillStroke(ctx, '#f2b52a', 5, '#8a6a20');
  const stamps = Math.floor(p * 6);
  for (let i = 0; i < stamps; i++) {
    const sx = 810 - w2 / 2 + 30 + i * (w2 / 6);
    burst(ctx, sx, 955, 20, 8, '#ffd23a', 20 + i);
  }
  text(ctx, 'NOVEL WEEK', 810, 1100, 36, '#8a6020', '#fff', 5, 'Poppins', 800);
  ctx.restore();
  // wavy divider
  ctx.beginPath(); ctx.moveTo(W / 2, 0);
  for (let y = 0; y <= H; y += 40) ctx.lineTo(W / 2 + Math.sin(y * .02 + t * 2) * 10, y);
  ctx.lineWidth = 8; ctx.strokeStyle = '#2a1c14'; ctx.stroke();

  const readout = p < .5 ? 'SAME SEVEN DAYS' : 'ONE STRETCHES IN MEMORY';
  text(ctx, readout, W / 2, 1470, 50, '#2a1c14', '#fff', 7, 'Poppins', 800);
}
