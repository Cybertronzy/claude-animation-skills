// ---------- characters ----------
const HOST = { cols: PAL.ochre, hat: 'none', belt: false };
const FRIEND = { cols: PAL.periwinkle, hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const idle = (t, seed = 0) => ({ bob: Math.sin(t * 1.8 + seed) * .01, lean: Math.sin(t * 1.3 + seed * 1.7) * .02 });
const FLOOR = 1680;

function studyBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawStudyWall(ctx, t);
  applyCam(ctx, cam, .12); drawStudyWindow(ctx, 860, 460, 380, 520, t);
  applyCam(ctx, cam, 1);
  studyInterior(ctx, t, { floorTop: FLOOR, shelf: !!o.shelf, chair: !!o.chair, lamp: !!o.lamp, book: !!o.book });
}

const SHOTS = [];

// A - hero hook: HOST alone, plain hero composition, screen-locked fast-clock HUD sticker
SHOTS.push({ start: 0, end: 3.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1350], [1, 1100]]) + hh[1], z: kf(lt, [[0, 1.55], [1, 1.3]]), r: 0 };
  studyBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  const id = idle(t, 1);
  drawStick(ctx, C(HOST, {
    x: 540, y: FLOOR, s: 430, bob: id.bob, lean: id.lean,
    arms: { L: [.5, -.2], R: [.5, -.2] },
    face: { eyes: 'normal', mouth: 'smirk', browAng: .06 },
  }));
  applyCam(ctx, cam, 0);
  drawFastClockHUD(ctx, 170, 170, 70);
  drawFastClockHands(ctx, 170, 170, 70, t);
  drawHookTitle(ctx, ['WHY DOES TIME', 'SPEED UP WITH AGE?'], lt, { accentIndex: 1, accentColor: '#ffd23a', holdUntil: 2.2 });
} });

// B - HOST+FRIEND, a small pop-in pie wedge: "AGE 5, 20%"
SHOTS.push({ start: 3.2, end: 7.44, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 1100, z: 1.18, r: 0 };
  studyBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  const idH = idle(t, 1), idF = idle(t, 2);
  drawStick(ctx, C(HOST, { x: 380, y: FLOOR, s: 420, bob: idH.bob, lean: idH.lean, arms: { L: [.4, -.2], R: [1.1, .3] }, face: { eyes: 'normal', mouth: 'smile' } }));
  drawStick(ctx, C(FRIEND, { x: 650, y: FLOOR, s: 400, bob: idF.bob, headTilt: -.06, face: { eyes: 'squint', mouth: 'flat' } }));
  const reveal = clamp((lt - .3) / .5);
  const sc = lerp(.3, 1, backOut(reveal));
  const p = clamp((lt - .5) / 1.2);
  const cx = 540, cy = 820, r = 100;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy);
  circle(ctx, cx, cy, r); fillStroke(ctx, '#f7efe0', 5, '#8a6a4a');
  const sweep = .20 * TAU * clamp(p * 1.3);
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + sweep); ctx.closePath();
  ctx.fillStyle = '#c0392b'; ctx.fill();
  text(ctx, '20%', cx, cy, 36, '#2a1c14', '#fff', 4, 'Poppins', 800);
  ctx.restore();
  if (sc > .6) text(ctx, 'AGE 5', cx, cy + r + 56, 32, '#3a2414', '#fff', 4, 'Poppins', 800);
} });

// C - full-screen: both wedges, 20% shrinking to 2.5%
SHOTS.push({ start: 7.44, end: 12.0, tr: 'cut', draw(ctx, lt, t) {
  drawProportionDiagram(ctx, t, lt, 4.56);
} });

// D - quick push-in realization beat
SHOTS.push({ start: 12.0, end: 13.52, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1080 + hh[1], z: kf(lt, [[0, 1.2], [1, 1.4]]), r: 0 };
  studyBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(HOST, { x: 420, y: FLOOR, s: 430, headTilt: -.08, face: { eyes: 'wide', mouth: 'o' } }));
  drawStick(ctx, C(FRIEND, { x: 680, y: FLOOR, s: 400, headTilt: .06, face: { eyes: 'wide', mouth: 'o' } }));
} });

// E - full-screen: the brain stamps novel moments
SHOTS.push({ start: 13.52, end: 17.12, tr: 'whip', draw(ctx, lt, t) {
  drawMemoryStampDiagram(ctx, t, lt, 3.6);
} });

// F - FRIEND bored on a routine beat, a small compressing strip prop overhead
SHOTS.push({ start: 17.12, end: 22.64, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 1100, z: 1.2, r: 0 };
  studyBG(ctx, t, cam, { chair: true });
  applyCam(ctx, cam, 1);
  const idF = idle(t, 3);
  drawStick(ctx, C(FRIEND, {
    x: 540, y: FLOOR, s: 420, bob: idF.bob, headTilt: .05,
    legs: { L: [.22, -.05], R: [-.1, -.08] },
    face: { eyes: 'half', mouth: 'flat' },
  }));
  const p = clamp(lt / 5.52);
  const fullW = 420, w = lerp(fullW, fullW * .18, easeOut(p));
  rrect(ctx, 540 - w / 2, 650, w, 70, 10); fillStroke(ctx, '#9aa3a8', 4, '#4a5054');
} });

// G - full-screen: split-screen, routine week vs. novel week
SHOTS.push({ start: 22.64, end: 27.6, tr: 'cut', draw(ctx, lt, t) {
  drawSplitWeekDiagram(ctx, t, lt, 4.96);
} });

// H - finale/loop-out, mirroring the hero composition
SHOTS.push({ start: 27.6, end: 33.3, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1100], [2, 1350]]) + hh[1], z: kf(lt, [[0, 1.3], [2, 1.55]]), r: 0 };
  studyBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  const idH = idle(t, 1), idF = idle(t, 2);
  drawStick(ctx, C(HOST, { x: 420, y: FLOOR, s: 420, bob: idH.bob, face: { eyes: 'normal', mouth: 'smile' } }));
  const reach = clamp((lt - .4) / .6);
  drawStick(ctx, C(FRIEND, {
    x: 680, y: FLOOR, s: 400, bob: idF.bob, headTilt: -.04,
    arms: { L: [.4, -.2], R: { ik: [lerp(.5, 1.0, reach), lerp(-.3, -.75, reach)], bend: -.6 } },
    face: { eyes: 'happy', mouth: 'grin' },
  }));
  if (reach > .5) drawTravelIcon(ctx, 760, FLOOR - 420, 1.1, t);
  applyCam(ctx, cam, 0);
  const holdFrom = 2.0;
  if (lt > holdFrom) drawHookTitle(ctx, ['WHY DOES TIME', 'SPEED UP WITH AGE?'], lt - holdFrom, { accentIndex: 1, accentColor: '#ffd23a', holdUntil: 2.2, y: 300 });
} });
