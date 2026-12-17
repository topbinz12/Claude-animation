// S3E4 Panic attack. Big sister at the railing in a packed January-sales shopping centre. Sale red/yellow, settling to calm teal. Loop: last shot = frame 1.
// The heart icon pulses smoothly (no strobe). "She's had these before" stays: the NHS advice is for known panic attacks.
window.SOURCE = 'Cleveland Clinic · NHS';
window.HOOK = { l1: 'Heart racing, can’t breathe…', l2: 'but she’s not hurt?', col: '#e8352e', word: 'PANIC!', emoji: '😰', wx: 850, wy: 700, wr: 180, wrot: .1 };
const FY = 1150, TEND = window.TOTAL, TEAL = '#2fb3a1';
const B = [0, cueIn(0, 'shaking') - .1, LINE(1) - .1, cueIn(1, 'its') - .1, LINE(2) - .1, LINE(3) - .12, LINE(4) - .12, LINE(5) - .15, LINE(6) - .1,
  LINE(7) - .12, cueIn(7, 'most') - .1, LINE(8) - .12, LINE(9) - .12, LINE(10) - .12, TEND];
HOOK.end = B[1];
const mall = (c, cam, tt, o = {}) => drawMall(c, cam, tt, Object.assign({ floor: FY }, o));
const PANIC = { eyes: 'wide', mouth: 'o', browAng: .4 };
const RAIL = 1180 - .45 * 760;
// big sister gripping the rail: k = panic amount (0 calm .. 1 full)
function sis(ctx, x, tt, k = 1, face) {
  const y = 1180, s = 760, j = k * Math.sin(tt * 31) * .004;
  drawStick(ctx, C(SIS, { x: x + j * s, y, s, t: tt, bob: -k * Math.abs(Math.sin(tt * 6)) * .008, arms: { L: { ik: [-.2, -.45] }, R: { ik: [.2, -.45] } }, legs: POSE.idle.legs,
    face: face || (k > .5 ? PANIC : { eyes: 'normal', mouth: 'flat', browAng: .15 }), headTilt: k * .03 * Math.sin(tt * 9) }));
  if (k > .3) { for (let i = 0; i < 2; i++) { const d = ((tt * .8 + i * .5) % 1); sweat(ctx, x + (i ? 120 : -125), y - .9 * s + d * 90, 22, k * (1 - d)); }
    shakeLines(ctx, x - .2 * s, RAIL, 90, tt, k * .9); shakeLines(ctx, x + .2 * s, RAIL, 90, tt + 1, k * .9); }
}
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3, 500], [0, 520], [3, 535]]), kf(lt, [[-3, 820], [0, 800], [3, 790]]), kf(lt, [[-3, 1.04], [0, 1.1], [3, 1.16]]), 2);
  mall(ctx, cam, lt); sis(ctx, 470, lt); mallRail(ctx, RAIL);
  if (lt > 0) { const a = clamp((lt - (cue('racing', 1.04) - .05)) / .2), r = 52 * (1 + .14 * Math.max(0, Math.sin(lt * 8.5))); heart(ctx, 470 + 40, 1180 - .42 * 760, r, '#ff4d6d', a); label(ctx, 'racing heart', 470 + 40, 1180 - .42 * 760 + 100, 40, '#e8352e', a); }
}
const bub = (ctx, str, x, y, w, tx, ty, a = 1) => bubble3(ctx, x, y, w, 120, str, tx, ty, { think: 1, a, size: 48 });
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // shaking hands, can't catch her breath
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    mall(ctx, camAt(t, 470, 760, 1.9, 2.5), t); sis(ctx, 470, t); mallRail(ctx, RAIL);
    scr(ctx); label(ctx, 'shaking', 250, 1230, 48, '#e8352e', clamp((t - cueIn(0, 'shaking')) / .2));
    const b = clamp((t - cueIn(0, 'catch')) / .2); label(ctx, 'can’t catch her breath', 540, 255, 46, '#2f7fe0', b);
  } },
  // she's had these before
  { start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
    mall(ctx, camAt(t, 540, 860, 1.25, 2), t); sis(ctx, 400, t, .8); mallRail(ctx, RAIL);
    scr(ctx); bub(ctx, 'not again…', 760, 470, 380, 560, 640, clamp(lt / .2));
    calendar3(ctx, 790, 820, 300, lt - .4);
    plate(ctx, 'She’s had these before', lt - .1, { y: 250, col: '#fff3d6' });
  } },
  // it's a panic attack
  { start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
    backdrop(ctx, c => { mall(c, camAt(t, 520, 900, 1.15), t); sis(c, 470, t); mallRail(c, RAIL); }, .35, 8);
    pop3(ctx, 'PANIC', 540, 700, 190, t - cueIn(1, 'panic') + .1, { col: '#ffd23a', rot: -.04 }); pop3(ctx, 'ATTACK', 540, 900, 150, t - cueIn(1, 'attack') + .1, { col: '#ffffff', rot: -.04 });
  } },
  // scary, but not dangerous
  { start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { mall(c, camAt(t, 520, 900, 1.15), t); sis(c, 470, t, .8); mallRail(c, RAIL); }, .4, 10);
    const at = w => cueIn(2, w) - B[4];
    tiles(ctx, [['😨', 'scary', '#fff3d6'], ['☠️', 'dangerous', '#ffe3e3']], lt, { y: 900, s: 300, gap: 90, ts: [at('scary') - .15, at('not') - .2], marks: ['check', 'x'], markAt: [at('scary') + .25, at('dangerous')] });
    plate(ctx, 'Not dangerous', t - cueIn(2, 'not') + .1, { col: '#e3ffe9' });
  } },
  // A/B: rush her outside, or stay where you are?
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { mall(c, camAt(t, 520, 900, 1.15), t); sis(c, 470, t, .7); mallRail(c, RAIL); }, .4, 10);
    plate(ctx, 'Rush out, or stay?', lt, { col: '#fff3d6' });
    quizCard(ctx, 960, 'rush outside', 'stay put', 1, lt, cueIn(3, 'are') - B[5], [c => text(c, '🏃‍♀️', 0, 0, 170, INK, null, 0, 'Poppins', 400), c => text(c, '🧍‍♀️', 0, 0, 170, INK, null, 0, 'Poppins', 400)]);
  } },
  // breathe slowly and deeply (you show her)
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    mall(ctx, camAt(t, 520, 900, 1.15, 2), t);
    drawStick(ctx, C(YOU, { x: 230, y: 1200, s: 700, t, legs: POSE.idle.legs, arms: { L: { ik: [-.05, -.48] }, R: { ik: [.08, -.5] } }, face: CALM, flip: 1, bob: -Math.max(0, Math.sin(t * 1.6)) * .01 }));
    sis(ctx, 650, t, .6); mallRail(ctx, RAIL);
    plate(ctx, 'Breathe slowly', lt - .1, { col: '#dff7f3' });
  } },
  // in… (circle grows) and out (circle shrinks)
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    mall(ctx, camAt(t, 600, 760, 1.7, 1.5), t); sis(ctx, 600, t, .45, { eyes: 'half', mouth: 'flat', browAng: .1 }); mallRail(ctx, RAIL); wash(ctx, 'rgba(47,179,161,1)', .12);
    breathRing(ctx, 540, 1230, ease(clamp((t - cueIn(5, 'in')) / 2.3)), 'in…');
  } },
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    mall(ctx, camAt(t, 520, 900, 1.12, 1.5), t);
    drawStick(ctx, C(YOU, { x: 230, y: 1200, s: 700, t, legs: POSE.idle.legs, arms: { L: { ik: [-.05, -.48] }, R: { ik: [.08, -.5] } }, face: { eyes: 'happy', mouth: 'smile' } }));
    sis(ctx, 650, t, .25, { eyes: 'happy', mouth: 'flat', browAng: 0 }); mallRail(ctx, RAIL); wash(ctx, 'rgba(47,179,161,1)', .18);
    breathRing(ctx, 540, 1230, 1 - ease(clamp((t - cueIn(6, 'and')) / 2.2)), 'out…');
  } },
  // remind her: it will pass
  { start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
    mall(ctx, camAt(t, 470, 860, 1.35, 2), t); wash(ctx, 'rgba(47,179,161,1)', .15);
    drawStick(ctx, C(YOU, { x: 200, y: 1200, s: 700, t, legs: POSE.idle.legs, arms: { L: [.3, -.1], R: [1.2, -.5] }, face: { eyes: 'normal', mouth: 'smile', look: [.7, 0] } }));
    sis(ctx, 650, t, .15, { eyes: 'normal', mouth: 'flat', browAng: .1, look: [-.6, 0] }); mallRail(ctx, RAIL);
    scr(ctx); bubble3(ctx, 380, 520, 480, 130, 'It will pass.', 300, 680, { a: clamp((t - cueIn(7, 'it')) / .2), size: 56 });
  } },
  // most last 5 to 20 minutes
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { mall(c, cam0(t), t); }, .25, 10); wash(ctx, 'rgba(47,179,161,1)', .2);
    clock3(ctx, 540, 860, 230, lt, '5–20 min', { dur: 2.2, frac: .33, col: 'rgba(47,179,161,.45)', labCol: TEAL, size: 64 });
    plate(ctx, 'It will pass', lt - .05, { col: '#dff7f3' });
  } },
  // picture somewhere peaceful
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt, t) {
    softDraw(ctx, c => { mall(c, camAt(t, 600, 780, 1.6), t); sis(c, 600, t, 0, { eyes: 'happy', mouth: 'smile', browAng: 0 }); mallRail(c, RAIL); }, 2 + clamp(lt / 1.5) * 6, .05, clamp(lt / 1.5) * .5);
    wash(ctx, 'rgba(47,179,161,1)', .2);
    const a = clamp((t - cueIn(8, 'picture')) / .3); if (a > 0) { ctx.save(); scr(ctx); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { circle(ctx, 640 + i * 50, 640 - i * 60, 14 + i * 9); fillStroke(ctx, '#fff', 5); }
      const bx = 700, by = 350, bw = 640, bh = 380; rrect(ctx, bx - bw / 2, by - bh / 2, bw, bh, 120); fillStroke(ctx, '#fff', 9); ctx.save(); rrect(ctx, bx - bw / 2 + 14, by - bh / 2 + 14, bw - 28, bh - 28, 108); ctx.clip(); beach3(ctx, bx, by, bw, bh, t); ctx.restore(); ctx.restore(); }
  } },
  // see a GP about them
  { start: B[12], end: B[13], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 540, 860, .98 + lt * .02, 2), t, { floor: 1240, day: 1, l1: 'DOCTOR', l2: 'OFFICE', icon: (c, x, y) => text(c, '🩺', x, y, 110, INK, null, 0, 'Poppins', 400) });
    const k = easeOut(clamp(lt / 2.2)); drawStick(ctx, C(SIS, { x: lerp(120, 480, k), y: 1340, s: 640, t, legs: walkLegs(t * (1 - k * .7), 9, .5 * (1 - k * .6)), arms: walkArms(t, 9, .4 * (1 - k)), face: CALM }));
    plate(ctx, 'See a doctor about them', lt - .1, { y: 430, col: '#e3f0ff' });
  } },
  // loop: back to frame 1
  { start: B[13], end: B[14], tr: 'cut', draw(ctx, lt) { frame1(ctx, lt - (B[14] - B[13])); } },
];
// teal breathing ring with a word in the middle (p = 0 small .. 1 full)
function breathRing(ctx, x, y, p, str) {
  ctx.save(); scr(ctx); const r = 110 + p * 190;
  circle(ctx, x, y, r); ctx.fillStyle = 'rgba(47,179,161,.28)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = '#ffffff'; ctx.stroke(); circle(ctx, x, y, r); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, str, x, y + 8, 70 + p * 30, '#ffffff', INK, 14); text(ctx, str, x, y + 8, 70 + p * 30, '#ffffff'); ctx.restore();
}
// racing heartbeat in the panic shots, same spacing across the loop seam
for (let k = 0; k * .48 < B[3]; k++) sfx(k * .48 + .05, 'heart', .35);
for (let m = 1; TEND + .05 - m * .48 > B[13]; m++) sfx(TEND + .05 - m * .48, 'heart', .35);
sfx(cue('racing', 1.04) - .05, 'pop', .35, 560);
sfx(B[1], 'whoosh', .4); sfx(cueIn(0, 'shaking') + .05, 'pop', .3, 640); sfx(cueIn(0, 'catch'), 'inhale', .4, .5); sfx(cueIn(0, 'catch') + .5, 'inhale', .4, .4);
sfx(B[2] + .05, 'pop', .35, 520); [0, 1, 2].forEach(i => sfx(B[2] + .7 + i * .2, 'tick', .35));
sfx(B[3], 'whip', .45); sfx(cueIn(1, 'panic') - .05, 'hit', .55); sfx(cueIn(1, 'attack') - .05, 'pop', .4, 480);
sfx(cueIn(2, 'scary') - .15, 'pop', .35, 560); sfx(cueIn(2, 'scary') + .25, 'ok', .3); sfx(cueIn(2, 'not') - .2, 'pop', .35, 640); sfx(cueIn(2, 'dangerous'), 'x', .4);
sfx(B[5] + .05, 'pop', .4, 520); sfx(cueIn(3, 'are'), 'ok', .5);
sfx(B[6], 'whip', .4); sfx(cueIn(5, 'in'), 'inhale', .45, 2.0); sfx(cueIn(6, 'and'), 'exhale', .45, 2.0);
sfx(B[9], 'whip', .35); sfx(cueIn(7, 'it') - .05, 'pop', .3, 700);
sfx(B[10] + .05, 'pop', .35, 560); sfx(B[11] + .2, 'sparkle', .35); sfx(cueIn(8, 'picture'), 'pop', .3, 760);
sfx(B[12] + .1, 'steps', .4, 6); sfx(B[12] + .3, 'pop', .35, 600);
sfx(B[13] - .1, 'whoosh', .4);
window.MUSIC = [[0, 'pulse'], [B[6], 'warm'], [B[13], 'pulse']];
window.AMB = [['mall', 0, B[6], .5], ['mall', B[6], B[13], .25], ['mall', B[13], TEND, .5]];
