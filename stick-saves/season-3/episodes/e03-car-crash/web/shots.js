// S3E3 Car crash, first on scene. Mom's car at a rainy junction on New Year's Eve. Night navy, rain, amber hazards (slow glow, never flashing). Loop: last shot = frame 1.
// No crash moment and no injury on screen: we start after it.
window.SOURCE = 'NHS · British Red Cross';
window.HOOK = { l1: "Mom's car just got hit.", l2: 'What do you do first?', col: '#e8352e', word: 'CRASH!', emoji: '🚗', wx: 800, wy: 600, wr: 180, wrot: .1 };
const FY = 1000, TEND = window.TOTAL;
const B = [0, cueIn(0, 'and') - .1, cue('first', 4.04, 1) - .1, LINE(1) - .1, LINE(2) - .1, LINE(3) - .12, LINE(4) - .12, cueIn(4, 'most') - .1, LINE(5) - .12, LINE(6) - .12, LINE(7) - .12, TEND];
HOOK.end = B[1];
const junction = (c, cam, tt, o = {}) => drawJunction(c, cam, tt, Object.assign({ floor: FY, lampX: 1080 }, o));
const haz = tt => .55 + .45 * Math.sin(tt * TAU / 1.4);   // hazard lights: soft 0.7 Hz glow
const SLUMP = { eyes: 'half', mouth: 'frown', browAng: .25 };
// Mom in the driver's seat (car-local coords, drawn inside the window clip)
const momIn = (face, tilt, tt, breath = 0) => c => {
  drawStick(c, C(MOM, { x: 95, y: 0, s: 330, t: tt, shadow: false, arms: { L: [.5, -.3], R: [1.3, -.7] }, face, headTilt: tilt }));
  ellipse(c, 168, -232, 12, 44); c.lineWidth = 10; c.strokeStyle = '#1b1d2b'; c.stroke();
  if (breath > 0) breath3(c, 150, -240, tt, breath, 1, .5);
};
const momCar = (c, tt, o = {}) => car3(c, o.x || 520, 1300, 760, tt, { dent: 'front', haz: haz(tt), driver: momIn(o.face || SLUMP, o.tilt != null ? o.tilt : .3, tt, o.breath) });
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3, 690], [0, 710], [3, 725]]), kf(lt, [[-3, 1010], [0, 1000], [3, 990]]), kf(lt, [[-3, 1.45], [0, 1.55], [3, 1.62]]), 2);
  junction(ctx, cam, lt); momCar(ctx, lt);
  scr(ctx); rain3(ctx, lt, .8);
}
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // ...and you're the first one there
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    junction(ctx, camAt(t, 600, 960, .86, 2), t); momCar(ctx, t, { x: 640 });
    const k = easeOut(clamp(lt / 1.1)); drawStick(ctx, C(YOU, { x: lerp(-260, 190, k), y: 1070, s: 520, t, legs: walkLegs(t * 1.5, 9, .6 * (1 - k)), arms: walkArms(t * 1.5, 9, .6 * (1 - k)), face: SCARED, lean: .12 * (1 - k) }));
    scr(ctx); rain3(ctx, t, .8);
  } },
  // first: is it safe for YOU?
  { start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
    junction(ctx, camAt(t, 330, 820, 1.7, 2), t); momCar(ctx, t, { x: 640 });
    drawStick(ctx, C(YOU, { x: 190, y: 1070, s: 520, t, legs: POSE.idle.legs, arms: { L: [1.5, -.25], R: [1.5, -.25] }, face: { eyes: 'wide', mouth: 'flat', browAng: .3, look: [.6, 0] } }));
    scr(ctx); rain3(ctx, t, .8);
    pop3(ctx, '⚠️', 790, 700, 190, lt - .2, { rot: .08 });
    plate(ctx, 'Is it safe for YOU?', t - cueIn(0, 'is') + .1, { col: '#fff3d6' });
  } },
  // check for traffic
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    junction(ctx, camAt(t, 470, 1060, 1.2, 2), t);
    const px = lerp(1900, -900, clamp((lt - .5) / 1.3)); car3(ctx, px, 1560, 700, t, { col: '#2f7fe0', lights: 0, flip: -1 });
    if (lt > .5 && lt < 1.8) { ctx.save(); ctx.globalAlpha = .5; for (let i = 0; i < 5; i++) line(ctx, px + 420 + i * 30, 1300 + i * 40, px + 700 + i * 30, 1300 + i * 40, 8, '#ffffff'); ctx.restore(); }
    const look = lt < 1.1 ? -.9 : .9; drawStick(ctx, C(YOU, { x: 300, y: 1090, s: 600, t, legs: POSE.idle.legs, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat', browAng: .15, look: [look, 0], turn: look * .5 } }));
    scr(ctx); rain3(ctx, t, .8);
    plate(ctx, 'Check for traffic', lt - .1, { col: '#fff3d6' });
  } },
  // talk to her: awake? breathing?
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    const aw = clamp((t - cueIn(2, 'awake')) / .2), br = clamp((t - cueIn(2, 'breathing')) / .3);
    junction(ctx, camAt(t, 610, 990, 1.9, 1.5), t);
    momCar(ctx, t, { face: aw > .5 ? { eyes: 'normal', mouth: 'frown', browAng: .2, look: [-.6, 0] } : SLUMP, tilt: lerp(.3, .12, aw), breath: br });
    scr(ctx); rain3(ctx, t, .6);
    bubble3(ctx, 330, 560, 560, 130, 'Mom? Can you hear me?', 40, 760, { a: clamp(lt / .2) * (1 - aw) });
    badge(ctx, 300, 1120, 56 * backOut(aw), 'check', aw); label(ctx, 'awake', 300, 1210, 46, '#3fb35b', aw);
    badge(ctx, 780, 1120, 56 * backOut(br), 'check', br); label(ctx, 'breathing', 780, 1210, 46, '#3fb35b', br);
  } },
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) { backdrop(ctx, c => { junction(c, cam0(t), t); momCar(c, t); }, .4); tint(ctx, '#ff9a9a', .3); phone3(ctx, lt, t, '999'); } },
  // neck or back might be hurt?
  { start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { junction(c, cam0(t), t); momCar(c, t); }, .45);
    const p = popIn(lt, .05); ctx.save(); ctx.translate(540, 930); ctx.scale(p, p); ctx.translate(-540, -930);
    rrect(ctx, 250, 520, 580, 800, 40); fillStroke(ctx, '#ffffff', 9);
    drawStick(ctx, C(MOM, { x: 540, y: 1250, s: 600, t, sil: '#c9cfe0', shadow: false, arms: POSE.idle.arms, legs: POSE.idle.legs }));
    const gl = .6 + .4 * Math.sin(t * 3); ctx.save(); ctx.shadowColor = '#ff2d2d'; ctx.shadowBlur = 30; ctx.globalAlpha = clamp(lt / .3) * gl; ctx.lineCap = 'round';
    line(ctx, 540, 1250 - .6 * 600, 540, 1250 - .33 * 600, 26, '#ff4a3d'); ctx.restore(); ctx.restore();
    label(ctx, 'neck', 760, 1250 - .6 * 600, 46, '#e8352e', clamp((t - cueIn(4, 'neck')) / .2)); label(ctx, 'back', 760, 1250 - .42 * 600, 46, '#e8352e', clamp((t - cueIn(4, 'back')) / .2));
    plate(ctx, 'Neck or back hurt?', lt - .05, { col: '#ffe3e3' });
  } },
  // myth: pull her out?
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { junction(c, camAt(t, 560, 1000, 1.25), t); momCar(c, t); }, .35);
    myth3(ctx, 'PULL HER\nOUT?', lt, { at: cueIn(4, 'dont') - B[7] + .05, y: 860 });
  } },
  // don't move her until the ambulance gets there
  { start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
    junction(ctx, camAt(t, 640, 1000, 1.0 + lt * .02, 2), t);
    const ak = easeOut(clamp((t - cueIn(5, 'ambulance') + .4) / 1.6)); if (ak > 0) ambulance(ctx, lerp(1700, 1190, ak), 1170, 400, t, { flip: -1 });
    momCar(ctx, t, { x: 470, face: { eyes: 'normal', mouth: 'frown', browAng: .2, look: [.6, 0] }, tilt: .1 });
    drawStick(ctx, C(YOU, { x: 850, y: 1420, s: 620, t, legs: POSE.idle.legs, arms: { L: [.3, -.1], R: [1.9, -.3] }, face: CALM, flip: -1 }));
    scr(ctx); rain3(ctx, t, .6);
    plate(ctx, "Don't move her", lt - .1, { col: '#e3ffe9' }); slam(ctx, 'check', 880, 300, 60, lt - .5);
  } },
  // bleeding? press on it hard, and keep pressing
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { junction(c, cam0(t), t); momCar(c, t); }, .5);
    const press = Math.max(0, Math.sin(t * 5)) * 10 * clamp((t - cueIn(6, 'press')) / .2);
    ctx.save(); ctx.lineCap = 'round'; line(ctx, -80, 1100, 960, 1040, 120, INK); line(ctx, -80, 1100, 300, 1078, 106, '#d0508f'); ctx.restore();
    circle(ctx, 975, 1038, 80); ctx.fillStyle = INK; ctx.fill();
    foldedCloth(ctx, 620, 990 + press, 330, 130, -.07, '#ffffff');
    povArm(ctx, -60, 430, 540, 930 + press, 46, TEAL, -40, .62); povArm(ctx, 1140, 430, 650, 935 + press, 46, TEAL, 40, .62);
    const dp = popIn(lt, .1); ctx.save(); ctx.translate(230, 740); ctx.scale(dp, dp); circle(ctx, 0, 0, 70); fillStroke(ctx, '#e8352e', 7); ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(32, 0, 26, 18); ctx.arc(0, 18, 26, 0, Math.PI); ctx.quadraticCurveTo(-32, 0, 0, -40); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore();
    const kp = clamp((t - cueIn(6, 'keep')) / .2); for (let i = 0; i < 3; i++) { const yy = 700 + ((t * 1.4 + i / 3) % 1) * 90; ctx.save(); ctx.globalAlpha = clamp((t - cueIn(6, 'press')) / .2) * .9; path(ctx, [[600 + i * 40 - 30, yy], [600 + i * 40 + 30, yy], [600 + i * 40, yy + 40]]); fillStroke(ctx, '#ffd23a', 5); ctx.restore(); }
    const pr = cueIn(6, 'press') - .1; plate(ctx, t < pr ? 'Bleeding?' : 'Press hard', t < pr ? lt : t - pr, { col: '#ffe3e3' }); label(ctx, 'keep pressing', 620, 1220, 50, '#e8352e', kp);
  } },
  // loop: back to frame 1
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt) { frame1(ctx, lt - (B[11] - B[10])); } },
];
const TEAL = '#2fb3a1';
// hazard relay ticks on the glow's peaks and troughs (frame 1 and the loop shot share its phase)
for (let k = 0; .35 + k * .7 < B[1] + .3; k++) sfx(.35 + k * .7, 'tick', .22);
for (let m = 1; TEND + .35 - m * .7 > B[10]; m++) sfx(TEND + .35 - m * .7, 'tick', .22);
sfx(B[1] + .1, 'steps', .5, 4);
sfx(B[2] + .25, 'pop', .4, 520); sfx(cueIn(0, 'is') - .05, 'pop', .35, 640);
sfx(B[3] + .1, 'pop', .35, 560); sfx(B[3] + .45, 'car', .6, 1.4);
sfx(B[4], 'whip', .45); sfx(B[4] + .1, 'pop', .3, 600); sfx(cueIn(2, 'awake'), 'ok', .4); sfx(cueIn(2, 'breathing'), 'ok', .4);
sfxDial(B[5], '999');
sfx(B[6] + .05, 'pop', .4, 520); sfx(cueIn(4, 'neck'), 'pop', .35, 640); sfx(cueIn(4, 'back'), 'pop', .35, 720);
sfx(B[7] + .05, 'pop', .4, 520); sfx(cueIn(4, 'dont') + .05, 'stamp', .8);
sfx(B[8], 'whip', .45); sfx(B[8] + .55, 'ok', .4); sfx(cueIn(5, 'ambulance') - .3, 'siren', .25, 2.4);
sfx(B[9] + .1, 'pop', .4, 520); sfx(cueIn(6, 'press'), 'thud', .4, 90); sfx(cueIn(6, 'keep'), 'pop', .35, 700);
sfx(B[10] - .1, 'whoosh', .4);
window.MUSIC = [[0, 'pulse']];
window.AMB = [['rain', 0, TEND, .55], ['traffic', 0, TEND, .25]];
