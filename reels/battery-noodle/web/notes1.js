// ===== sticky notes for Case No. 1: [x, y, size, tilt, colour, drawing]. Drawings use a 280-wide note. =====
const NOTES1 = (() => {
  const N = '#2b2350', R = '#d81e3a', Y = '#ffe98a', B = '#a9e8ff', P = '#ffb3cd', G = '#c3f2a5', O = '#ffcf9a', V = '#d9c8ff';
  // lines of words, each shrunk to fit the note
  const w = (...L) => c => { const n = L.length, h = 200 / n; L.forEach((l, i) => { const [s, col] = Array.isArray(l) ? l : [l, N]; const z = Math.min(n === 1 ? 92 : h * .82, 335 / s.length); text(c, s, 0, (i - (n - 1) / 2) * h * .95 + 4, z, col, INK, 0); }); };
  const pic = (f, s, col = N) => c => { c.save(); c.translate(0, -34); f(c); c.restore(); text(c, s, -12, 92, Math.min(46, 315 / s.length), col, INK, 0); };
  const pigP = c => pig(c, 4, 2, 78, { face: { look: [.5, .2], brow: { up: .5 } }, smile: 1 });
  const nood = c => noodle(c, Array.from({ length: 22 }, (_, i) => [-88 + i * 8.4, Math.sin(i * .55) * 30]), 22, .3, 0);
  const ban = c => { cell(c, 0, 8, 58, { mouth: 'frown', look: [0, 0] }); c.beginPath(); c.arc(0, 4, 82, 0, TAU); c.moveTo(-58, -54); c.lineTo(58, 62); c.lineWidth = 15; c.strokeStyle = R; c.stroke(); };
  const imp = c => implant(c, 0, 4, 74, { led: '#54e08a', face: { mouth: 'smile', look: [0, 0] } });
  const zap3 = c => { bolt(c, -58, 6, 46, -.15); bolt(c, 0, -4, 66); bolt(c, 58, 6, 46, .15); };
  const clock = c => { circle(c, 0, 0, 74); fillStroke(c, '#fff', 11); line(c, 0, 0, 0, -50, 11); line(c, 0, 0, 34, 20, 11, R); };
  const heart = c => { c.beginPath(); c.moveTo(0, 74); c.bezierCurveTo(-130, -10, -72, -92, 0, -38); c.bezierCurveTo(72, -92, 130, -10, 0, 74); fillStroke(c, '#f0445c', 10); };
  const steak = c => { for (const m of [-1, 1]) { line(c, m * 44, -66, m * 44, 74, 17); } for (const q of [-66, -44, -22]) line(c, q, -74, q, -34, 9); ellipse(c, 44, -44, 25, 40); fillStroke(c, '#dfe6f5', 9); };
  const poo = c => { rrect(c, -62, -76, 124, 154, 12); fillStroke(c, '#3f8dff', 10); rrect(c, -40, -52, 80, 60, 8); fillStroke(c, '#fff', 7); text(c, 'WC', 0, -21, 40, N, INK, 0); };
  return [
    [-1690, -3010, 640, -.08, Y, w('WHY', 'THE PIG?')], [-1330, -2470, 340, .09, P, pic(steak, 'LUNCH?')], [-1850, -2350, 440, .05, B, pic(pigP, 'WITNESS')], [-1180, -3380, 260, .1, G, w('OINK')],
    [130, -2580, 400, -.05, G, pic(zap3, 'SHOCKING')], [140, -2150, 280, .1, O, w('OR', 'IS IT?')],
    [1800, -3060, 540, .07, P, w('NO', ['CRUMBS', R])], [1690, -2500, 340, -.09, Y, pic(ban, 'NOT THIS')], [2000, -2470, 210, .1, B, w('?!')], [1450, -3390, 250, -.06, B, w('HMM')],
    [-420, -1500, 620, .05, B, w('WHO', ['ORDERED', R], 'THIS?')], [180, -1690, 420, -.08, Y, pic(nood, 'NOODLE?')], [610, -1480, 330, .09, P, w('SLURP')], [130, -1290, 230, .06, G, w('YUM')],
    [-300, -830, 480, -.06, G, pic(pigP, 'NOT GUILTY')], [-640, -400, 330, .1, O, w('SO', 'SHINY')], [-150, -430, 250, .05, P, w('CHEW?')],
    [-1640, -230, 700, .05, P, w('FOLLOW', 'THE', ['NOODLE', R])], [-1020, -90, 390, -.09, Y, w('5 CM', 'LONG')], [-760, 330, 280, .08, B, w('1 MM', 'THIN')], [-1210, 360, 300, .1, G, pic(clock, '24 HOURS')], [-1710, 530, 480, -.07, B, w('NO', ['SAUCE?', R])], [-1200, 730, 330, -.05, V, w('BURP')], [-750, 760, 380, .06, O, pic(poo, 'THE EXIT')],
    [-730, 1260, 260, -.1, G, w('PLOP')], [-740, 1690, 290, .08, Y, w('PHEW')],
    [1660, -400, 620, -.05, G, w(['ZINC', '#5a6f96'], '+', ['GOLD', '#b5780c'])], [1290, 120, 380, .08, P, pic(nood, 'AL DENTE')], [1810, 220, 460, .06, Y, pic(imp, 'HUNGRY?')], [830, 480, 330, -.08, B, w('TINY', 'MAGNETS')], [1290, 620, 430, -.05, O, w('SEAWEED', 'JELLY')], [1840, 740, 380, .09, P, pic(zap3, 'ZAP')], [800, 1050, 540, .05, G, w('STILL', ['HUNGRY?', R])], [1320, 1130, 360, .08, B, w('BUT', 'WHY?')], [1810, 1260, 430, -.06, V, pic(heart, 'MOTIVE?')], [700, 1610, 290, -.07, P, w('AHA')], [710, 2010, 250, .08, Y, w('HMM')],
    [-1690, 2140, 620, .06, G, pic(ban, 'NEVER EAT THIS', R)], [-1080, 2130, 440, -.07, B, w('SO', ['CLOSE', R])], [-1100, 2620, 380, .08, P, pic(heart, 'LOW POWER')], [-1720, 2810, 560, -.05, Y, w('NOT', 'THE PIG')], [-1070, 3080, 430, -.06, O, w('CASE', ['CLOSED?', R])], [-1820, 3340, 350, .08, V, w('TOLD', 'YOU')], [-1400, 3310, 290, -.09, B, w('OINK')], [-770, 3440, 250, .07, G, w('WOW')],
    [1700, 2590, 600, -.06, P, pic(imp, 'IT WAS YOU')], [1080, 2600, 420, .08, Y, w('FOUND', 'IT!')], [1220, 3090, 480, -.05, G, w(['HUH.', R])], [840, 3420, 270, .1, B, w('FED')], [1740, 3180, 440, .07, O, pic(pigP, 'FREE TO GO')], [1540, 3490, 200, -.08, V, w('FIN')]
  ];
})();
function drawNotes(ctx, near) {
  for (const [x, y, z, h] of [[-1420, 1330, -.07, 'PIG EATS BATTERY.'], [1400, 1880, .06, 'PIG WANTS SAUCE.']]) if (near([x, y], 900)) { ctx.save(); ctx.translate(x, y); ctx.rotate(z); ctx.scale(1.2, 1.2); ctx.fillStyle = 'rgba(45,18,10,.3)'; ctx.fillRect(-380, -270, 800, 600); ctx.fillStyle = '#efe6d0'; ctx.fillRect(-400, -300, 800, 600); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.strokeRect(-400, -300, 800, 600); text(ctx, 'THE DAILY OINK', 0, -222, 84, '#2b2350', INK, 0); line(ctx, -360, -160, 360, -160, 8); text(ctx, h, 0, -96, 70, '#2b2350', INK, 0); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(60,50,60,.35)'; ctx.fillRect(-360, -20 + i * 46, 330, 20); ctx.fillRect(30, -20 + i * 46, i < 4 ? 330 : 200, 20); } ctx.restore(); }
  for (const [x, y, s, r, col, f] of NOTES1) if (near([x, y], s * .75)) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 280, s / 280); sticky(ctx, 0, 0, r, col, f, 280); ctx.restore(); }
}
