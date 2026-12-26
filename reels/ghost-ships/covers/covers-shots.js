var SHOTS = [{ start: 0, end: 5, tr: 'cut', draw(ctx, lt, t) {
  const big = (s, x, y, size, col, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, s, 9, 14, size, 'rgba(15,8,50,.55)', 'rgba(15,8,50,.55)', size * .2); text(ctx, s, 0, 0, size, col, INK, size * .2); ctx.restore(); };
  id(ctx); setCam(ctx, { x: 0, y: 0, z: 1, r: 0 }); cork(ctx, -700, -1000, 700, 1300);
  photo(ctx, 0, 250, -.04, '', c => { bgG(c, '#2f2272', '#6a58c0'); circle(c, 220, -200, 66); fillStroke(c, '#fff6cf', 10); boat(c, 40, 195, 250, { ghost: 1, on: 0, flip: -1, f: { wide: 1, pupil: .35, mouth: 'yell', open: 1, look: [0, 0], brow: { ang: -.4 } } }); seaB(c, .4, 215, ['#4a4ab0', '#38389a', '#282a7a']); }, {});
  gannet(ctx, -60, 60, 215, { t: .1, wing: -.55, open: 1, f: { wide: 1, look: [.6, .9], brow: -.3 } });
  id(ctx); big('BIRDS HEARD', 540, 475, 128, '#fff', -.03); big('GHOSTS', 540, 630, 200, '#ffe14d', -.03);
} }];
