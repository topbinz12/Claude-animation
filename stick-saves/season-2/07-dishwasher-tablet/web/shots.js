// ---------- S2E7: swallowed dishwasher tablet (utility room, Grandpa hero, "wrong move" + VHS rewind hook, YES/NO buzzer quiz) ----------
const L = LINE, LE = LINE_END;
const GRAMPS = { cols: ['#7a4bc4', '#7a4bc4'], hat: 'grandpa', hatCol: '#e9e6ef', glasses: true, stache: true, stacheCol: '#e9e6ef', belt: false };
const MAE = { cols: ['#ff8fb8', '#ff8fb8'], hat: 'pigtails', hatCol: '#6b4430', bowCol: '#ffd23a', belt: false };
const STEPS = [['1', 'no sick, no drink', '#e8352e'], ['2', 'what? when? how much?', '#ff8a3d'], ['3', 'call', '#2f7fe0'], ['4', 'keep checking', '#2fb3a1']];
const FY = 1000, GY = 1230, MX = 420, MS = 360;
const T_RUSH = 1.15, T_WRONG = 2.3, T_REW = 3.6;
const util = (ctx, cam, t, o = {}) => drawUtility(ctx, cam, t, Object.assign({ floor: FY }, o));

function maeSit(ctx, x, s, o = {}) {
  ellipse(ctx, x, GY - 4, .3 * s, .04 * s); ctx.fillStyle = 'rgba(30,20,40,.22)'; ctx.fill();
  const m = C(MAE, Object.assign({ x, y: GY + .21 * s, s, shadow: false, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, arms: { L: [.4, -.3], R: [.4, -.3] }, face: { eyes: 'normal', mouth: 'smile' } }, o));
  drawStick(ctx, m); return m;
}
const podHand = (bite) => (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0] + .02, h[1] - .02); c.scale(1 / MS, 1 / MS); pod(c, 0, 0, 70, -.3, bite); c.restore(); } };
function spilled(ctx) { podTub(ctx, 640, GY - 20, 150, 0); rrect(ctx, 720, GY + 40, 160, 24, 10); fillStroke(ctx, '#2f7fe0', 6); for (const [px, py, r] of [[560, GY + 10, .4], [720, GY + 30, -.6], [660, GY + 60, 1.2]]) pod(ctx, px, py, 56, r); }
function glassW(ctx, x, y, s) { path(ctx, [[x - s * .3, y - s], [x + s * .3, y - s], [x + s * .24, y], [x - s * .24, y]]); fillStroke(ctx, 'rgba(220,240,255,.85)', s * .05); path(ctx, [[x - s * .27, y - s * .6], [x + s * .27, y - s * .6], [x + s * .24, y - s * .02], [x - s * .24, y - s * .02]]); ctx.fillStyle = 'rgba(95,211,255,.7)'; ctx.fill(); }
function biscuit(ctx, x, y, r) { circle(ctx, x, y, r); fillStroke(ctx, '#e0a85a', r * .08); for (const [dx, dy] of [[-.3, -.2], [.25, -.3], [0, .25], [.35, .2]]) { circle(ctx, x + dx * r, y + dy * r, r * .09); ctx.fillStyle = '#7a4a2a'; ctx.fill(); } }
function bigPhone(ctx, x, y, s) { rrect(ctx, x - s * .3, y - s * .5, s * .6, s, s * .08); fillStroke(ctx, '#3a3f4a', s * .03); rrect(ctx, x - s * .22, y - s * .42, s * .44, s * .22, s * .03); ctx.fillStyle = '#bfe9c9'; ctx.fill();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rrect(ctx, x - s * .22 + c * s * .155, y - s * .12 + r * s * .17, s * .13, s * .13, s * .03); fillStroke(ctx, '#ffffff', s * .015); } }

// the hook scene at time u (0..T_WRONG), reused by the rewind
function hookScene(ctx, u, t) {
  const rush = ease(inv(T_RUSH, T_RUSH + .55, u)), cam = { x: lerp(560, 520, rush), y: lerp(1010, 1060, rush), z: lerp(1.05, 1.35, rush), r: 0 };
  util(ctx, cam, t, { dw: 1 });
  applyCam(ctx, cam, 1);
  spilled(ctx);
  const chew = Math.sin(u * 16) > 0;
  maeSit(ctx, MX, MS, { arms: { L: [.4, -.3], R: { ik: chew ? [.2, -.56] : [.24, -.5], bend: -1 } }, prop: podHand(true), face: { eyes: 'happy', mouth: chew ? 'o' : 'flat', look: [.5, 0] } });
  if (u < T_RUSH) {
    const gx = lerp(1180, 880, ease(clamp(u / .7))), see = u > .7;
    drawStick(ctx, C(GRAMPS, { x: gx, y: GY + 20, s: 640, legs: see ? POSE.idle.legs : walkLegs(u * 1.0 + t * 0, 8, .4), arms: { L: { ik: [-.25, -.55] }, R: { ik: [-.15, -.55] } },
      face: see ? { eyes: 'wide', mouth: 'o', browAng: .35, look: [-.9, .3] } : { eyes: 'normal', mouth: 'smile', look: [0, .8] },
      propBehind: (c, k, h) => { if (k === 'L' && !see) { c.save(); c.translate(h[0] + .04, h[1]); rrect(c, -.12, -.1, .2, .16, .01); fillStroke(c, '#f2f2ea', .01); for (let i = 0; i < 3; i++) line(c, -.1, -.06 + i * .04, .06, -.06 + i * .04, .008, '#9aa3b5'); c.restore(); } } }));
    if (see) { const p = pop(u, .72); ctx.save(); ctx.translate(gx + 40, GY + 20 - 640 * 1.05); ctx.scale(p, p); text(ctx, '!', 0, 0, 120, '#ffd23a', INK, 12); text(ctx, '!', 0, 0, 120, '#ffd23a'); ctx.restore(); }
  } else {
    const kx = lerp(880, 650, rush);
    const g = C(GRAMPS, { x: kx, y: GY + .1 * 620, s: 620, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, lean: -.15 * rush, face: { eyes: 'wide', mouth: 'o', browAng: .3, look: [-.9, .4] }, arms: { L: [.3, -.3], R: [.3, -.3] } });
    drawStick(ctx, g);
    armOver(ctx, g, -1, lerp(kx - 120, MX + 70, rush), lerp(GY - 300, GY - .62 * MS, rush), 1, 1.3);
    glassW(ctx, lerp(kx - 120, MX + 70, rush) - 5, lerp(GY - 300, GY - .62 * MS, rush) + 20, 90);
    if (rush > .4) { ctx.setTransform(1, 0, 0, 1, 0, 0); const p = clamp(pop(u, T_RUSH + .5)); ctx.save(); ctx.globalAlpha = p; rrect(ctx, 60, 330, 440, 130, 40); fillStroke(ctx, '#ffffff', 7); path(ctx, [[400, 450], [540, 540], [460, 450]]); fillStroke(ctx, '#ffffff', 7); rrect(ctx, 390, 436, 90, 22, 6); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'drink this!', 280, 398, 58, INK); ctx.restore(); }
  }
}

const SHOTS = [];
// 1-2 — Mae found the pods. Grandpa rushes in with a glass of water... (the wrong move)
SHOTS.push({ start: 0, end: T_WRONG, tr: 'cut', draw(ctx, lt, t) { hookScene(ctx, lt, t); } });
// 3 — FREEZE: WRONG
SHOTS.push({ start: T_WRONG, end: T_REW, tr: 'cut', draw(ctx, lt, t) {
  hookScene(ctx, T_WRONG, T_WRONG); ctx.setTransform(1, 0, 0, 1, 0, 0);
  desat(ctx, .8); ctx.fillStyle = 'rgba(20,10,30,.25)'; ctx.fillRect(0, 0, W, H);
  const p = pop(lt, .02, .2); if (p > 0) { ctx.save(); ctx.translate(540, 860); ctx.rotate(-.12); ctx.scale(1 + (1 - p) * 1.5, 1 + (1 - p) * 1.5); ctx.globalAlpha = clamp(p);
    rrect(ctx, -380, -120, 760, 240, 30); ctx.lineWidth = 22; ctx.strokeStyle = '#e8352e'; ctx.stroke(); text(ctx, 'WRONG', 0, 14, 190, '#e8352e', INK, 0); ctx.restore(); }
  const q = pop(lt, .5); if (q > 0) { label(ctx, 'no drink', 540, 1090, 54, '#e8352e', clamp(q)); label(ctx, 'never make her sick', 540, 1190, 54, '#e8352e', clamp(pop(lt, .7))); }
} });
// 4 — VHS REWIND back to the moment he walked in
SHOTS.push({ start: T_REW, end: L(1), tr: 'cut', draw(ctx, lt, t) {
  const d = L(1) - T_REW, k = clamp(lt / (d - .35)), u = lerp(T_WRONG, .75, ease(k));
  hookScene(ctx, u, t); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (k < 1) {
    ctx.save(); ctx.globalAlpha = .18; for (let y = 0; y < H; y += 6) { ctx.fillStyle = '#000'; ctx.fillRect(0, y, W, 2); } ctx.restore();
    for (let i = 0; i < 3; i++) { const by = ((t * 900 + i * 640) % (H + 200)) - 100; ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#ffffff'; ctx.fillRect(0, by, W, 18 + i * 8); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = .9; text(ctx, '◀◀ REWIND', 230, 150, 64, '#ffffff', INK, 10, 'Poppins', 700); ctx.restore();
  } else { text(ctx, '▶ PLAY', 190, 150, 64, '#ffffff', INK, 10); }
  tint(ctx, '#d6c8ff', .25 * (1 - k));
} });
// 5 — QUIZ: make her sick to get it out? YES / NO buzzers
SHOTS.push({ start: L(1), end: L(2) + 1.0, tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 470, y: 1060, z: 1.4, r: 0 }; util(c, cm, t); applyCam(c, cm, 1); spilled(c); maeSit(c, MX, MS, { arms: { L: [.4, -.3], R: { ik: [.24, -.5], bend: -1 } }, prop: podHand(true), face: { eyes: 'happy', mouth: 'flat' } }); }, 9);
  const p = pop(lt, 0, .3), rv = clamp((t - L(2) + .05) / .25);
  if (p > 0) { ctx.save(); ctx.translate(540, 420); ctx.scale(p, p); rrect(ctx, -440, -110, 880, 220, 40); fillStroke(ctx, '#7a4bc4', 9); text(ctx, 'QUICK QUIZ', 0, -40, 50, '#ffd23a'); text(ctx, 'make her sick?', 0, 34, 76, '#fff', INK, 9); text(ctx, 'make her sick?', 0, 34, 76, '#fff'); ctx.restore(); }
  [['YES', '#3fb35b', 300, 0], ['NO', '#e8352e', 780, 1]].forEach(([s, col, x, i]) => {
    const a = pop(t, cueIn(1, i ? 'no' : 'yes', L(1) + 2 + i * .5) - .1), right = i === 1, press = right ? rv : 0;
    if (a <= 0) return; ctx.save(); ctx.translate(x, 960); ctx.scale(a * (rv > 0 && !right ? 1 - .15 * rv : 1), a); ctx.globalAlpha = rv > 0 && !right ? 1 - .5 * rv : 1;
    ellipse(ctx, 0, 70, 220, 70); ctx.fillStyle = '#3a3f4a'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    const top = -30 + press * 40; ellipse(ctx, 0, top + 60, 190, 60); ctx.fillStyle = col; ctx.fill(); ctx.fillRect(-190, top, 380, 60); ellipse(ctx, 0, top, 190, 60); fillStroke(ctx, col, 8);
    line(ctx, -190, top, -190, top + 60, 8); line(ctx, 190, top, 190, top + 60, 8);
    text(ctx, s, 0, top + 6, 90, '#fff', INK, 10); text(ctx, s, 0, top + 6, 90, '#fff'); ctx.restore();
    if (rv > 0) badge(ctx, x + 170, 830, 56 * (right ? backOut(rv) : rv), right ? 'check' : 'x');
  });
  if (rv <= 0) { const k = clamp((t - L(1)) / (L(2) - L(1))); circle(ctx, 540, 1180, 70); fillStroke(ctx, '#ffd23a', 8); text(ctx, String(Math.max(1, 3 - Math.floor(k * 3))), 540, 1186, 70, INK); }
} });
// 6 — why not: it can hurt her throat on the way back up, or block her airway
SHOTS.push({ start: L(2) + 1.0, end: L(3), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1050, 1.6, 1.5);
  softDraw(ctx, c => util(c, cam, t), 5, .04);
  applyCam(ctx, cam, 1);
  const m = maeSit(ctx, MX, MS, { face: { eyes: 'normal', mouth: 'flat' }, arms: { L: [.4, -.3], R: [.4, -.3] } });
  const tx = MX, ty0 = GY + .21 * MS - .38 * MS, ty1 = GY + .21 * MS - .68 * MS, k = clamp((lt - .1) / .6);
  ctx.save(); ctx.globalAlpha = .9; ctx.setLineDash([16, 14]); line(ctx, tx, ty0, tx, lerp(ty0, ty1, k), 12, '#ff8a3d'); ctx.setLineDash([]); if (k >= 1) { path(ctx, [[tx - 26, ty1 + 20], [tx + 26, ty1 + 20], [tx, ty1 - 14]]); fillStroke(ctx, '#ff8a3d', 6); } ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const ip = pop(lt, .55); if (ip > 0) { ctx.save(); ctx.translate(790, 900); ctx.scale(ip, ip); circle(ctx, 0, 0, 125); fillStroke(ctx, '#ffffff', 8); ellipse(ctx, 0, 55, 62, 40); fillStroke(ctx, '#ff8fb8', 6);
    line(ctx, 0, 20, 0, -60, 14, '#ff8a3d'); path(ctx, [[-30, -45], [30, -45], [0, -85]]); fillStroke(ctx, '#ff8a3d', 5); ctx.restore(); noStamp(ctx, 790, 900, 120, pop(lt, .8)); }
  tracker(ctx, STEPS, 0, t - L(2), 1, 'tiles', 225);
  label(ctx, 'hurts the throat', 540, 520, 54, '#e8352e', clamp(pop(t, cueIn(2, 'throat', L(2) + 1.1) - .1)));
  label(ctx, 'blocks the airway', 540, 620, 54, '#e8352e', clamp(pop(t, cueIn(2, 'airway', L(2) + 3) - .1)));
} });
// 7 — and nothing to eat or drink
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 1000, 1.15, 2);
  softDraw(ctx, c => util(c, cam, t), 4, .03);
  applyCam(ctx, cam, 1);
  maeSit(ctx, MX, MS, { face: { eyes: 'normal', mouth: 'smile' } });
  const down = ease(inv(.1, .7, lt));
  const g = C(GRAMPS, { x: 690, y: GY + .1 * 620, s: 620, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, face: { eyes: 'normal', mouth: 'flat', browAng: .2, look: [-.8, .3] }, arms: { L: [.3, -.3], R: [.3, -.3] } });
  drawStick(ctx, g); const hx = lerp(MX + 80, 830, down), hy = lerp(GY - .62 * MS, GY - 30, down); armOver(ctx, g, 1, hx, hy, -1, 1.35); glassW(ctx, hx, hy + 20, 90);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 0, t - L(2), 1, 'tiles', 225);
  const cE = cueIn(3, 'eat', L(3) + .7), cD = cueIn(3, 'drink', L(3) + 1.1);
  for (const [c0, x0, fn] of [[cE, 330, c => biscuit(c, 0, 0, 80)], [cD, 750, c => glassW(c, 0, 60, 130)]]) { const p = pop(t, c0 - .1); if (p <= 0) continue; ctx.save(); ctx.translate(x0, 470); ctx.scale(p, p); circle(ctx, 0, 0, 125); fillStroke(ctx, '#ffffff', 8); fn(ctx); ctx.restore(); noStamp(ctx, x0, 470, 118, clamp(p)); }
} });
// 8 — find the packet: what, when, how much? call, even if she seems fine
SHOTS.push({ start: L(4), end: L(5), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1000, 1.0, 2);
  util(ctx, cam, t);
  applyCam(ctx, cam, 1);
  const cC = cueIn(4, 'call', L(4) + 2.4), ph = ease(inv(cC - .3, cC + .1, t)), fine = cueIn(4, 'even', L(4) + 3.9);
  maeSit(ctx, MX - 40, MS, { face: { eyes: t > fine - .2 ? 'happy' : 'normal', mouth: 'smile' }, arms: { L: [.4, -.3], R: t > fine - .2 ? [2.4, .3] : [.4, -.3] } });
  const gx = 760, g = C(GRAMPS, { x: gx, y: GY + 20, s: 660, face: { eyes: 'normal', mouth: ph > 0 && Math.sin(t * 13) > 0 ? 'o' : 'flat', browAng: .25, look: ph > 0 ? [-.5, .2] : [-.6, .6] }, legs: POSE.idle.legs,
    arms: { L: { ik: [-.34, -.5] }, R: ph > 0 ? { ik: [.22, -.6], bend: -1 } : { ik: [-.1, -.45] } },
    prop: (c, k, h) => { if (k === 'L') { c.save(); c.translate(h[0], h[1] + .03); c.scale(1 / 660, 1 / 660); podTub(c, 0, 0, 130, 0); c.restore(); } if (k === 'R' && ph > 0) { c.save(); c.translate(h[0], h[1]); c.scale(1 / 660, 1 / 660); bigPhone(c, 0, 0, 90); c.restore(); } } });
  drawStick(ctx, g);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, ph > 0 ? 2 : 1, t - (ph > 0 ? cC : L(4)), 1, 'tiles', 225);
  label(ctx, 'find the packet', 540, 400, 54, '#ff8a3d', clamp(pop(t, cueIn(4, 'packet', L(4) + .3) - .1)) * (1 - ph));
  [['what', 'what?', 250], ['when', 'when?', 540], ['how', 'how much?', 830]].forEach(([w, s, x]) => label(ctx, s, x, 490, 52, '#ff8a3d', clamp(pop(t, cueIn(4, w, L(4) + 1.2) - .05)) * (1 - ph * .6)));
  label(ctx, 'call emergency services', 540, 400, 54, '#2f7fe0', clamp(pop(t, cC)));
  label(ctx, 'even if she seems fine', 540, 1560, 50, '#7a4bc4', clamp(pop(t, fine)));
} });
// 9 — keep checking on her; take the packet with you
SHOTS.push({ start: L(5), end: L(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 540, 1000, 1.05, 2);
  softDraw(ctx, c => util(c, cam, t), 4, .03);
  applyCam(ctx, cam, 1);
  const gx = 600, g = C(GRAMPS, { x: gx, y: GY + .1 * 660, s: 660, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, face: { eyes: 'normal', mouth: 'smile', look: [-.6, .4], browAng: .15 }, arms: { L: [.3, -.3], R: [.3, -.3] } });
  drawStick(ctx, g);
  maeSit(ctx, 430, MS, { face: { eyes: 'normal', mouth: 'smile' } });
  armOver(ctx, g, -1, 470, GY - .55 * MS, 1, 1.3);
  const cT = cueIn(5, 'take', L(5) + 1.4), tk = ease(inv(cT - .1, cT + .4, t));
  ctx.save(); ctx.translate(lerp(860, 830, tk), lerp(GY - 20, GY - 300, tk)); podTub(ctx, 0, 0, 130, 0); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 3, t - L(5), 1, 'tiles', 225);
  const pe = pop(t, cueIn(5, 'checking', L(5) + .3) - .1); if (pe > 0) { ctx.save(); ctx.translate(300, 370); ctx.scale(pe, pe); ellipse(ctx, 0, 0, 90, 52); fillStroke(ctx, '#ffffff', 8); circle(ctx, 0, 0, 30); ctx.fillStyle = '#2fb3a1'; ctx.fill(); circle(ctx, 0, 0, 13); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); label(ctx, 'keep checking', 300, 480, 50, '#2fb3a1', clamp(pe)); }
  label(ctx, 'take the packet', 780, 480, 50, '#ff8a3d', clamp(pop(t, cT)));
} });
// 10a — payoff: pods go up high, in a cupboard, locked
const T_LOCK = L(6) + 1.35;
SHOTS.push({ start: L(6), end: T_LOCK, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 220 + lt * 8, y: -500 - lt * 20, z: 2.0, r: 0 }, shut = lt > .75, lk = clamp(pop(lt, .85));
  util(ctx, cam, t, { lock: lk });
  applyCam(ctx, cam, .5);
  const FYU = FY;
  if (!shut) {
    rrect(ctx, 124, FYU - 1156, 252, 292, 10); ctx.fillStyle = '#6b4a2a'; ctx.fill();
    line(ctx, 124, FYU - 1010, 376, FYU - 1010, 6, '#4a321c');
    const up = ease(inv(0, .55, lt)), tx = 250, ty = lerp(FYU - 600, FYU - 1012, up);
    podTub(ctx, tx, ty, 130);
    if (lt < .65) { const ex = tx + 40, ey = ty - 40; line(ctx, ex + 60, FYU - 300, ex, ey, 18); circle(ctx, ex, ey, 20); fillStroke(ctx, '#ffffff', 6); }
    path(ctx, [[124, FYU - 1160], [60, FYU - 1180], [60, FYU - 840], [124, FYU - 860]]); fillStroke(ctx, '#ffd27a', 8);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lk > 0) { flash(ctx, '#ffffff', .5 * (1 - clamp((lt - .85) / .2))); label(ctx, 'up high + locked', 540, 1180, 60, '#7a4bc4', lk); }
} });
// 10b — Mae waves, Grandpa beams. Send it to grandparents
SHOTS.push({ start: T_LOCK, end: window.END, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1000, 1.0, 2);
  util(ctx, cam, t, { lock: 1 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(GRAMPS, { x: 440, y: GY + 20, s: 680, legs: POSE.idle.legs, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.4, -.3], R: [2.4 + Math.sin(t * 7) * .15, .3] } }));
  drawStick(ctx, C(MAE, { x: 760, y: GY + 30, s: 420, legs: POSE.idle.legs, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.4, -.3], R: [2.5 + Math.sin(t * 9) * .3, .3] }, bob: -Math.abs(Math.sin(t * 6)) * .02 }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 6; i++) { const k = (lt * .5 + i / 6) % 1; heart(ctx, 160 + i * 150, 1250 - k * 900, 26, ['#ff5fa8', '#7a4bc4', '#ffd23a'][i % 3], (1 - k) * .9); }
  const cs = cueIn(6, 'send', L(6) + 1.7), sp = pop(t, cs);
  if (sp > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(sp, sp); rrect(ctx, -290, -64, 580, 128, 64); fillStroke(ctx, '#7a4bc4', 8); path(ctx, [[-250, -12], [-195, -12], [-195, -38], [-145, 0], [-195, 38], [-195, 12], [-250, 12]]); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'to grandparents', 60, 4, 48, '#fff'); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: 'SHE BIT A POD!', l2: 'MAKE HER SICK?', col: '#1f9e9a', c2: '#ffd23a' };
