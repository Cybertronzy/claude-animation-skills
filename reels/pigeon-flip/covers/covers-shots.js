const SHOTS = [];
const big = (ctx, s, x, y, size, col, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2); text(ctx, s, 0, 0, size, col, INK, size * .2); ctx.restore(); };
SHOTS.push({ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1, r: 0 }; stage(ctx, 1, cam); podium(ctx, 540, 1400, 1.2);

  dizzy(ctx, 430, 690, 190, 1.1); pigeon(ctx, 540, 1010, 255, { rot: -.62, wing: .85, face: { wide: 1, pupil: .4, look: [0, 0], brow: { up: 1, ang: .3 } }, beak: 1 });
  big(ctx, 'NOT A TRICK', 540, 520, 146, '#ffe14d', -.03);
} });
