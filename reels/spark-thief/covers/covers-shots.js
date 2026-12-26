var SHOTS = [{ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  const big = (s, x, y, size, col, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2); text(ctx, s, 0, 0, size, col, INK, size * .2); ctx.restore(); };
  id(ctx); setCam(ctx, { x: 0, y: 0, z: 1, r: 0 }); cork(ctx, -700, -1000, 700, 1300);
  photo(ctx, 0, 240, -.04, '', c => { bgG(c, '#3b2a94', '#a86be0'); sunB(c, .4, 'rgba(255,255,255,.14)', 0); }, {});
  bead(ctx, -205, 270, 190, { f: { mouth: 'yell', open: 1, wide: 1, look: [.9, 0], brow: { up: 1, ang: .3 } } }); bead(ctx, 215, 255, 205, { q: -1, f: { mouth: 'smirk', look: [-.9, 0], brow: { ang: -.35 } } });
  zigz(ctx, -60, 190, 60, 330, .3, 20); for (let i = 0; i < 4; i++) bolt5(ctx, 105 + i * 72, 5 - (i % 2) * 24, 58, (i - 1.5) * .2);
  id(ctx); big('WHO STOLE', 540, 470, 140, '#fff', -.03); big('IT?', 540, 630, 220, '#ffe14d', -.03);
} }];
