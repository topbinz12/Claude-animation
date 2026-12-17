// S3E10 Sickness bug and dehydration. Grandma's bedroom at night: sick all day, dizzy at the bathroom door with an empty glass. A/B = big gulps vs small sips.
// Script follows NHS "Dehydration". Her face is pale green and fades as she sips. Loop: last shot = Grandma shuffling from the bed to the bathroom door = frame 1.
window.SOURCE = 'Mayo Clinic · NHS';
window.HOOK = { l1: 'Grandma’s been throwing up.', l2: 'Is water enough?', col: '#e8352e', word: 'DRY?', emoji: '💧', wx: 850, wy: 640, wr: 160, wrot: .1 };
const FY = 1300, TEND = window.TOTAL, TEAL = '#2fb3a1', GX = 520, GS = 640, BEDY = FY - 300, SITX = 1010;
const B = [0, cueIn(0, 'dry') - .1, LINE(1) - .12, LINE(2) - .12, LINE(3) - .12, LINE(4) - .12, cueIn(4, 'a') - .1, LINE(5) - .12, cueIn(5, 'call') - .1, LINE(6) - .12,
  cueIn(6, 'thats') - .1, LINE(7) - .12, TEND];
HOOK.end = B[1];
const wpt = (o, px, py) => { const a = o.lean || 0, f = o.flip || 1; return [o.x + o.s * f * (px * Math.cos(a) - py * Math.sin(a)), o.y + o.s * (px * Math.sin(a) + py * Math.cos(a))]; };
const room = (c, cam, tt, o = {}) => drawBedroom(c, cam, tt, Object.assign({ floor: FY, lampX: 830, bedX: 1300 }, o));
const GRAN = C(GRANDMA, { vest: '#e9dcff' });   // dressing gown
const PHARM = { cols: ['#3fae4f', '#3fae4f'], hat: 'tuft', hatCol: '#1f1a18', belt: false };
const SICK = { eyes: 'half', mouth: 'frown', browAng: .35 };
// pale green over her face (a = how sick she looks)
function sickTint(ctx, me, a) {
  if (a <= 0) return; const [x, y] = wpt(me, 0, -.765), r = .19 * me.s;
  ctx.save(); circle(ctx, x, y, r); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(165,225,140,${.8 * clamp(a)})`; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
}
// Grandma standing, facing the door (left). o: x, walk 0..1, door (right hand on the door frame 0..1), glass (empty glass in her left hand), wob (unsteady), sick
function gran(ctx, tt, o = {}) {
  const s = o.s || GS, w = o.walk || 0, wob = o.wob || 0, door = o.door || 0;
  const me = C(GRAN, { x: (o.x || GX) + Math.sin(tt * 2.2) * 6 * wob, y: o.y || FY, s, t: tt, flip: -1, lean: (o.lean || 0) + .06 * door + Math.sin(tt * 1.7) * .03 * wob,
    legs: w > 0 ? walkLegs(tt, 5, .3 * w) : POSE.idle.legs, face: o.face || SICK });
  me.arms = { R: door > 0 ? { ik: [lerp(.3, .27, door), lerp(-.12, -.6, door)] } : (w > 0 ? [.3 + Math.sin(tt * 5) * .2 * w, -.3] : [.3, -.1]), L: o.glass ? { ik: [-.2, -.38] } : [.3, -.1] };
  drawStick(ctx, me); sickTint(ctx, me, o.sick == null ? 1 : o.sick);
  if (o.glass) { const [hx, hy] = wpt(me, -.2, -.38); milkCup(ctx, hx, hy + .08 * s, .13 * s, 0); }
  if (wob > 0) shakeLines(ctx, ...wpt(me, 0, -.45), .42 * s, tt, wob);
  return me;
}
// Grandma sitting on the edge of the bed. o: sip (0..1 cup to her mouth), cup, face, sick, up (0..1 standing up)
function granSit(ctx, tt, o = {}) {
  const s = GS, up = easeInOutQ(clamp(o.up || 0)), x = SITX;
  const me = C(GRAN, { x, y: lerp(BEDY + .3 * s, FY, up), s, t: tt, flip: -1, lean: Math.sin(up * Math.PI) * .12 + (o.wob || 0) * Math.sin(tt * 1.7) * .04,
    legs: { L: [lerp(.32, .1, up), lerp(-.12, -.04, up)], R: [lerp(.32, .1, up), lerp(-.12, -.04, up)] }, face: o.face || SICK });
  const sp = clamp(o.sip || 0), hand = [lerp(-.2, -.06, sp), lerp(-.36, -.66, sp)];
  me.arms = { L: o.cup ? { ik: hand } : [.3, -.1], R: up > .2 ? [.5 + up * .5, -.3] : { ik: [.2, -.33] } };
  drawStick(ctx, me); sickTint(ctx, me, o.sick == null ? 1 : o.sick);
  if (o.cup) { const [hx, hy] = wpt(me, ...hand); ctx.save(); ctx.translate(hx, hy); ctx.rotate(sp * .9); milkCup(ctx, 0, .05 * s, .1 * s, .45, '#bfe2ff'); ctx.restore(); }
  if (o.wob > 0) { shakeLines(ctx, ...wpt(me, 0, -.45), .42 * s, tt, o.wob); dizzy3(ctx, ...wpt(me, 0, -.98), .16 * s, tt, o.wob); }
  return me;
}
const easeInOutQ = k => k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.9, 860], [-.7, 560], [0, 530], [3, 525]]), kf(lt, [[-2.9, 1000], [0, 1010], [3, 1015]]), kf(lt, [[-2.9, 1.2], [-.6, 1.32], [0, 1.35], [3, 1.42]]), 2);
  room(ctx, cam, lt);
  bucket3(ctx, 760, FY - 50, 130);
  const walk = lt < -.7 ? 1 : 0, x = lt < -.7 ? lerp(SITX - 30, GX, easeOut(clamp((lt + 2.9) / 2.2))) : GX;
  gran(ctx, lt, { x, walk, glass: 1, door: clamp((lt + .7) / .4), wob: walk ? .4 : .8 });
  tint(ctx, '#d8f5c8', .18);
}
// blurred bedroom behind overlay shots
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { room(c, camAt(t, 600, 1000, 1.25), t); gran(c, t, { glass: 1, door: 1 }); }, dark, 10);
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // dry mouth. dizzy. hardly peeing
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); const at = w => cueIn(0, w) - B[1];
    tiles(ctx, [['👄', 'dry mouth', '#fff3d6'], ['💫', 'dizzy', '#fff3d6'], ['🚽', 'hardly peeing', '#fff3d6']], lt, { y: 880, s: 280, gap: 40, ts: [at('dry') - .15, at('dizzy') - .15, at('hardly') - .15] });
    plate(ctx, 'Watch for:', lt - .05, { y: 560, col: '#fff3d6' });
  } },
  // she's getting dehydrated
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    room(ctx, camAt(t, 640, 880, 1.85 + lt * .04, 1.5), t);
    gran(ctx, t, { glass: 1, door: 1, wob: .6 });
    const d = cueIn(1, 'dehydrated'); ctx.save(); scr(ctx); dropMeter(ctx, 820, 800, 300, lerp(.62, .14, easeInOutQ(clamp((t - B[2] - .2) / (d - B[2] + .2)))), lt); ctx.restore();
    plate(ctx, 'Dehydrated', t - d + .05, { y: 300, col: '#ffe3e3' });
  } },
  // so what helps? big gulps of water, or small sips?
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); plate(ctx, 'So what helps?', lt - .05, { y: 520, col: '#e3f0ff' });
    quizCard(ctx, 1000, 'big gulps', 'small sips', 1, lt - (cueIn(2, 'big') - .2 - B[3]), cueIn(2, 'sips') + .55 - (cueIn(2, 'big') - .2),
      [c => milkCup(c, 0, 90, 200, .88, '#bfe2ff'), c => { milkCup(c, -30, 80, 120, .45, '#bfe2ff'); c.save(); c.translate(70, -20); c.beginPath(); c.moveTo(0, -40); c.bezierCurveTo(10, -26, 24, -12, 24, 4); c.arc(0, 4, 24, 0, Math.PI); c.bezierCurveTo(-24, -12, -10, -26, 0, -40); c.fillStyle = '#5fb6ff'; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.restore(); }]);
  } },
  // small sips first, then a bit more
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    room(ctx, camAt(t, 930, 930, 1.55 + lt * .03, 1.5), t);
    const sipAt = [cueIn(3, 'sips') - .25, cueIn(3, 'more') - .2], sip = Math.max(...sipAt.map(a => Math.sin(clamp((t - a) / .7) * Math.PI)));
    granSit(ctx, t, { cup: 1, sip, sick: lerp(.9, .45, clamp(lt / 2.6)), face: sip > .5 ? { eyes: 'closed', mouth: 'flat', browAng: .15 } : { eyes: 'normal', mouth: 'flat', browAng: .25 } });
    [cueIn(3, 'small'), cueIn(3, 'sips'), cueIn(3, 'more')].forEach((a, i) => { const p = popIn(t - a + .05, 0, .3); if (p <= 0) return; ctx.save(); scr(ctx); ctx.translate(830 + i * 100, 820 - i * 70); ctx.scale(p * (i === 2 ? 1.35 : 1), p * (i === 2 ? 1.35 : 1));
      ctx.beginPath(); ctx.moveTo(0, -46); ctx.bezierCurveTo(12, -30, 28, -14, 28, 4); ctx.arc(0, 4, 28, 0, Math.PI); ctx.bezierCurveTo(-28, -14, -12, -30, 0, -46); ctx.fillStyle = '#5fb6ff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); });
    plate(ctx, 'Small sips first', t - cueIn(3, 'small') + .05, { y: 300, col: '#e3f0ff', out: cueIn(3, 'then') - .1 - B[4] });
    plate(ctx, '…then a bit more', t - cueIn(3, 'then') + .05, { y: 300, col: '#e3ffe9' });
  } },
  // no tea, coffee or alcohol
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); const at = w => cueIn(4, w) - B[5];
    tiles(ctx, [['🍵', 'tea', '#ffe3e3'], ['☕', 'coffee', '#ffe3e3'], ['🍷', 'alcohol', '#ffe3e3']], lt,
      { y: 900, s: 280, gap: 40, ts: [at('tea') - .2, at('coffee') - .2, at('alcohol') - .2], marks: ['x', 'x', 'x'], markAt: [at('tea') + .15, at('coffee') + .15, at('alcohol') + .2] });
    plate(ctx, 'Not these', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // a pharmacist can recommend rehydration powders
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 540, 900, 1.1, 1.5), t, { floor: 1240, l1: 'PHARMACY', l2: 'ASK FOR ADVICE', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#3fae4f', 6); rrect(c, x - 14, y - 40, 28, 80, 6); c.fillStyle = '#fff'; c.fill(); rrect(c, x - 40, y - 14, 80, 28, 6); c.fill(); } });
    const pharm = C(PHARM, { x: 830, y: 1240, s: 560, t, flip: -1, legs: POSE.idle.legs, face: { eyes: 'happy', mouth: 'smile' } });   // pharmacist in the doorway, points at the sachet
    pharm.arms = { R: { ik: [lerp(.2, .45, clamp((t - cueIn(4, 'rehydration') + .2) / .3)), lerp(-.25, -.55, clamp((t - cueIn(4, 'rehydration') + .2) / .3))] }, L: [.3, -.1] }; drawStick(ctx, pharm);
    plate(ctx, 'Ask a pharmacist', t - cueIn(4, 'pharmacist') + .1, { y: 520, col: '#e3ffe9' });
    const r = cueIn(4, 'rehydration'), p = popIn(t - r + .1, 0, .35);
    if (p > 0) { ctx.save(); scr(ctx); ctx.translate(560, 1010); ctx.scale(p, p); ctx.globalAlpha = clamp(p); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 20; sachet3(ctx, -90, 0, 230, -.12); ctx.shadowColor = 'transparent'; milkCup(ctx, 140, 150, 200, .8, '#bfe2ff'); ctx.restore(); }
    ctx.save(); scr(ctx); label(ctx, 'rehydration drink', 540, 1230, 52, '#2f7fe0', clamp((t - r - .2) / .2)); ctx.restore();
  } },
  // very tired, or still dizzy when she stands?
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    room(ctx, camAt(t, 960, 940, 1.5, 1.5), t);
    const st = cueIn(5, 'stands') - .35, up = clamp((t - st) / .6), tired = t < cueIn(5, 'or') - .1;
    granSit(ctx, t, { up, wob: up > .6 ? clamp((up - .6) / .3) : 0, sick: .55, face: tired ? { eyes: 'half', mouth: 'flat', browAng: .1 } : up > .5 ? { eyes: 'spiral', mouth: 'o', browAng: .3 } : SICK });
    if (tired) { ctx.save(); scr(ctx); ctx.globalAlpha = clamp((t - B[7] - .3) / .3); for (let i = 0; i < 3; i++) { const k = ((t * .5 + i / 3) % 1); text(ctx, 'z', 660 - k * 60 + i * 10, 560 - k * 160, 50 + i * 12, '#ffffff', INK, 8); } ctx.restore(); }
    plate(ctx, 'Very tired?', lt - .05, { y: 300, col: '#fff3d6', out: cueIn(5, 'or') - .1 - B[7] });
    plate(ctx, 'Still dizzy when she stands?', t - cueIn(5, 'or') + .05, { y: 300, col: '#fff3d6' });
  } },
  // call 111
  { start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) { card(ctx, t, .4); tint(ctx, '#9ac4ff', .25); phone3(ctx, t - cueIn(5, 'call') + .5, t, 'Your doctor'); } },
  // confused, hard to wake, or cold, blotchy skin?
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); wash(ctx, '#ff9a9a', .15); const at = w => cueIn(6, w) - B[9];
    tiles(ctx, [['😵', 'confused', '#ffe3e3'], ['😴', 'hard to wake', '#ffe3e3'], ['🥶', 'cold, blotchy skin', '#ffe3e3']], lt, { y: 880, s: 280, gap: 40, ts: [at('confused') - .15, at('hard') - .15, at('cold') - .15] });
    plate(ctx, 'Any of these?', lt - .05, { y: 560, col: '#ffe3e3' });
  } },
  // that's 999
  { start: B[10], end: B[11], tr: 'whip', draw(ctx, lt, t) { card(ctx, t, .4); wash(ctx, '#ff9a9a', .12); phone3(ctx, t - cueIn(6, 'thats') + .3, t, '911'); } },
  // loop: Grandma shuffles from the bed to the bathroom door = frame 1
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[12] - B[11])); } },
];
// sound
sfx(B[1], 'whoosh', .3); ['dry', 'dizzy', 'hardly'].forEach((w, i) => sfx(cueIn(0, w) - .15, 'pop', .35, 520 + i * 70));
sfx(B[2], 'whip', .35); sfx(B[2] + .3, 'down', .3);
sfx(B[3], 'whoosh', .3); sfx(cueIn(2, 'big') - .2, 'pop', .35, 520); sfx(cueIn(2, 'sips') + .55, 'ok', .45);
sfx(B[4], 'whip', .35); sfx(cueIn(3, 'sips') + .05, 'gulp', .35); sfx(cueIn(3, 'more') + .1, 'gulp', .35); sfx(cueIn(3, 'more') - .05, 'pop', .3, 700);
sfx(B[5], 'whoosh', .3); ['tea', 'coffee', 'alcohol'].forEach((w, i) => { sfx(cueIn(4, w) - .2, 'pop', .3, 520 + i * 60); sfx(cueIn(4, w) + .15 + (i === 2 ? .05 : 0), 'x', .3); });
sfx(B[6], 'whip', .35); sfx(cueIn(4, 'rehydration') - .1, 'pop', .4, 600);
sfx(B[7], 'whoosh', .3); sfx(cueIn(5, 'stands') - .3, 'whoosh', .25);
sfx(B[8], 'whip', .4); sfxDial(cueIn(5, 'call') - .5, 'Your doctor');
sfx(B[9], 'whoosh', .3); ['confused', 'hard', 'cold'].forEach((w, i) => sfx(cueIn(6, w) - .15, 'pop', .35, 480 + i * 70));
sfx(B[10], 'whip', .4); sfxDial(cueIn(6, 'thats') - .3, '911');
sfx(B[11], 'whoosh', .3); sfx(B[11] + .3, 'steps', .2, 6);
window.MUSIC = [[0, 'piano'], [B[3], 'pluck'], [B[7], 'pulse'], [B[11], 'piano']];
window.AMB = [['clock', 0, B[6], .3], ['traffic', B[6], B[7], .2], ['clock', B[7], TEND, .3]];
