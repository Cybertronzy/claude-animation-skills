// ---------- boots-theory: environment & props (env2.js) ----------

// warm leather-tan shop wall, brass trim band
function drawShopWall(ctx, t) {
  const g = ctx.createLinearGradient(0, -400, 0, 1100);
  g.addColorStop(0, '#e8d3ab'); g.addColorStop(1, '#dcc090');
  ctx.fillStyle = g; ctx.fillRect(-2000, -2400, 5080, 6200);
  ctx.fillStyle = '#8a5a30'; ctx.fillRect(-2000, 760, 5080, 50);
  ctx.fillStyle = '#d4a86a'; ctx.fillRect(-2000, 810, 5080, 2000);
}

function drawShopWindow(ctx, x, y, w, h, t) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, 16); fillStroke(ctx, '#f7efe0', 8, '#6a4424');
  ctx.save(); rrect(ctx, x - w / 2 + 10, y - h / 2 + 10, w - 20, h - 20, 8); ctx.clip();
  const g = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
  g.addColorStop(0, '#f0e3bd'); g.addColorStop(1, '#fff8e8');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  const bx = x + Math.sin(t * .18) * w * .15;
  ctx.globalCompositeOperation = 'lighter';
  const bg = ctx.createLinearGradient(bx - 55, y - h / 2, bx + 55, y + h / 2);
  bg.addColorStop(0, 'rgba(255,240,190,0)'); bg.addColorStop(.5, 'rgba(255,240,190,.45)'); bg.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = bg; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.restore();
  line(ctx, x, y - h / 2 + 8, x, y + h / 2 - 8, 9, '#6a4424');
  rrect(ctx, x - w / 2, y - h / 2, w, h, 16); fillStroke(ctx, null, 8, '#4a2e18');
}

// brass wall clock, ticking
function drawClock(ctx, x, y, r, t) {
  circle(ctx, x, y, r); fillStroke(ctx, '#e9c878', 5, '#8a6a20');
  circle(ctx, x, y, r * .88); fillStroke(ctx, '#fff8e8', 3, '#8a6a20');
  const sec = t % 60, min = (t / 60) % 60;
  const ha = (min / 60) * Math.PI * 2 - Math.PI / 2, ma = (sec / 60) * Math.PI * 2 - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(ha) * r * .45, y + Math.sin(ha) * r * .45, r * .07, '#2a1c14');
  line(ctx, x, y, x + Math.cos(ma) * r * .68, y + Math.sin(ma) * r * .68, r * .035, '#8a2c1c');
  circle(ctx, x, y, r * .06); ctx.fillStyle = '#2a1c14'; ctx.fill();
}

// swaying OPEN sign hanging from a hook
function drawOpenSign(ctx, x, y, s, t) {
  const sway = Math.sin(t * 1.6) * .1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(sway); ctx.scale(s, s);
  line(ctx, 0, -40, 0, -10, 3, '#5a4028');
  rrect(ctx, -60, -10, 120, 46, 8); fillStroke(ctx, '#c0392b', 4, '#5a1810');
  text(ctx, 'OPEN', 0, 15, 30, '#fff8e8', '#5a1810', 3, 'Poppins', 800);
  ctx.restore();
}

// floor + counter, counter kept clear of the cast's x-range (see shots.js)
function drawShopFloor(ctx, floorTop = 1680) {
  const g = ctx.createLinearGradient(0, floorTop, 0, floorTop + 300);
  g.addColorStop(0, '#b98a52'); g.addColorStop(1, '#a3763e');
  ctx.fillStyle = g; ctx.fillRect(-2000, floorTop, 5080, 3000);
  ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(-2000, floorTop, 5080, 12);
}
function drawShopCounter(ctx, x0, x1, floorTop = 1680, h = 240) {
  const top = floorTop - h;
  rrect(ctx, x0, top, x1 - x0, h, 0); fillStroke(ctx, '#8a5a30', 7, '#4a2c1c');
  ctx.save(); rrect(ctx, x0, top, x1 - x0, h, 0); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(x0, top, x1 - x0, 22);
  ctx.restore();
  rrect(ctx, x0, top - 16, x1 - x0, 18, 5); fillStroke(ctx, '#e4c48a', 5, '#4a2c1c');
  return top;
}

// a boot, worn (torn=1) or polished (torn=0); drawn in WORLD units when used
// as a free-standing prop, so its own s acts like a normal world-pixel scale.
function drawBoot(ctx, x, y, s, torn = 0, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  ctx.beginPath();
  ctx.moveTo(-.5, 0); ctx.lineTo(-.5, -.55); ctx.quadraticCurveTo(-.5, -.75, -.3, -.78);
  ctx.lineTo(.05, -.78); ctx.quadraticCurveTo(.15, -.6, .55, -.42);
  ctx.quadraticCurveTo(.68, -.36, .68, -.2); ctx.lineTo(.68, 0); ctx.closePath();
  fillStroke(ctx, torn ? '#8a6038' : '#5a3418', .035, '#2a1808');
  // sole
  ctx.beginPath(); ctx.moveTo(-.5, 0); ctx.lineTo(.68, 0); ctx.lineTo(.68, .09); ctx.lineTo(-.5, .09); ctx.closePath();
  fillStroke(ctx, '#2a1c14', .02);
  if (torn) {
    // cracked sole peeling + scuff marks
    ctx.beginPath(); ctx.moveTo(.1, .09); ctx.quadraticCurveTo(.22, .2, .4, .1); ctx.lineWidth = .02; ctx.strokeStyle = '#1a120c'; ctx.stroke();
    for (let i = 0; i < 3; i++) { line(ctx, -.3 + i * .25, -.3, -.2 + i * .25, -.15, .015, '#2a1c10'); }
  } else {
    // polished shine
    ctx.beginPath(); ctx.ellipse(-.1, -.4, .12, .22, -.3, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
    circle(ctx, .3, -.7, .035); fillStroke(ctx, '#e9c878', .01, '#8a6a20');
    circle(ctx, .15, -.68, .035); fillStroke(ctx, '#e9c878', .01, '#8a6a20');
  }
  ctx.restore();
}

// a small price tag on a string
function drawPriceTag(ctx, x, y, s, amount, t) {
  const sway = Math.sin(t * 2 + x) * .08;
  ctx.save(); ctx.translate(x, y); ctx.rotate(sway); ctx.scale(s, s);
  line(ctx, 0, -18, 0, -4, 2, '#8a6a4a');
  ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(10, -4); ctx.lineTo(26, 14); ctx.lineTo(-10, 32); ctx.lineTo(-26, 14); ctx.closePath();
  fillStroke(ctx, '#f7efe0', 3, '#8a6a4a');
  circle(ctx, -10, 6, 4); fillStroke(ctx, '#8a6a4a', 1.5);
  text(ctx, '$' + amount, 0, 16, 22, '#2a1c14', null, 0, 'Poppins', 800);
  ctx.restore();
}

// full cafe-style shop interior assembled at depth=1
function drawShopInterior(ctx, t, o = {}) {
  const floorTop = o.floorTop || 1680;
  drawClock(ctx, 820, 420, 90, t);
  drawShopFloor(ctx, floorTop);
  if (o.withCounter) {
    const counterTop = drawShopCounter(ctx, 700, 1140, floorTop);
    if (o.bootsOnCounter) {
      drawBoot(ctx, 820, counterTop, 190, 1, 1);
      drawBoot(ctx, 1010, counterTop, 190, 0, -1);
    }
  }
}

// ---------- full-screen diagram 1: cost-over-time crossover chart ----------
function drawCostDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6ecd4'); g.addColorStop(1, '#e8d2a0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'COST OVER TEN YEARS', W / 2, 300, 68, '#3a2414', '#fff', 9, 'Poppins', 800);

  const p = clamp(lt / dur);
  const ox = 180, oy = 1150, ax = 760, ay = 550; // axis extents
  line(ctx, ox, oy, ox + ax, oy, 5, '#5a4028'); // x axis
  line(ctx, ox, oy, ox, oy - ay, 5, '#5a4028'); // y axis
  text(ctx, 'YEARS', ox + ax / 2, oy + 60, 34, '#5a4028', '#fff', 5);

  // cheap-boot: step function rising with each rebuy (10 steps over 10 years)
  const steps = 10;
  ctx.beginPath();
  let cx0 = ox, cy0 = oy;
  ctx.moveTo(cx0, cy0);
  for (let i = 1; i <= steps; i++) {
    const frac = i / steps;
    if (frac > p * 1.05) break;
    const x1 = ox + ax * frac;
    const yLevel = oy - (ay * .92) * (i / steps);
    ctx.lineTo(x1, cy0); ctx.lineTo(x1, yLevel);
    cy0 = yLevel;
  }
  ctx.lineWidth = 7; ctx.strokeStyle = '#c0392b'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();

  // nice-boot: flat low line (one purchase, never rebought)
  const niceY = oy - ay * .46;
  const niceX = ox + ax * clamp(p * 1.05);
  line(ctx, ox, niceY, niceX, niceY, 7, '#2f8f5a');

  // labels that pop in once each line is drawing - kept at opposite ends of the
  // chart horizontally (not just different y) so they can never overlap even
  // when the two lines' heights converge
  if (p > .15) text(ctx, 'CHEAP BOOTS', ox + 110, oy - ay * .2, 34, '#c0392b', '#fff', 5, 'Poppins', 800);
  if (p > .5) text(ctx, 'NICE BOOTS', ox + ax - 110, niceY - 40, 34, '#2f8f5a', '#fff', 5, 'Poppins', 800);

  const readout = p < .4 ? 'BOTH LOOK FINE AT FIRST' : (p < .85 ? 'CHEAP IS CATCHING UP' : 'CHEAP COST MORE OVERALL');
  text(ctx, readout, W / 2, 1470, 54, '#3a2414', '#fff', 8, 'Poppins', 800);
}

// ---------- full-screen diagram 2: the poverty trap cycle ----------
function drawTrapDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#efe0c0'); g.addColorStop(1, '#d9bd84');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'THE TRAP', W / 2, 300, 72, '#3a2414', '#fff', 10, 'Poppins', 800);

  const p = clamp(lt / dur);
  const cx = 540, cy = 950, r = 260;
  // spiral drain rings, fading inward
  for (let i = 0; i < 5; i++) {
    const rr = r * (1 - i * .17);
    const a = p < 1 ? clamp(1 - i * .18) : .3;
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(90,60,30,${.35 * a})`; ctx.stroke();
  }
  // a coin spiraling inward and down, driven by lt (one-way)
  const spiralT = clamp(p);
  const ang = spiralT * Math.PI * 6;
  const rad = r * (1 - spiralT * .85);
  const px = cx + Math.cos(ang) * rad, py = cy + Math.sin(ang) * rad * .6 - spiralT * 40;
  circle(ctx, px, py, 34); fillStroke(ctx, '#e9c878', 4, '#8a6a20');
  text(ctx, '$', px, py + 10, 30, '#8a6a20', null, 0, 'Poppins', 800);

  const readout = p < .5 ? 'SPEND TO SURVIVE' : (p < .9 ? 'NOTHING LEFT TO SAVE' : 'NO WAY OUT');
  text(ctx, readout, W / 2, 1470, 54, '#3a2414', '#fff', 8, 'Poppins', 800);
}
