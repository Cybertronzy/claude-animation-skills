// ---------- characters ----------
const HOST = { cols: PAL.turquoise, hat: 'none', belt: false };
const FRIEND = { cols: PAL.marigold, hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const idle = (t, seed = 0) => ({ bob: Math.sin(t * 1.8 + seed) * .01, lean: Math.sin(t * 1.3 + seed * 1.7) * .02 });
const FLOOR = 1680;

function denBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawDenWall(ctx, t);
  applyCam(ctx, cam, .1); drawStringLights(ctx, 120, 960, 60, 90, t);
  applyCam(ctx, cam, 1);
  drawDenFloor(ctx, FLOOR);
  if (o.shelf) drawRecordShelf(ctx, 700, 940, 650, 220);
  if (o.radio) { drawSideTable(ctx, 860, FLOOR - 10, 220); drawRadio(ctx, 860, FLOOR - 127, 130, t); }
}

const SHOTS = [];

// A - hero hook: HOST alone, tight cover, title on screen
SHOTS.push({ start: 0, end: 3.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1350], [1, 1100]]) + hh[1], z: kf(lt, [[0, 1.55], [1, 1.3]]), r: 0 };
  denBG(ctx, t, cam, { shelf: false, radio: false });
  applyCam(ctx, cam, 1);
  const id = idle(t, 1);
  drawStick(ctx, C(HOST, {
    x: 540, y: FLOOR, s: 430, bob: id.bob, lean: id.lean,
    headTilt: Math.sin(t * 3) * .03,
    arms: { L: [.5, -.2], R: [.5, -.2] },
    face: { eyes: 'squint', mouth: 'flat', browAng: .08 },
  }));
  const orbit = t * 1.4;
  drawNote(ctx, 540 + Math.cos(orbit) * 110, 1230 + Math.sin(orbit) * 70, 55, orbit * .3, '#f6d98a');
  applyCam(ctx, cam, 0);
  drawHookTitle(ctx, ['WHY WONT THIS SONG', 'LEAVE YOUR HEAD?'], lt, { accentIndex: 1, accentColor: '#f6d98a', holdUntil: 2.2 });
} });

// B - HOST hums near the radio, a note starts orbiting; FRIEND notices and waves
SHOTS.push({ start: 3.2, end: 7.92, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 560, y: 1100, z: 1.2, r: 0 };
  denBG(ctx, t, cam, { shelf: true, radio: true });
  applyCam(ctx, cam, 1);
  const idH = idle(t, 1), idF = idle(t, 2);
  drawStick(ctx, C(HOST, {
    x: 420, y: FLOOR, s: 420, bob: idH.bob, lean: idH.lean, headTilt: Math.sin(t * 2.2) * .05,
    arms: { L: [.3, -.1], R: [.3, -.1] },
    face: { eyes: 'squint', mouth: 'flat' },
  }));
  const wave = clamp((lt - .3) / .6);
  drawStick(ctx, C(FRIEND, {
    x: 590, y: FLOOR, s: 400, bob: idF.bob,
    arms: { R: { ik: [lerp(.1, .25, Math.sin(t * 7) * .5 + .5), -.5] }, L: [.3, -.1] },
    face: { eyes: 'normal', mouth: 'smile' },
  }));
  const orbit = t * 1.4;
  drawNote(ctx, 420 + Math.cos(orbit) * 150, 1180 + Math.sin(orbit) * 70, 55, orbit * .3, '#f6d98a');
} });

// C - old belief: FRIEND shrugs it off as "just catchy"
SHOTS.push({ start: 7.92, end: 10.48, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 560, y: 1100, z: 1.22, r: 0 };
  denBG(ctx, t, cam, { shelf: true, radio: true });
  applyCam(ctx, cam, 1);
  const idH = idle(t, 1), idF = idle(t, 2);
  drawStick(ctx, C(HOST, { x: 420, y: FLOOR, s: 420, bob: idH.bob, face: { eyes: 'squint', mouth: 'flat' } }));
  const shrug = clamp((lt - .2) / .4);
  drawStick(ctx, C(FRIEND, {
    x: 590, y: FLOOR, s: 400, bob: idF.bob,
    arms: { L: { ik: [lerp(.1, -.35, shrug), lerp(-.5, -.75, shrug)] }, R: { ik: [lerp(.1, .35, shrug), lerp(-.5, -.75, shrug)] } },
    headTilt: lerp(0, .06, shrug),
    face: { eyes: 'normal', mouth: 'smirk' },
  }));
} });

// D - quick realization push-in: "but researchers found something stranger"
SHOTS.push({ start: 10.48, end: 13.28, tr: 'whip', draw(ctx, lt, t) {
  const push = clamp(lt / .6);
  const cam = { x: 560, y: 1080, z: lerp(1.22, 1.4, push), r: 0 };
  denBG(ctx, t, cam, { shelf: true, radio: true });
  applyCam(ctx, cam, 1);
  const idH = idle(t, 1), idF = idle(t, 2);
  drawStick(ctx, C(HOST, { x: 420, y: FLOOR, s: 420, bob: idH.bob, headTilt: lerp(0, -.08, push), face: { eyes: push > .5 ? 'wide' : 'squint', mouth: 'flat' } }));
  drawStick(ctx, C(FRIEND, { x: 590, y: FLOOR, s: 400, bob: idF.bob, headTilt: lerp(.06, 0, push), face: { eyes: push > .5 ? 'wide' : 'normal', mouth: 'flat' } }));
} });

// E - full-screen: the incomplete loop (unfinished melody keeps looping)
SHOTS.push({ start: 13.28, end: 19.68, tr: 'cut', draw(ctx, lt, t) {
  drawIncompleteLoopDiagram(ctx, t, lt, 6.4);
} });

// F - full-screen: the Zeigarnik comparison (unfinished task nags, finished fades)
SHOTS.push({ start: 19.68, end: 24.4, tr: 'cut', draw(ctx, lt, t) {
  drawZeigarnikDiagram(ctx, t, lt, 4.72);
} });

// G - payoff: HOST hums the missing ending aloud, the note snaps shut and fades
SHOTS.push({ start: 24.4, end: 29.84, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 560, y: 1100, z: 1.2, r: 0 };
  denBG(ctx, t, cam, { shelf: true, radio: true });
  applyCam(ctx, cam, 1);
  const idH = idle(t, 1), idF = idle(t, 2);
  const sing = clamp((lt - .2) / .6);
  drawStick(ctx, C(HOST, {
    x: 420, y: FLOOR, s: 420, bob: idH.bob, squash: 1 + Math.sin(lt * 6) * .02 * (sing > .2 ? 1 : 0),
    arms: { L: [.4, -.2], R: { ik: [.3, -.5], bend: 1 } },
    face: { eyes: 'happy', mouth: sing > .2 ? 'o' : 'smirk' },
  }));
  const close = clamp((lt - .4) / .5);
  drawStick(ctx, C(FRIEND, { x: 590, y: FLOOR, s: 400, bob: idF.bob, face: { eyes: close > .3 ? 'happy' : 'normal', mouth: close > .3 ? 'grin' : 'smile' } }));
  // the note travels to a fixed point and snaps shut with a sparkle, then fades
  const snapT = clamp((lt - .5) / .5);
  const nx = lerp(300, 540, easeOut(snapT)), ny = lerp(1300, 1000, easeOut(snapT));
  const fade = 1 - clamp((lt - 1.3) / .6);
  if (fade > 0) { ctx.save(); ctx.globalAlpha = fade; drawNote(ctx, nx, ny, lerp(55, 70, snapT), 0, '#2a9d94'); ctx.restore(); }
  if (snapT > .9 && fade > 0) sparkle(ctx, nx, ny - 60, 40 * fade, fade);
} });

// H - finale/loop-out, mirroring the hero composition
SHOTS.push({ start: 29.84, end: 33.33, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1100], [2, 1350]]) + hh[1], z: kf(lt, [[0, 1.3], [2, 1.55]]), r: 0 };
  denBG(ctx, t, cam, { shelf: false, radio: false });
  applyCam(ctx, cam, 1);
  const idH = idle(t, 1), idF = idle(t, 2);
  drawStick(ctx, C(HOST, { x: 420, y: FLOOR, s: 420, bob: idH.bob, face: { eyes: 'happy', mouth: 'smile' } }));
  drawStick(ctx, C(FRIEND, { x: 660, y: FLOOR, s: 400, bob: idF.bob, headTilt: .04, face: { eyes: 'happy', mouth: 'grin' } }));
  applyCam(ctx, cam, 0);
  const holdFrom = 2.0;
  if (lt > holdFrom) drawHookTitle(ctx, ['WHY WONT THIS SONG', 'LEAVE YOUR HEAD?'], lt - holdFrom, { accentIndex: 1, accentColor: '#f6d98a', holdUntil: 2.2, y: 300 });
} });
