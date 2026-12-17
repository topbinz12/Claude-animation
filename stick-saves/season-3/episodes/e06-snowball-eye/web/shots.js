// S3E6 Snowball in the eye (black eye). Snowball fight in a snowy back garden; your throw hits Grandpa right in the eye. A/B = ice on bare skin vs wrapped in a cloth.
// Cartoon bruise ring only, no blood on the face. The red patch appears only on the drawn warning-sign eye icon. Loop: the last shot is your throw, landing on frame 1.
window.SOURCE = 'Mayo Clinic · NHS';
window.HOOK = { l1: 'Snowball, right in Grandpa’s eye.', l2: 'Laugh it off?', col: '#e8352e', word: 'RIGHT IN\nTHE EYE!', emoji: '❄️', wx: 270, wy: 700, wr: 165, wrot: -.1 };
const FY = 1150, TEND = window.TOTAL, TEAL = '#2fb3a1', BRUISE = '#9b6bd6';
const B = [0, cueIn(0, 'most') - .1, LINE(1) - .1, LINE(2) - .12, cueIn(2, 'double') - .1, LINE(3) - .12, cueIn(3, 'or') - .1, LINE(4) - .12, LINE(5) - .12,
  LINE(6) - .12, LINE(7) - .12, cueIn(7, 'no') - .1, LINE(8) - .12, cueIn(8, 'call') - .1, LINE(9) - .12, TEND];
HOOK.end = B[1];
const garden = (c, cam, tt, o = {}) => drawSnowGarden(c, cam, tt, Object.assign({ floor: FY }, o));
const toS = (ctx, x, y) => { const p = ctx.getTransform().transformPoint(new DOMPoint(x, y)), b = ctx._base || 1; return [p.x / b, p.y / b]; };
const GP = { ...GRANDPA, glasses: false };   // no glasses this time: the eye must show
const EYE = [-.072, -.77];   // the hit eye (his left), stick units
// stick-local point -> world, same transform as drawStick (x,y,s,flip,lean)
const wpt = (o, px, py) => { const a = o.lean || 0, f = o.flip || 1; return [o.x + o.s * f * (px * Math.cos(a) - py * Math.sin(a)), o.y + o.s * (px * Math.sin(a) + py * Math.cos(a))]; };
// Grandpa standing in the snow. cover: 0..1 hand over the eye; ring: bruise ring alpha
function gpa(ctx, tt, o = {}) {
  const me = C(GP, { x: o.x || 680, y: o.y || 1300, s: o.s || 640, t: tt, flip: -1, lean: o.lean || 0, scarf: '#e8352e',
    legs: o.legs || POSE.idle.legs, face: o.face || Object.assign({ eyesL: 'squint' }, SCARED) });
  const cov = o.cover || 0;
  me.arms = o.arms || { L: { ik: [lerp(-.33, EYE[0] + .01, cov), lerp(-.32, EYE[1] + .02, cov)], bend: -1 }, R: o.armR || [.35, -.2] };
  drawStick(ctx, me);
  const [ex, ey] = wpt(me, EYE[0], EYE[1]);
  if ((o.ring || 0) > 0) { ctx.save(); ctx.globalAlpha = o.ring; circle(ctx, ex, ey, .07 * me.s); ctx.lineWidth = .028 * me.s; ctx.strokeStyle = BRUISE; ctx.stroke(); ctx.restore(); }
  if (cov > .6) { const [a1, a2] = ik(-1, -.1, -.535, EYE[0] + .01, EYE[1] + .02, .14, .13, -1), lp = limbPts(-.1, -.535, -1, a1, a2, .14, .13), [lx, ly] = wpt(me, ...lp[1]);
    ctx.save(); ctx.lineCap = 'round'; line(ctx, lx, ly, ex + .01 * me.s, ey + .01 * me.s, .028 * me.s, INK); ctx.restore(); circle(ctx, ex + .01 * me.s, ey + .01 * me.s, .05 * me.s); ctx.fillStyle = INK; ctx.fill(); }
  return { ex, ey, me };
}
// your throwing arm (screen space, from the bottom left). k: 0 wound back .. 1 thrown
function throwArm(ctx, k) { const hx = lerp(120, 360, k), hy = lerp(1500, 1150, k); povArm(ctx, -160, 2120, hx, hy, 40, TEAL, lerp(-40, 60, k), .75); return [hx, hy]; }
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3, 610], [0, 637], [3, 645]]), kf(lt, [[-3, 925], [0, 907], [3, 900]]), kf(lt, [[-3, 1.48], [0, 1.6], [3, 1.66]]), 2);
  garden(ctx, cam, lt, { snowmanX: 1150 });
  const hit = lt >= 0, back = hit ? Math.sin(Math.min(lt, .5) / .5 * Math.PI / 2) * Math.exp(-Math.max(0, lt - .5) * .6) : 0;
  const g = gpa(ctx, lt, { x: 680 + back * 30, lean: -.12 * back, cover: hit ? easeOut(clamp((lt - .1) / .25)) : 0, ring: hit ? clamp((lt - .3) / .4) : 0,
    face: hit ? Object.assign({ eyesL: 'squint' }, SCARED) : { eyes: 'happy', mouth: 'grin', browAng: 0 }, armR: hit ? [.6, -.5] : [.35, -.2] });
  const [fx, fy] = toS(ctx, g.ex, g.ey); scr(ctx);
  const k = lt < -.45 ? 1 - easeOut(clamp((lt + 1.4) / .6)) * .9 : lt < 0 ? .1 + easeOut(clamp((lt + .45) / .18)) * .9 : 1;
  const [hx, hy] = throwArm(ctx, lt < -1.4 ? 1 : k);
  if (lt > -.45 && lt < 0) { const p = (lt + .45) / .45, bx = lerp(hx, fx, p), by = lerp(hy, fy, p) - Math.sin(p * Math.PI) * 120; snowball(ctx, bx, by, lerp(34, 26, p)); }
  if (lt > -1.4 && lt < -.45) snowball(ctx, hx + 6, hy - 22, 34);
  if (hit) snowBurst(ctx, fx, fy, 150, (lt + .06) / .8, 7);
}
const card = (ctx, t) => backdrop(ctx, c => { garden(c, camAt(t, 640, 880, 1.9), t, { snowmanX: 1150 }); gpa(c, t, { cover: 1, ring: 1, face: Object.assign({ eyesL: 'squint' }, WORRY) }); }, .4, 10);
// medicine box tile icon
const boxIcon = (lab, col) => (c, s) => pillBox(c, 0, -s * .02, s * .78, lab, col, -.06);
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people laugh it off
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    garden(ctx, camAt(t, 520, 980, 1.05, 2), t, { snowmanX: 1150 });
    drawStick(ctx, C(YOU, { x: 250, y: 1320, s: 560, t, legs: POSE.idle.legs, arms: { L: [.4, -.2], R: { ik: [.42, -.55] } }, face: { eyes: 'happy', mouth: 'grin', browAng: 0 }, bob: -Math.abs(Math.sin(t * 9)) * .01 }));
    gpa(ctx, t, { x: 760, s: 600, cover: 1, ring: 1, face: { eyes: 'happy', mouth: 'grin', browAng: .1, eyesL: 'squint' }, armR: [2.3, -.3] });
    pop3(ctx, 'HA HA!', 250, 620, 90, t - cueIn(0, 'laugh') + .1, { col: '#ffd23a', rot: -.1 });
    plate(ctx, 'Laugh it off?', t - cueIn(0, 'off') + .05, { y: 330, col: '#fff3d6' });
  } },
  // first, check his eye
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    garden(ctx, camAt(t, 700, 820, 2.5, 1.5), t, { snowmanX: 1150 });
    const g = gpa(ctx, t, { cover: 1 - easeOut(clamp((lt - .15) / .5)), ring: 1, face: { eyes: 'normal', mouth: 'flat', browAng: .25, look: [-.3, 0] } });
    const [ex, ey] = toS(ctx, g.ex, g.ey); scr(ctx);
    const a = clamp((t - cueIn(1, 'check')) / .25); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 40; circle(ctx, ex, ey, 120); ctx.lineWidth = 10; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); ctx.restore(); }
    plate(ctx, 'Check his eye', lt - .05, { y: 330, col: '#e3f0ff' });
  } },
  // blood in the eye? odd-shaped pupil?
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); scr(ctx);
    const p = popIn(lt, 0, .3); if (p > 0) { ctx.save(); ctx.translate(540, 850); ctx.scale(p, p); circle(ctx, 0, 0, 300); fillStroke(ctx, '#ffffff', 10);
      eyeIcon(ctx, 0, 0, 480, { blood: easeOut(clamp((t - cueIn(2, 'blood') + .1) / .35)), odd: t > cueIn(2, 'oddshaped') }); ctx.restore(); }
    label(ctx, 'blood in the eye?', 540, 480, 52, '#e8352e', clamp((t - cueIn(2, 'blood')) / .2));
    label(ctx, 'odd-shaped pupil?', 540, 1215, 52, '#e8352e', clamp((t - cueIn(2, 'oddshaped')) / .2));
  } },
  // + double vision, can't move it
  { start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); wash(ctx, '#ff9a9a', .15);
    const at = w => cueIn(2, w) - B[4];
    tiles(ctx, [[(c, s) => eyeIcon(c, 0, 0, s * .8, { blood: 1 }), 'blood in the eye', '#ffe3e3'], [(c, s) => eyeIcon(c, 0, 0, s * .8, { odd: 1 }), 'odd pupil', '#ffe3e3'],
      [(c, s) => eyeIcon(c, -s * .08, 0, s * .7, { ghost: 1 }), 'double vision', '#ffe3e3'], [(c, s) => eyeIcon(c, 0, -s * .1, s * .7, { arrows: 1 }), 'can’t move it', '#ffe3e3']], lt,
      { y: 620, s: 250, gap: 60, cols: 2, ts: [0, .08, at('double') - .15, at('cant') - .15] });
    plate(ctx, 'Any of these?', lt - .1, { y: 300, col: '#ffe3e3' });
  } },
  // that's A&E. someone else drives
  { start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1000, .95, 1.5), t, { floor: 1240, day: 1, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    const k = easeOut(clamp(lt / 1.5));
    car3(ctx, lerp(-460, 600, k), 1290, 760, t, { col: '#2f7fe0', driver: c => {
      drawStick(c, C(YOU, { x: 140, y: -255 + .765 * 230, s: 230, t, shadow: false, face: CALM, arms: { L: [.3, -.2], R: [.3, -.2] } }));
      drawStick(c, C(GP, { x: 40, y: -250 + .765 * 220, s: 220, t, shadow: false, face: Object.assign({ eyesL: 'squint' }, WORRY), arms: { L: { ik: [EYE[0], EYE[1]] }, R: [.3, -.2] } }));
      circle(c, 40 - EYE[0] * 220, -250 + .765 * 220 + EYE[1] * 220, .05 * 220); c.fillStyle = INK; c.fill(); } });
    plate(ctx, 'That’s the ER', t - cueIn(3, 'er') + .1, { y: 520, col: '#ffe3e3' });
    label(ctx, 'someone else drives', 600, 830, 50, '#2f7fe0', clamp((t - cueIn(3, 'someone')) / .2));
  } },
  // or call 999
  { start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) { card(ctx, t); tint(ctx, '#9ac4ff', .25); phone3(ctx, lt, t, '911'); } },
  // A/B: ice it on bare skin, or wrapped in a cloth?
  { start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t); plate(ctx, 'No signs? Ice it:', lt - .05, { y: 560, col: '#e3f0ff' });
    quizCard(ctx, 1000, 'on bare skin', 'in a cloth', 1, lt, cueIn(4, 'cloth') - B[7] + .1, [c => icePack(c, 0, -10, 200, -.15, 0), c => icePack(c, 0, -10, 200, -.15, 1)]);
  } },
  // 10 to 20 minutes on the bruise
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    garden(ctx, camAt(t, 600, 1010, 1.45, 2), t, { snowmanX: 1150 });
    drawBench(ctx, 560, 1310, 560);
    const me = C(GP, { x: 560, y: 1310 - 168 + .3 * 640, s: 640, t, flip: -1, scarf: '#e8352e', legs: { L: [.32, -.12], R: [.32, -.12] }, arms: { L: { ik: [EYE[0] + .02, EYE[1] + .03] }, R: [.4, -.3] }, face: Object.assign({ eyesL: 'squint' }, CALM) });
    drawStick(ctx, me); const [ex, ey] = wpt(me, EYE[0], EYE[1]); icePack(ctx, ex + 14, ey + 6, 120, -.5, 1);
    clock3(ctx, 820, 560, 150, lt - .1, '10–20 min', { dur: 2.0, frac: .33, size: 50 });
  } },
  // never ice straight on the skin, and don't rub it
  { start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
    backdrop(ctx, c => { garden(c, camAt(t, 600, 1010, 1.45), t, { snowmanX: 1150 }); drawBench(c, 560, 1310, 560); }, .35, 10);
    const at = w => cueIn(6, w) - B[9];
    tiles(ctx, [[(c, s) => { circle(c, -s * .12, s * .04, s * .3); fillStroke(c, HEAD, 6); icePack(c, s * .1, -s * .04, s * .5, -.4, 0); }, 'ice on bare skin', '#ffe3e3'],
      [(c, s) => { eyeIcon(c, -s * .05, 0, s * .62); const w = Math.sin(t * 12) * s * .08; circle(c, s * .12 + w, -s * .02, s * .13); c.fillStyle = INK; c.fill(); for (const d of [-1, 1]) { c.beginPath(); c.arc(s * .12, -s * .02, s * .25, d > 0 ? -.5 : Math.PI - .5, d > 0 ? .5 : Math.PI + .5); c.lineWidth = 7; c.strokeStyle = '#e8352e'; c.stroke(); } }, 'rubbing it', '#ffe3e3']], lt,
      { y: 900, s: 300, gap: 90, ts: [at('never') - .15, at('and') - .15], marks: ['x', 'x'], markAt: [at('skin'), at('rub') + .1] });
    plate(ctx, 'Never on bare skin', t - cueIn(6, 'never') + .1, { y: 520, col: '#ffe3e3' });
  } },
  // paracetamol for pain
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); const p = popIn(lt, .05, .3);
    if (p > 0) { ctx.save(); scr(ctx); ctx.translate(540, 900); ctx.scale(p, p); pillBox(ctx, 0, 0, 520, 'ACETAMINOPHEN', TEAL, -.05); slam(ctx, 'check', 230, -170, 90, lt - (cueIn(7, 'pain') - B[10])); ctx.restore(); }
    plate(ctx, 'For pain', t - cueIn(7, 'for') + .1, { y: 560, col: '#dff7f3' });
  } },
  // no aspirin, unless a doctor prescribed it
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t); const at = w => cueIn(7, w) - B[11];
    tiles(ctx, [[boxIcon('ACETAMINOPHEN', TEAL), 'acetaminophen', '#e3ffe9'], [boxIcon('ASPIRIN', '#e8352e'), 'aspirin', '#ffe3e3']], lt,
      { y: 860, s: 320, gap: 70, ts: [0, at('aspirin') - .2], marks: ['check', 'x'], markAt: [.2, at('aspirin') + .25] });
    label(ctx, 'unless a doctor prescribed it', 540, 1200, 44, '#e8352e', clamp((t - cueIn(7, 'unless')) / .2));
    plate(ctx, 'No aspirin', t - cueIn(7, 'no') + .1, { y: 520, col: '#ffe3e3' });
  } },
  // headache that won't go, or blurry vision? (later, indoors)
  { start: B[12], end: B[13], tr: 'whip', draw(ctx, lt, t) {
    backdrop(ctx, c => { drawCottage(c, camAt(t, 640, 800, 1.1), t, { floor: 1250 }); armchair(c, 560, 1250, 480); drawStick(c, C(GP, { x: 560, y: 1250 - 250 + .3 * 600, s: 600, t, legs: { L: [.32, -.12], R: [.32, -.12] }, arms: { L: { ik: [-.05, -.82] }, R: [.4, -.3] }, face: WORRY })); }, .35, 9);
    const at = w => cueIn(8, w) - B[12];
    tiles(ctx, [['🤕', 'headache that won’t go', '#fff3d6'], [(c, s) => blurChart(c, s), 'blurry vision', '#fff3d6']], lt, { y: 880, s: 300, gap: 90, ts: [at('headache') - .15, at('blurry') - .2] });
    plate(ctx, 'Later on?', lt - .05, { y: 520, col: '#fff3d6' });
  } },
  // call 111
  { start: B[13], end: B[14], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { drawCottage(c, camAt(t, 640, 800, 1.1), t, { floor: 1250 }); armchair(c, 560, 1250, 480); }, .4, 10); tint(ctx, '#9ac4ff', .25); phone3(ctx, lt, t, 'Your doctor');
  } },
  // loop: next time a snowball hits… (your throw, landing on frame 1)
  { start: B[14], end: B[15], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[15] - B[14])); } },
];
// blurry eye-chart letters (shadow-only text = soft blur)
function blurChart(c, s) {
  c.save(); rrect(c, -s * .3, -s * .36, s * .6, s * .66, s * .05); fillStroke(c, '#ffffff', 5);
  c.shadowColor = INK; c.shadowBlur = s * .035; c.shadowOffsetX = 4000;
  for (const [str, y, sz] of [['E', -.2, .22], ['F P', .02, .13], ['T O Z', .17, .09]]) { c.font = `700 ${s * sz}px Poppins`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(str, -4000, s * y); }
  c.restore();
}
// sound
sfx(.02, 'snow', .6); sfx(.04, 'pop', .3, 260);
sfx(B[1] + .05, 'boing', .3); sfx(cueIn(0, 'laugh') - .1, 'pop', .35, 700); sfx(cueIn(0, 'off'), 'pop', .3, 520);
sfx(B[2], 'whip', .4); sfx(B[2] + .05, 'pop', .35, 600); sfx(cueIn(1, 'check'), 'ding', .3);
sfx(B[3] + .05, 'pop', .35, 520); sfx(cueIn(2, 'blood'), 'pop', .35, 440); sfx(cueIn(2, 'oddshaped'), 'pop', .35, 560);
sfx(cueIn(2, 'double') - .15, 'pop', .35, 620); sfx(cueIn(2, 'cant') - .15, 'pop', .35, 700);
sfx(B[5], 'whip', .4); sfx(B[5] + .05, 'car', .35, 1.4); sfx(cueIn(3, 'er') - .05, 'pop', .4, 520);
sfxDial(B[6], '911');
sfx(B[7], 'whip', .4); sfx(B[7] + .05, 'pop', .35, 560); [0, 1, 2].forEach(i => sfx(B[7] + .4 + i * (cueIn(4, 'cloth') - B[7] - .3) / 3, 'tick', .35)); sfx(cueIn(4, 'cloth') + .1, 'ok', .5);
sfx(B[8] + .05, 'pop', .35, 620); [0, 1, 2, 3].forEach(i => sfx(B[8] + .5 + i * .5, 'tick', .25));
sfx(B[9], 'whip', .4); sfx(cueIn(6, 'never') - .15, 'pop', .35, 520); sfx(cueIn(6, 'skin'), 'x', .45); sfx(cueIn(6, 'and') - .15, 'pop', .35, 640); sfx(cueIn(6, 'rub') + .1, 'x', .45);
sfx(B[10] + .05, 'pop', .35, 600); sfx(cueIn(7, 'pain'), 'ok', .4);
sfx(B[11], 'whip', .35); sfx(cueIn(7, 'aspirin') - .2, 'pop', .35, 520); sfx(cueIn(7, 'aspirin') + .25, 'x', .45); sfx(cueIn(7, 'unless'), 'pop', .25, 700);
sfx(B[12], 'whoosh', .4); sfx(cueIn(8, 'headache') - .15, 'pop', .35, 520); sfx(cueIn(8, 'blurry') - .2, 'pop', .35, 640);
sfxDial(B[13], 'Your doctor');
sfx(TEND - .6, 'whoosh', .4);
window.MUSIC = [[0, 'bounce'], [B[3], 'pulse'], [B[7], 'bounce'], [B[12], 'pulse'], [B[14], 'bounce']];
window.AMB = [['wind', 0, B[5], .3], ['traffic', B[5], B[7], .25], ['wind', B[7], B[12], .3], ['room', B[12], B[14], .3], ['wind', B[14], TEND, .3]];
