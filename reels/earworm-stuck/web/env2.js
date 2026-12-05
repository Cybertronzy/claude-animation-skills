// ---------- earworm-stuck: environment & props (env2.js) ----------

// warm wood-paneled den wall, string-light garland along the top
function drawDenWall(ctx, t) {
  const g = ctx.createLinearGradient(0, -400, 0, 1100);
  g.addColorStop(0, '#5a3a28'); g.addColorStop(1, '#3f2a1c');
  ctx.fillStyle = g; ctx.fillRect(-2000, -2400, 5080, 6200);
  // plank seams
  ctx.strokeStyle = 'rgba(0,0,0,.14)'; ctx.lineWidth = 3;
  for (let y = -300; y < 1100; y += 160) { ctx.beginPath(); ctx.moveTo(-2000, y); ctx.lineTo(3080, y); ctx.stroke(); }
  ctx.fillStyle = '#caa06a'; ctx.fillRect(-2000, 770, 5080, 40);
}

// a swagged string-light garland with gently pulsing warm bulbs
function drawStringLights(ctx, x0, x1, y, sag, t) {
  const n = 9;
  ctx.beginPath(); ctx.moveTo(x0, y);
  ctx.quadraticCurveTo((x0 + x1) / 2, y + sag, x1, y);
  ctx.lineWidth = 4; ctx.strokeStyle = '#2a1c14'; ctx.stroke();
  for (let i = 0; i <= n; i++) {
    const f = i / n;
    const bx = lerp(x0, x1, f);
    const by = y + sag * Math.sin(f * Math.PI);
    const pulse = .6 + .4 * Math.sin(t * 2.4 + i * 1.1);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const gg = ctx.createRadialGradient(bx, by + 10, 1, bx, by + 10, 26);
    gg.addColorStop(0, `rgba(255,224,150,${.75 * pulse})`); gg.addColorStop(1, 'rgba(255,224,150,0)');
    ctx.fillStyle = gg; ctx.fillRect(bx - 26, by - 16, 52, 52);
    ctx.restore();
    circle(ctx, bx, by + 10, 7); fillStroke(ctx, '#f6d98a', 2, '#8a6a20');
  }
}

// record shelf with a row of vinyl sleeves, drawn as a simple background prop
function drawRecordShelf(ctx, x0, x1, y, h) {
  rrect(ctx, x0, y, x1 - x0, h, 6); fillStroke(ctx, '#6a4424', 6, '#2a1808');
  const n = Math.floor((x1 - x0) / 46);
  const cols = ['#c0392b', '#2f6fa0', '#3fa35b', '#e8963a', '#7a4bc4', '#caa06a'];
  for (let i = 0; i < n; i++) {
    const sx = x0 + 14 + i * 46;
    rrect(ctx, sx, y + 10, 36, h - 20, 2);
    fillStroke(ctx, cols[i % cols.length], 1.5, '#1a120c');
  }
}

// floor
function drawDenFloor(ctx, floorTop = 1680) {
  const g = ctx.createLinearGradient(0, floorTop, 0, floorTop + 300);
  g.addColorStop(0, '#9a6a3a'); g.addColorStop(1, '#7a4f28');
  ctx.fillStyle = g; ctx.fillRect(-2000, floorTop, 5080, 3000);
  ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(-2000, floorTop, 5080, 10);
}

// a small round side-table the radio sits on, kept clear of the cast's x-range
function drawSideTable(ctx, x, topY, w = 260, legH = 220) {
  ellipse(ctx, x, topY, w / 2, w / 7); fillStroke(ctx, '#8a5a30', 5, '#3f2a1c');
  for (const dx of [-1, 1]) line(ctx, x + dx * w * .32, topY + 10, x + dx * w * .22, topY + legH, 10, '#5a3a20');
  return topY;
}

// vintage radio prop: rounded wood cabinet, large circular fabric speaker
// grille (concentric weave rings), two round knobs, a thin backlit dial strip,
// a short stub antenna - reference-checked against real retro table-radio
// listings (fan/circular fabric grille dominating the front, wood case,
// paired knobs below, a glass dial strip) before writing this.
// Drawn directly in WORLD space (never through prop/propBehind), taking an
// ordinary world-pixel x,y,s like any other standalone prop.
function drawRadio(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // cabinet
  rrect(ctx, -1, -.85, 2, 1.7, .16); fillStroke(ctx, '#7a4f28', .035, '#2a1808');
  shadeShape(ctx, () => rrect(ctx, -1, -.85, 2, 1.7, .16), 1, .16, .4, [-1, -.85, 2, 1.7]);
  // stub antenna
  line(ctx, .72, -.85, .9, -1.35, .035, '#c9c2b4');
  circle(ctx, .9, -1.37, .035); fillStroke(ctx, '#c9c2b4', .01, '#8a8478');
  // speaker grille (large circle, woven texture)
  circle(ctx, 0, -.15, .62); fillStroke(ctx, '#2a1c14', .03, '#1a120c');
  ctx.save(); circle(ctx, 0, -.15, .6); ctx.clip();
  ctx.strokeStyle = 'rgba(210,180,130,.5)'; ctx.lineWidth = .015;
  for (let r = .08; r < .62; r += .09) { ctx.beginPath(); ctx.arc(0, -.15, r, 0, TAU); ctx.stroke(); }
  for (let a = 0; a < TAU; a += Math.PI / 10) { ctx.beginPath(); ctx.moveTo(0, -.15); ctx.lineTo(Math.cos(a) * .62, -.15 + Math.sin(a) * .62); ctx.stroke(); }
  ctx.restore();
  // dial strip
  rrect(ctx, -.78, .55, 1.56, .22, .05); fillStroke(ctx, '#e9dfc4', .02, '#5a4028');
  ctx.save(); rrect(ctx, -.78, .55, 1.56, .22, .05); ctx.clip();
  for (let i = -6; i <= 6; i++) line(ctx, i * .11, .58, i * .11, .74, .01, '#8a7a5a');
  const needleX = Math.sin(t * .7) * .55;
  line(ctx, needleX, .55, needleX, .77, .015, '#c0392b');
  ctx.restore();
  // knobs
  for (const kx of [-.42, .42]) { circle(ctx, kx, .9, .13); fillStroke(ctx, '#c9a860', .02, '#6a5020'); circle(ctx, kx, .9, .04); fillStroke(ctx, '#5a4020', .008); }
  ctx.restore();
}

// a musical note icon, used as the "earworm" orbiting token
function drawNote(ctx, x, y, s, rot, col = '#2a9d94') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  circle(ctx, -.26, .32, .26); fillStroke(ctx, col, .035, '#1a2824');
  line(ctx, 0, .32, 0, -.55, .07, col);
  ctx.beginPath(); ctx.moveTo(0, -.55); ctx.quadraticCurveTo(.34, -.5, .3, -.14); ctx.quadraticCurveTo(.26, -.34, 0, -.32); ctx.closePath();
  fillStroke(ctx, col, .025, '#1a2824');
  ctx.restore();
}

// a simple checklist chip - 'open' (pulsing, unfinished) or 'done' (calm, checked)
// x,y: pixel center; w: pixel width of the chip (plain screen-pixel coords, no local-unit scale)
function drawChecklistChip(ctx, x, y, w, label, state, t) {
  const h = 150;
  const pulse = state === 'open' ? .5 + .5 * Math.sin(t * 5) : 0;
  rrect(ctx, x - w / 2, y - h / 2, w, h, 32);
  fillStroke(ctx, state === 'open' ? `rgba(224,57,47,${.14 + .12 * pulse})` : 'rgba(47,143,90,.16)', 4, state === 'open' ? '#c0392b' : '#2f8f5a');
  const cx = x - w / 2 + 90, cy = y;
  circle(ctx, cx, cy, 46);
  fillStroke(ctx, state === 'open' ? '#f6f1e8' : '#2f8f5a', 4, state === 'open' ? '#c0392b' : '#1e5a38');
  if (state === 'done') { line(ctx, cx - 20, cy, cx - 4, cy + 20, 7, '#fff'); line(ctx, cx - 4, cy + 20, cx + 26, cy - 24, 7, '#fff'); }
  text(ctx, label, cx + 80, y, 46, '#2a1c14', null, 0, 'Poppins', 800, 'left');
}

// ---------- full-screen diagram 1: the incomplete loop ----------
function drawIncompleteLoopDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f2a3a'); g.addColorStop(1, '#1c1826');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'AN UNFINISHED LOOP', W / 2, 300, 62, '#f6f1e8', '#1a1420', 8, 'Poppins', 800);

  const cx = 540, cy = 950, r = 300;
  const gapStart = -Math.PI / 2 - .5, gapEnd = -Math.PI / 2 + .5; // small gap at top
  ctx.beginPath(); ctx.arc(cx, cy, r, gapEnd, gapStart + TAU);
  ctx.lineWidth = 10; ctx.strokeStyle = '#5a4f78'; ctx.lineCap = 'round'; ctx.stroke();

  // note travels the arc, hits the gap, bounces back rather than completing
  const p = clamp(lt / dur);
  const cycle = (p * 2.2) % 1;
  const forward = cycle < .7;
  const travel = forward ? cycle / .7 : 1 - (cycle - .7) / .3;
  const ang = gapEnd + travel * (TAU - 1);
  const nx = cx + Math.cos(ang) * r, ny = cy + Math.sin(ang) * r;
  drawNote(ctx, nx, ny, 90, ang + Math.PI / 2, '#2a9d94');

  // the gap itself, pulsing
  const pulse = .5 + .5 * Math.sin(t * 4);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const gg = ctx.createRadialGradient(cx, cy - r, 2, cx, cy - r, 70);
  gg.addColorStop(0, `rgba(224,57,47,${.5 * pulse})`); gg.addColorStop(1, 'rgba(224,57,47,0)');
  ctx.fillStyle = gg; ctx.fillRect(cx - 70, cy - r - 70, 140, 140);
  ctx.restore();

  text(ctx, 'NO ENDING, NO CLOSURE', W / 2, 1470, 50, '#f6f1e8', '#1a1420', 7, 'Poppins', 800);
}

// ---------- full-screen diagram 2: the Zeigarnik comparison ----------
function drawZeigarnikDiagram(ctx, t, lt, dur) {
  applyCam(ctx, { x: 540, y: 960, z: 1 }, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6ecd4'); g.addColorStop(1, '#e8d2a0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'THE ZEIGARNIK EFFECT', W / 2, 300, 60, '#3a2414', '#fff', 8, 'Poppins', 800);

  const p = clamp(lt / dur);
  drawChecklistChip(ctx, 540, 760, 640, 'UNFINISHED TASK', 'open', t);
  if (p > .35) drawChecklistChip(ctx, 540, 1060, 640, 'FINISHED TASK', 'done', t);
  if (p > .35) text(ctx, 'nags at you more', 540, 900, 34, '#5a4028', '#fff', 4);
  if (p > .6) text(ctx, 'fades from memory', 540, 1200, 34, '#5a4028', '#fff', 4);

  const readout = p < .4 ? 'YOUR BRAIN TRACKS OPEN LOOPS' : 'THE SONG IS JUST ANOTHER ONE';
  text(ctx, readout, W / 2, 1470, 50, '#3a2414', '#fff', 7, 'Poppins', 800);
}
