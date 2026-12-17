// S3E2 Tooth knocked out. Dad at a floodlit, frosty 5-a-side cage at night. White floodlight + icy blue turf. Loop: last shot = frame 1.
window.SOURCE = 'Mayo Clinic · NHS';
window.HOOK = { l1: "Dad's tooth is OUT.", l2: 'Can you save it?', col: '#e8352e', word: 'TOOTH\nOUT!', emoji: '🦷', wx: 800, wy: 760, wr: 200, wrot: .1 };
const FY = 1000, TEND = window.TOTAL;
const B = [0, cueIn(0, 'pick') - .1, LINE(1) - .1, LINE(2) - .1, cueIn(2, 'he') - .1, LINE(3) - .12, LINE(4) - .12, cueIn(4, 'no') - .1, LINE(5) - .1, LINE(6) - .12, TEND];
HOOK.end = B[1];
const cage = (c, cam, tt, o = {}) => drawCage(c, cam, tt, Object.assign({ floor: FY, goalX: -260 }, o));
const KNEEL = { L: [.9, -1.8], R: [.9, -1.8] };
const TEAL = '#2fb3a1';
// Dad kneeling, hand clamped over his mouth (hand drawn on top of the head)
function dadKneel(ctx, x, gy, s, tt, face) {
  const y = gy + .1 * s;
  ellipse(ctx, x, gy, .26 * s, .04 * s); ctx.fillStyle = 'rgba(20,30,40,.22)'; ctx.fill();
  drawStick(ctx, C(DAD, { x, y, s, t: tt, shadow: false, legs: KNEEL, arms: { L: [.5, -.4], R: { ik: [.03, -.69] } }, face: face || { eyes: 'wide', mouth: 'o', browAng: .35 }, headTilt: .05 * Math.sin(tt * 2.2) }));
  circle(ctx, x + .03 * s, y - .69 * s, .045 * s); ctx.fillStyle = INK; ctx.fill();
}
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3.6, 520], [0, 540], [3, 560]]), kf(lt, [[-3.6, 930], [0, 905], [3, 890]]), kf(lt, [[-3.6, 1.0], [0, 1.1], [3, 1.16]]), 2);
  cage(ctx, cam, lt);
  drawStick(ctx, C(YOU, { x: 130 + lt * 25, y: 1060, s: 360, t: lt, legs: walkLegs(lt * 1.2, 9, .5), arms: walkArms(lt * 1.2, 9, .5), face: WORRY }));
  football(ctx, 1010 + lt * 30, 1120, 52, lt * 1.2);
  dadKneel(ctx, 420, 1150, 700, lt);
  const hop = Math.abs(Math.sin(lt * 4.5)) * 14; ellipse(ctx, 740, 1205, 60, 12); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  const gl = ctx.createRadialGradient(740, 1140 - hop, 0, 740, 1140 - hop, 150); gl.addColorStop(0, 'rgba(255,255,255,.55)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(590, 990 - hop, 300, 300);
  tooth(ctx, 740, 1140 - hop, 92, lt * 3.4); sparkle(ctx, 810, 1070 - hop, 24, .6 + .4 * Math.sin(lt * 5));
}
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // pick it up by the top, never the root
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    cage(ctx, camAt(t, 740, 1180, 3.2, 1.5), t); scr(ctx);
    const lift = easeOut(clamp((lt - .35) / .6)), y = lerp(1180, 900, lift), x = 540;
    const top = clamp((t - cueIn(0, 'top')) / .25), root = clamp((t - cueIn(0, 'never')) / .25);
    tooth(ctx, x, y, 250, lerp(1.2, 0, easeOut(clamp(lt / .7))), { glowTop: top * .8, glowRoot: root * .9 });
    povArm(ctx, 1250, -200, x + 34, y - 250 * .62 - 26, 40, TEAL, 90, .7);
    badge(ctx, x - 260, y - 150, 62 * backOut(top), 'check', top); badge(ctx, x - 230, y + 150, 62 * backOut(root), 'x', root);
    label(ctx, 'top', x + 230, y - 120, 46, '#3fb35b', top); label(ctx, 'not the root', x + 250, y + 190, 46, '#e8352e', root);
    plate(ctx, 'Hold the TOP', lt - .1, { col: '#e3ffe9' });
  } },
  // dirty? rinse it quickly in milk (or his own spit)
  { start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => cage(c, camAt(t, 560, 980, 1.3), t), .3, 10);
    const r0 = cueIn(1, 'rinse') - B[2], pour = clamp((lt - r0) / .3) * (1 - clamp((lt - r0 - 1.7) / .3)), clean = clamp((lt - r0 - .2) / 1.0);
    const x = 560, y = 960 + Math.sin(t * 2) * 6;
    if (pour > 0) { const sx = 300, sy = 520; ctx.save(); ctx.globalAlpha = pour; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 160, sy + 40, x - 10 + Math.sin(t * 20) * 4, y - 120); ctx.lineWidth = 36; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 26; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      for (let i = 0; i < 6; i++) { const k = (lt * 2.2 + i / 6) % 1; circle(ctx, x + (i - 2.5) * 40 * k, y + 60 + k * 260, 12 * (1 - k)); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.restore(); }
    const cin = easeOut(clamp((lt - r0 + .4) / .4)); if (cin > 0) milkCarton(ctx, lerp(-200, 250, cin), lerp(400, 640, cin), 300, lerp(.2, -1.9, easeOut(clamp((lt - r0 + .1) / .35))) );
    tooth(ctx, x, y, 230, .1, { dirt: 1 - clean });
    povArm(ctx, 1250, -200, x + 34, y - 230 * .62 - 24, 40, TEAL, 90, .7);
    plate(ctx, 'Dirty?', lt - .05, { col: '#fff3d6' });
    label(ctx, 'quick rinse in milk', 540, 1170, 48, '#2f7fe0', clamp((t - cueIn(1, 'milk')) / .2));
    label(ctx, 'or his own spit', 540, 1255, 44, '#7a4bc4', clamp((t - cueIn(1, 'or')) / .2));
  } },
  // push it back in the gap; goes in easily?
  { start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
    ctx.fillStyle = '#1e2350'; ctx.fillRect(0, 0, W, H);
    const z = 1 + lt * .03; ctx.save(); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
    circle(ctx, 540, 820, 980); ctx.fillStyle = HEAD; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke();
    for (const sd of [-1, 1]) { circle(ctx, 540 + sd * 190, 520, 74); fillStroke(ctx, '#ffffff', 10); circle(ctx, 540 + sd * 190 + 8, 530, 30); ctx.fillStyle = INK; ctx.fill(); line(ctx, 540 + sd * 110, 392, 540 + sd * 270, 422, 14); }
    const fill = easeOut(clamp((t - cueIn(2, 'push')) / .75)); bigMouth(ctx, 540, 900, 720, Math.max(.02, fill), t);
    const tw = 720 * .17, ty = 900 - 720 * .24 + (720 * .2 - .5 * 720 * .02) * .5 + (1 - fill) * 720 * .5;
    const away = easeIn(clamp((t - cueIn(2, 'gap') - .25) / .5)); if (away < 1) povArm(ctx, 1000, 2100, 540 - tw * .5 + 6, ty + 118 + away * 900, 36, TEAL, -60, .7);
    const ok = clamp((t - cueIn(2, 'easily')) / .2); badge(ctx, 820, 1180, 70 * backOut(ok), 'check', ok);
    if (fill >= 1) sparkle(ctx, 470, 700, 30 * (1 - clamp((t - cueIn(2, 'gap') - .3) / .5)), 1);
    ctx.restore();
    plate(ctx, 'Push it back in', lt - .1, { col: '#e3ffe9' });
    label(ctx, 'goes in easily?', 540, 1260, 46, '#3fb35b', clamp((t - cueIn(2, 'if')) / .2));
  } },
  // he bites on a clean cloth to hold it
  { start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 560, 820, 1.35 + lt * .02, 2); cage(ctx, cam, t);
    drawBench(ctx, 560, 1180, 560);
    drawStick(ctx, C(DAD, { x: 560, y: 1180 - 168 + 220, s: 730, t, legs: { L: [.32, -.12], R: [.32, -.12] }, arms: { L: [.4, -.3], R: { ik: [.12, -.66] } }, face: { eyes: 'normal', mouth: 'flat', browAng: .12, look: [.3, 0] } }));
    const by = easeOut(clamp(lt / .4)), my = 1180 - 168 + 220 - .705 * 730 + (1 - by) * 60; foldedCloth(ctx, 618, my + 74, 74, 150, .12, '#cfe8ff'); foldedCloth(ctx, 572, my, 176, 58, -.05, '#cfe8ff');
    drawStick(ctx, C(YOU, { x: 840, y: 1300, s: 640, t, legs: POSE.idle.legs, arms: { L: [.3, -.1], R: [2.5, .25] }, face: CALM, flip: -1 }));
    plate(ctx, 'Bite on a clean cloth', lt - .15, { col: '#e3ffe9' });
  } },
  // won't go back? keep it in: A) tap water B) milk?
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => cage(c, camAt(t, 540, 960, 1.1), t), .35, 10);
    const keep = cueIn(3, 'keep') - B[5] - .1;
    plate(ctx, lt < keep ? "Won't go back?" : 'Keep it in…', lt < keep ? lt : lt - keep, { col: '#fff3d6' });
    quizCard(ctx, 1000, 'tap water', 'milk', 1, lt - .1, cueIn(3, 'milk') - B[5] - .1, [
      c => text(c, '🚰', 0, 0, 170, INK, null, 0, 'Poppins', 400),
      c => { milkCup(c, 0, 115, 240, .72); tooth(c, 24, -30, 70, .45); }]);
  } },
  // then an emergency dentist, as soon as possible
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 540, 860, .98 + lt * .025, 2); drawDentist(ctx, cam, t, { floor: 1240 });
    const k = easeOut(clamp(lt / 2.2)), x = lerp(100, 520, k);
    drawStick(ctx, C(DAD, { x, y: 1340, s: 640, t, legs: walkLegs(t * (1 - k * .7), 9, .5 * (1 - k * .6)), arms: { L: walkArms(t, 9, .4).L, R: [1.25, -.5] }, face: { eyes: 'normal', mouth: 'flat', browAng: .15 } }));
    milkCup(ctx, x + .37 * 640, 1340 - .45 * 640, 120, .7);
    clock3(ctx, 860, 560, 120, t - cueIn(4, 'soon') + .1, 'ASAP', { dur: 1.2, frac: .2, col: 'rgba(232,53,46,.35)', labCol: '#e8352e', size: 50 });
  } },
  // no dentist? call 111
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1000, .95, 1.5), t, { floor: 1240, day: 1, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    plate(ctx, 'No dentist?', lt - .05, { y: 520, col: '#dff0ff', out: cueIn(4, 'go') - B[7] }); plate(ctx, 'Go to the ER', t - cueIn(4, 'go') + .1, { y: 520, col: '#ffe3e3' });
  } },
  // adult teeth only, never a baby tooth
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => cage(c, camAt(t, 540 + lt * 10, 960, 1.15), t), .4, 12);
    const at = w => cueIn(5, w) - B[8];
    tiles(ctx, [[(c, s) => tooth(c, 0, -s * .06, s * .3), 'adult tooth', '#e9fbe9'], [(c, s) => tooth(c, 0, -s * .02, s * .24, 0, { baby: 1 }), 'baby tooth', '#ffe3e3']], lt,
      { y: 930, s: 340, gap: 90, ts: [at('adult') - .2, at('never') - .1], marks: ['check', 'x'], markAt: [at('teeth'), at('back')] });
    plate(ctx, 'Adult teeth only', lt - (at('only') - .05), { col: '#e3ffe9' });
    label(ctx, 'never put back', 540 + 215, 1260, 44, '#e8352e', clamp((t - cueIn(5, 'back')) / .2));
  } },
  // loop: back to frame 1
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt) { frame1(ctx, lt - (B[10] - B[9])); } },
];
sfx(cue('tooth', 1.44) - .05, 'pop', .35, 620);
sfx(B[1], 'whoosh', .45); sfx(cueIn(0, 'top'), 'ok', .4); sfx(cueIn(0, 'never'), 'x', .45);
sfx(B[2] + .05, 'pop', .35, 520); sfx(cueIn(1, 'rinse') + .05, 'water', .45, 1.6); sfx(cueIn(1, 'milk') - .05, 'pop', .3, 700); sfx(cueIn(1, 'or') - .05, 'pop', .3, 760);
sfx(B[3], 'whip', .5); sfx(cueIn(2, 'push') + .7, 'click', .8); sfx(cueIn(2, 'push') + .75, 'sparkle', .3); sfx(cueIn(2, 'easily'), 'ok', .4);
sfx(B[4] + .05, 'rustle', .35, .5); sfx(B[4] + .2, 'pop', .3, 600);
sfx(B[5] + .1, 'pop', .4, 520); [0, .5, 1].forEach(d => sfx(B[5] + .1 + d, 'tick', .4)); sfx(cueIn(3, 'milk') - .1, 'ok', .5); sfx(cueIn(3, 'not'), 'x', .3);
sfx(B[6], 'whip', .5); sfx(B[6] + .1, 'steps', .45, 6); sfx(cueIn(4, 'soon') - .1, 'tick', .4);
sfx(cueIn(4, 'go'), 'pop', .4, 520);
sfx(cueIn(5, 'adult') - .2, 'pop', .4, 600); sfx(cueIn(5, 'teeth'), 'ok', .4); sfx(cueIn(5, 'never') - .1, 'pop', .4, 520); sfx(cueIn(5, 'back'), 'x', .45);
sfx(B[9] - .1, 'whoosh', .4);
window.MUSIC = [[0, 'pluck']];
window.AMB = [['wind', 0, B[5], .45], ['crowd', 0, B[2], .16], ['traffic', B[6], B[8], .3], ['wind', B[8], TEND, .45], ['crowd', B[9], TEND, .16]];
