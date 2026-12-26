window.HOOK = { until: 2.3, y: 215, max: 158, lines: [['NOBODY HAS'], ['EVER SEEN', '#ffd23a'], ['THIS BORN']] };
S(0, 'cut', (c, lt, t) => { riverU(c, t); cam(c, 540, 960, 1.04 - lt * .01); eel(c, rise(560, 880, 1, t), 122, { up: 1, f: { wide: 1, look: [wob(t, 2.6) * .7, .1], mouth: 'o', brow: { up: 1, ang: .3 } } }); id(c); bubbles(c, t + 3, 16); });
S(1, 'whip', (c, lt, t) => { const e = wd(1, 'eel') - .06; if (t < e + 1.0) { riverU(c, t); swim(c, 960, 760 + wob(t, 1.5) * 16, 1200, 96, t, { f: { look: [.2, 0], mouth: 'smile' } }); tg(c, 540, 400, 'EUROPEAN EEL', RD, t, e, 110); } else X.pie(wd(1, 'thousands'))(c, t - e - 1, t); });
S(2, 'whip', X.miss(wd(2, 'egg'), 'WILD EGGS', 0)); S(3, 'whip', X.miss(wd(3, 'parents'), 'THE PARENTS', 1));
S(4, 'whip', X.mudGarden(wd(4, 'mud') - .35, 'ARISTOTLE')); S(5, 'whip', X.freudPile(wd(5, 'four')));
S(6, 'wave', X.mapSarg(wd(6, 'sargasso'))); S(7, 'whip', X.track(wd(7, 'tag')));
S(8, 'fade', X.stillOpen(wd(8, 'not'), ['NOT ONE', 'WITNESS']));
