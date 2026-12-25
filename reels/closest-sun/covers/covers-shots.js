const SHOTS = [];
const big = (ctx, s, x, y, size, col, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2, 'Poppins', 700); text(ctx, s, 0, 0, size, col, INK, size * .2, 'Poppins', 700); ctx.restore(); };
SHOTS.push({ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  space(ctx, 1, ['#1b1560', '#4a2a9c', '#d1487e']); applyCam(ctx, { x: 540, y: 960, z: 1 }, 1); sunny(ctx, 70, 1140, 400, 1, { mouth: 'grin', turn: .34, look: [.9, -.1], brow: { up: .7 } });
  ctx.fillStyle = rg(ctx, 735, 1110, 250, 420, [[0, 'rgba(190,235,255,.8)'], [1, 'rgba(190,235,255,0)']]); ctx.fillRect(250, 650, 830, 900);
  earth(ctx, 735, 1110, 290, { tilt: .2, lon: 78, lat: 12, dark: .2, sunA: Math.PI, face: { wide: 1, mouth: 'grit', brow: { ang: .4, up: .5 }, pupil: .5, look: [-.8, .1], turn: -.05 }, hat: '#3f8dff' }); snow(ctx, 3, 60, 1, [380, 640, 700, 800]);
  big(ctx, 'WHY SO COLD?', 540, 555, 134, '#ffe14d', -.03);
} });
