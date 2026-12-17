// S3E5 Ice fall, bent wrist. Grandma slipped on the icy front path on a sunny frosty morning, milk bottle knocked over. Myth = "straighten it". Loop: last shot = frame 1.
// The wrist is a cartoon kink (no bone, no blood). Script follows British Red Cross "Broken bones and fractures"; no cold pack in the video (the page doesn't mention one).
window.SOURCE = 'Mayo Clinic · Red Cross';
window.HOOK = { l1: 'Grandma’s wrist looks bent.', l2: 'Do you straighten it?', col: '#e8352e', word: 'WRIST\nBENT!', emoji: '🧊', wx: 830, wy: 650, wr: 180, wrot: .1 };
const FY = 1150, TEND = window.TOTAL, GX = 470, GY = 1450, GS = 720, TEAL = '#2fb3a1', LILAC = '#a77be0';
const B = [0, cueIn(0, 'most') - .1, LINE(1) - .1, LINE(2) - .12, LINE(3) - .12, cueIn(3, 'a') - .1, LINE(4) - .12, LINE(5) - .12, LINE(6) - .12,
  cueIn(6, 'call') - .1, LINE(7) - .12, LINE(8) - .12, LINE(9) - .12, TEND];
HOOK.end = B[1];
const icy = (c, cam, tt, o = {}) => drawIcyPath(c, cam, tt, Object.assign({ floor: FY }, o));
const SIT = { L: [-1.8, .9], R: [1.8, -.9] };   // sitting on the ground, legs out to the right
const RW = [.27, -.42], DROOP = 1.15, HL = .09;   // injured right wrist held out; hand droops DROOP rad, HL long (stick units)
const toS = (ctx, x, y) => { const p = ctx.getTransform().transformPoint(new DOMPoint(x, y)), b = ctx._base || 1; return [p.x / b, p.y / b]; };
// wrist (world) + forearm angle, and the drooping hand
function wristW(o = {}) {
  const x = o.x || GX, s = o.s || GS, y = GY + .27 * s, [a1, a2] = ik(1, .1, -.535, RW[0], RW[1], .14, .13, -1), p = limbPts(.1, -.535, 1, a1, a2, .14, .13);
  const k = p[3] - DROOP; return { x: x + s * p[2][0], y: y + s * p[2][1], hx: x + s * (p[2][0] + Math.sin(k) * HL), hy: y + s * (p[2][1] + Math.cos(k) * HL), ex: x + s * p[1][0], ey: y + s * p[1][1] };
}
// the bent wrist: hand drops at an angle from the forearm, soft orange glow + "ouch" ticks
function kink(c, p, b, tt, glow) {
  const k = b - DROOP, ex = p[0] + Math.sin(k) * HL, ey = p[1] + Math.cos(k) * HL;
  if (glow > 0) { const a = glow * (.32 + .1 * Math.sin(tt * 2.6)), g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], .12); g.addColorStop(0, `rgba(255,110,50,${a})`); g.addColorStop(1, 'rgba(255,110,50,0)'); c.fillStyle = g; c.fillRect(p[0] - .13, p[1] - .13, .26, .26); }
  c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(ex, ey); c.lineWidth = .028; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke();
  ellipse(c, ex, ey, .038, .03, k); c.fillStyle = INK; c.fill();
  if (glow > 0) { c.save(); c.globalAlpha = clamp(glow); for (let i = 0; i < 3; i++) { const a = -2.2 + i * .6; line(c, p[0] + Math.cos(a) * .065, p[1] + Math.sin(a) * .065, p[0] + Math.cos(a) * .1, p[1] + Math.sin(a) * .1, .014, '#ff8a3d'); } c.restore(); }
}
// Grandma sitting on the ice. sup: 0 = other hand on the ground, 1 = other hand under the forearm
function gran(ctx, tt, o = {}) {
  const x = o.x || GX, s = o.s || GS, y = GY + .27 * s, sup = o.sup || 0, k = o.still ? 0 : 1;
  ellipse(ctx, x + .1 * s, GY + 4, .3 * s, .035 * s); ctx.fillStyle = 'rgba(40,60,110,.2)'; ctx.fill();
  drawStick(ctx, C(GRANDMA, { x, y, s, t: tt, shadow: false, legs: SIT, scarf: '#ff5fa8',
    arms: { L: { ik: [lerp(-.33, .16, sup), lerp(-.3, -.385, sup)] }, R: { ik: [RW[0], RW[1] + k * Math.sin(tt * 7) * .004], bend: -1 } },
    face: o.face || Object.assign({ look: [.55, .35] }, SCARED),
    prop: (c, side, p, b) => { if (side === 'R') kink(c, p, b, tt, o.glow == null ? 1 : o.glow); } }));
}
// you, kneeling beside her (facing left); hands = world points [[x,y],[x,y]]
function you(ctx, x, tt, hands, o = {}) {
  const s = o.s || 640, me = C(YOU, { x, y: GY + 60 + .1 * s, s, t: tt, flip: -1, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, face: o.face || WORRY });
  ellipse(ctx, x - .05 * s, GY + 66, .22 * s, .03 * s); ctx.fillStyle = 'rgba(40,60,110,.2)'; ctx.fill();
  me.arms = hands ? { L: { ik: loc(me, ...hands[0]) }, R: { ik: loc(me, ...hands[1]) } } : POSE.idle.arms;
  drawStick(ctx, me);
}
const bottle = (ctx, sp = 1) => milkBottle(ctx, 760, 1418, 62, 1.5, sp);
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3, 596], [0, 600], [3, 604]]), kf(lt, [[-3, 1264], [0, 1260], [3, 1256]]), kf(lt, [[-3, 1.52], [0, 1.6], [3, 1.68]]), 2);
  icy(ctx, cam, lt); bottle(ctx); gran(ctx, lt);
}
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people try to straighten it: ghost hands reach in
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const touch = clamp((lt - .55) / .2);
    icy(ctx, camAt(t, 610, 1250, 2.15, 2), t); bottle(ctx); gran(ctx, t, { face: touch > 0 ? Object.assign({ look: [.6, .3] }, HURT) : null });
    const w = wristW(), [hx, hy] = toS(ctx, w.hx, w.hy), [fx, fy] = toS(ctx, (w.x + w.ex) / 2, w.y);
    scr(ctx); const k = easeOut(clamp(lt / .55));
    povArm(ctx, 1250, -200, lerp(1200, hx + 20, k), lerp(-100, hy + 10, k), 34, TEAL, 70, .8); povArm(ctx, 1300, 2100, lerp(1250, fx + 20, k), lerp(2000, fy + 40, k), 34, TEAL, -60, .8);
    const a = clamp((t - cueIn(0, 'straighten') + .1) / .25); curvedArrow(ctx, hx - 30, hy - 60, 130, 1.3, -.5, '#ff8a3d', a);
    label(ctx, 'straighten it?', 540, 470, 56, '#e8352e', a);
  } },
  // MYTH: straighten it? X. Never force it.
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    backdrop(ctx, c => { icy(c, camAt(t, 600, 1230, 1.6), t); bottle(c); gran(c, t, { face: Object.assign({ look: [.55, .35] }, HURT) }); }, .4, 10);
    myth3(ctx, 'STRAIGHTEN\nIT?', lt, { at: cueIn(1, 'dont') - B[2] + .25, y: 760, size: 110, tx: -110, tw: 560, xx: 300, xr: 170 });
    plate(ctx, 'Never force it', t - cueIn(1, 'never') + .1, { y: 1060, col: '#ffe3e3' });
  } },
  // don't move it more than you have to: keep-still brackets
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    icy(ctx, camAt(t, 560, 1210, 1.7, 2), t); bottle(ctx); gran(ctx, t, { still: 1, face: Object.assign({ look: [.55, .35] }, WORRY) });
    const w = wristW(), [cx, cy] = toS(ctx, w.x - 20, w.y + 20); scr(ctx);
    const a = clamp((lt - .2) / .25), r = 150 + 12 * Math.sin(lt * 2.2);
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(cx, cy, r, sd > 0 ? -.7 : Math.PI - .7, sd > 0 ? .7 : Math.PI + .7); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#7fc8ff'; ctx.stroke(); } ctx.restore();
    label(ctx, 'keep it still', cx, cy - r - 50, 46, '#2f7fe0', clamp((t - cueIn(2, 'move')) / .2));
    plate(ctx, 'Don’t move it', lt - .05, { y: 300, col: '#fff3d6' });
  } },
  // support it, with her other hand
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    const sup = ease(clamp((t - cueIn(3, 'with') + .3) / .7));
    icy(ctx, camAt(t, 580, 1250, 2.0, 2), t); bottle(ctx); gran(ctx, t, { sup, glow: 1 - sup * .5, face: Object.assign({ look: [.55, .35] }, sup > .5 ? CALM : WORRY) });
    const w = wristW(), [ex, ey] = toS(ctx, w.ex - 6, w.ey + 10); scr(ctx);
    const a = clamp((t - cueIn(3, 'other')) / .25); if (a > 0) { ctx.save(); ctx.globalAlpha = a; circle(ctx, ex, ey - 10, 70 + 6 * Math.sin(t * 3)); ctx.lineWidth = 10; ctx.strokeStyle = LILAC; ctx.stroke(); ctx.restore(); }
    plate(ctx, 'Support it', lt - .05, { y: 300, col: '#e3ffe9' });
  } },
  // a cushion, or a rolled-up coat (you slide it under)
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 640, 1210, 1.3, 2), w = wristW(), ck = easeOut(clamp((t - cueIn(3, 'rolledup') + .2) / .6));
    icy(ctx, cam, t); bottle(ctx);
    rolledCoat(ctx, lerp(w.x + 380, w.x - 50, ck), w.y + 46, 230, 74, -.02, '#2f6fd0');
    gran(ctx, t, { sup: 1, glow: .5, face: Object.assign({ look: [.6, .2] }, CALM) });
    const hx = lerp(w.x + 420, w.x + 90, ck); you(ctx, 900, t, [[hx, w.y + 40], [hx + 30, w.y + 60]]);
    const at = wd => cueIn(3, wd) - B[5];
    tiles(ctx, [[(c, s) => pillowProp(c, 0, 0, s * .62, s * .42, '#ffd23a', -.08), 'a cushion', '#fff3d6'], ['🧥', 'rolled-up coat', '#e3f0ff']], lt,
      { y: 470, s: 240, gap: 110, ts: [at('cushion') - .15, at('rolledup') - .15], marks: ['check', 'check'], markAt: [at('cushion') + .35, at('coat') + .2] });
  } },
  // support above and below the injury: close-up, your hands under the forearm and under the hand
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    const w = wristW(), a1 = easeOut(clamp((t - cueIn(4, 'above') + .35) / .4)), a2 = easeOut(clamp((t - cueIn(4, 'below') + .35) / .4));
    icy(ctx, camAt(t, w.x - 10, w.y + 60, 2.4 + lt * .03, 1.5), t);
    rolledCoat(ctx, w.x - 50, w.y + 46, 230, 74, -.02, '#2f6fd0'); gran(ctx, t, { sup: 1, glow: .7, face: Object.assign({ look: [.6, .3] }, CALM) });
    const [cx, cy] = toS(ctx, w.x, w.y), [ax, ay] = toS(ctx, (w.x + w.ex) / 2 + 10, w.y + 24), [bx, by] = toS(ctx, w.hx + 6, w.hy + 26); scr(ctx);
    ctx.save(); ctx.setLineDash([24, 18]); ctx.lineDashOffset = -t * 40; circle(ctx, cx, cy, 110); ctx.lineWidth = 10; ctx.strokeStyle = '#ff8a3d'; ctx.stroke(); ctx.restore();
    label(ctx, 'injury', cx, cy - 160, 44, '#ff8a3d', clamp(lt / .25));
    if (a1 > 0) { povArm(ctx, 160, 2100, ax, lerp(2000, ay + 40, a1), 34, TEAL, 60, .8); label(ctx, 'above', ax - 60, ay + 230, 52, TEAL, a1); }
    if (a2 > 0) { povArm(ctx, 1150, 2100, bx + 10, lerp(2000, by + 40, a2), 34, TEAL, -60, .8); label(ctx, 'below', bx + 80, by + 210, 52, TEAL, a2); }
    plate(ctx, 'Above + below', t - cueIn(4, 'above') + .3, { y: 300, col: '#dff7f3' });
  } },
  // then get her to hospital
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 540, 860, .98 + lt * .02, 2), t, { floor: 1240, day: 1, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    const k = easeOut(clamp(lt / 2.1)), x = lerp(200, 580, k), wl = walkLegs(t * (1 - k * .6), 9, .45 * (1 - k * .6));
    drawStick(ctx, C(GRANDMA, { x, y: 1340, s: 600, t, legs: wl, arms: { L: { ik: [.16, -.385] }, R: { ik: RW, bend: -1 } }, face: WORRY, scarf: '#ff5fa8', prop: (c, side, p, b) => { if (side === 'R') kink(c, p, b, t, 0); } }));
    drawStick(ctx, C(YOU, { x: x - 300, y: 1350, s: 620, t, legs: walkLegs(t + .2, 9, .45 * (1 - k * .6)), arms: walkArms(t, 9, .3 * (1 - k)), face: CALM }));
    plate(ctx, 'Get her to hospital', lt - .1, { y: 430, col: '#e3f0ff' });
  } },
  // in a lot of pain, or can't move?
  { start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
    backdrop(ctx, c => { icy(c, camAt(t, 600, 1230, 1.5), t); bottle(c); gran(c, t, { face: Object.assign({ look: [.55, .35] }, HURT) }); }, .4, 10);
    const at = wd => cueIn(6, wd) - B[8];
    tiles(ctx, [['😣', 'a lot of pain', '#ffe3e3'], ['🚫', 'can’t move', '#ffe3e3']], lt, { y: 880, s: 300, gap: 90, ts: [at('lot') - .2, at('cant') - .2] });
  } },
  // call 999
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { icy(c, cam0(t), t); bottle(c); gran(c, t, { face: Object.assign({ look: [.55, .35] }, HURT) }); }, .4, 10); tint(ctx, '#9ac4ff', .25);
    phone3(ctx, lt, t, '911');
  } },
  // keep supporting it until help arrives: ambulance pulls up behind the garden wall
  { start: B[10], end: B[11], tr: 'whip', draw(ctx, lt, t) {
    const w = wristW(), ak = easeOut(clamp((t - cueIn(7, 'help') + .9) / 1.7));
    icy(ctx, camAt(t, 860, 1160, 1 + lt * .015, 2), t, { behind: c => { if (ak > 0) ambulance(c, lerp(2400, 1300, ak), FY - 30, 520, t, { flip: -1 }); } });
    bottle(ctx); rolledCoat(ctx, w.x - 50, w.y + 46, 230, 74, -.02, '#2f6fd0'); gran(ctx, t, { sup: 1, glow: .4, face: Object.assign({ look: [.6, .2] }, CALM) });
    you(ctx, 900, t, [[w.x + 80, w.y + 36], [w.hx + 20, w.hy + 26]], { face: CALM });
    plate(ctx, 'Keep supporting it', lt - .05, { y: 300, col: '#e3ffe9' });
  } },
  // because if Grandma's wrist looks bent… (wide, back to the start)
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt, t) {
    const k = ease(clamp(lt / (B[12] - B[11])));
    icy(ctx, camAt(t, lerp(700, 590, k), lerp(1080, 1210, k), lerp(.82, 1.22, k), 2), t); bottle(ctx); gran(ctx, t);
  } },
  // loop: back to frame 1
  { start: B[12], end: B[13], tr: 'cut', draw(ctx, lt) { frame1(ctx, lt - (B[13] - B[12])); } },
];
// sound
sfx(cue('bent', 2.29) - .05, 'pop', .3, 520);
sfx(B[1], 'whoosh', .4); sfx(B[1] + .5, 'rustle', .3, .4); sfx(cueIn(0, 'straighten') - .05, 'pop', .35, 640);
sfx(B[2], 'whip', .4); sfx(B[2] + .05, 'pop', .35, 480); sfx(cueIn(1, 'dont') + .25, 'hit', .6); sfx(cueIn(1, 'dont') + .27, 'x', .45); sfx(cueIn(1, 'never') - .1, 'pop', .3, 560);
sfx(B[3] + .05, 'pop', .35, 600); sfx(B[3] + .2, 'click', .3); sfx(cueIn(2, 'move'), 'pop', .25, 700);
sfx(B[4], 'whoosh', .35); sfx(B[4] + .05, 'pop', .35, 620); sfx(cueIn(3, 'other') - .05, 'ok', .35);
sfx(cueIn(3, 'cushion') - .15, 'pop', .35, 560); sfx(cueIn(3, 'cushion') + .35, 'ok', .3); sfx(cueIn(3, 'rolledup') - .2, 'rustle', .4, .6); sfx(cueIn(3, 'rolledup') - .15, 'pop', .35, 640); sfx(cueIn(3, 'coat') + .2, 'ok', .35);
sfx(B[6], 'whip', .4); sfx(cueIn(4, 'above') - .2, 'pop', .35, 560); sfx(cueIn(4, 'below') - .2, 'pop', .35, 680); sfx(cueIn(4, 'injury'), 'ding', .3);
sfx(B[7] + .05, 'steps', .35, 6); sfx(B[7] + .15, 'pop', .3, 600);
sfx(B[8], 'whip', .4); sfx(cueIn(6, 'lot') - .2, 'pop', .35, 520); sfx(cueIn(6, 'cant') - .2, 'pop', .35, 640);
sfxDial(B[9], '911');
sfx(B[10], 'whip', .35); sfx(cueIn(7, 'help') - .9, 'siren', .22, 2.4); sfx(B[10] + .1, 'pop', .3, 620);
sfx(B[11], 'whoosh', .35);
sfx(B[12] - .1, 'whoosh', .35);
window.MUSIC = [[0, 'piano']];
window.AMB = [['birds', 0, TEND, .35], ['wind', 0, TEND, .2]];
