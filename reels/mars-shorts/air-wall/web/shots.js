window.HOOK = { until: 2.0, y: 215, max: 190, lines: [['HOW CAN AIR'], ['DO THIS?', '#ffd23a']] };
S(0, 'cut', X.airHook()); S(1, 'whip', X.thin(0, wd(1, 'fiftieth'))); S(2, 'whip', X.stand(wd(2, 'barely'))); S(3, 'whip', X.speed(0)); S(4, 'whip', X.car(wd(4, 'nothing'), wd(4, 'now')));
S(5, 'whip', X.fast(wd(5, 'five'))); S(6, 'whip', X.wall(wd(6, 'air'))); S(7, 'whip', X.parts([wd(7, 'box'), wd(7, 'dish'), wd(7, 'wing')])); S(8, 'whip', (c, lt, t) => { const e = wd(8, 'it', 1); (t < e - .15 ? X.burn(wd(8, 'hit')) : X.accident(0, 0))(c, lt, t); });
