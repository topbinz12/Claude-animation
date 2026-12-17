// S3E15 Snake bite on a hike. Sunny winter heath: an adder slides off the trail, Dad sits on a rock holding his bitten hand. Myth = "suck the venom out" (movie scene, freeze, ❌).
// Steps follow NHS "Snake bites" (reviewed 17 Jul 2026): don't suck, cut or tie; 999 or A&E straight away; stay calm, keep the bite still; jewellery off, loosen clothes near the bite;
// don't go near the snake, a photo from a distance if safe; paracetamol, not ibuprofen or aspirin. Bite = two small dots, nothing graphic. Loop: back on the trail = frame 1.
window.SOURCE = 'Mayo Clinic';
window.HOOK = { l1: 'A snake just bit Dad.', l2: 'Suck the venom out?', col: '#e8352e', word: 'SNAKE!', emoji: '🐍', wx: 830, wy: 640, wr: 150, wrot: .1 };
const FY = 1250, TEND = window.TOTAL, DX = 400, DS = 680, ROCK_H = .155 * DS, BLUE = '#2f6fd0';   // rock height = shin length, so Dad sits with his feet on the ground
const B = [0, cueIn(0, 'most') - .1, cueIn(1, 'cut') - .35, LINE(2) - .12, LINE(3) - .12, LINE(4) - .12, cueIn(4, 'loosen') - .1, LINE(5) - .12, cueIn(5, 'if') - .1, LINE(6) - .12, LINE(7) - .12, TEND];
HOOK.end = B[1];
const heath = (c, cam, tt, o) => drawHeath(c, cam, tt, Object.assign({ floor: FY }, o));
const SIT = { L: [-1.57, 1.57], R: [1.57, -1.57] };
const BIT = { L: { ik: [.2, -.46] }, R: { ik: [.25, -.55] } };   // bitten right hand up at the chest, left hand holding its wrist
function dad(ctx, t, o = {}) { const d = C(DAD, Object.assign({ x: DX, y: FY - ROCK_H + .3 * DS, s: DS, t, legs: SIT, shadow: false }, o)); d.arms = o.arms || BIT; drawStick(ctx, d); return d; }
function rock(ctx) { rock3(ctx, DX, FY, 400, ROCK_H + 14); }
// two small bite dots (screen or world space), nothing graphic
function dots(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); for (const sd of [-1, 1]) { circle(ctx, x + sd * r * 1.6, y, r * 1.7); ctx.fillStyle = 'rgba(255,140,140,.55)'; ctx.fill(); circle(ctx, x + sd * r * 1.6, y, r); ctx.fillStyle = '#c8323a'; ctx.fill(); } ctx.restore(); }
const snakeX = lt => 700 + 110 * lt;
const tongue = t => Math.max(0, Math.sin(t * 7)) ** 3;
// frame 1: Dad on the rock, scared, holding his bitten hand up; the adder slides off to the right.
// Negative lt (loop run-in): Dad rests his hand on the rock, the adder slides past, a quick snap at his hand, he pulls it up.
const BITE = -1.1;
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3.2, 560], [-.9, 515], [0, 500], [3, 495]]), kf(lt, [[-3.2, 1040], [-.9, 1010], [0, 1000], [3, 996]]), kf(lt, [[-3.2, .95], [-.9, 1.08], [0, 1.15], [3, 1.2]]), 2);
  heath(ctx, cam, lt); rock(ctx);
  const k = easeOut(clamp((lt - BITE) / .22));
  const face = lt < BITE ? Object.assign({}, CALM, { look: [.4, .3] }) : lt < BITE + .4 ? HURT : Object.assign({}, SCARED, { look: [.55, .45] });
  const rest = { L: [.3, -.1], R: { ik: [.33, -.28] } };
  const arms = lt < BITE ? rest : { L: { ik: [lerp(-.12, .2, k), lerp(-.3, -.46, k)] }, R: { ik: [lerp(.33, .25, k), lerp(-.28, -.55, k)] } };
  const d = dad(ctx, lt, { face, arms, x: DX + (lt > BITE ? Math.sin(lt * 24) * 1.5 : 0) });
  const hx = DX + .25 * DS, hy = d.y - .55 * DS;
  if (lt > BITE) { shakeLines(ctx, hx, hy, 90, lt, clamp((lt - BITE) / .2)); dots(ctx, hx + 4, hy - 4, 5, clamp((lt - BITE) / .3)); }
  const lift = 70 * Math.sin(Math.PI * clamp((lt - BITE + .12) / .24));
  snake3(ctx, snakeX(lt), FY + 6 - lift, 700, lt, { tongue: tongue(lt), w: .085 });
  if (lt > BITE - .02 && lt < BITE + .3) { ctx.save(); ctx.globalAlpha = 1 - clamp((lt - BITE) / .3); burst(ctx, DX + .34 * DS, FY - ROCK_H - 20, 60, 8, '#ffd23a'); ctx.restore(); }
}
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { heath(c, camAt(t, 500, 1000, 1.15), t); rock(c); dad(c, t, { face: Object.assign({}, WORRY, { look: [.5, .4] }) }); }, dark, 10);
// film strip down both edges: "this is how films do it"
function filmEdges(ctx, a) {
  ctx.save(); scr(ctx); ctx.globalAlpha = a;
  for (const x0 of [0, 1010]) { ctx.fillStyle = '#17131f'; ctx.fillRect(x0, 0, 70, 1920); for (let y = 20; y < 1920; y += 70) { rrect(ctx, x0 + 20, y, 30, 36, 6); ctx.fillStyle = '#f4efe6'; ctx.fill(); } }
  ctx.restore();
}
// close-up of Dad's bitten hand (screen space), back view: ring slides off at ring 0..1, watch slides off at watch 0..1
function handClose(ctx, t, ring, watch) {
  ctx.save(); scr(ctx);
  palm3(ctx, 540, 1060, 380, BLUE, { back: 1, ring, sleeve: 3 });
  dots(ctx, 520, 1010, 11);
  if (watch < 1) { ctx.globalAlpha = 1 - clamp((watch - .6) / .4); watch3(ctx, 540, 1060 + .45 * 380 + easeIn(watch) * 420, 330, .04); }
  ctx.restore();
}
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people try to suck the venom out (like in the films): freeze, ❌
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const fz = cueIn(0, 'out') + .3, tf = Math.min(t, fz), d = cueIn(1, 'dont'), k = ease(clamp((tf - B[1] - .2) / 1.4));
    heath(ctx, camAt(tf, 620, 960, 1.25 + (tf - B[1]) * .04, 1), tf); rock(ctx);
    dad(ctx, tf, { face: Object.assign({}, HURT, { look: [.6, 0] }), arms: { L: [.3, -.1], R: { ik: [.4, -.75] } } });
    const y = C(YOU, { x: 900, y: FY, s: 640, t: tf, flip: -1, lean: lerp(0, .38, k), face: { eyes: 'normal', mouth: 'o', browAng: -.1, look: [-.6, .2] } }); y.arms = { L: { ik: [.3, -.5] }, R: { ik: [.32, -.42] } }; drawStick(ctx, y);
    dots(ctx, DX + .32 * DS, FY - ROCK_H + .3 * DS - .69 * DS, 5);
    filmEdges(ctx, 1);
    if (t > fz) { desat(ctx, .7 * clamp((t - fz) / .15)); }
    myth3(ctx, 'SUCK THE\nVENOM OUT?', t - fz, { y: 470, at: d - fz, size: 96, tx: -80, tw: 560, xx: 300, xr: 150, tag: 'MOVIE MYTH' });
  } },
  // don't cut it, don't tie anything tight around it
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .45); wash(ctx, '#ff9a9a', .08); const at = w => cueIn(1, w) - B[2];
    tiles(ctx, [['🔪', 'cut it', '#ffe3e3'], ['🪢', 'tie it tight', '#ffe3e3']], lt, { y: 960, s: 330, gap: 70, ts: [at('cut') - .25, at('tie') - .25], marks: ['x', 'x'], markAt: [at('cut') + .2, at('tight') + .15] });
    plate(ctx, 'Don’t…', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // call 999 now, or get him to A&E
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    const or = cueIn(2, 'or') - .15, ph0 = cueIn(2, 'call') - .5;
    if (t < or) {
      backdrop(ctx, c => { heath(c, camAt(t, 520, 1000, 1.1), t); rock(c); dad(c, t, { face: Object.assign({}, WORRY, { look: [.5, .3] }) }); }, .3, 8);
      wash(ctx, '#10153f', .4); phone3(ctx, t - ph0, t, '911');
      plate(ctx, 'Call 911 now', t - cueIn(2, 'call') + .05, { y: 300, col: '#ffe3e3' });
    } else {
      const u = t - or;
      drawDentist(ctx, camAt(t, 560, 1000, .95, 1.5), t, { floor: 1240, day: 1, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
      const k = easeOut(clamp(u / 1.1));
      car3(ctx, lerp(-460, 600, k), 1290, 760, t, { col: '#2fb3a1', lights: 1, driver: c => {
        drawStick(c, C(YOU, { x: 140, y: -255 + .765 * 230, s: 230, t, shadow: false, face: Object.assign({}, WORRY, { look: [.6, 0] }), arms: { L: [.9, -.6], R: [.9, -.6] } }));
        drawStick(c, C(DAD, { x: 40, y: -250 + .765 * 220, s: 220, t, shadow: false, arms: { L: [.35, -.15], R: [.35, -.15] }, face: Object.assign({}, WORRY, { look: [.5, .2] }) })); } });
      plate(ctx, '…or the ER', u, { y: 300, col: '#e3f0ff' });
    }
  } },
  // help him stay calm, and keep the bite still
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    const kp = cueIn(3, 'keep') - .1, still = t > kp, cam = camAt(t, 560, 1000, 1.2 + lt * .02, 1.5);
    heath(ctx, cam, t); rock(ctx);
    for (let i = 0; i < 3; i++) { const k = (t * .45 + i / 3) % 1; ctx.save(); ctx.globalAlpha = .45 * (1 - k); circle(ctx, DX, FY - ROCK_H + .3 * DS - .45 * DS, 160 + k * 260); ctx.lineWidth = 10; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
    const kk = easeOut(clamp((t - kp) / .4));
    const d = dad(ctx, t, { face: lt < 1 ? Object.assign({}, WORRY, { look: [.6, .1] }) : { eyes: 'normal', mouth: 'flat', browAng: .1, look: [.6, .1] },
      arms: still ? { L: { ik: [lerp(.2, .12, kk), lerp(-.46, -.33, kk)] }, R: { ik: [lerp(.25, .3, kk), lerp(-.55, -.33, kk)] } } : BIT });
    const y = C(YOU, { x: 700, y: FY, s: 640, t, flip: -1, face: Object.assign({}, CALM, { look: [-.6, .1] }) }); y.arms = { L: { ik: [.4, -.5] }, R: { ik: [.1, -.3] } }; drawStick(ctx, y);
    if (still) { const hx = DX + .3 * DS, hy = d.y - .33 * DS; ctx.save(); ctx.globalAlpha = kk; circle(ctx, hx, hy, 70 + Math.sin(t * 3) * 4); ctx.lineWidth = 9; ctx.strokeStyle = '#3fb35b'; ctx.setLineDash([18, 14]); ctx.stroke(); ctx.restore(); }
    plate(ctx, 'Help him stay calm', t - cueIn(3, 'help') + .1, { y: 300, col: '#e3ffe9', out: kp - .05 - B[4] });
    plate(ctx, 'Keep the bite still', t - kp, { y: 300, col: '#e3ffe9' });
  } },
  // take off any jewellery
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .3);
    handClose(ctx, t, clamp((lt - .25) / .6), clamp((lt - .45) / .7));
    plate(ctx, 'Jewelry off', lt - .05, { y: 400, col: '#e3f0ff' });
  } },
  // and loosen his sleeve, in case it swells
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .3);
    const lo = easeOut(clamp((t - cueIn(4, 'loosen')) / .4)), sw = ease(clamp((t - cueIn(4, 'swells') + .1) / .6));
    ctx.save(); scr(ctx);
    const R0 = -.32, S0 = 520, EX = 250, EY = 1180, m = bigArm(ctx, EX, EY, S0, R0, { sleeve: BLUE, swell: .55 * sw });
    dots(ctx, m.mx, m.my - 8, 9);
    // cuff band at the sleeve end: tight (pinch lines) until "loosen", then it opens out and its strap flips up
    ctx.translate(EX, EY); ctx.rotate(R0);
    const cw = S0 * .3 * 1.24 * (1 + .14 * lo); rrect(ctx, -S0 * .13, -cw / 2, S0 * .09, cw, 12); fillStroke(ctx, '#1f4fa8', 6);
    ctx.save(); ctx.translate(-S0 * .085, -cw / 2 + 6); ctx.rotate(-lo * 1.2); rrect(ctx, -22, -96, 44, 110, 14); fillStroke(ctx, '#1f4fa8', 6); ctx.restore();
    if (lo < 1) for (const sd of [-1, 1]) line(ctx, S0 * .0, sd * S0 * .12, S0 * .07, sd * S0 * .1, 6, `rgba(160,90,70,${.7 * (1 - lo)})`);
    ctx.restore();
    if (sw > 0) { ctx.save(); scr(ctx); ctx.globalAlpha = sw; ctx.setLineDash([16, 12]); ctx.translate(m.mx, m.my - 6); ctx.rotate(R0); ellipse(ctx, 0, 0, 170 + sw * 20, 110 + sw * 14); ctx.lineWidth = 7; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.restore(); }
    plate(ctx, 'Loosen his sleeve', t - cueIn(4, 'loosen') + .1, { y: 400, col: '#e3f0ff', out: cueIn(4, 'in') - .05 - B[6] });
    plate(ctx, '…in case it swells', t - cueIn(4, 'in') + .05, { y: 400, col: '#fff3e0' });
  } },
  // don't go near the snake
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 560, 1000, 1.05, 1.5);
    heath(ctx, cam, t);
    snake3(ctx, 700 + lt * 40, FY + 90, 420, t, { tongue: tongue(t) });
    const ring = popIn(lt, .25, .3);
    if (ring > 0) { ctx.save(); ctx.globalAlpha = clamp(ring); ctx.translate(560 + lt * 40, FY + 90); ctx.scale(ring, ring * .42); ctx.beginPath(); ctx.arc(0, 0, 330, 0, Math.PI * 2); ctx.lineWidth = 22; ctx.strokeStyle = '#e8352e'; ctx.setLineDash([46, 30]); ctx.stroke(); ctx.restore(); }
    const y = C(YOU, { x: 180, y: FY + 40, s: 620, t, lean: .12 * popIn(lt, .25, .3), face: Object.assign({}, WORRY, { look: [.6, .3] }) }); y.arms = { L: [.3, -.1], R: { ik: [.36, -.62] } }; drawStick(ctx, y);
    plate(ctx, 'Don’t go near it', lt - .05, { y: 400, col: '#ffe3e3' });
  } },
  // if it's safe, snap a photo from far away (the phone zooms in, you stay back)
  { start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 560, 960, .85, 1), sx = 760 + lt * 25, sy = FY + 40;
    heath(ctx, cam, t); snake3(ctx, sx, sy, 300, t, { tongue: tongue(t) });
    const snap = cueIn(5, 'snap'), rise = easeOut(clamp(lt / .45)), px = 330, py = lerp(1900, 1000, rise), pw = 400, ph = 700;
    ctx.save(); scr(ctx);
    for (const sd of [-1, 1]) line(ctx, px + sd * 150, py + ph * .4, px + sd * 300, 2100, 30);   // your arms, from the bottom of the frame
    ctx.translate(px, py); ctx.rotate(-.03);
    rrect(ctx, -pw / 2, -ph / 2, pw, ph, 54); fillStroke(ctx, '#2a2f45', 9);
    rrect(ctx, -pw / 2 + 22, -ph / 2 + 60, pw - 44, ph - 150, 16); ctx.save(); ctx.clip();
    const z = 1.6, vx = 0, vy = -ph / 2 + 60 + (ph - 150) / 2;   // viewfinder: the same heath, zoomed on the snake
    ctx.setTransform(1, 0, 0, 1, 0, 0); heath(ctx, { x: sx - 150 - (px + vx - 540) / z, y: sy - (py + vy - 960) / z, z, r: 0 }, t); snake3(ctx, sx, sy, 300, t, { tongue: tongue(t) });
    ctx.restore();
    ctx.translate(0, vy); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.moveTo(a * 110, b * 150 + -b * 40); ctx.lineTo(a * 110, b * 150); ctx.lineTo(a * 110 - a * 40, b * 150); ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.stroke(); }
    ctx.translate(0, -vy);
    circle(ctx, 0, ph / 2 - 46, 32 * (t > snap && t < snap + .15 ? .85 : 1)); fillStroke(ctx, '#ffffff', 6);
    if (t > snap) { const k = easeOut(clamp((t - snap) / .5)); ctx.save(); ctx.globalAlpha = .25 * (1 - clamp((t - snap) / .35)); rrect(ctx, -pw / 2 + 22, -ph / 2 + 60, pw - 44, ph - 150, 16); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(lerp(0, -pw / 2 + 70, k), lerp(vy, ph / 2 - 46, k)); ctx.scale(lerp(1, .2, k), lerp(1, .2, k)); ctx.globalAlpha = 1 - clamp((t - snap - .4) / .3); rrect(ctx, -(pw - 44) / 2, -(ph - 150) / 2, pw - 44, ph - 150, 16); ctx.lineWidth = 10; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
    ctx.restore();
    plate(ctx, 'If it’s safe…', lt - .05, { y: 300, col: '#e3f0ff', out: snap - .1 - B[8] });
    plate(ctx, 'Photo from far away', t - snap + .05, { y: 300, col: '#e3f0ff' });
  } },
  // for pain: paracetamol. not ibuprofen, not aspirin
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .45); const at = w => cueIn(6, w) - B[9];
    tiles(ctx, [[(c, s) => pillPack3(c, s, '#ffffff'), 'acetaminophen', '#e3ffe9'], [(c, s) => pillPack3(c, s, '#ffb36b'), 'ibuprofen', '#ffe3e3'], [(c, s) => pillPack3(c, s, '#f4f1ea'), 'aspirin', '#ffe3e3']], lt,
      { y: 960, s: 290, gap: 40, ts: [at('acetaminophen') - .3, at('ibuprofen') - .3, at('aspirin') - .3], marks: ['check', 'x', 'x'], markAt: [at('acetaminophen') + .55, at('ibuprofen') + .45, at('aspirin') + .45] });
    plate(ctx, 'For pain', lt - .05, { y: 560, col: '#fff3e0' });
  } },
  // loop: back on the trail = frame 1
  { start: B[10], end: B[11], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[11] - B[10])); } },
];
// sound
const fz = cueIn(0, 'out') + .3;
sfx(.15, 'rustle', .25, 1.4);
sfx(B[1], 'whoosh', .3); sfx(B[1] + .05, 'stamp', .3); sfx(fz, 'scratch', .4); sfx(cueIn(1, 'dont'), 'x', .5);
sfx(B[2], 'whip', .35); sfx(cueIn(1, 'cut') - .25, 'pop', .3, 560); sfx(cueIn(1, 'cut') + .2, 'x', .4); sfx(cueIn(1, 'tie') - .25, 'pop', .3, 620); sfx(cueIn(1, 'tight') + .15, 'x', .4);
sfxDial(cueIn(2, 'call') - .5, '911'); sfx(cueIn(2, 'or') - .15, 'whoosh', .3); sfx(cueIn(2, 'or') - .1, 'car', .35, 1.2);
sfx(B[4], 'whip', .35); sfx(cueIn(3, 'calm') - .1, 'exhale', .35); sfx(cueIn(3, 'keep') - .05, 'ok', .3);
sfx(B[5], 'whoosh', .3); sfx(B[5] + .7, 'pop', .3, 900); sfx(B[5] + .9, 'click', .35);
sfx(B[6], 'whip', .35); sfx(cueIn(4, 'loosen'), 'zip', .35); sfx(cueIn(4, 'swells') - .1, 'pop', .25, 400);
sfx(B[7], 'whoosh', .3); sfx(B[7] + .25, 'down', .35);
sfx(B[8], 'whip', .35); sfx(cueIn(5, 'snap'), 'shutter', .5);
sfx(B[9], 'whoosh', .3); sfx(cueIn(6, 'acetaminophen') - .3, 'pop', .3, 600); sfx(cueIn(6, 'acetaminophen') + .55, 'ok', .4);
sfx(cueIn(6, 'ibuprofen') - .3, 'pop', .3, 560); sfx(cueIn(6, 'ibuprofen') + .45, 'x', .4); sfx(cueIn(6, 'aspirin') - .3, 'pop', .3, 520); sfx(cueIn(6, 'aspirin') + .45, 'x', .4);
sfx(B[10], 'whoosh', .3); sfx(B[10] + .2, 'rustle', .25, 1.5); sfx(TEND + BITE, 'hit', .4); sfx(TEND + BITE + .05, 'gasp', .4);
window.MUSIC = [[0, 'twang'], [fz, 'none'], [B[2], 'twang']];
window.AMB = [['birds', 0, cueIn(2, 'or') - .15, .3], ['traffic', cueIn(2, 'or') - .15, B[4], .3], ['birds', B[4], TEND, .3]];
