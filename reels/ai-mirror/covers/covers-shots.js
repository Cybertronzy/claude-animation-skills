const SHOTS = [];
const big = (ctx, s, x, y, size, col, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2, 'Poppins', 700); text(ctx, s, 0, 0, size, col, INK, size * .2, 'Poppins', 700); ctx.restore(); };
// cover 1: robot rewiring an open head
SHOTS.push({ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1 }; rays(ctx, 560, 900, t, '#ff5f8f', '#ff7aa3'); applyCam(ctx, cam, 1);
  ctx.save(); ctx.translate(30, 150);
  bot(ctx, { x: 800, y: 1130, s: 800, t: 1, tilt: -.07, backArm: 'L', f: { eyes: 'sly', look: [-1, .6], mouth: 'smirk' }, h: { L: [-.12, -.14], R: [-.02, .2] }, hover: false });
  guy(ctx, { x: 385, y: 2095, s: 1300, neck: 0, headFn: openHead(1, 2.3), h: { R: [.1, .2], L: [-.1, .2] }, face: { mouth: 'grin', look: [.1, .1], turn: .06, pupil: .6 } });
  ctx.save(); ctx.translate(800, 1130); ctx.scale(800, 800); const [e, w] = joint([-.19, .02], [-.4, -.29], .19, .19, 1); limb(ctx, [-.19, .02], e, w, .042, '#aab4dc', .012); ctx.save(); ctx.translate(...w); ctx.rotate(.6); rrect(ctx, -.026, -.02, .052, .12, .02); fillStroke(ctx, '#ffd23a', .012); rrect(ctx, -.011, .1, .022, .1, .004); fillStroke(ctx, '#dfe6fa', .01); ctx.restore(); circle(ctx, ...w, .056); ctx.fillStyle = INK; ctx.fill(); circle(ctx, ...w, .043); ctx.fillStyle = VIO; ctx.fill(); ctx.restore(); ctx.restore();
  sparkle(ctx, 560, 800, 50, 1); sparkle(ctx, 180, 860, 40, 1);
  big(ctx, 'TOO NICE?', 540, 572, 178, '#ffe14d', -.035);
} });
// cover 2: the mirror
SHOTS.push({ start: 5, end: 10, tr: 'cut', draw(ctx, lt, t) {
  rays(ctx, 540, 1000, 1, '#4b2fc4', '#5b3fdc'); applyCam(ctx, { x: 540, y: 960, z: 1 }, 1);
  bot(ctx, { x: 540, y: 1570, s: 1400, t: 1, hover: false, glow: false, mirror: 1, h: { L: [-.09, .2], R: [.09, .2] }, inMirror: c => bigHead(1.02, 1.15, 0)(c, 0, .035, .118, 0, { mouth: 'grin', turn: 0, lid: .35, look: [0, 0], brow: { up: .8 } }) });
  big(ctx, 'ALWAYS RIGHT?', 540, 530, 118, '#ffe14d', -.03);
} });
