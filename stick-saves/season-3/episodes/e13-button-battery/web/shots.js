// S3E13 Button battery swallowed. Kitchen table: Mom took a hearing-aid battery from the card next to her pill box, hand at her throat.
// Myth = "wait for it to pass" (hourglass, ❌). Steps follow NHS trust pages (UHNM, Dorset HealthCare, Evelina London): A&E or 999 now, nothing to eat or drink,
// don't make her sick, take the packet but don't delay, keep batteries away from pills. Adult only. Loop: last shot = Mom swallowing it = frame 1.
window.SOURCE = 'NHS';
window.HOOK = { l1: 'Mom just swallowed a battery.', l2: 'Wait for it to pass?', col: '#e8352e', word: 'BATTERY!', emoji: '🔋', wx: 830, wy: 640, wr: 150, wrot: .1 };
const FY = 1250, TEND = window.TOTAL, CHX = 380, MS = 640, SEAT = FY - 112, TOP = FY - 205, MY = SEAT + .3 * MS;
const B = [0, cueIn(0, 'most') - .1, cueIn(1, 'even') - .1, cueIn(1, 'go') - .1, cueIn(1, 'or') - .1, LINE(2) - .12, LINE(3) - .12, LINE(4) - .12, LINE(5) - .12,
  cueIn(5, 'but') - .1, LINE(6) - .12, cueIn(6, 'and') - .1, LINE(7) - .12, TEND];
HOOK.end = B[1];
const easeInOutQ = k => k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
const CARD = [640, TOP], ORG = [870, TOP], CELL0 = [606, 975];   // battery card + pill box on the table; CELL0 = the cell she takes (world)
const toW = (lx, ly) => [CHX + 10 + lx * MS, MY + ly * MS];   // Mom's body units -> world
function cam2scr(cam, x, y) { return [540 + (x - cam.x) * cam.z, 960 + (y - cam.y) * cam.z]; }
const kitchen = (c, cam, tt) => drawKitchen(c, cam, tt, { floor: FY });
// kitchen + chair + table with the pill box and the battery card. o: gone (missing cell, -1 none), mark (red ring on the gap), noCard
function scene(ctx, cam, tt, o = {}) {
  kitchen(ctx, cam, tt); chair3(ctx, CHX, FY, 112); table3(ctx, 500, 1400, TOP, FY);
  pillOrg(ctx, ORG[0], ORG[1], 270, 2);
  if (!o.noCard) cellCard(ctx, CARD[0], CARD[1], 120, o.gone == null ? 0 : o.gone, { mark: o.mark || 0 });
}
// Mom on the kitchen chair facing the table. o: face, R / L = hand targets in body units (default R at her throat, L in her lap)
function momSit(ctx, tt, o = {}) {
  const me = C(MOM, { x: CHX + 10 + (o.shiver ? Math.sin(tt * 26) * 2 : 0), y: MY, s: MS, t: tt, shadow: false, legs: { L: [-1.57, 1.57], R: [1.57, -1.57] },
    face: o.face || Object.assign({}, SCARED, { look: [.15, .1] }) });
  me.arms = { L: { ik: o.L || [-.13, -.3] }, R: { ik: o.R || [.08, -.57], bend: o.bend || -1 } };
  drawStick(ctx, me); return me;
}
// frame 1: Mom, hand at her throat, "?!". Negative lt: she takes a "pill" from the battery card, swallows it, then realises.
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.86, 600], [-.8, 520], [0, 494], [3, 494]]), kf(lt, [[-2.86, 1010], [0, 966], [3, 972]]), kf(lt, [[-2.86, 1.12], [-.8, 1.28], [0, 1.35], [3, 1.43]]), 2);
  const picked = lt > -1.85, scared = lt > -.75;
  scene(ctx, cam, lt, { gone: picked ? 0 : -1, mark: lt > -.3 ? .55 + .3 * Math.sin(lt * 3.5) : 0 });
  const R = [kf(lt, [[-2.3, .2], [-1.95, .34], [-1.8, .34], [-1.4, .17], [-1.15, .17], [-.85, .2], [-.55, .08], [3, .08]]),
    kf(lt, [[-2.3, -.36], [-1.95, -.56], [-1.8, -.56], [-1.4, -.68], [-1.15, -.68], [-.85, -.42], [-.55, -.57], [3, -.57]])];
  const face = scared ? Object.assign({}, SCARED, { look: [.15, .1] }) : lt > -1.15 ? { eyes: 'wide', mouth: 'flat', browAng: .1, look: [.2, .1] } : Object.assign({}, CALM, { look: [.7, .45] });
  momSit(ctx, lt, { face, R, shiver: scared });
  if (picked && lt < -1.2) { const [hx, hy] = toW(R[0] + .02, R[1] - .02); coinCell(ctx, hx, hy, 14, { tab: '#ff8a1f' }); }
  if (scared) shakeLines(ctx, CHX + 10, MY - .765 * MS, .32 * MS, lt, clamp((lt + .75) / .3) * .6);
  const [qx, qy] = cam2scr(cam, CHX - 40, MY - 1.06 * MS);
  pop3(ctx, '?!', qx, qy + Math.sin(lt * 3) * 8, 130, lt + .35, { col: '#ffd23a', rot: -.12 });
}
// blurred frame-1 kitchen behind overlay shots
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { scene(c, camAt(t, 494, 966, 1.35), t); momSit(c, t); }, dark, 10);
// empty battery meter (screen space)
function levelBar(ctx, x, y, w, a) {
  if (a <= 0) return; ctx.save(); scr(ctx); ctx.globalAlpha = clamp(a);
  rrect(ctx, x + w / 2 - 4, y - w * .09, w * .08, w * .18, w * .03); fillStroke(ctx, '#ffffff', 7);
  rrect(ctx, x - w / 2, y - w * .2, w, w * .4, w * .08); fillStroke(ctx, '#ffffff', 8);
  rrect(ctx, x - w / 2 + 16, y - w * .2 + 16, w * .07, w * .4 - 32, 6); ctx.fillStyle = '#e8352e'; ctx.fill();
  text(ctx, 'FLAT', x + w * .06, y + 4, w * .2, '#e8352e'); ctx.restore();
}
// open hand, palm to camera (screen space): x,y = palm centre, s = palm width
function palm3(ctx, x, y, s, sleeve = '#d0508f') {
  rrect(ctx, x - s * .46, y + s * .3, s * .92, s * 1.8, s * .2); fillStroke(ctx, sleeve, 8);
  for (let i = 0; i < 4; i++) { const fx = x - s * .33 + i * s * .22, len = s * (i === 1 || i === 2 ? .78 : .66), a = -Math.PI / 2 + (i - 1.5) * .13, tx = fx + Math.cos(a) * len, ty = y - s * .3 + Math.sin(a) * len;
    line(ctx, fx, y - s * .2, tx, ty, s * .2 + 16); line(ctx, fx, y - s * .2, tx, ty, s * .2, SKIN); }
  line(ctx, x + s * .38, y + s * .18, x + s * .72, y - s * .26, s * .22 + 16); line(ctx, x + s * .38, y + s * .18, x + s * .72, y - s * .26, s * .22, SKIN);
  rrect(ctx, x - s * .5, y - s * .42, s, s * .92, s * .3); fillStroke(ctx, SKIN, 8);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(160,100,70,.35)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - s * .38, y - s * .16); ctx.quadraticCurveTo(x, y - s * .26, x + s * .34, y - s * .12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + s * .05, y - s * .16); ctx.quadraticCurveTo(x - s * .02, y + s * .2, x + s * .22, y + s * .42); ctx.stroke(); ctx.restore();
}
const PILL = [425, 965], BATT = [655, 1075];   // diagonal, so the palm never reads as a face
function palmItems(ctx) { palm3(ctx, 540, 1060, 400); pill3(ctx, PILL[0], PILL[1], 50, .3); coinCell(ctx, BATT[0], BATT[1], 50); }
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people wait for it to pass. don't wait
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const d = cueIn(1, 'dont'), k = clamp((Math.min(t, d) - B[1]) / (d - B[1])) * .8 + .1;
    card(ctx, t, .45); if (t > d) desat(ctx, .6 * clamp((t - d) / .15));
    const p = popIn(lt, .1, .3); if (p > 0) { ctx.save(); scr(ctx); ctx.translate(540, 1030); ctx.scale(p, p); ctx.rotate(Math.sin(t * 2) * .02); hourglass3(ctx, 0, 0, 440, k); ctx.restore(); }
    myth3(ctx, 'WAIT IT\nOUT?', lt, { y: 520, at: d - B[1], size: 116, tx: -80, tw: 560, xx: 300, xr: 150 });
  } },
  // even if she seems fine
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 560, 990, 1.12 + lt * .03); scene(ctx, cam, t);
    momSit(ctx, t, { face: Object.assign({}, CALM, { look: [.4, -.1] }), R: [.26 + Math.sin(t * 9) * .04, -.82] });
    bubble3(ctx, 690, 640, 400, 130, 'I feel fine!', 520, 720, { a: clamp((lt - .15) / .2), size: 52 });
    plate(ctx, 'Even if she seems fine', lt - .05, { y: 300, col: '#fff3e0' });
  } },
  // go to A&E now
  { start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1000, .95, 1.5), t, { floor: 1240, l1: 'A&E', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    const k = easeOut(clamp(lt / 1.1));
    car3(ctx, lerp(-460, 600, k), 1290, 760, t, { col: '#2f7fe0', lights: 1, driver: c => {
      drawStick(c, C(YOU, { x: 140, y: -255 + .765 * 230, s: 230, t, shadow: false, face: Object.assign({}, WORRY, { look: [.6, 0] }), arms: { L: [.9, -.6], R: [.9, -.6] } }));
      drawStick(c, C(MOM, { x: 40, y: -250 + .765 * 220, s: 220, t, shadow: false, arms: { L: [.35, -.15], R: { ik: [.04, -.57] } }, face: Object.assign({}, WORRY, { look: [.5, .2] }) })); } });
    plate(ctx, 'A&E, now', t - cueIn(1, 'go') + .1, { y: 520, col: '#ffe3e3' });
  } },
  // or call 999
  { start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) { card(ctx, t, .4); phone3(ctx, t - cueIn(1, 'call') + .5, t, '999'); } },
  // even a flat one can do serious harm in two hours
  { start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .5);
    const sh = cueIn(2, 'can') - .15, m = easeInOutQ(clamp((t - sh) / .5)), p = popIn(lt, 0, .3);
    if (p > 0) { ctx.save(); scr(ctx); coinCell(ctx, lerp(540, 300, m), lerp(860, 930, m), lerp(230, 150, m) * p, { glow: clamp((t - cueIn(2, 'serious')) / .6) }); ctx.restore(); }
    levelBar(ctx, 540, 1200, 300, popIn(t - cueIn(2, 'flat') + .1, 0, .25) * (1 - m));
    clock3(ctx, 760, 900, 170, t - sh - .15, '2 hours', { col: 'rgba(232,53,46,.35)', labCol: '#e8352e', dur: 2.4 });
    plate(ctx, 'Even a flat one', lt - .05, { y: 300, col: '#fff3e0', out: sh - B[5] });
    plate(ctx, 'Serious harm in 2 hours', t - sh, { y: 300, col: '#ffe3e3' });
  } },
  // nothing to eat or drink
  { start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .45); const at = w => cueIn(3, w) - B[6];
    tiles(ctx, [['🥪', 'eat', '#ffe3e3'], ['🥤', 'drink', '#ffe3e3']], lt, { y: 930, s: 360, gap: 70, ts: [at('eat') - .25, at('drink') - .25], marks: ['x', 'x'], markAt: [at('eat') + .15, at('drink') + .2] });
    plate(ctx, 'Nothing to eat or drink', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // don't make her sick
  { start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 560, 1030, 1.12); scene(ctx, cam, t);
    momSit(ctx, t, { face: Object.assign({}, WORRY, { look: [.6, .6] }) });
    const p = popIn(lt, .1, .3); if (p > 0) { ctx.save(); ctx.translate(690, FY + 70); ctx.scale(p, p); bucket3(ctx, 0, 0, 250); ctx.restore(); }
    slam(ctx, 'x', 690, FY - 80, 150, t - cueIn(4, 'sick') - .05);
    plate(ctx, 'Don’t make her sick', lt - .05, { y: 300, col: '#ffe3e3' });
  } },
  // grab the packet, so the hospital knows the type
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 720, 940, 2.25 + lt * .03); scene(ctx, cam, t, { noCard: 1 });
    const g = cueIn(5, 'grab'), k = easeOut(clamp((t - g + .35) / .45)), up = easeInOutQ(clamp((t - g - .25) / .6));
    const cx = lerp(CARD[0], 700, up), cy = lerp(CARD[1], 1010, up), s = lerp(120, 150, up);
    cellCard(ctx, cx, cy, s, 0, { rot: up * -.06 });
    povArm(ctx, 1080, 1250, lerp(1000, cx + s * .5, k), lerp(1150, cy - s * .95, k), 24, '#2fb3a1', 30);
    const ty = cueIn(5, 'type'); if (t > ty - .1) { const a = clamp((t - ty + .1) / .2); circle(ctx, cx, cy - s * 1.25 + s * 1.25 * .155, s * .28); ctx.lineWidth = 9; ctx.strokeStyle = `rgba(232,53,46,${a})`; ctx.stroke(); }
    plate(ctx, 'Grab the packet', t - g + .05, { y: 300, col: '#e3ffe9', out: cueIn(5, 'so') - .1 - B[8] });
    plate(ctx, '…so they know the type', t - cueIn(5, 'so') + .05, { y: 300, col: '#e3ffe9' });
  } },
  // but don't waste time looking
  { start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .45);
    const w = cueIn(5, 'waste'), rum = t < w ? 1 : clamp(1 - (t - w) / .35);
    ctx.save(); scr(ctx); drawer3(ctx, 540, 1110, 640, t, rum);
    povArm(ctx, 1080, 1800, 560 + Math.sin(t * 13) * 70 * rum, 930 + Math.cos(t * 11) * 25 * rum, 40, '#2fb3a1', -60);
    slam(ctx, 'x', 540, 960, 230, t - w); ctx.restore();
    clock3(ctx, 870, 600, 110, lt, '', { dur: 2.2, frac: .6, col: 'rgba(232,53,46,.35)' });
    plate(ctx, 'Don’t waste time looking', lt - .05, { y: 300, col: '#ffe3e3' });
  } },
  // keep batteries away from pills
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .5);
    const aw = cueIn(6, 'away') - .1, m = easeInOutQ(clamp((t - aw) / .55));
    ctx.save(); scr(ctx);
    [[290, 'PILLS', '#e3f0ff'], [790, 'BATTERIES', '#fff0dc']].forEach(([px, lab, col], i) => {
      const p = popIn(lt, i * .15, .3); if (p <= 0) return; ctx.save(); ctx.translate(px, 960); ctx.scale(p, p);
      ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; rrect(ctx, -220, -260, 440, 520, 50); ctx.fillStyle = col; ctx.fill(); ctx.shadowColor = 'transparent';
      rrect(ctx, -220, -260, 440, 520, 50); fillStroke(ctx, null, 7); label(ctx, lab, 0, 262, 44, i ? '#ff8a1f' : '#2f7fe0', 1);
      if (!i) { pillBox(ctx, -30, -100, 220, 'Tablets', '#2f7fe0', -.05); pillOrg(ctx, 0, 140, 330, -1); }
      else { rrect(ctx, -150, -40, 300, 190, 26); fillStroke(ctx, '#c7ced9', 7); rrect(ctx, -165, -60, 330, 50, 20); fillStroke(ctx, '#aeb6c4', 7); text(ctx, '🔋', 0, 65, 100, INK, null, 0, 'Poppins', 400); }
      ctx.restore();
    });
    cellCard(ctx, lerp(420, 790, m), lerp(1100, 980, m) - Math.sin(m * Math.PI) * 120, 110, -1, { rot: Math.sin(m * Math.PI) * .2 });
    ctx.restore();
    plate(ctx, 'Keep batteries away from pills', lt - .05, { y: 400, col: '#fff3e0' });
  } },
  // and check pills before you swallow them
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .55);
    const ch = cueIn(6, 'check'), lx = kf(t, [[ch - .25, 250], [ch + .45, PILL[0] + 10], [ch + .95, PILL[0] + 10], [ch + 1.45, BATT[0]], [ch + 4, BATT[0]]]), ly = kf(t, [[ch - .25, 900], [ch + .45, PILL[1]], [ch + .95, PILL[1]], [ch + 1.45, BATT[1]], [ch + 4, BATT[1]]]);
    ctx.save(); scr(ctx); const p = popIn(lt, 0, .3); ctx.translate(540, 1300); ctx.scale(p, p); ctx.translate(-540, -1300); palmItems(ctx);
    lens3(ctx, lx, ly, 120, c => { c.translate(lx, ly); c.scale(1.8, 1.8); c.translate(-lx, -ly); palmItems(c); }, .8);
    slam(ctx, 'check', PILL[0] + 40, PILL[1] - 120, 80, t - (ch + .7));
    slam(ctx, 'x', BATT[0] + 30, BATT[1] - 130, 90, t - (ch + 1.5));
    ctx.restore();
    plate(ctx, 'Check pills before you swallow', t - ch + .05, { y: 400, col: '#e3ffe9' });
  } },
  // loop: Mom takes the battery for a pill = frame 1
  { start: B[12], end: B[13], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[13] - B[12])); } },
];
// sound
sfx(B[1], 'whoosh', .3); for (let i = 0; i < 3; i++) sfx(cueIn(0, 'pass') + .55 + i * .32, 'tick', .5); sfx(cueIn(1, 'dont'), 'x', .5); sfx(cueIn(1, 'dont') + .02, 'hit', .3);
sfx(B[2], 'whip', .35); sfx(B[2] + .2, 'pop', .3, 640);
sfx(B[3], 'whoosh', .3); sfx(B[3] + .05, 'car', .35, 1.3);
sfx(B[4], 'whip', .35); sfxDial(cueIn(1, 'call') - .5, '999');
sfx(B[5], 'whoosh', .3); sfx(cueIn(2, 'flat') - .05, 'powerdown', .35); sfx(cueIn(2, 'can') - .15, 'pop', .35, 560); for (let i = 0; i < 5; i++) sfx(cueIn(2, 'can') + .25 + i * .5, 'tick', .3);
sfx(B[6], 'whip', .35); sfx(cueIn(3, 'eat') - .25, 'pop', .35, 520); sfx(cueIn(3, 'eat') + .15, 'x', .4); sfx(cueIn(3, 'drink') - .25, 'pop', .35, 600); sfx(cueIn(3, 'drink') + .2, 'x', .4);
sfx(B[7], 'whoosh', .3); sfx(cueIn(4, 'sick') + .05, 'x', .45);
sfx(B[8], 'whip', .35); sfx(cueIn(5, 'grab'), 'rustle', .35, .5); sfx(cueIn(5, 'type') - .1, 'ding', .35);
sfx(B[9], 'whoosh', .3); sfx(B[9] + .05, 'rustle', .3, 1.2); sfx(cueIn(5, 'waste'), 'x', .45);
sfx(B[10], 'whip', .35); sfx(cueIn(6, 'away') - .1, 'whoosh', .3); sfx(cueIn(6, 'away') + .45, 'click', .35);
sfx(B[11], 'whoosh', .3); sfx(cueIn(6, 'check') + .7, 'ok', .35); sfx(cueIn(6, 'check') + 1.5, 'x', .45);
sfx(B[12], 'whoosh', .3); sfx(TEND - 1.15, 'gulp', .4); sfx(TEND - .6, 'gasp', .35);
window.MUSIC = [[0, 'pulse'], [cueIn(0, 'pass') + .45, 'none'], [B[2], 'pulse']];
window.AMB = [['room', 0, B[3], .25], ['traffic', B[3], B[4], .25], ['room', B[4], TEND, .25]];
