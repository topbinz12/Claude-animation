// S3E9 Dislocated shoulder. Christmas ice rink at dusk: Mom falls, her left shoulder pops out (drawn squared and dropped, no bone). A friend wants to pop it back. Myth = movie clapperboard "POP IT BACK!".
// Script follows NHS "Dislocated shoulder". Loop: last shot = Mom skating in and falling, landing on frame 1.
window.SOURCE = 'Mayo Clinic · NHS';
window.HOOK = { l1: 'Mom’s shoulder popped out.', l2: 'Pop it back in?', col: '#e8352e', word: 'POP\nIT?!', emoji: '⛸️', wx: 880, wy: 610, wr: 160, wrot: .1 };
const FY = 1000, TEND = window.TOTAL, TEAL = '#2fb3a1', MOMX = 560, G = 1390, MS = 620;
const B = [0, cueIn(0, 'most') - .1, cueIn(1, 'never') - .1, LINE(2) - .12, LINE(3) - .12, LINE(4) - .12, LINE(5) - .12, cueIn(5, 'thats') - .1, cueIn(6, 'cant') - .1,
  LINE(7) - .12, LINE(8) - .12, TEND];
HOOK.end = B[1];
const DONT = cueIn(1, 'dont');
const FRIEND = { cols: ['#5f6b7a', '#5f6b7a'], hat: 'cap', hatCol: '#e8352e', belt: false };
const SIT = { L: [-1.8, .9], R: [1.8, -.9] };
const toS = (ctx, x, y) => { const p = ctx.getTransform().transformPoint(new DOMPoint(x, y)), b = ctx._base || 1; return [p.x / b, p.y / b]; };
const wpt = (o, px, py) => { const a = o.lean || 0, f = o.flip || 1; return [o.x + o.s * f * (px * Math.cos(a) - py * Math.sin(a)), o.y + o.s * (px * Math.sin(a) + py * Math.cos(a))]; };
const inStick = (ctx, o, fn) => { ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.s * (o.flip || 1), o.s); ctx.rotate(o.lean || 0); fn(ctx); ctx.restore(); };
const rink = (c, cam, tt, o = {}) => drawRink(c, cam, tt, Object.assign({ floor: FY }, o));
// Mom's injured left arm: hang = limp, hand on the ice (frame 1) | held = forearm across her tummy, right hand under it | sling
// hang: limp, hand on the ice (g = 0) .. pulled out sideways by the friend (g = 1) | held: forearm up across her chest, right hand under it | sling
const lArm = g => [lerp(.15, .95, g), lerp(.9, .1, g)];
const ARMS = { held: { L: [.326, -2.68], R: { ik: [-.12, -.365] } }, sling: { L: [.326, -2.68], R: [.3, -.1] } };
const ELBOW = [-.18, -.342], UPPER = [[-.135, -.475], ELBOW];   // shoulder -> elbow of the held arm (stick units)
// Mom's left wrist in world space (hang pose, pulled g)
const wristAt = g => { const a = lArm(g), p = limbPts(-.135, -.475, -1, a[0], a[1], .14, .13)[2]; return [MOMX + p[0] * MS, G + .27 * MS + p[1] * MS]; };
// soft red glow + ouch ticks on the dropped shoulder
function pain(ctx, me, a, tt) {
  if (a <= 0) return; const [x, y] = wpt(me, -.15, -.55), s = me.s; ctx.save(); ctx.globalAlpha = clamp(a);
  const g = ctx.createRadialGradient(x, y, 0, x, y, .12 * s); g.addColorStop(0, `rgba(255,90,60,${.42 + .06 * Math.sin(tt * 2.5)})`); g.addColorStop(1, 'rgba(255,90,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - .13 * s, y - .13 * s, .26 * s, .26 * s);
  for (let i = 0; i < 3; i++) { const an = -2.75 + i * .5; line(ctx, x + Math.cos(an) * .085 * s, y + Math.sin(an) * .085 * s, x + Math.cos(an) * .135 * s, y + Math.sin(an) * .135 * s, .014 * s, '#ff8a3d'); }
  ctx.restore();
}
// triangle sling cradling the held forearm, straps up round her neck. k = 0..1 slides it up into place
function sling(ctx, me, k = 1) {
  if (k <= 0) return; inStick(ctx, me, c => { c.save(); c.globalAlpha = clamp(k * 3); c.translate(0, (1 - easeOut(k)) * .22); c.lineJoin = 'round'; c.lineCap = 'round';
    for (const [x0, y0, x1] of [[-.125, -.455, .045], [-.24, -.335, -.055]]) { line(c, x0, y0, x1, -.6, .062, INK); line(c, x0, y0, x1, -.6, .04, '#a9d8ff'); }
    c.translate(...ELBOW); c.rotate(-Math.PI / 4);
    path(c, [[-.05, -.045], [.122, -.045], [.13, .03], [.065, .105], [-.035, .1], [-.075, .03]]); fillStroke(c, '#a9d8ff', .014);
    line(c, -.03, .035, .1, .035, .01, 'rgba(20,60,120,.25)'); line(c, -.01, .07, .07, .07, .01, 'rgba(20,60,120,.25)'); c.restore(); });
}
// Mom sitting on the ice. o: pose, face, pain, sl (sling 0..1), x, s
function mom(ctx, tt, o = {}) {
  const s = o.s || MS, x = o.x || MOMX, pose = o.pose || 'hang';
  ellipse(ctx, x + .1 * s, G + 4, .3 * s, .035 * s); ctx.fillStyle = 'rgba(40,60,110,.2)'; ctx.fill();
  const me = C(MOM, { x, y: G + .27 * s, s, t: tt, shadow: false, sqSh: 'L', legs: SIT, arms: ARMS[pose] || { L: lArm(o.g || 0), R: { ik: [-.12, -.4] } }, face: o.face || Object.assign({ look: [-.5, .4] }, SCARED), bob: Math.sin(tt * 1.6) * .003 });
  drawStick(ctx, me); skates3(ctx, me, -1.2);
  if (pose === 'sling') sling(ctx, me, o.sl == null ? 1 : o.sl);
  pain(ctx, me, o.pain == null ? 1 : o.pain, tt);
  return me;
}
// Mom skating in (k = 0), slipping (k -> 1 = sitting). For the loop.
function momSkate(ctx, tt, x, k) {
  const s = MS, f = easeIn(clamp(k)), me = C(MOM, { x, y: lerp(G + 18, G + .27 * s, f), s, t: tt, shadow: k < .5, lean: Math.sin(f * Math.PI) * -.45,
    legs: k <= 0 ? walkLegs(tt, 5, .38) : { L: [lerp(.1, SIT.L[0], f), lerp(-.04, SIT.L[1], f)], R: [lerp(.1, SIT.R[0], f), lerp(-.04, SIT.R[1], f)] },
    arms: k <= 0 ? { L: [1.25 + Math.sin(tt * 2) * .1, -.4], R: [1.25 - Math.sin(tt * 2) * .1, -.4] } : POSE.handsUp.arms,
    face: k <= 0 ? { eyes: 'happy', mouth: 'grin', browAng: 0 } : SCARED });
  drawStick(ctx, me); skates3(ctx, me, -1.2 * f); return me;
}
// the friend: skating (kneel 0) or down on one knee reaching for Mom's wrist (kneel 1). reach 0..1 moves the hands to wrist [x, y]; pull = tug back; back = hands up, leaning away
function friend(ctx, tt, o = {}) {
  const kn = clamp(o.kneel == null ? 1 : o.kneel), s = 560, x = o.x || 185, k = easeOut(kn);
  const me = C(FRIEND, { x, y: lerp(G + 20, G + 20 + .12 * s, k), s, t: tt, shadow: kn < .5, armLen: 1.25, lean: lerp(.05, .3, k) - (o.pull || 0) * .18 - (o.back || 0) * .34,
    legs: kn < .5 ? walkLegs(tt, 5, .38) : { L: [.9, -1.8], R: [-.2, -1.5] }, face: o.face || { eyes: 'normal', mouth: 'grin', browAng: -.15, look: [.6, .4] } });
  if (o.back > .2) me.arms = { L: [2.5, .3], R: [2.5, .3] };
  else if (kn < .5) me.arms = { L: [1.2, -.4], R: [1.2, -.4] };
  else { const [wx, wy] = o.wrist || wristAt(0), r = clamp(o.reach == null ? 1 : o.reach);
    me.arms = { L: { ik: loc(me, lerp(x + 60, wx - 20, r), lerp(G - 260, wy + 6, r)) }, R: { ik: loc(me, lerp(x + 150, wx + 20, r), lerp(G - 200, wy - 8, r)) } }; }
  drawStick(ctx, me); skates3(ctx, me, kn < .5 ? 0 : -.3, '#3a3f4a'); return me;
}
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.5, 330], [-1.1, 545], [0, 556], [3.2, 560]]), kf(lt, [[-2.5, 1150], [0, 1180], [3.2, 1182]]), kf(lt, [[-2.5, 1.3], [-1, 1.42], [0, 1.45], [3.2, 1.52]]), 2);
  rink(ctx, cam, lt);
  const fall = clamp((lt + 1.2) / .25), fx = lt < -1.2 ? lerp(150, MOMX, clamp((lt + 2.6) / 1.4)) : MOMX;
  // the friend skates in behind her, stops and kneels, reaching for her wrist
  const kn = clamp((lt + .8) / .45), frx = lt < -1.2 ? fx - 360 : lerp(MOMX - 360, 185, easeOut(clamp((lt + 1.2) / .8)));
  friend(ctx, lt, { kneel: kn, x: frx, reach: clamp((lt + .3) / 3.3) * .82, face: lt < -1 ? { eyes: 'happy', mouth: 'grin', browAng: 0 } : undefined });
  if (fall < 1) momSkate(ctx, lt, fx, lt < -1.2 ? 0 : fall);
  else mom(ctx, lt, { pain: clamp((lt + .95) / .2) });
  if (lt > -1 && lt < -.5) pop3(ctx, 'POP!', ...toS(ctx, MOMX - 230, G - 470), 92, lt + .95, { col: '#ffd23a', rot: -.12 });
}
// blurred rink behind overlay shots
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { rink(c, camAt(t, 545, 1190, 1.5), t); mom(c, t, { pose: 'held', face: WORRY }); }, dark, 10);
// close-up on Mom's shoulder: cam on her upper body
const closeCam = (t, z = 1.75, dx = 0) => camAt(t, MOMX + 60 + dx, G - 200, z, 1.5);
// shot 2: the friend grabs her wrist and tugs (g = how far the arm is pulled out)
function grabShot(ctx, t, lt) {
  const cam = camAt(t, kf(lt, [[0, 540], [3, 530]]), 1185, kf(lt, [[0, 1.4], [3, 1.44]]), 2); rink(ctx, cam, t);
  const g = easeOut(clamp((t - cueIn(0, 'people')) / .5)) * .7 + (t > cueIn(0, 'pop') ? .3 * Math.sin(clamp((t - cueIn(0, 'pop')) / .6) * Math.PI) : 0);
  friend(ctx, t, { reach: clamp(.82 + lt / .4), wrist: wristAt(g), pull: g });
  const me = mom(ctx, t, { g, face: g > .3 ? Object.assign({ look: [-.6, .3] }, HURT) : undefined });
  if (g > .3) { const [x, y] = toS(ctx, ...wpt(me, -.15, -.55)); scr(ctx); shakeLines(ctx, x, y, 80, t, clamp((g - .3) / .3)); }
}
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people want to pop it back -> movie clapperboard, X on "Don't"
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const cl = cueIn(0, 'want') - .15;
    if (t < cl) grabShot(ctx, t, lt); else backdrop(ctx, c => grabShot(c, t, lt), .4, 12);
    plate(ctx, 'Most people…', lt - .05, { y: 300, col: '#fff3d6', out: cl - B[1] });
    clapper3(ctx, 540, 860, 760, t - cl, 'IN THE MOVIES:', 'POP IT BACK!');
    if (t > DONT) { scr(ctx); slam(ctx, 'x', 540, 860, 250, t - DONT); }
  } },
  // never try to put it back yourself
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 500, 1180, 1.36 + lt * .025, 2); rink(ctx, cam, t);
    const k = easeOut(clamp(lt / .35));
    friend(ctx, t, { x: lerp(185, 140, k), back: k, face: { eyes: 'wide', mouth: 'o', browAng: .3, look: [.5, .2] } });
    mom(ctx, t, { face: Object.assign({ look: [-.5, .4] }, WORRY) });
    const [nx, ny] = toS(ctx, 320, G - 470); scr(ctx);
    const p = popIn(t - cueIn(1, 'never') + .05, 0, .3);
    if (p > 0) { ctx.save(); ctx.translate(nx, ny); ctx.scale(p, p); ctx.globalAlpha = clamp(p); circle(ctx, 0, 0, 120); fillStroke(ctx, '#ffffff', 10); text(ctx, '✋', 0, 6, 110, INK, null, 0, 'Poppins', 400);
      ctx.beginPath(); ctx.arc(0, 0, 98, 0, TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#e8352e'; ctx.stroke(); line(ctx, -69, -69, 69, 69, 26, '#e8352e'); ctx.restore(); }
    plate(ctx, 'Never put it back yourself', t - cueIn(1, 'never') + .05, { y: 300, col: '#ffe3e3' });
  } },
  // keep it still. don't move her upper arm
  { start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
    const cam = closeCam(t, 1.72 + lt * .03, -20); rink(ctx, cam, t);
    const me = mom(ctx, t, { pose: 'held', face: Object.assign({ look: [-.5, .3] }, WORRY), pain: .7 });
    const up = t - cueIn(2, 'dont') + .05, ka = clamp(up / .25);
    if (ka > 0) inStick(ctx, me, c => { c.save(); c.lineCap = 'round'; c.globalAlpha = ka; line(c, ...UPPER[0], ...UPPER[1], .085, 'rgba(95,211,255,.75)'); line(c, ...UPPER[0], ...UPPER[1], .028, INK);
      for (let i = 0; i < 4; i++) { const k = (i + .5) / 4, px = lerp(UPPER[0][0], UPPER[1][0], k), py = lerp(UPPER[0][1], UPPER[1][1], k); line(c, px - .07, py, px - .1, py - .01 + Math.sin(t * 3 + i) * .004, .012, '#5fd3ff'); } c.restore(); });
    const [lx, ly] = toS(ctx, ...wpt(me, -.33, -.44)); scr(ctx);
    if (ka > 0) pop3(ctx, '🔒', lx, ly, 96, up, { col: '#ffffff' });
    plate(ctx, 'Keep it still', t - cueIn(2, 'keep') + .05, { y: 300, col: '#e3f0ff', out: cueIn(2, 'dont') - .1 - B[3] });
    plate(ctx, 'Don’t move her upper arm', up, { y: 300, col: '#e3f0ff' });
  } },
  // support it in a sling, or a towel
  { start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
    const cam = closeCam(t, 1.68, 10); rink(ctx, cam, t);
    const k = clamp((t - cueIn(3, 'support')) / (cueIn(3, 'sling') + .25 - cueIn(3, 'support')));
    const me = mom(ctx, t, { pose: k > 0 ? 'sling' : 'held', sl: k, face: Object.assign({ look: [-.4, .4] }, WORRY), pain: .6 });
    const [hx, hy] = toS(ctx, ...wpt(me, -.06, -.42 + (1 - easeOut(k)) * .22)); scr(ctx);
    const ha = k > 0 && k < 1 ? 1 : clamp(1 - (t - cueIn(3, 'sling') - .25) / .3);
    if (ha > 0 && k > 0) { ctx.save(); ctx.globalAlpha = ha; povArm(ctx, 1150, 1900, hx + 40, hy + 30, 46, TEAL, -60, .62); ctx.restore(); }
    plate(ctx, 'Support it in a sling', t - cueIn(3, 'support') + .05, { y: 300, col: '#e3ffe9' });
    tiles(ctx, [[(c, s) => foldedCloth(c, 0, 0, s * .66, s * .44, -.15, '#ffffff'), 'or a towel', '#e3ffe9']], lt, { x: 850, y: 700, s: 260, ts: [cueIn(3, 'towel') - B[4] - .15] });
    slam(ctx, 'check', 950, 600, 52, t - cueIn(3, 'towel') - .2);
  } },
  // ice pack on the shoulder, up to 20 minutes
  { start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
    const cam = closeCam(t, 1.75 - lt * .02, -30); rink(ctx, cam, t);
    const me = mom(ctx, t, { pose: 'sling', face: { eyes: 'normal', mouth: 'flat', browAng: .2, look: [-.4, .2] }, pain: .45 });
    const k = easeOut(clamp((t - cueIn(4, 'ice') + .1) / (cueIn(4, 'shoulder') - cueIn(4, 'ice') + .1)));
    const [sx, sy] = toS(ctx, ...wpt(me, -.16, -.56)); scr(ctx);
    const px = lerp(sx - 330, sx, k), py = lerp(sy - 420, sy, k);
    icePack(ctx, px, py, 150, -.5, 1); povArm(ctx, -200, 1500, px - 30, py + 40, 46, TEAL, 60, .6);
    plate(ctx, 'Wrapped ice pack', t - cueIn(4, 'ice') + .05, { y: 300, col: '#e3f0ff' });
    clock3(ctx, 860, 680, 125, t - cueIn(4, 'up') + .1, 'up to 20 min', { dur: 1.2, frac: 1 / 3, size: 46 });
  } },
  // can't move her arm, or it looks out of place?
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t); const at = w => cueIn(5, w) - B[6];
    const armIcon = (c, s) => { c.save(); c.lineCap = 'round'; line(c, -s * .28, -s * .2, s * .05, s * .12, s * .09, INK); line(c, s * .05, s * .12, s * .3, -s * .06, s * .09, INK); circle(c, s * .3, -s * .06, s * .07); c.fillStyle = INK; c.fill();
      for (const sd of [-1, 1]) { c.beginPath(); c.arc(s * .02, -s * .02, s * .36, sd > 0 ? -.4 : Math.PI - .4, sd > 0 ? .3 : Math.PI + .3); c.lineWidth = s * .035; c.strokeStyle = '#2f7fe0'; c.stroke(); } c.restore(); };
    const momIcon = (c, s) => { c.save(); rrect(c, -s / 2, -s / 2, s, s, s * .22); c.clip(); drawStick(c, C(MOM, { x: s * .05, y: s * 1.1, s: s * 1.45, t, shadow: false, sqSh: 'L', arms: { L: [.12, .05], R: [.3, -.1] }, face: Object.assign({ look: [-.5, .4] }, WORRY) }));
      const [px, py] = [s * .05 - .15 * s * 1.45, s * 1.1 - .55 * s * 1.45]; for (let i = 0; i < 3; i++) { const an = -2.75 + i * .5; line(c, px + Math.cos(an) * s * .12, py + Math.sin(an) * s * .12, px + Math.cos(an) * s * .19, py + Math.sin(an) * s * .19, s * .025, '#ff8a3d'); } c.restore(); };
    tiles(ctx, [[armIcon, 'can’t move her arm', '#ffe3e3'], [momIcon, 'looks out of place', '#ffe3e3']], lt,
      { y: 860, s: 330, gap: 60, ts: [at('cant') - .15, at('looks') - .15], marks: ['x', null], markAt: [at('move') + .1, 0] });
    plate(ctx, 'Any of these?', lt - .05, { y: 520, col: '#ffe3e3' });
  } },
  // that's A&E. someone else drives
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1000, .95, 1.5), t, { floor: 1240, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    const k = easeOut(clamp(lt / 1.6));
    car3(ctx, lerp(-460, 600, k), 1290, 760, t, { col: '#2f7fe0', lights: 1, driver: c => {
      drawStick(c, C(DAD, { x: 140, y: -255 + .765 * 230, s: 230, t, shadow: false, face: CALM, arms: { L: [.9, -.6], R: [.9, -.6] } }));
      const m = C(MOM, { x: 40, y: -250 + .765 * 220, s: 220, t, shadow: false, sqSh: 'L', arms: ARMS.sling, face: Object.assign({ look: [.5, .2] }, WORRY) }); drawStick(c, m); sling(c, m, 1); } });
    plate(ctx, 'That’s the ER', t - cueIn(5, 'thats') + .1, { y: 520, col: '#ffe3e3' });
    label(ctx, 'someone else drives', 600, 830, 50, '#2f7fe0', clamp((t - cueIn(6, 'someone')) / .2));
  } },
  // can't get there? call 999
  { start: B[8], end: B[9], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .4); tint(ctx, '#9ac4ff', .25);
    plate(ctx, 'Can’t get there?', lt - .05, { y: 300, col: '#ffe3e3' });
    phone3(ctx, t - cueIn(6, 'call') + .5, t, '911', { y: 1000 });
  } },
  // doctors put it back, after an X-ray
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) {
    ctx.save(); scr(ctx); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#163a6b'); g.addColorStop(1, '#0b1d3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    const z = 1 + lt * .03; ctx.save(); ctx.translate(540, 820); ctx.scale(z, z); ctx.translate(-540, -820);
    xray3(ctx, 540, 820, 600, easeOut(clamp((t - cueIn(7, 'back') + .1) / .3))); ctx.restore();
    slam(ctx, 'check', 800, 600, 70, t - cueIn(7, 'back') - .3);
    plate(ctx, 'Doctors do it', t - cueIn(7, 'doctors') + .05, { y: 300, col: '#e3ffe9' });
    label(ctx, 'after an X-ray', 540, 1225, 54, '#2f7fe0', clamp((t - cueIn(7, 'after')) / .2));
    pop3(ctx, '👍', 880, 1080, 170, t - cueIn(7, 'xray') - .25, { col: '#ffffff' });
  } },
  // loop: Mom skates in and falls = frame 1
  { start: B[10], end: B[11], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[11] - B[10])); } },
];
// sound
sfx(.15, 'gasp', .3);
sfx(B[1], 'whoosh', .3); sfx(cueIn(0, 'pop') + .05, 'click', .55); sfx(cueIn(0, 'pop') + .1, 'snow', .2);
sfx(DONT - .06, 'scratch', .55); sfx(DONT, 'x', .45);
sfx(B[2], 'whip', .35); sfx(cueIn(1, 'never'), 'pop', .35, 520);
sfx(B[3], 'whip', .4); sfx(cueIn(2, 'still'), 'pop', .3, 600); sfx(cueIn(2, 'dont'), 'pop', .35, 700);
sfx(cueIn(3, 'support'), 'rustle', .35, .8); sfx(cueIn(3, 'sling') + .25, 'ok', .4); sfx(cueIn(3, 'towel') - .15, 'pop', .35, 560);
sfx(B[5], 'whip', .4); sfx(cueIn(4, 'shoulder') - .05, 'thud', .25, 160); sfx(cueIn(4, 'up') - .1, 'pop', .3, 640); sfx(cueIn(4, 'up') + .3, 'tick', .3);
sfx(B[6], 'whip', .4); sfx(cueIn(5, 'cant') - .15, 'pop', .35, 520); sfx(cueIn(5, 'move') + .1, 'x', .3); sfx(cueIn(5, 'looks') - .15, 'pop', .35, 620);
sfx(B[7] + .1, 'car', .3, 1.5); sfx(cueIn(5, 'thats') + .1, 'pop', .3, 600);
sfx(B[8], 'whip', .4); sfxDial(cueIn(6, 'call') - .5, '911');
sfx(B[9], 'whoosh', .3); sfx(cueIn(7, 'back') + .1, 'pop', .4, 820); sfx(cueIn(7, 'back') + .35, 'ok', .4); sfx(cueIn(7, 'xray') + .25, 'pop', .3, 700);
sfx(B[10], 'whoosh', .4); [-2.2, -1.75, -1.35].forEach(x => sfx(TEND + x, 'snow', .15)); sfx(TEND - 1.18, 'whoosh', .3); sfx(TEND - .95, 'thud', .45, 90); sfx(TEND - .93, 'pop', .4, 480);
window.MUSIC = [[0, 'rink'], [DONT, 'none'], [B[3], 'pluck'], [B[7], 'pulse'], [B[10], 'rink']];
window.AMB = [['rink', 0, B[7], .3], ['traffic', B[7], B[9], .22], ['room', B[9], B[10], .25], ['rink', B[10], TEND, .3]];
