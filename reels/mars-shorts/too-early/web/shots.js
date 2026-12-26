window.HOOK = { until: 2.5, y: 215, max: 190, lines: [['49 SECONDS', '#ffd23a'], ['TOO EARLY']] };
S(0, 'cut', X.hideMars()); S(1, 'whip', X.signal(wd(1, 'vanish'))); S(2, 'whip', X.notYet()); S(3, 'whip', X.wait([])); S(4, 'cut', X.wait([[wd(4, 'twentyone'), '21:00'], [wd(4, 'thirty'), '30:00']]));
S(5, 'whip', X.lower(wd(5, 'lower'))); S(6, 'whip', X.eighty(wd(6, 'eighty'))); S(7, 'whip', X.slot()); S(8, 'cut', X.fifty(L0(8)));
