var SHOTS = [{ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  const big = (s, x, y, size, col, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2); text(ctx, s, 0, 0, size, col, INK, size * .2); ctx.restore(); };
  id(ctx); setCam(ctx, { x: 0, y: 0, z: 1, r: 0 }); cork(ctx, -700, -1000, 700, 1300);
  photo(ctx, 30, 230, -.04, '', c => { bgG(c, '#35b6e0', '#1a4fa0'); bubs(c, .4); }, {});
  beardF(ctx, -190, 250, 380, { t: .3, j: .95, eye: { look: [1, .1], brow: .35 } }); wee(ctx, 270, 240, 150, { t: .3, eye: { look: [-1, 0], pupil: .3 }, mouth: 'o' });
  id(ctx); big('EATEN IN', 540, 480, 140, '#fff', -.03); big('1984', 540, 640, 230, '#ffe14d', -.03);
} }];
