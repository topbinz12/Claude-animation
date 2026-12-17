// S3E14 Frostbite in the snow. Sledging hill at dusk: Big Sis staring at her pale, numb fingertips, wet mittens in the snow. Myth = "rub them warm" (freeze, ❌).
// Steps follow NHS "Frostbite" (reviewed 9 Jun 2025): indoors, gloves and rings off, hands in armpits or in the helper's lap, warm (not hot) water,
// no fire / radiator / hot bath, A&E or 999 for hard frozen skin or blisters, warm drink, no alcohol. Fingertips are pale, never black. Loop: back on the hill = frame 1.
window.SOURCE = 'Mayo Clinic · NHS';
window.HOOK = { l1: 'Her fingers are pale and numb.', l2: 'Rub them warm?', col: '#e8352e', word: 'NUMB!', emoji: '🥶', wx: 830, wy: 640, wr: 150, wrot: .1 };
const FY = 1300, TEND = window.TOTAL, SX = 520, SS = 700, PALE = '#dce8f6', SLEEVE = '#ff8a3d';
const B = [0, cueIn(0, 'most') - .1, LINE(2) - .12, cueIn(2, 'gloves') - .1, LINE(3) - .12, LINE(4) - .12, cueIn(5, 'not') - .25, cueIn(5, 'no') - .1, LINE(6) - .12,
  cueIn(6, 'go') - .1, LINE(7) - .12, LINE(8) - .12, TEND];
HOOK.end = B[1];
const easeInOutQ = k => k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
const mixc = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), Bc = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, Bc[i], clamp(k)))).join(',')})`; };
function cam2scr(cam, x, y) { return [540 + (x - cam.x) * cam.z, 960 + (y - cam.y) * cam.z]; }
const hill = (c, cam, tt) => drawSledgeHill(c, cam, tt, { floor: FY });
const lounge = (c, cam, tt) => drawLounge(c, cam, tt, { floor: 1150, fireX: 130, sofaX: 760, treeX: 6000, lampX: -330, fire: 1 });
const cold = (o = {}) => Object.assign({ eyes: 'wide', mouth: 'o', browAng: .3, look: [0, .75] }, o);
// her two hands up in front of her (screen space), backs to camera, fingertips pale; sleeves run off the bottom of the frame. dy = drop below the final spot, tip = 0..1 paleness
function bigHands(ctx, t, dy = 0, tip = 1, s = 200, xs = [285, 598], y = 1180) {
  const sh = Math.sin(t * 31) * 2.5, tips = mixc(SKIN, PALE, tip);
  ctx.save(); scr(ctx); palm3(ctx, xs[0] + sh, y + dy, s, SLEEVE, { back: 1, tips, sleeve: 4, rot: -.06 }); palm3(ctx, xs[1] - sh, y + dy, s, SLEEVE, { back: 1, tips, flip: 1, sleeve: 4, rot: .06 }); ctx.restore();
}
const CHEST = { L: { ik: [-.2, -.3] }, R: { ik: [.2, -.3] } };   // her small hands sit behind the big foreground hands
function sis(ctx, tt, o = {}) {
  const me = C(SIS, Object.assign({ x: SX, y: FY, s: SS, t: tt, face: cold() }, o)); me.arms = o.arms || CHEST; drawStick(ctx, me); return me;
}
// frame 1: on the hill, staring at her pale fingertips, wet mittens dropped in the snow.
// Negative lt (the loop run-in): she stands looking at her hands, the camera pushes in, her hands rise into the frame and the tips go pale.
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.6, 700], [-.9, 630], [0, 612], [3, 600]]), kf(lt, [[-2.6, 1000], [0, 931], [3, 935]]), kf(lt, [[-2.6, .9], [-.9, 1.12], [0, 1.2], [3, 1.27]]), 2);
  hill(ctx, cam, lt); sledge3(ctx, 200, FY + 10, 420);
  mitten3(ctx, 880, 1318, 130, -.5 + Math.PI / 2, '#3f7fd0', { wet: 1, t: lt }); mitten3(ctx, 965, 1300, 130, .7 + Math.PI / 2, '#3f7fd0', { wet: 1, t: lt + .4 });
  const face = lt < -1.7 ? Object.assign({}, CALM, { look: [0, .6] }) : lt < -.55 ? { eyes: 'normal', mouth: 'flat', browAng: .25, look: [0, .75] } : cold();
  sis(ctx, lt, { x: SX + (lt > -.55 ? Math.sin(lt * 26) * 2 : 0), face });
  breath3(ctx, SX + .14 * SS, FY - .74 * SS, lt + 60, .8, 1, 1);
  const up = easeOut(clamp((lt + 1.4) / .8)); if (up > 0) bigHands(ctx, lt, (1 - up) * 900, clamp((lt + .9) / .6));
  snowfall(ctx, lt, 34, .7, 9, 1);
}
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { hill(c, camAt(t, 612, 931, 1.2), t); sis(c, t); }, dark, 10);
const cardIn = (ctx, t, dark = .35) => backdrop(ctx, c => lounge(c, camAt(t, 760, 880, 1.05), t), dark, 10);
// on the sofa: Sis (left, facing right) and you (right). o: sisArms, youArms, sisFace
function sofa(ctx, t, o = {}) {
  const sy = 1150 + .22 * 600, sit = { L: [-1.5, 1.5], R: [1.5, -1.5] };
  const s = C(SIS, { x: 700, y: sy, s: 600, t, legs: sit, shadow: false, face: o.sisFace || { eyes: 'normal', mouth: 'flat', browAng: .2, look: [.5, .3] } }); s.arms = o.sisArms || { L: [.3, -.1], R: [.3, -.1] }; drawStick(ctx, s);
  if (o.you !== false) { const y = C(YOU, { x: 960, y: sy, s: 600, t, flip: -1, legs: sit, shadow: false, face: Object.assign({}, CALM, { look: [-.6, .2] }) }); y.arms = o.youArms || { L: [.3, -.1], R: [.3, -.1] }; drawStick(ctx, y); }
}
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people rub them. don't rub them
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const fz = cueIn(0, 'them') + .3, tf = Math.min(t, fz), d = cueIn(1, 'dont');
    card(ctx, t, .4); if (t > fz) desat(ctx, .65 * clamp((t - fz) / .15));
    const o = Math.sin(tf * 17) * 46, p = popIn(lt, 0, .3);
    ctx.save(); scr(ctx); ctx.translate(540, 1500); ctx.scale(p, p); ctx.translate(-540, -1500);
    palm3(ctx, 455, 1130 + o, 250, SLEEVE, { back: 1, tips: PALE, sleeve: 4 }); palm3(ctx, 625, 1130 - o, 250, SLEEVE, { back: 1, tips: PALE, flip: 1, sleeve: 4 });
    if (t < fz) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(540, 1000, 250, sd < 0 ? Math.PI * .85 : -.3, sd < 0 ? Math.PI * 1.15 : .3); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.restore();
    myth3(ctx, 'RUB THEM\nWARM?', t - fz, { y: 470, at: d - fz, size: 104, tx: -80, tw: 560, xx: 300, xr: 150 });
  } },
  // get her inside
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    drawFrontDoor(ctx, camAt(t, 600, 930, 1.0, 2), t, { open: easeOut(clamp(lt / .5)), clean: 1 });
    const k = easeOut(clamp(lt / 1.2)), x = lerp(1000, 640, k);
    const s = C(SIS, { x, y: 1290, s: 540, t, flip: -1, legs: walkLegs(t, 7, .45), face: { eyes: 'normal', mouth: 'flat', browAng: .25, look: [-.5, 0] } }); s.arms = { L: { ik: [.18, -.36] }, R: { ik: [.12, -.4] } }; drawStick(ctx, s);
    const y = C(YOU, { x: x + 190, y: 1300, s: 560, t, flip: -1, legs: walkLegs(t + .2, 7, .45), face: Object.assign({}, WORRY, { look: [-.6, 0] }) }); y.arms = { L: { ik: [.36, -.5] }, R: walkArms(t, 7, .4).R }; drawStick(ctx, y);
    snowfall(ctx, t, 30, .7, 9, 1);
    plate(ctx, 'Get her inside', t - cueIn(2, 'get') + .1, { y: 300, col: '#e3f0ff' });
  } },
  // gloves and rings off
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    cardIn(ctx, t, .3);
    const g = cueIn(2, 'gloves'), r = cueIn(2, 'rings'), off = easeInOutQ(clamp((t - g + .05) / .45));
    ctx.save(); scr(ctx); palm3(ctx, 540, 1120, 400, SLEEVE, { back: 1, tips: PALE, ring: clamp((t - r) / .55) });
    if (off < 1) { ctx.globalAlpha = 1 - clamp((off - .7) / .3); mitten3(ctx, lerp(560, 920, off), lerp(890, 420, off), 620, lerp(0, .9, off), '#3f7fd0', { wet: 1, t }); }
    ctx.restore();
    plate(ctx, 'Gloves off', t - g + .05, { y: 300, col: '#e3f0ff', out: r - .1 - B[3] });
    plate(ctx, 'Rings off', t - r + .05, { y: 300, col: '#e3f0ff' });
  } },
  // hands in her armpits, or in your lap
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    lounge(ctx, camAt(t, 820, 900, 1.15), t);
    const lap = t > cueIn(3, 'or') - .1, k = easeOut(clamp((t - cueIn(3, 'or') + .1) / .4));
    sofa(ctx, t, { sisArms: lap ? { L: { ik: [lerp(.14, .27, k), lerp(-.47, -.33, k)] }, R: { ik: [lerp(-.02, .28, k), lerp(-.47, -.3, k)] } } : { L: { ik: [.14, -.47] }, R: { ik: [-.02, -.47] } },
      youArms: lap ? { L: { ik: [.2, -.33] }, R: { ik: [.22, -.3] } } : null });
    if (!lap) shakeLines(ctx, 700, 1282 - .55 * 600, 200, t, .5);
    plate(ctx, 'Hands in her armpits', t - cueIn(3, 'hands') + .1, { y: 300, col: '#e3f0ff', out: cueIn(3, 'or') - .1 - B[4] });
    plate(ctx, '…or in your lap', t - cueIn(3, 'or') + .05, { y: 300, col: '#e3f0ff' });
  } },
  // then warm them: by the fire, or in warm water?
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    cardIn(ctx, t, .45);
    quizCard(ctx, 980, 'by the fire', 'warm water', 1, lt - .1, cueIn(5, 'warm') - B[5] - .05, [c => text(c, '🔥', 0, -10, 170, INK, null, 0, 'Poppins', 400), c => bowl3(c, 0, -40, 250, null)]);
    plate(ctx, 'Then warm them…', lt - .05, { y: 560, col: '#fff3e0' });
  } },
  // warm water. not hot
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    cardIn(ctx, t, .3);
    ctx.save(); scr(ctx);
    bowl3(ctx, 540, 1220, 720, c => { const tips = mixc(PALE, SKIN, clamp(lt / 1.2)); palm3(c, 440, 1030, 230, SLEEVE, { back: 1, tips, rot: Math.PI, sleeve: 5 }); palm3(c, 640, 1030, 230, SLEEVE, { back: 1, tips, rot: Math.PI, flip: 1, sleeve: 5 }); });
    for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); ctx.globalAlpha = 1 - k; ellipse(ctx, 540 + (i - 1) * 180, 1225, 60 + k * 120, 12 + k * 18); ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke(); } ctx.globalAlpha = 1;
    gauge3(ctx, 905, 640, 115, .5 + Math.sin(t * 2) * .03);
    ctx.restore();
    plate(ctx, 'Warm, not hot', lt - .05, { y: 400, col: '#e3ffe9' });
  } },
  // no fire, no radiator, no hot bath
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    cardIn(ctx, t, .4); wash(ctx, '#ff9a9a', .1); const at = w => cueIn(5, w) - B[7];
    tiles(ctx, [['🔥', 'fire', '#ffe3e3'], [radiatorIcon, 'heater', '#ffe3e3'], ['🛁', 'hot bath', '#ffe3e3']], lt, { y: 930, s: 280, gap: 40, ts: [at('fire') - .3, at('heater') - .35, at('bath') - .4], marks: ['x', 'x', 'x'], markAt: [at('fire') + .15, at('heater') + .3, at('bath') + .15] });
    plate(ctx, 'Don’t use', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // hard, frozen skin, or blisters?
  { start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
    cardIn(ctx, t, .45); const at = w => cueIn(6, w) - B[8];
    tiles(ctx, [[(c, s) => fingerIcon(c, s, 'frozen'), 'hard, frozen skin', '#e3f0ff'], [(c, s) => fingerIcon(c, s, 'blister'), 'blisters', '#fff3e0']], lt, { y: 930, s: 360, gap: 70, ts: [at('hard') - .2, at('blisters') - .25] });
    plate(ctx, 'Any of these?', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // go to A&E, or call 999
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1000, .95, 1.5), t, { floor: 1240, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    const k = easeOut(clamp(lt / 1.1)), cl = cueIn(6, 'call');
    car3(ctx, lerp(-460, 600, k), 1290, 760, t, { col: '#2f7fe0', lights: 1, driver: c => {
      drawStick(c, C(YOU, { x: 140, y: -255 + .765 * 230, s: 230, t, shadow: false, face: Object.assign({}, WORRY, { look: [.6, 0] }), arms: { L: [.9, -.6], R: [.9, -.6] } }));
      drawStick(c, C(SIS, { x: 40, y: -250 + .765 * 220, s: 220, t, shadow: false, arms: { L: [.35, -.15], R: [.35, -.15] }, face: { eyes: 'normal', mouth: 'flat', browAng: .25, look: [.5, .2] } })); } });
    plate(ctx, 'ER', t - cueIn(6, 'go') + .1, { y: 520, col: '#ffe3e3', out: cl - .6 - B[9] });
    wash(ctx, '#10153f', .45 * clamp((t - cl + .6) / .3));
    phone3(ctx, t - cl + .5, t, '911');
  } },
  // a warm drink, but no alcohol
  { start: B[10], end: B[11], tr: 'whip', draw(ctx, lt, t) {
    lounge(ctx, camAt(t, 820, 900, 1.15), t);
    sofa(ctx, t, { sisArms: { L: { ik: [.24, -.42] }, R: { ik: [.25, -.4] } }, sisFace: Object.assign({}, CALM, { look: [.5, .2] }), youArms: { L: [.3, -.1], R: { ik: [.3, -.42] } } });
    mug3(ctx, 700 + .26 * 600, 1282 - .36 * 600, 110, t);
    const b = cueIn(7, 'but'), p = popIn(t - b, 0, .3);
    if (p > 0) { ctx.save(); scr(ctx); ctx.translate(250, 640); ctx.scale(p, p); text(ctx, '🍷', 0, 0, 190, INK, null, 0, 'Poppins', 400); slam(ctx, 'x', 70, -55, 80, t - cueIn(7, 'alcohol') - .1); ctx.restore(); }
    plate(ctx, 'A warm drink', t - cueIn(7, 'warm') + .1, { y: 300, col: '#e3ffe9', out: b - .05 - B[10] });
    plate(ctx, '…but no alcohol', t - b + .05, { y: 300, col: '#ffe3e3' });
  } },
  // loop: back on the hill = frame 1
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[12] - B[11])); } },
];
// sound
const fz = cueIn(0, 'them') + .3;
sfx(B[1], 'whoosh', .3); sfx(B[1] + .1, 'rustle', .3, 1.2); sfx(fz, 'scratch', .4); sfx(cueIn(1, 'dont'), 'x', .5);
sfx(B[2], 'whip', .35); sfx(B[2] + .05, 'steps', .25, 3); sfx(B[2] + .2, 'door', .3);
sfx(B[3], 'whoosh', .3); sfx(cueIn(2, 'gloves'), 'rustle', .35, .5); sfx(cueIn(2, 'rings') + .45, 'pop', .3, 900);
sfx(B[4], 'whip', .35); sfx(cueIn(3, 'or') - .05, 'rustle', .25, .4);
sfx(B[5], 'whoosh', .3); for (let i = 0; i < 3; i++) sfx(B[5] + .6 + i * (cueIn(5, 'warm') - B[5] - .7) / 3, 'tick', .4); sfx(cueIn(5, 'warm') - .05, 'ok', .4);
sfx(B[6], 'whoosh', .3); sfx(B[6] + .05, 'water', .3, .9);
sfx(B[7], 'whip', .35); for (const w of ['fire', 'heater', 'bath']) { sfx(cueIn(5, w) - .35, 'pop', .3, 560); sfx(cueIn(5, w) + (w === 'heater' ? .3 : .15), 'x', .4); }
sfx(B[8], 'whoosh', .3); sfx(cueIn(6, 'hard') - .2, 'pop', .35, 520); sfx(cueIn(6, 'blisters') - .25, 'pop', .35, 620);
sfx(B[9], 'whip', .35); sfx(B[9] + .05, 'car', .35, 1.2); sfxDial(cueIn(6, 'call') - .5, '911');
sfx(B[10], 'whoosh', .3); sfx(cueIn(7, 'but') - .02, 'pop', .35, 600); sfx(cueIn(7, 'alcohol') + .1, 'x', .45);
sfx(B[11], 'whoosh', .3); sfx(TEND - 2.25 + .45, 'snow', .4); sfx(TEND - 2.1 + .45, 'snow', .35);
window.MUSIC = [[0, 'drone'], [fz, 'none'], [B[2], 'warm'], [B[11], 'drone']];
window.AMB = [['wind', 0, B[2] + .3, .35], ['room', B[2] + .3, B[11], .25], ['wind', B[11], TEND, .35]];
