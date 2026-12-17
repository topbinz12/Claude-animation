// S3E16 Jellyfish sting on holiday. Winter-sun beach: a jellyfish drifts off, Mom hops in the shallows holding her stung leg, Dad lifts a beach towel (the "pee on it" friend, PG). Myth = pee on it (freeze, ❌).
// Steps follow NHS "Jellyfish and other sea creature stings" (reviewed 19 Jun 2024): don't pee on it; rinse with seawater, not fresh water; tweezers or a bank card edge, never bare hands;
// soak in very warm water for at least 30 minutes; no ice or cold pack; A&E or 999 for trouble breathing, chest pain, passing out. Welt = red wiggly lines, nothing graphic. Loop: back to the beach = frame 1.
window.SOURCE = 'Mayo Clinic · NHS';
window.HOOK = { l1: 'Jellyfish sting!', l2: 'Pee on it?', col: '#e8352e', word: 'STUNG!', emoji: '🪼', wx: 860, wy: 640, wr: 150, wrot: .1 };
const FY = 1250, SEA = FY + 40, TEND = window.TOTAL, MX = 520, MS = 680, DADX = 170, PINK = '#d0508f';
const B = [0, cueIn(0, 'most') - .1, cueIn(1, 'doctors') - .15, LINE(2) - .12, cueIn(3, 'not') - .12, LINE(4) - .12, cueIn(4, 'or') - .1, cueIn(4, 'not') - .12, LINE(5) - .12,
  LINE(6) - .12, LINE(7) - .12, cueIn(7, 'go') - .1, LINE(8) - .12, TEND];
HOOK.end = B[1];
const beach = (c, cam, tt, o) => drawBeach(c, cam, tt, Object.assign({ floor: SEA + 70 }, o));   // water's edge below the feet: people stand in the shallows
// ankle-deep water in front of the feet (draw after the people); bottom edge = drawBeach's foam line
function shallows(ctx, t) {
  const fo = Math.sin(t * 1.3) * 22, foam = x => SEA + fo + Math.sin(x * .03 + t * 2) * 8, top = x => FY - 14 + Math.sin(x * .02 + t * 2.5) * 5;
  ctx.beginPath(); for (let x = -1800; x <= 3000; x += 40) ctx.lineTo(x, top(x)); for (let x = 3000; x >= -1800; x -= 40) ctx.lineTo(x, foam(x)); ctx.closePath(); ctx.fillStyle = 'rgba(111,220,207,.72)'; ctx.fill();
  ctx.lineCap = 'round'; for (const [f, lw, col] of [[top, 5, 'rgba(255,255,255,.6)'], [foam, 12, 'rgba(255,255,255,.9)']]) { ctx.beginPath(); for (let x = -1800; x <= 3000; x += 40) ctx.lineTo(x, f(x)); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.stroke(); }
}
const HOP = { L: [.04, -.02], R: [1.9, -1.75] };   // stung right leg lifted (knee up, shin hanging), standing on the left
const GRIP = { L: [2.4, .5], R: { ik: [.21, -.29] } };   // right hand on the stung shin, left arm flung up
function mom(ctx, t, o = {}) { const m = C(MOM, Object.assign({ x: MX, y: FY, s: MS, t, legs: HOP }, o)); m.arms = o.arms || GRIP; drawStick(ctx, m); return m; }
// striped beach towel held up in front of Dad, chest to knees; Dad's head peeks over the top
function towel(ctx, x, y, s, t, lift = 1) {
  const w = s * .5, h = s * .5 * lift, top = y - s * .56;
  ctx.save(); rrect(ctx, x - w / 2, top, w, h, 14); ctx.clip();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#ff8a3d', '#ffffff', '#2fb3a1', '#ffffff', '#ffd23a', '#ffffff'][i]; ctx.fillRect(x - w / 2 + i * w / 6, top, w / 6 + 1, h); }
  ctx.restore(); rrect(ctx, x - w / 2, top, w, h, 14); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (const sd of [-1, 1]) { circle(ctx, x + sd * (w / 2 - 8), top + 6, s * .03); ctx.fillStyle = INK; ctx.fill(); }
}
const CHEEKY = { eyes: 'normal', mouth: 'smile', browAng: -.3, look: [.7, 0] };
function dad(ctx, t, o = {}) { const d = C(DAD, Object.assign({ x: DADX, y: FY + 20, s: 640, t, face: CHEEKY }, o)); d.arms = o.arms || { L: { ik: [-.25, -.56] }, R: { ik: [.25, -.56] } }; drawStick(ctx, d); if (o.towel !== false) towel(ctx, d.x, d.y, d.s, t, o.lift == null ? 1 : o.lift); return d; }
const STING = -1.15;
const jellyX = lt => kf(lt, [[-3.1, 610], [STING, 660], [0, 800], [3, 880]]);
// frame 1: Mom hops in the shallows holding her stung leg, the jellyfish drifts off, Dad lifts a towel (cheeky).
// Negative lt (loop run-in): Mom paddles, the jellyfish drifts up to her leg, a sting, she hops up holding it; Dad raises the towel.
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3.1, 590], [STING, 540], [0, 520], [3, 518]]), kf(lt, [[-3.1, 1000], [STING, 975], [0, 960], [3, 958]]), kf(lt, [[-3.1, .92], [STING, 1.0], [0, 1.05], [3, 1.09]]), 2);
  beach(ctx, cam, lt);
  jelly3(ctx, jellyX(lt), 1150, 160, lt, { a: .95 });
  const k = easeOut(clamp((lt - STING) / .25)), stung = lt > STING;
  dad(ctx, lt, { lift: lt < -.7 ? .25 + .75 * easeOut(clamp((lt + 1.4) / .5)) : 1, face: lt < -1.4 ? Object.assign({}, CALM, { look: [.6, .1] }) : CHEEKY });
  const face = !stung ? Object.assign({}, CALM, { look: [.3, .2] }) : lt < STING + .35 ? HURT : Object.assign({}, SCARED, { look: [.4, .6] });
  const bob = stung ? -Math.abs(Math.sin(lt * 9)) * .025 : 0, mx = MX + (stung ? Math.sin(lt * 9) * 6 : 0);
  if (stung) { const lx = mx + .22 * MS, ly = FY + (bob - .25) * MS, a = clamp((lt - STING) / .15); ctx.save(); ctx.globalAlpha = a; burst(ctx, lx, ly, 54 + Math.sin(lt * 8) * 4, 9, '#ffd23a'); ctx.restore(); shakeLines(ctx, lx, ly, 120, lt, a, '#e8352e'); }
  mom(ctx, lt, { face, x: mx, bob, legs: stung ? { L: HOP.L, R: [lerp(.04, HOP.R[0], k), lerp(-.02, HOP.R[1], k)] } : { L: [.04, -.02], R: [.04 + Math.sin(lt * 5) * .05, -.02] },
    arms: stung ? { L: [lerp(.6, GRIP.L[0], k), lerp(-.3, GRIP.L[1], k)], R: { ik: [lerp(.3, .21, k), lerp(-.36, -.29, k)] } } : { L: [.6, -.3], R: { ik: [.3, -.36] } } });
  shallows(ctx, lt);
  for (let i = 0; i < 2; i++) { const q = (lt * .8 + i / 2 + 10) % 1; ctx.save(); ctx.globalAlpha = .6 * (1 - q); ellipse(ctx, MX - .07 * MS, FY - 6, 40 + q * 90, 10 + q * 18); ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
}
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { beach(c, camAt(t, 520, 960, 1.05), t); jelly3(c, 840, 1150, 160, t); mom(c, t, { face: Object.assign({}, WORRY, { look: [.4, .5] }) }); shallows(c, t); }, dark, 10);
// close-up of Mom's stung lower leg (screen space), lying across the frame
const LEG = [150, 1150, 700, -.12];
function leg(ctx, o = {}) { ctx.save(); scr(ctx); const m = calf3(ctx, LEG[0], LEG[1], LEG[2], LEG[3], Object.assign({ welt: 1, shorts: PINK }, o)); ctx.restore(); return m; }
const along = (m, d, n = 0) => [m.mx + Math.cos(LEG[3]) * d - Math.sin(LEG[3]) * n, m.my + Math.sin(LEG[3]) * d + Math.cos(LEG[3]) * n];   // point on the leg, d along it from the welt, n across
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people say: pee on it (Dad steps in with the towel): freeze, ❌
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const fz = cueIn(0, 'it') + .3, tf = Math.min(t, fz), d = cueIn(1, 'dont'), k = easeOut(clamp((tf - B[1]) / 1.3));
    beach(ctx, camAt(tf, 440, 940, 1.1, 1), tf);
    dad(ctx, tf, { x: lerp(60, 330, k), legs: walkLegs(tf, 7, .4 * (1 - k * .8)), face: Object.assign({}, CHEEKY, { look: [.8, 0] }) });
    mom(ctx, tf, { x: 700, face: Object.assign({}, SCARED, { look: [-.7, .1] }) });
    shallows(ctx, tf);
    if (t > fz) { desat(ctx, .7 * clamp((t - fz) / .15)); }
    myth3(ctx, 'PEE ON IT?', t - fz, { y: 400, at: d - fz, size: 110, tx: -80, tw: 560, xx: 300, xr: 150 });
  } },
  // don't. the NHS says no.
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .45);
    myth3(ctx, '“Do not pee\non the sting.”', lt, { y: 760, at: 99, size: 92, tag: 'DOCTORS SAY' });
  } },
  // rinse it with: bottled water, or seawater? -> seawater
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .45);
    quizCard(ctx, 980, 'bottled water', 'seawater', 1, lt - .1, cueIn(3, 'seawater') - B[3] - .05, [c => bottleIcon(c, 300), c => text(c, '🌊', 0, -10, 170, INK, null, 0, 'Poppins', 400)]);
    plate(ctx, 'Rinse it with…', lt - .05, { y: 560, col: '#fff3e0' });
  } },
  // seawater. not fresh water (a beach bucket of seawater tips over the sting)
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .3); const at = w => cueIn(3, w) - B[4];
    const m = leg(ctx, { wet: clamp(lt / .6), bits: 3 });
    ctx.save(); scr(ctx); const px = m.mx + 30, py = m.my - 330;
    ctx.save(); ctx.translate(px, py); ctx.rotate(.9); ctx.beginPath(); ctx.arc(0, -40, 74, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-72, -60); ctx.lineTo(72, -60); ctx.lineTo(56, 64); ctx.lineTo(-56, 64); ctx.closePath(); fillStroke(ctx, '#e8352e', 7); rrect(ctx, -82, -74, 164, 26, 10); fillStroke(ctx, '#ff6b5e', 6); ctx.restore();   // beach bucket tipping
    ctx.globalAlpha = .85; for (let i = 0; i < 9; i++) { const q = ((t * 2.2 + i / 9) % 1); ellipse(ctx, lerp(px + 60, m.mx + (i % 3 - 1) * 26, q), lerp(py + 20, m.my - 20, q), 16 - q * 4, 22); ctx.fillStyle = '#5fd6d0'; ctx.fill(); }
    ctx.restore();
    plate(ctx, 'Rinse with seawater', lt - .05, { y: 400, col: '#e3ffe9' });
    tiles(ctx, [[bottleIcon, 'fresh water', '#ffe3e3']], lt, { x: 880, y: 600, s: 220, ts: [at('fresh') - .3], marks: ['x'], markAt: [at('water')] });
  } },
  // anything stuck on? lift it off with tweezers
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .3); const lf = cueIn(4, 'lift'), k = easeOut(clamp((t - lf) / .6)), up = easeIn(clamp((t - lf - .7) / .5));
    const m = leg(ctx, { bits: up > 0 ? 2 : 3 }), [bx, by] = m.bits[2];
    if (k > 0) { ctx.save(); scr(ctx); const tx = lerp(1150, bx, k), ty = lerp(500, by, k) - up * 260;
      if (up > 0) jellyBit3(ctx, tx - 6, ty + 10, LEG[2] * .13, .1);
      tweezers3(ctx, tx, ty, 420, 2.3, 1 - clamp((t - lf - .5) / .15)); ctx.restore(); }
    plate(ctx, 'Anything stuck on?', lt - .05, { y: 400, col: '#fff3e0', out: lf - .05 - B[5] });
    plate(ctx, 'Lift it off with tweezers', t - lf + .05, { y: 400, col: '#e3ffe9' });
  } },
  // or the edge of a bank card (it scrapes the next bit off)
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .3); const k = ease(clamp((lt - .2) / 1.1)), S = LEG[2];
    const m = leg(ctx, { bits: 1 }), d = lerp(-.36 * S, .26 * S, k), db = -.12 * S, push = Math.max(d, db);
    ctx.save(); scr(ctx);
    const [bx, by] = along(m, push, -.06 * S); ctx.globalAlpha = 1 - clamp((d - db) / (.3 * S)); jellyBit3(ctx, bx, by, S * .13, .3 + (push - db) * .004); ctx.globalAlpha = 1;
    const [cx, cy] = along(m, d, -.06 * S); bankCard3(ctx, cx, cy, 250, LEG[3] + Math.PI / 2 - .5);
    ctx.restore();
    plate(ctx, '…or the edge of a credit card', lt - .05, { y: 400, col: '#e3ffe9' });
  } },
  // not bare hands
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .3); const m = leg(ctx, { bits: 1 }), [bx, by] = m.bits[0];
    const k = easeOut(clamp(lt / .5)), hx = bx + 250 + (1 - k) * 420, hy = by - 230 - (1 - k) * 375;
    ctx.save(); scr(ctx); palm3(ctx, hx, hy, 260, '#2fb3a1', { rot: -2.3 }); slam(ctx, 'x', hx, hy, 150, t - cueIn(4, 'bare') - .05); ctx.restore();
    plate(ctx, 'Not bare hands', t - cueIn(4, 'not') + .05, { y: 400, col: '#ffe3e3' });
  } },
  // then soak it in very warm water, for at least 30 minutes (glass bowl, so the sting shows under the water)
  { start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .3);
    ctx.save(); scr(ctx);
    bowl3(ctx, 560, 1000, 760, c => calf3(c, 500, 702, 520, Math.PI / 2 + .03, { welt: 1 - clamp(lt / 4) * .4, shorts: PINK }), { band: '#ff8a3d', col: 'rgba(225,242,255,.4)' });
    ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; ctx.globalAlpha = Math.sin(q * Math.PI) * .7; ctx.beginPath(); for (let j = 0; j <= 10; j++) { const xx = 330 + i * 230 + Math.sin(j * .8 + t * 2 + i) * 14, yy = 950 - q * 160 - j * 12; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 9; ctx.strokeStyle = '#ffffff'; ctx.stroke(); }
    ctx.globalAlpha = 1; ctx.restore();
    clock3(ctx, 870, 560, 130, t - cueIn(5, 'for') + .2, '30+ min', { dur: 1.8 });
    plate(ctx, 'Very warm water', t - cueIn(5, 'very') + .1, { y: 300, col: '#fff3e0' });
  } },
  // no ice, no cold pack
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t, .45); wash(ctx, '#9ad0ff', .08); const at = w => cueIn(6, w) - B[9];
    tiles(ctx, [['🧊', 'ice', '#e3f0ff'], [coldPackIcon, 'cold pack', '#e3f0ff']], lt, { y: 960, s: 320, gap: 70, ts: [at('ice') - .3, at('cold') - .3], marks: ['x', 'x'], markAt: [at('ice') + .15, at('pack') + .1] });
    plate(ctx, 'Don’t use', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // trouble breathing, chest pain, or passing out?
  { start: B[10], end: B[11], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .45); const at = w => cueIn(7, w) - B[10];
    tiles(ctx, [['🫁', 'trouble breathing', '#ffe3e3'], [chestIcon, 'chest pain', '#ffe3e3'], ['😵', 'passing out', '#ffe3e3']], lt, { y: 960, s: 280, gap: 40, ts: [at('trouble') - .2, at('chest') - .2, at('passing') - .2] });
    plate(ctx, 'Any of these?', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // go to A&E, or call 999
  { start: B[11], end: B[12], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1000, .95, 1.5), t, { floor: 1240, day: 1, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    const k = easeOut(clamp(lt / 1.1)), cl = cueIn(7, 'call');
    car3(ctx, lerp(-460, 600, k), 1290, 760, t, { col: '#2f6fd0', lights: 1, driver: c => {
      drawStick(c, C(DAD, { x: 140, y: -255 + .765 * 230, s: 230, t, shadow: false, face: Object.assign({}, WORRY, { look: [.6, 0] }), arms: { L: [.9, -.6], R: [.9, -.6] } }));
      drawStick(c, C(MOM, { x: 40, y: -250 + .765 * 220, s: 220, t, shadow: false, arms: { L: [.35, -.15], R: [.35, -.15] }, face: Object.assign({}, WORRY, { look: [.5, .2] }) })); } });
    plate(ctx, 'ER', t - cueIn(7, 'go') + .1, { y: 520, col: '#ffe3e3', out: cl - .6 - B[11] });
    wash(ctx, '#10153f', .45 * clamp((t - cl + .6) / .3));
    phone3(ctx, t - cl + .5, t, '911');
  } },
  // loop: back to the beach = frame 1
  { start: B[12], end: B[13], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[13] - B[12])); } },
];
// sound
const fz = cueIn(0, 'it') + .3;
sfx(.1, 'splash', .3); sfx(B[1], 'whoosh', .3); sfx(B[1] + .1, 'steps', .25, 3); sfx(fz, 'scratch', .45); sfx(cueIn(1, 'dont'), 'x', .5);
sfx(B[2], 'whip', .35); sfx(B[2] + .1, 'stamp', .35);
sfx(B[3], 'whoosh', .3); for (let i = 0; i < 3; i++) sfx(B[3] + .6 + i * (cueIn(3, 'seawater') - B[3] - .7) / 3, 'tick', .4); sfx(cueIn(3, 'seawater') - .05, 'ok', .4);
sfx(B[4], 'whip', .35); sfx(B[4] + .05, 'water', .35, 1.4); sfx(cueIn(3, 'fresh') - .3, 'pop', .3, 600); sfx(cueIn(3, 'water'), 'x', .4);
sfx(B[5], 'whoosh', .3); sfx(cueIn(4, 'lift') + .6, 'click', .35); sfx(cueIn(4, 'lift') + .75, 'pop', .3, 900);
sfx(B[6], 'whip', .35); sfx(B[6] + .3, 'rustle', .2, .9);
sfx(B[7], 'whoosh', .3); sfx(cueIn(4, 'bare') + .05, 'x', .45);
sfx(B[8], 'whip', .35); sfx(B[8] + .05, 'water', .35, 1.2); sfx(cueIn(5, 'for') - .2, 'tick', .3); sfx(cueIn(5, 'for') + .4, 'tick', .3); sfx(cueIn(5, 'for') + 1, 'tick', .3);
sfx(B[9], 'whoosh', .3); sfx(cueIn(6, 'ice') - .3, 'pop', .3, 600); sfx(cueIn(6, 'ice') + .15, 'x', .4); sfx(cueIn(6, 'cold') - .3, 'pop', .3, 560); sfx(cueIn(6, 'pack') + .1, 'x', .4);
sfx(B[10], 'whip', .35); for (const w of ['trouble', 'chest', 'passing']) sfx(cueIn(7, w) - .2, 'pop', .35, 540);
sfx(B[11], 'whoosh', .3); sfx(B[11] + .05, 'car', .35, 1.2); sfxDial(cueIn(7, 'call') - .5, '911');
sfx(B[12], 'whoosh', .3); sfx(TEND + STING, 'zap', .3); sfx(TEND + STING + .05, 'gasp', .4);
window.MUSIC = [[0, 'steel'], [fz, 'none'], [B[2], 'steel']];
window.AMB = [['sea', 0, B[11], .35], ['traffic', B[11], B[12], .3], ['sea', B[12], TEND, .35]];
