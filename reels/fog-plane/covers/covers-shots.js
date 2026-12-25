const SHOTS = [];
const big = (ctx, s, x, y, size, col, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2); text(ctx, s, 0, 0, size, col, INK, size * .2); ctx.restore(); };
SHOTS.push({ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1, r: 0 }; airfield(ctx, 1, cam, { gy: 1290, sky: ['#2456c4', '#ffb27a'], bare: 1 }); applyCam(ctx, cam, 1);
  fog(ctx, 1, { y: 700, h: 500, a: .4, n: 12, r: 460 });
  jetFront(ctx, 540, 985, 235, { t: 1, col: TEAL, gear: 1, rot: -.05, face: { wide: 1, mouth: 'grit', look: [.5, -.6], brow: null, pupil: .45 } });
  ctx.save(); ctx.beginPath(); ctx.restore(); fog(ctx, 2, { y: 1330, h: 260, a: .95, n: 20, r: 420 }); fog(ctx, 3, { y: 1500, h: 400, a: .95, n: 20, r: 480, seed: 9 });
  big(ctx, 'WHY STUCK?', 540, 520, 146, '#ffe14d', -.03);
} });
