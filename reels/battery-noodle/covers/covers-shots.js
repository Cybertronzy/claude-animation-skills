const SHOTS = [];
const big = (ctx, s, x, y, size, col, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2); text(ctx, s, 0, 0, size, col, INK, size * .2); ctx.restore(); };
SHOTS.push({ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  id(ctx); setCam(ctx, { x: 0, y: 0, z: 1, r: 0 }); cork(ctx, -700, -1000, 700, 1300);
  photo(ctx, 0, 170, -.04, '', c => { c.fillStyle = lg(c, 0, -330, 0, 330, [[0, '#8fd8ff'], [1, '#dff5c8']]); c.fillRect(-400, -400, 800, 800); for (let i = 0; i < 14; i++) { c.save(); c.rotate(i / 14 * TAU); path(c, [[0, 0], [760, -70], [760, 70]]); c.fillStyle = 'rgba(255,255,255,.25)'; c.fill(); c.restore(); } c.fillStyle = '#7fcf6a'; c.fillRect(-400, 150, 800, 400); line(c, -400, 150, 400, 150, 9); }, { ts: 80 });
  
  const X = -65, Y = 225, s = 240; pig(ctx, X, Y, s, { t: .4, glow: .8, face: { wide: 1, pupil: .42, look: [.3, .8], brow: { up: 1.1 } } });
  const pts = Array.from({ length: 34 }, (_, i) => { const k = i / 33; return [X + s * .98 + Math.sin(k * 6 + 2) * 60 * k + k * 10, Y + 14 + k * 440]; }); noodle(ctx, pts, 50, 1, .3);
  bolt(ctx, 60, 440, 46, -.3); bolt(ctx, 320, 380, 50, .3); bolt(ctx, 85, 590, 40, .2);
  id(ctx); big(ctx, 'PIG ATE', 540, 480, 150, '#fff', -.03); big(ctx, 'BATTERY', 540, 640, 190, '#ffe14d', -.03);
} });
