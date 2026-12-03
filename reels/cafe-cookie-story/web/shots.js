// ---------- characters ----------
const BARISTA = { cols: PAL.sage, hat: 'none', belt: false, vest: '#f6f1e8' };
const MOTHER = { cols: PAL.rose, hat: 'none', belt: false };
const GIRL = { cols: PAL.sunny, hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const idle = (t, seed = 0) => ({ bob: Math.sin(t * 1.8 + seed) * .01, lean: Math.sin(t * 1.3 + seed * 1.7) * .02 });
const FLOOR = 1680; // every character's feet sit on this world-y line, every shot

// shared cafe interior background, depth-layered. o.withCounter adds the
// counter+jar+machine cluster (standing well clear of the cast, see env2.js).
function cafeBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawCafeWall(ctx, t);
  applyCam(ctx, cam, .12); drawCafeWindow(ctx, 860, 480, 420, 560, t);
  applyCam(ctx, cam, 1);
  drawCafeInterior(ctx, t, { floorTop: FLOOR, withCounter: !!o.withCounter, jarFill: o.jarFill != null ? o.jarFill : 1 });
  if (o.bell) drawDoorBell(ctx, 1000, 420, 1.1, t);
}

const SHOTS = [];

// A — hero hook: tight cover on the barista alone, zooms out toward the room
SHOTS.push({ start: 0, end: 3.76, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1350], [1, 1100]]) + hh[1], z: kf(lt, [[0, 1.55], [1, 1.3]]), r: 0 };
  cafeBG(ctx, t, cam, { withCounter: false });
  applyCam(ctx, cam, 1);
  const id = idle(t, 1);
  drawStick(ctx, C(BARISTA, {
    x: 540, y: FLOOR, s: 430, bob: id.bob, lean: id.lean,
    arms: { L: [.35, -.15], R: [.55, -.2] },
    face: { eyes: 'normal', mouth: 'smirk', browAng: .06 },
  }));
  applyCam(ctx, cam, 0);
  drawHookTitle(ctx, ['GENEROUS HEARTS', 'FORCED TO', 'RESENTMENT'], lt, { accentIndex: 2, accentColor: '#e0556a', holdUntil: 2.3 });
} });

// B — the family arrives; the girl tags along, door bell swinging
SHOTS.push({ start: 3.76, end: 7.12, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const walkT = clamp(lt / 2.2);
  const cam = { x: 540 + hh[0], y: 1100 + hh[1], z: 1.1, r: 0 };
  cafeBG(ctx, t, cam, { withCounter: false, bell: true });
  applyCam(ctx, cam, 1);
  const mx = lerp(760, 460, ease(walkT)), gx = lerp(880, 630, ease(walkT));
  const id1 = idle(t, 2);
  drawStick(ctx, C(MOTHER, {
    x: mx, y: FLOOR, s: 430, bob: id1.bob, lean: id1.lean,
    legs: walkT < 1 ? walkLegs(t) : { L: [.1, -.04], R: [.1, -.04] },
    arms: walkT < 1 ? walkArms(t) : { L: [.3, -.1], R: [.3, -.1] },
    face: { eyes: 'normal', mouth: 'smile' },
  }));
  drawStick(ctx, C(GIRL, {
    x: gx, y: FLOOR, s: 260, bob: Math.sin(t * 4) * .015,
    legs: walkT < 1 ? walkLegs(t, 11, .7) : { L: [.1, -.04], R: [.1, -.04] },
    arms: walkT < 1 ? walkArms(t, 11, .8) : { L: [.3, -.1], R: [.3, -.1] },
    face: { eyes: 'wide', mouth: 'grin' },
  }));
} });

// C — the cookie is given, and becomes the ritual
SHOTS.push({ start: 7.12, end: 14.24, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 620 + hh[0], y: 1100 + hh[1], z: 1.18, r: 0 };
  const jarFill = lerp(1, .9, clamp(lt / 7));
  cafeBG(ctx, t, cam, { withCounter: true, jarFill });
  applyCam(ctx, cam, 1);
  const reach = clamp((lt - .6) / .9);
  const handTgt = [lerp(.15, -.4, reach), lerp(-.2, -.55, reach)];
  const idB = idle(t, 1);
  drawStick(ctx, C(BARISTA, {
    x: 460, y: FLOOR, s: 420, bob: idB.bob,
    arms: { L: [.35, -.15], R: reach > 0 ? { ik: handTgt, bend: 1 } : [.4, -.2] },
    // NOTE: prop/propBehind receive the hand position in the rig's own LOCAL
    // (pre-scale) unit space, same units as the rig itself (roughly -1..1),
    // NOT world pixels - a "radius 24" here would become a ~10,000px circle
    // once the outer ctx.scale(s,...) is applied. Keep prop sizes in that
    // same small-unit space (compare to the rig's own hand circle, r=.03).
    propBehind(c, k, p) { if (k === 'R' && reach > .3 && reach < .95) { circle(c, p[0], p[1], .045); fillStroke(c, '#d9a066', .009, '#8a5a30'); } },
    face: { eyes: 'happy', mouth: 'smile' },
  }));
  const liftT = clamp((lt - 1.3) / .6);
  drawStick(ctx, C(GIRL, {
    x: 630, y: FLOOR, s: 260, bob: Math.sin(t * 5) * .02,
    squash: lt > 1.3 && lt < 1.9 ? lerp(1, 1.16, Math.sin(liftT * Math.PI)) : 1,
    arms: { L: [.5, -.1], R: lt > 1.0 ? { ik: [-.55, -.6], bend: 1 } : [.3, -.1] },
    face: { eyes: lt > 1.3 ? 'happy' : 'wide', mouth: lt > 1.3 ? 'grin' : 'o' },
  }));
  const sparkleA = kf(lt, [[1.3, 0], [1.55, 1], [2.1, 0]]);
  sparkle(ctx, 600, 1260, 55 * sparkleA, sparkleA);
  // quiet tally of repeat visits, popping in above the counter line - the ritual settling in
  // (world-pixel space here, drawn directly on ctx after applyCam, not inside drawStick)
  const tallyStart = 4.2;
  for (let i = 0; i < 4; i++) {
    const r = clamp((lt - tallyStart - i * .55) / .3);
    if (r <= 0) continue;
    const tx = 760 + i * 60, ty = 1000;
    const sc = lerp(.3, 1, backOut(r));
    ctx.save(); ctx.translate(tx, ty); ctx.scale(sc, sc);
    circle(ctx, 0, 0, 20); fillStroke(ctx, '#d9a066', 3, '#8a5a30'); ctx.restore();
  }
} });

// D — weeks pass; nobody ever calls it a gift
SHOTS.push({ start: 14.24, end: 16.96, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 580, y: 1100, z: 1.12, r: 0 };
  cafeBG(ctx, t, cam, { withCounter: true, jarFill: .75 });
  applyCam(ctx, cam, 1);
  const idB = idle(t, 1), idG = idle(t, 3);
  drawStick(ctx, C(BARISTA, { x: 460, y: FLOOR, s: 400, bob: idB.bob, face: { eyes: 'normal', mouth: 'flat' } }));
  drawStick(ctx, C(GIRL, { x: 620, y: FLOOR, s: 250, bob: idG.bob, face: { eyes: 'happy', mouth: 'smile' } }));
  // flipping calendar pages, one-way progression off lt (never t)
  const p = clamp(lt / 2.5);
  const cx = 300, cy = 760;
  rrect(ctx, cx - 110, cy - 150, 220, 180, 14); fillStroke(ctx, '#f7efe0', 6, '#8a6a4a');
  rrect(ctx, cx - 110, cy - 150, 220, 44, 0); ctx.fillStyle = '#c97b52'; ctx.fill();
  const page = Math.floor(p * 6) % 3 + 1;
  text(ctx, ['MON', 'WED', 'FRI'][page - 1], cx, cy - 128, 32, '#fff', '#8a4a2a', 4);
  text(ctx, String(4 + Math.floor(p * 26)), cx, cy - 30, 72, '#3a2418', '#fff', 6, 'Poppins', 800);
  for (let i = 0; i < 3; i++) {
    const fp = clamp((p * 3 - i));
    if (fp <= 0 || fp >= 1) continue;
    ctx.save(); ctx.translate(cx, cy - 150); ctx.scale(1, Math.cos(fp * Math.PI / 2));
    rrect(ctx, -110, 0, 220, 44, 0); ctx.fillStyle = '#e8c89a'; ctx.fill(); ctx.restore();
  }
} });

// E — the shortage: the jar is nearly empty
SHOTS.push({ start: 16.96, end: 19.92, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 680 + hh[0], y: 1080 + hh[1], z: 1.22, r: 0 };
  const jarFill = lerp(.3, .08, clamp(lt / 2));
  cafeBG(ctx, t, cam, { withCounter: true, jarFill });
  applyCam(ctx, cam, 1);
  const idB = idle(t, 1);
  drawStick(ctx, C(BARISTA, {
    x: 560, y: FLOOR, s: 420, bob: idB.bob, headTilt: Math.sin(t * 1.5) * .02 - .08,
    arms: { L: [.5, -.2], R: [.9, -.15] },
    face: { eyes: 'squint', mouth: 'frown', browAng: .08 },
  }));
} });

// F — the mother snaps: "are you seriously skimping on us now?"
SHOTS.push({ start: 19.92, end: 23.2, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 480 + hh[0], y: 1050 + hh[1], z: 1.3, r: 0 };
  cafeBG(ctx, t, cam, { withCounter: true, jarFill: .08 });
  applyCam(ctx, cam, 1);
  const anger = clamp((lt - .3) / .5);
  drawStick(ctx, C(MOTHER, {
    x: 380, y: FLOOR, s: 450, headTilt: lerp(0, -.1, anger) + Math.sin(t * 9) * anger * .01,
    arms: { L: [.5, -.1], R: anger > 0 ? { ik: [.85, -.6], bend: -1 } : [.3, -.1] },
    face: { eyes: 'squint', mouth: anger > .4 ? 'teeth' : 'flat', browAng: .12 },
  }));
  drawStick(ctx, C(BARISTA, { x: 760, y: FLOOR, s: 350, lean: -.03, face: { eyes: 'wide', mouth: 'flat' } }));
} });

// G — full-screen: the thread of warmth, unnamed, frays and snaps
SHOTS.push({ start: 23.2, end: 30.48, tr: 'cut', draw(ctx, lt, t) {
  drawThreadDiagram(ctx, t, lt, 6.6);
} });

// H — finale: the quiet aftermath, mirroring the hero composition, loop-out
SHOTS.push({ start: 30.48, end: 36.316, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 580 + hh[0], y: kf(lt, [[0, 1100], [2, 1350]]) + hh[1], z: kf(lt, [[0, 1.3], [2, 1.55]]), r: 0 };
  cafeBG(ctx, t, cam, { withCounter: true, jarFill: .08 });
  applyCam(ctx, cam, 1);
  const idB = idle(t, 1), idG = idle(t, 3);
  drawStick(ctx, C(BARISTA, { x: 460, y: FLOOR, s: 420, bob: idB.bob, face: { eyes: 'normal', mouth: 'flat' } }));
  drawStick(ctx, C(GIRL, { x: 640, y: FLOOR, s: 250, bob: idG.bob, headTilt: .05, face: { eyes: 'normal', look: [0, .3], mouth: 'flat' } }));
  applyCam(ctx, cam, 0);
  const holdFrom = 2.2;
  if (lt > holdFrom) drawHookTitle(ctx, ['GENEROUS HEARTS', 'FORCED TO', 'RESENTMENT'], lt - holdFrom, { accentIndex: 2, accentColor: '#e0556a', holdUntil: 3.2, y: 300 });
} });
