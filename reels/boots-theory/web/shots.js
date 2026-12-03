// ---------- characters ----------
const HOST = { cols: PAL.denim, hat: 'none', belt: false };
const FRIEND = { cols: PAL.rust, hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const idle = (t, seed = 0) => ({ bob: Math.sin(t * 1.8 + seed) * .01, lean: Math.sin(t * 1.3 + seed * 1.7) * .02 });
const FLOOR = 1680;

function shopBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawShopWall(ctx, t);
  applyCam(ctx, cam, .12); drawShopWindow(ctx, 860, 480, 400, 540, t);
  applyCam(ctx, cam, 1);
  drawShopInterior(ctx, t, { floorTop: FLOOR, withCounter: !!o.withCounter, bootsOnCounter: !!o.bootsOnCounter });
  if (o.sign) drawOpenSign(ctx, 980, 380, 1, t);
}

const SHOTS = [];

// A - hero hook: HOST alone, two boots floating beside them, title on screen
SHOTS.push({ start: 0, end: 3.52, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1350], [1, 1100]]) + hh[1], z: kf(lt, [[0, 1.55], [1, 1.3]]), r: 0 };
  shopBG(ctx, t, cam, { withCounter: false });
  applyCam(ctx, cam, 1);
  const id = idle(t, 1);
  drawStick(ctx, C(HOST, {
    x: 540, y: FLOOR, s: 430, bob: id.bob, lean: id.lean,
    arms: { L: [.5, -.2], R: [.5, -.2] },
    face: { eyes: 'normal', mouth: 'smirk', browAng: .06 },
  }));
  const bob1 = Math.sin(t * 2) * 10, bob2 = Math.sin(t * 2 + 1.5) * 10;
  drawBoot(ctx, 330, 1420 + bob1, 170, 1, 1);
  drawBoot(ctx, 760, 1420 + bob2, 170, 0, -1);
  applyCam(ctx, cam, 0);
  drawHookTitle(ctx, ['THE BOOTS THEORY', 'WHY BEING POOR', 'COSTS MORE'], lt, { accentIndex: 2, accentColor: '#c0392b', holdUntil: 2.2 });
} });

// B - the poor man's cheap boots
SHOTS.push({ start: 3.52, end: 7.28, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 560, y: 1100, z: 1.18, r: 0 };
  shopBG(ctx, t, cam, { withCounter: false });
  applyCam(ctx, cam, 1);
  const id = idle(t, 2);
  drawStick(ctx, C(FRIEND, {
    x: 560, y: FLOOR, s: 420, bob: id.bob, lean: id.lean,
    arms: { L: [.4, -.2], R: [.5, -.3] },
    face: { eyes: 'normal', mouth: 'flat' },
  }));
  const reveal = clamp((lt - .3) / .5);
  const sc = lerp(.3, 1, backOut(reveal));
  ctx.save(); ctx.translate(820, 1480); ctx.scale(sc, sc); ctx.translate(-820, -1480);
  drawBoot(ctx, 820, 1480, 180, 1, 1);
  ctx.restore();
  if (lt > 1.6) drawPriceTag(ctx, 900, 1330, 1, '10', t);
} });

// C - the rich man's nice boots
SHOTS.push({ start: 7.28, end: 11.12, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 560, y: 1100, z: 1.18, r: 0 };
  shopBG(ctx, t, cam, { withCounter: false });
  applyCam(ctx, cam, 1);
  const id = idle(t, 1);
  drawStick(ctx, C(HOST, {
    x: 560, y: FLOOR, s: 420, bob: id.bob, lean: id.lean,
    arms: { L: [.4, -.2], R: [.5, -.3] },
    face: { eyes: 'happy', mouth: 'smile' },
  }));
  const reveal = clamp((lt - .3) / .5);
  const sc = lerp(.3, 1, backOut(reveal));
  ctx.save(); ctx.translate(820, 1480); ctx.scale(sc, sc); ctx.translate(-820, -1480);
  drawBoot(ctx, 820, 1480, 180, 0, 1);
  ctx.restore();
  if (lt > 1.6) drawPriceTag(ctx, 900, 1330, 1, '50', t);
} });

// D - full-screen: the cost-over-time chart begins (cheap boots climb in rebuy steps)
SHOTS.push({ start: 11.12, end: 15.68, tr: 'cut', draw(ctx, lt, t) {
  drawCostDiagram(ctx, t, lt, 9.12);
} });

// E - the chart continues: the nice-boot flat line finishes, dry feet confirmed
SHOTS.push({ start: 15.68, end: 19.28, tr: 'whip', draw(ctx, lt, t) {
  drawCostDiagram(ctx, t, lt + 4.56, 9.12);
} });

// F - the reveal: "economists call this the boots theory"
SHOTS.push({ start: 19.28, end: 24.08, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1080 + hh[1], z: 1.25, r: 0 };
  shopBG(ctx, t, cam, { withCounter: false, sign: true });
  applyCam(ctx, cam, 1);
  const idB = idle(t, 1);
  drawStick(ctx, C(HOST, { x: 420, y: FLOOR, s: 420, bob: idB.bob, face: { eyes: 'normal', mouth: 'smirk' } }));
  const surprise = clamp((lt - .3) / .5);
  drawStick(ctx, C(FRIEND, {
    x: 680, y: FLOOR, s: 400, headTilt: lerp(0, -.08, surprise),
    face: { eyes: surprise > .5 ? 'wide' : 'normal', mouth: surprise > .5 ? 'o' : 'flat' },
  }));
} });

// G - full-screen: the poverty trap, a coin spiraling down with no way out
SHOTS.push({ start: 24.08, end: 28.4, tr: 'cut', draw(ctx, lt, t) {
  drawTrapDiagram(ctx, t, lt, 4.3);
} });

// H - finale/loop-out, mirroring the hero composition
SHOTS.push({ start: 28.4, end: 32.67, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1100], [2, 1350]]) + hh[1], z: kf(lt, [[0, 1.3], [2, 1.55]]), r: 0 };
  shopBG(ctx, t, cam, { withCounter: false });
  applyCam(ctx, cam, 1);
  const idB = idle(t, 1), idF = idle(t, 2);
  drawStick(ctx, C(HOST, { x: 420, y: FLOOR, s: 420, bob: idB.bob, face: { eyes: 'normal', mouth: 'flat' } }));
  drawStick(ctx, C(FRIEND, { x: 680, y: FLOOR, s: 400, bob: idF.bob, headTilt: .04, face: { eyes: 'normal', mouth: 'flat' } }));
  const bob1 = Math.sin(t * 2) * 8;
  drawBoot(ctx, 540, 1580 + bob1, 140, 1, -1);
  applyCam(ctx, cam, 0);
  const holdFrom = 2.0;
  if (lt > holdFrom) drawHookTitle(ctx, ['THE BOOTS THEORY', 'WHY BEING POOR', 'COSTS MORE'], lt - holdFrom, { accentIndex: 2, accentColor: '#c0392b', holdUntil: 2.2, y: 300 });
} });
