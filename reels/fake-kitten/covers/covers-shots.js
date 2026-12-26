var SHOTS = [{ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  const big = (s, x, y, size, col, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2); text(ctx, s, 0, 0, size, col, INK, size * .2); ctx.restore(); };
  id(ctx); setCam(ctx, { x: 0, y: 0, z: 1, r: 0 }); cork(ctx, -700, -1000, 700, 1300);
  photo(ctx, 0, 255, -.04, '', c => { bgG(c, '#8b5cf0', '#ff8fb0'); sunB(c, .4, 'rgba(255,255,255,.2)', 0); }, {});
  catSit(ctx, 0, 640, 305, TIL, { t: .5, paw: 1, claw: 1, fang: 1, ear: .3, f: { wide: 1, pupil: .34, mouth: 'yell', open: 1.1, look: [0, 0], brow: { ang: -.55 } } });
  id(ctx); big('NOT A', 540, 480, 150, '#fff', -.03); big('KITTEN', 540, 635, 200, '#ffe14d', -.03);
} }];
