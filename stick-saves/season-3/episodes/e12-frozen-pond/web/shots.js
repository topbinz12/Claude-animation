// S3E12 Fell through the frozen pond. Snowy park: Dad is through the ice, holding the edge. Myth = "run out to him" (freeze-frame ❌).
// Rescue words follow the American Red Cross water-safety sheet ("Reach or throw, don't go", a water jug tied to a rope); aftercare follows NHS "Hypothermia".
// Loop: last shot = Dad walking out for the football and dropping through = frame 1.
window.SOURCE = 'Red Cross · NHS';
window.HOOK = { l1: 'Dad’s through the ice.', l2: 'Do you run to him?', col: '#e8352e', word: 'ICE\nCRACK!', emoji: '🧊', wx: 830, wy: 640, wr: 160, wrot: .1 };
const TEND = window.TOTAL, HX = 560, HY = 1120, DS = 600;
const B = [0, cueIn(0, 'most') - .1, LINE(1) - .12, LINE(2) - .12, LINE(3) - .12, LINE(4) - .12, LINE(5) - .12, cueIn(5, 'get') - .1, LINE(6) - .12, LINE(7) - .12, LINE(8) - .12,
  LINE(9) - .12, TEND];
HOOK.end = B[1];
const easeInOutQ = k => k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
const ICEFACE = { eyes: 'wide', mouth: 'o', browAng: .3 };
const pond = (c, cam, tt, o = {}) => drawPond(c, cam, tt, Object.assign({ hx: HX, hy: HY }, o));
const lounge = (c, cam, tt, o = {}) => drawLounge(c, cam, tt, Object.assign({ floor: 1150, fireX: 130, sofaX: 760, treeX: 6000, lampX: -330, fire: 1 }, o));
// Dad in the hole, chest-deep, forearms on the ice. o: hx, hy, s, face, arms, grab ([x, y] world point for his right hand)
function dadIn(ctx, tt, o = {}) {
  const s = o.s || DS, hx = o.hx || HX, hy = o.hy || HY, wy = hy + 18;
  const me = C(DAD, { x: hx + Math.sin(tt * 26) * 2, y: wy + .45 * s, s, t: tt, shadow: false, face: o.face || ICEFACE });
  me.arms = o.arms || { L: { ik: [-.48, -.46] }, R: o.grab ? { ik: [(o.grab[0] - hx) / s, (o.grab[1] - wy - .45 * s) / s] } : { ik: [.48, -.46] } };
  ctx.save(); ctx.beginPath(); ctx.rect(hx - 3000, -4000, 6000, wy + 4000); ctx.clip(); drawStick(ctx, me); ctx.restore();
  holeFront(ctx, hx, hy, wy, tt);
  breath3(ctx, hx + .14 * s, wy + .45 * s - .74 * s, tt + 60, .75, 1, .8); shakeLines(ctx, hx, wy - .3 * s, .4 * s, tt, .5);
  return me;
}
// frame 1: Dad in the hole by the football. Negative lt: he walks out for the ball, the ice cracks, he drops through.
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.5, 480], [-1.2, 540], [0, 560], [3, 560]]), kf(lt, [[-2.5, 960], [0, 1000], [3, 1010]]), kf(lt, [[-2.5, 1.0], [-1.1, 1.15], [0, 1.35], [3, 1.42]]), 2);
  const drop = clamp((lt + 1.15) / .2), ck = clamp((lt + 1.5) / .5);
  pond(ctx, cam, lt, { hole: drop > 0, crack: lt < 0 ? ck : 1 });
  ball3(ctx, 870, 1050, 46, lt < -1.15 ? 0 : .3);
  if (drop <= 0) {   // walking out on the ice for the ball
    const w = easeOut(clamp((lt + 2.5) / 1.3)), x = lerp(260, HX, w), me = C(DAD, { x, y: lerp(1330, HY + 10, w), s: DS, t: lt, flip: 1, legs: lt < -1.3 ? walkLegs(lt, 6, .35) : POSE.idle.legs, face: lt > -1.5 ? Object.assign({}, ICEFACE) : CALM });
    me.arms = lt > -1.5 ? { L: [2.4, .3], R: [2.4, .3] } : walkArms(lt, 6, .4); drawStick(ctx, me);
  } else {
    const k = easeIn(drop), arms = lt < -.5 ? { L: [2.6, .2], R: [2.6, .2] } : null;
    dadIn(ctx, lt, { arms: arms || undefined, s: DS }); if (k < 1) { /* falling: the clip line hides his legs as he drops */ }
    const sp = clamp((lt + 1.15) / .5); if (sp > 0 && sp < 1) for (let i = 0; i < 7; i++) { const a = -Math.PI * (.1 + i * .8 / 6); circle(ctx, HX + Math.cos(a) * 240 * sp, HY - 20 + Math.sin(a) * 160 * sp + sp * sp * 120, 22 * (1 - sp) + 6); ctx.fillStyle = 'rgba(200,232,255,.9)'; ctx.fill(); }
  }
  snowfall(ctx, lt, 40, .8, 5, 1);
}
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { pond(c, camAt(t, 560, 1000, 1.25), t); ball3(c, 870, 1050, 46, .3); dadIn(c, t); }, dark, 10);
const cardIn = (ctx, t, dark = .35) => backdrop(ctx, c => { lounge(c, camAt(t, 700, 860, 1.1), t); }, dark, 10);
// side view for reach / throw: hole on the left, snowy shore on the right
const SH = 1300, SY = 1130, H2 = 700;
function sideSet(ctx, cam, t) { pond(ctx, cam, t, { hx: H2, hy: SY - 10, crack: .7 }); shore3(ctx, SH, SY); }
// you, lying flat on the shore, head toward the hole; returns the hand point (world)
function lying(ctx, t, reach) {
  const s = 560, me = C(YOU, { x: 2010, y: SY - .12 * s, s, t, flip: -1, lean: Math.PI / 2, shadow: false, legs: { L: [.05, 0], R: [-.05, 0] }, face: Object.assign({}, WORRY, { look: [0, -.6] }) });
  me.arms = { L: [3.0, 0], R: [3.05, 0] }; drawStick(ctx, me);
  return [2010 - .98 * s, SY - .12 * s - .02 * s - reach * 0];
}
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people run out to him. don't.
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const fz = cueIn(0, 'him') + .05, d = cueIn(0, 'dont'), tf = Math.min(t, fz), k = clamp((tf - B[1]) / (fz - B[1]));
    pond(ctx, camAt(t, 700, 1050, .95), t, { crack: 1 }); ball3(ctx, 870, 1050, 46, .3); dadIn(ctx, t, { face: Object.assign({}, ICEFACE, { look: [.6, .3] }) });
    const rx = lerp(1260, 940, k), ry = lerp(1500, 1290, k), me = C(YOU, { x: rx, y: ry, s: 560, t: tf, flip: -1, lean: -.12, legs: walkLegs(tf, 11, .6), face: Object.assign({}, WORRY, { look: [-.6, 0] }) });
    me.arms = walkArms(tf, 11, .7); drawStick(ctx, me);
    if (t > fz) { desat(ctx, .65 * clamp((t - fz) / .15)); for (let i = 0; i < 6; i++) { const R = rng(i + 3), a = Math.PI * (.95 + R() * .1) + (i - 2.5) * .5; line(ctx, rx + 30, ry, rx + 30 + Math.cos(a) * 220 * clamp((t - d) / .3), ry + Math.sin(a) * 70 * clamp((t - d) / .3), 6, '#6f9cc0'); } }
    myth3(ctx, 'RUN OUT\nTO HIM?', t - fz, { y: 470, at: d - fz, size: 96, tx: -80, tw: 560, xx: 300, xr: 150 });
  } },
  // call 999
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) { card(ctx, t, .4); phone3(ctx, t - cueIn(1, 'call') + .5, t, '999'); } },
  // reach, or throw. don't go.
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .45);
    pop3(ctx, 'REACH', 540, 600, 190, t - cueIn(2, 'reach') + .05, { col: '#7be07b', rot: -.04 });
    pop3(ctx, 'or THROW', 540, 860, 170, t - cueIn(2, 'or') + .05, { col: '#7be07b', rot: .03 });
    pop3(ctx, 'DON’T GO', 540, 1130, 200, t - cueIn(2, 'dont') + .05, { col: '#ff6b5a', rot: -.03 });
    plate(ctx, 'From the bank:', lt - .05, { y: 330, col: '#e3f0ff' });
  } },
  // reach with a branch, a scarf, anything long
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 1180, 1010, .86 + lt * .015); sideSet(ctx, cam, t);
    const hand = lying(ctx, t, 1), sc = cueIn(3, 'scarf') - .1, ext = easeOut(clamp((t - cueIn(3, 'branch') + .5) / .5)), dh = [H2 + .48 * 560, SY - 10 + 18 - 6];
    const tip = [lerp(hand[0], dh[0] - 20, ext), lerp(hand[1], dh[1], ext)];
    if (t < sc) branch3(ctx, hand[0] + 40, hand[1], tip[0], tip[1]);
    else { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hand[0] + 40, hand[1]); for (let i = 1; i <= 12; i++) { const k = i / 12; ctx.lineTo(lerp(hand[0] + 40, tip[0], k), lerp(hand[1], tip[1], k) + Math.sin(k * 9 + t * 4) * 8); } ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 22; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.setLineDash([18, 18]); ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 22; ctx.stroke(); ctx.restore(); }
    dadIn(ctx, t, { hx: H2, hy: SY - 10, s: 560, grab: ext > .9 ? tip : null, face: ext > .9 ? Object.assign({}, WORRY, { look: [.7, 0] }) : ICEFACE });
    plate(ctx, 'Reach with a branch', t - cueIn(3, 'reach') + .05, { y: 300, col: '#e3ffe9', out: sc - B[4] });
    plate(ctx, '…a scarf', t - sc + .05, { y: 300, col: '#e3ffe9', out: cueIn(3, 'anything') - .1 - B[4] });
    plate(ctx, '…anything long', t - cueIn(3, 'anything') + .05, { y: 300, col: '#e3ffe9' });
  } },
  // or throw him something, like a water jug on a rope
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 1130, 1010, .86); sideSet(ctx, cam, t);
    const th = cueIn(4, 'throw') - .15, k = clamp((t - th) / .35), fl = clamp((t - th - .2) / .8), land = [H2 + 150, SY - 10 + 8];
    const s = 560, me = C(YOU, { x: 1580, y: SY, s, t, flip: -1, lean: lerp(-.1, .12, easeOut(k)), face: Object.assign({}, WORRY, { look: [-.6, -.2] }) });
    me.arms = { R: [lerp(-.6, 2.0, easeOut(k)), -.2], L: { ik: [.28, -.4] } }; drawStick(ctx, me);
    const hold = [1580 - .28 * s, SY - .4 * s], start = [1580 - .2 * s, SY - .75 * s];
    const jp = fl <= 0 ? start : [lerp(start[0], land[0], fl), lerp(start[1], land[1], fl) - Math.sin(fl * Math.PI) * 340];
    const grab = t > cueIn(4, 'water') ? 1 : 0;
    if (fl >= 1) { ctx.save(); ctx.beginPath(); ctx.rect(-4000, -4000, 9000, SY - 10 + 18 + 4000); ctx.clip(); jug3(ctx, jp[0], jp[1] + 10 + Math.sin(t * 3) * 4, 130, .3); ctx.restore(); } else jug3(ctx, jp[0], jp[1], 130, fl * 4);
    rope3(ctx, hold[0], hold[1], jp[0] + 30, jp[1] - 40, 60);
    dadIn(ctx, t, { hx: H2, hy: SY - 10, s: 560, grab: grab ? [jp[0] - 10, jp[1] - 30] : null, face: grab ? Object.assign({}, WORRY, { look: [.7, 0] }) : ICEFACE });
    plate(ctx, 'Or throw', t - cueIn(4, 'throw') + .05, { y: 300, col: '#e3ffe9', out: cueIn(4, 'like') - .1 - B[5] });
    plate(ctx, 'A water jug on a rope', t - cueIn(4, 'like') + .05, { y: 300, col: '#e3ffe9' });
  } },
  // once he's out
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 1250, 1000, .95); sideSet(ctx, cam, t);
    const k = easeOut(clamp(lt / .9)), me = C(DAD, { x: lerp(1380, 1500, k), y: SY - 6, s: 560, t, flip: 1, lean: lerp(-1.1, -.2, k), legs: { L: [.6, -.9], R: [.2, -.4] }, face: { eyes: 'half', mouth: 'flat', browAng: .3 } });
    me.arms = { L: [.9, -.3], R: { ik: [.3, -.3] } }; drawStick(ctx, me); breath3(ctx, me.x + 70, SY - 420, t, .8, 1, .8); shakeLines(ctx, me.x, SY - 250, 220, t, .7);
    for (let i = 0; i < 5; i++) { const R = rng(i + 50), kk = ((t * 1.2 + R()) % 1); ellipse(ctx, me.x - 60 + R() * 120, SY - 300 + kk * 300, 6, 10); ctx.fillStyle = `rgba(110,170,230,${1 - kk})`; ctx.fill(); }
    const you = C(YOU, { x: 1760, y: SY, s: 560, t, flip: -1, face: Object.assign({}, WORRY, { look: [-.6, .3] }) }); you.arms = { R: { ik: [.42, -.38] }, L: { ik: [.38, -.3] } }; drawStick(ctx, you);
    plate(ctx, 'Once he’s out:', lt - .05, { y: 300, col: '#e3f0ff' });
  } },
  // get him inside, wet clothes off, wrap him up
  { start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 700, 860, 1.1 + lt * .02); lounge(ctx, cam, t);
    const off = cueIn(5, 'off') - .2, wr = cueIn(5, 'wrap') - .1, dry = t > off;
    const me = C(DAD, { x: 640, y: 1150, s: 600, t, cols: dry ? ['#9aa3b5', '#9aa3b5'] : DAD.cols, face: { eyes: 'half', mouth: 'flat', browAng: .3 } });
    me.arms = { L: [.25, -.1], R: [.25, -.1] }; drawStick(ctx, me);
    if (!dry) for (let i = 0; i < 6; i++) { const R = rng(i + 70), kk = ((t * 1.3 + R()) % 1); ellipse(ctx, 560 + R() * 160, 860 + kk * 290, 6, 10); ctx.fillStyle = `rgba(80,150,230,${1 - kk})`; ctx.fill(); }
    if (dry) { const f = easeOut(clamp((t - off) / .5)); ctx.save(); ctx.translate(lerp(640, 980, f), lerp(860, 1120, f)); ctx.rotate(f * 1.2); for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 95, -60); ctx.rotate(sd * .5); rrect(ctx, -32, 0, 64, 170, 28); fillStroke(ctx, '#2f6fd0', 7); ctx.restore(); } rrect(ctx, -100, -90, 200, 230, 40); fillStroke(ctx, '#2f6fd0', 7); line(ctx, 0, -80, 0, 130, 5, 'rgba(0,0,0,.3)'); for (let i = 0; i < 3; i++) { circle(ctx, 14, -40 + i * 55, 8); fillStroke(ctx, '#ffd23a', 3); } path(ctx, [[-50, -90], [0, -50], [50, -90]], false); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
    if (t > wr) { const p = popIn(t - wr, 0, .35); ctx.save(); ctx.translate(640, 1000); ctx.scale(p, p); blanket3(ctx, 0, -190, 300, 330); ctx.restore(); }
    shakeLines(ctx, 640, 900, 240, t, t > wr ? .2 : .6);
    plate(ctx, 'Get him inside', t - cueIn(5, 'inside') + .1, { y: 300, col: '#e3f0ff', out: off - .05 - B[7] });
    plate(ctx, 'Wet clothes off', t - off + .05, { y: 300, col: '#e3f0ff', out: wr - .05 - B[7] });
    plate(ctx, 'Wrap him up', t - wr + .05, { y: 300, col: '#e3ffe9' });
  } },
  // a warm drink, but no alcohol
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    cardIn(ctx, t); const at = w => cueIn(6, w) - B[8];
    tiles(ctx, [['☕', 'warm drink', '#e3ffe9'], ['🍷', 'alcohol', '#ffe3e3']], lt, { y: 930, s: 360, gap: 70, ts: [at('warm') - .2, at('alcohol') - .25], marks: ['check', 'x'], markAt: [at('drink') + .1, at('alcohol') + .2] });
    plate(ctx, 'A warm drink', lt - .05, { y: 560, col: '#e3ffe9' });
  } },
  // no hot bath, and don't rub his arms or legs
  { start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
    cardIn(ctx, t); wash(ctx, '#ff9a9a', .1); const at = w => cueIn(7, w) - B[9];
    tiles(ctx, [['🛁', 'hot bath', '#ffe3e3'], [(c, s) => rubIcon(c, s, t), 'rubbing arms, legs', '#ffe3e3']], lt, { y: 930, s: 360, gap: 70, ts: [at('hot') - .2, at('rub') - .3], marks: ['x', 'x'], markAt: [at('bath') + .1, at('rub') + .2] });
    plate(ctx, 'Don’t', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // keep talking to him, until help arrives
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 760, 880, 1.05); lounge(ctx, cam, t);
    const hl = cueIn(8, 'help') - .1, amb = clamp((t - hl) / .6);
    if (amb > 0) { ctx.save(); rrect(ctx, 776, 306, 288, 268, 4); ctx.clip(); ambulance(ctx, lerp(1250, 930, easeOut(amb)), 560, 190, t); ctx.restore(); }
    const dad = C(DAD, { x: 700, y: 1150 + .22 * 600, s: 600, t, cols: ['#9aa3b5', '#9aa3b5'], legs: { L: [-1.5, 1.5], R: [1.5, -1.5] }, shadow: false, face: { eyes: 'normal', mouth: 'flat', browAng: .15, look: [.6, 0] } });
    dad.arms = { L: [.3, -.1], R: [.3, -.1] }; drawStick(ctx, dad); blanket3(ctx, 700, 1150 + .22 * 600 - .63 * 600, 290, 300);
    const you = C(YOU, { x: 980, y: 1150 + .22 * 600, s: 600, t, flip: -1, legs: { L: [-1.5, 1.5], R: [1.5, -1.5] }, shadow: false, face: Object.assign({}, CALM, { look: [-.6, 0], mouth: Math.sin(t * 9) > 0 ? 'o' : 'smile' }) });
    you.arms = { R: { ik: [.3, -.45] }, L: [.3, -.1] }; drawStick(ctx, you);
    bubble3(ctx, 980, 420, 520, 140, 'Help’s on the way, Dad', 960, 560, { a: clamp((t - B[10] - .15) / .2), size: 44 });
    plate(ctx, 'Keep talking to him', lt - .05, { y: 300, col: '#e3f0ff', out: hl - B[10] });
    plate(ctx, '…until help arrives', t - hl + .05, { y: 300, col: '#e3f0ff' });
  } },
  // loop: Dad goes out for the ball and drops through = frame 1
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[12] - B[11])); } },
];
// world -> screen for a camera from camAt()
function cam2scr(cam, x, y) { return [540 + (x - cam.x) * cam.z, 960 + (y - cam.y) * cam.z]; }
// sound
sfx(B[1], 'whoosh', .3); sfx(B[1] + .1, 'steps', .25, 4); sfx(cueIn(0, 'him') + .05, 'scratch', .4); sfx(cueIn(0, 'dont'), 'x', .5); sfx(cueIn(0, 'dont') + .05, 'crack', .35);
sfx(B[2], 'whip', .4); sfxDial(cueIn(1, 'call') - .5, '999');
sfx(B[3], 'whoosh', .3); sfx(cueIn(2, 'reach') - .05, 'pop', .4, 520); sfx(cueIn(2, 'or') - .05, 'pop', .4, 600); sfx(cueIn(2, 'dont') - .05, 'stamp', .45);
sfx(B[4], 'whip', .35); sfx(cueIn(3, 'branch') - .5, 'rustle', .3, .6); sfx(cueIn(3, 'scarf') - .1, 'whoosh', .2);
sfx(B[5], 'whoosh', .3); sfx(cueIn(4, 'throw') - .15, 'whip', .35); sfx(cueIn(4, 'throw') + .85, 'splash', .35);
sfx(B[6], 'whip', .3); sfx(B[7], 'door', .35); sfx(cueIn(5, 'off') - .2, 'whoosh', .3); sfx(cueIn(5, 'wrap') - .1, 'rustle', .35, .5);
sfx(B[8], 'whoosh', .3); sfx(cueIn(6, 'warm') - .2, 'pop', .35, 560); sfx(cueIn(6, 'drink') + .1, 'ok', .35); sfx(cueIn(6, 'alcohol') - .25, 'pop', .35, 620); sfx(cueIn(6, 'alcohol') + .2, 'x', .4);
sfx(B[9], 'whip', .35); sfx(cueIn(7, 'hot') - .2, 'pop', .35, 520); sfx(cueIn(7, 'bath') + .1, 'x', .4); sfx(cueIn(7, 'rub') - .3, 'pop', .35, 600); sfx(cueIn(7, 'rub') + .2, 'x', .4);
sfx(B[10], 'whoosh', .3); sfx(cueIn(8, 'help') - .1, 'siren', .2);
sfx(B[11], 'whoosh', .3); sfx(TEND - 1.5, 'crack', .45); sfx(TEND - 1.15, 'splash', .45);
window.MUSIC = [[0, 'strings'], [cueIn(0, 'him') + .05, 'none'], [B[2], 'strings'], [B[7], 'warm'], [B[11], 'strings']];
window.AMB = [['wind', 0, B[7], .3], ['room', B[7], B[11], .25], ['wind', B[11], TEND, .3]];
