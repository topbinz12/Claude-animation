// ---------- S2E8: seizure (gamer's bedroom, big-sister hero, "spot the mistakes", quest-log HUD) ----------
// First episode built to the growth-plan hook rule: the emergency is on screen in frame 1, the question is on screen in
// second 1, the voice starts at 1.25 s. NO FLASHING anywhere in this episode (no flash(), no strobe, no siren light).
const L = LINE, LE = LINE_END;
const KAI = { cols: ['#8cc63f', '#8cc63f'], hat: 'beanie', hatCol: '#e8352e', belt: false };
const ZOE = { cols: ['#8a4fd6', '#8a4fd6'], hat: 'pigtails', hatCol: '#3a2a22', belt: false };
const FRIEND = { cols: ['#9aa3b5', '#9aa3b5'], hat: 'cap', hatCol: '#2f7fe0', belt: false };
const FY = 1000, GY = 1180, KS = 560, ZS = 600;
const c_ = (l, w, fb) => cueIn(l, w, fb);
const room = (ctx, cam, t, o = {}) => drawBedroom(ctx, cam, t, Object.assign({ floor: FY }, o));
const QUESTS = ['keep him safe', 'nothing in his mouth', 'time it', 'on his side'];

// quest-log HUD: one game-style pill at the top, 4 diamond pips (done = green tick, current = yellow)
function questHUD(ctx, k, lt, done = false) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const p = lt < .5 ? clamp(pop(lt, 0, .3)) : 1, y = 215;
  ctx.translate(540, y); ctx.scale(.9 + .1 * p, .9 + .1 * p); ctx.globalAlpha = clamp(p * 1.5);
  rrect(ctx, -330, -46, 660, 92, 46); fillStroke(ctx, '#20204a', 7); rrect(ctx, -318, -34, 636, 68, 34); ctx.lineWidth = 4; ctx.strokeStyle = '#5fffe0'; ctx.stroke();
  circle(ctx, -278, 0, 30); fillStroke(ctx, done ? '#3fb35b' : '#ffd23a', 5);
  if (done) { ctx.save(); ctx.translate(-278, 0); line(ctx, -12, 0, -3, 10, 7, INK); line(ctx, -3, 10, 14, -10, 7, INK); ctx.restore(); } else text(ctx, String(k + 1), -278, 3, 34, INK);
  text(ctx, done ? 'all quests done' : QUESTS[k], -20, 3, 40, '#ffffff');
  for (let i = 0; i < 4; i++) {
    const px = 220 + i * 30, st = done || i < k ? 2 : i === k ? 1 : 0;
    ctx.save(); ctx.translate(px, 0); ctx.rotate(Math.PI / 4); const r = st === 1 ? 12 + Math.sin(lt * 5) * 1.5 : 11;
    rrect(ctx, -r, -r, 2 * r, 2 * r, 3); fillStroke(ctx, st === 2 ? '#3fb35b' : st === 1 ? '#ffd23a' : '#4a4a7a', 4); ctx.restore();
  }
  ctx.restore();
}
// Kai lying on his back, head left; x = hip. o.shake 0..1, o.roll 0..1 (onto his side), returns key points (world)
function kaiLying(ctx, hx, t, o = {}) {
  const sh = o.shake || 0, r = o.roll || 0, s = KS;
  const j = sh ? shake(t * 6, 3 * sh, 1, 7) : [0, 0];
  const y = GY - .19 * s + j[1], fx = hx + .3 * s + j[0];
  ellipse(ctx, hx - .25 * s, GY + 2, .55 * s, .05 * s); ctx.fillStyle = 'rgba(30,20,40,.25)'; ctx.fill();
  const w = (f, ph) => sh * Math.sin(t * f + ph);
  const arms = { L: [.35 + w(23, 0) * .35, -.9 * Math.max(sh, .3) + w(19, 1) * .45], R: [lerp(.35 + w(21, 2) * .35, -2.1, r), lerp(-.9 * Math.max(sh, .3) + w(17, 3) * .45, 1.3, r)] };
  const legs = { L: [.06 + w(20, 4) * .14, -.25 * sh * (1 + Math.sin(t * 24))], R: [lerp(.06 + w(18, 5) * .14, -1.0, r), lerp(-.25 * sh * (1 + Math.sin(t * 22 + 1)), 1.5, r)] };
  drawStick(ctx, C(KAI, { x: fx, y, s, lean: -Math.PI / 2, shadow: false, headTilt: w(22, 6) * .06 + r * .12, face: o.face || { eyes: 'squint', mouth: 'flat' }, legs, arms }));
  if (sh > .05) { ctx.save(); ctx.globalAlpha = sh * .8; for (const [dx, dy, a] of [[-.95, -.25, -2.4], [-.95, .2, 2.4], [.15, -.3, -1.6], [.45, -.28, -1.4]]) { const bx = fx + dx * s, by = y + dy * s; line(ctx, bx, by, bx + Math.cos(a) * 34, by + Math.sin(a) * 34, 7, INK); } ctx.restore(); }
  return { head: [fx - .765 * s, y], mouth: [fx - .7 * s, y], shoulder: [fx - .55 * s, y - .08 * s], arm: [fx - .45 * s, y - .12 * s], fx, y };
}
function zoeKneel(ctx, x, gy, o = {}) {
  ellipse(ctx, x, gy, .28 * ZS, .04 * ZS); ctx.fillStyle = 'rgba(30,20,40,.22)'; ctx.fill();
  const z = C(ZOE, Object.assign({ x, y: gy + .1 * ZS, s: ZS, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] } }, o)); drawStick(ctx, z); return z;
}
function card(ctx, x, y, w, h, title, icon, p, col = '#e8352e') {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  rrect(ctx, -w / 2, -h / 2, w, h, 34); fillStroke(ctx, '#ffffff', 8);
  ctx.save(); ctx.translate(0, -h * .1); icon(ctx); ctx.restore();
  text(ctx, title, 0, h / 2 - 56, 44, col); ctx.restore();
}
function plaster(ctx, s) { ctx.save(); ctx.rotate(-.5); rrect(ctx, -s, -s * .34, 2 * s, s * .68, s * .34); fillStroke(ctx, '#f6c08a', s * .08); rrect(ctx, -s * .38, -s * .3, s * .76, s * .6, s * .08); ctx.fillStyle = '#e8a36a'; ctx.fill(); for (const [dx, dy] of [[-.18, -.1], [.18, -.1], [0, .1]]) { circle(ctx, dx * s, dy * s, s * .05); ctx.fillStyle = '#c47f48'; ctx.fill(); } ctx.restore(); }
function sleepyHead(ctx, s) { circle(ctx, 0, 0, s); fillStroke(ctx, '#f6f1e7', s * .09); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * s * .38, -s * .05, s * .16, .15, Math.PI - .15); ctx.lineWidth = s * .08; ctx.strokeStyle = INK; ctx.stroke(); } line(ctx, -s * .2, s * .42, s * .2, s * .42, s * .08, INK); text(ctx, 'z', s * 1.05, -s * .7, s * .5, '#2f7fe0', INK, s * .06); text(ctx, 'z', s * 1.4, -s * 1.1, s * .36, '#2f7fe0', INK, s * .05); }
function magnifier(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); line(ctx, r * .7, r * .7, r * 1.5, r * 1.5, r * .3, INK); line(ctx, r * .7, r * .7, r * 1.5, r * 1.5, r * .16, '#ff8a3d'); circle(ctx, 0, 0, r); ctx.fillStyle = 'rgba(200,240,255,.35)'; ctx.fill(); ctx.lineWidth = r * .16; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function fingerHand(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); line(ctx, s * 1.6, s * .4, s * .3, 0, s * .24, INK); circle(ctx, 0, 0, s * .32); ctx.fillStyle = INK; ctx.fill(); line(ctx, 0, 0, -s * .62, -s * .06, s * .2, INK); ctx.restore(); }

// the "spot the mistakes" picture: a bystander holding Kai down with a spoon, a friend bringing a drink.
// draws in panel space (centre cx, cy, scale sc) and returns the 3 mistake points in screen space
const PW = 860, PH = 780;
function mistakePanel(ctx, cx, cy, sc, t, a = 1) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(-.015); ctx.scale(sc, sc);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; rrect(ctx, -PW / 2 - 18, -PH / 2 - 18, PW + 36, PH + 36, 30); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore();
  rrect(ctx, -PW / 2 - 18, -PH / 2 - 18, PW + 36, PH + 36, 30); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); rrect(ctx, -PW / 2, -PH / 2, PW, PH, 16); ctx.clip();
  ctx.fillStyle = '#8fa2f0'; ctx.fillRect(-PW / 2, -PH / 2, PW, PH); ctx.fillStyle = '#d79b62'; ctx.fillRect(-PW / 2, -10, PW, PH);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-PW / 2, -28, PW, 18); ellipse(ctx, -20, 300, 430, 75); fillStroke(ctx, '#a77be0', 5);
  ctx.save(); ctx.translate(-250, -250); rrect(ctx, -80, -100, 160, 200, 8); fillStroke(ctx, '#ff8a3d', 5); circle(ctx, 0, -15, 40); fillStroke(ctx, '#ffd23a', 4); ctx.restore();
  const s = 470, gy = 330, hip = 30, ky = gy - .19 * s, kfx = hip + .3 * s;
  // uncle kneels behind him (drawn first): one hand pins his arm, the other holds a spoon at his mouth
  const pin = [kfx - .28 * s, ky - .12 * s], mouth = [kfx - .7 * s, ky - .02 * s];
  const u = C(UNC, { x: -60, y: 250 + .1 * 520, s: 520, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, face: { eyes: 'wide', mouth: 'teeth', browAng: .3 } });
  u.arms = { L: { ik: loc(u, mouth[0] + 40, mouth[1] - 70), bend: 1 }, R: { ik: loc(u, pin[0], pin[1] - 20), bend: -1 } };
  drawStick(ctx, u);
  const w = Math.sin(t * 22) * .5;
  drawStick(ctx, C(KAI, { x: kfx, y: ky, s, lean: -Math.PI / 2, shadow: false, headTilt: w * .05, face: { eyes: 'squint', mouth: 'flat' }, legs: { L: [.06 + w * .1, -.2], R: [.06 - w * .1, -.3] }, arms: { L: [.3, -.6], R: [.35 + w * .2, -.8] } }));
  spoon(ctx, mouth[0] + 30, mouth[1] - 60, 120, -2.3);
  // friend walks in with a glass of water
  const pal = C(FRIEND, { x: 320, y: 360, s: 460, legs: POSE.idle.legs, face: { eyes: 'normal', mouth: 'smile' } });
  const gl = [190, 110]; pal.arms = { L: [.3, -.1], R: { ik: loc(pal, gl[0] + 20, gl[1] + 30), bend: 1 } };
  drawStick(ctx, pal); drawGlass(ctx, gl[0], gl[1], 80, 0);
  ctx.restore(); ctx.restore();
  const toS = ([px, py]) => { const c = Math.cos(-.015), sn = Math.sin(-.015); return [cx + (px * c - py * sn) * sc, cy + (px * sn + py * c) * sc]; };
  return { hold: toS([pin[0], pin[1] - 10]), spoon: toS([mouth[0] + 10, mouth[1] - 40]), drink: toS([gl[0], gl[1] - 10]) };
}
function ring(ctx, x, y, r, p) { if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p); ctx.beginPath(); ctx.arc(x, y, r * (1.3 - .3 * clamp(p)), -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p * 1.2)); ctx.lineWidth = 14; ctx.strokeStyle = '#e8352e'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }

const SHOTS = [];
// 1 — HOOK, frame 1: Kai on the floor shaking, chair tipped, sister frozen in the doorway; the question on screen at once
SHOTS.push({ start: 0, end: L(0), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 980, lerp(1.04, 1.1, ease(clamp(lt / 1.25))), 3);
  room(ctx, cam, t, { screen: 'game' });
  applyCam(ctx, cam, 1);
  gamingChair(ctx, 1000, 1130, 1.5, .75);
  drawStick(ctx, C(ZOE, { x: 275, y: 1120, s: ZS, arms: { L: [2.3, .5], R: [2.3, .5] }, legs: POSE.idle.legs, face: { eyes: 'wide', mouth: 'o', browAng: .35, look: [.9, .4] } }));
  headset(ctx, 900, 1225, 90, .5); controller(ctx, 470, 1250, 110, -.3);
  kaiLying(ctx, 680, t, { shake: 1 });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const k = 1 + .14 * (1 - easeOut(clamp(lt / .25)));
  ctx.save(); ctx.translate(540, 350); ctx.rotate(-.025); ctx.scale(k, k);
  rrect(ctx, -430, -120, 860, 240, 40); fillStroke(ctx, '#e8352e', 9); text(ctx, "HE'S SHAKING.", 0, -46, 78, '#ffffff'); text(ctx, 'WHAT DO YOU DO?', 0, 50, 70, '#ffd23a');
  ctx.restore();
} });
// 2 — "It's a seizure. Don't hold him down."
SHOTS.push({ start: L(0), end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 990, 1.2, 2);
  room(ctx, cam, t, { screen: 'game', deskX: -120 }); applyCam(ctx, cam, 1);
  gamingChair(ctx, 1010, 1130, 1.5, .75);
  zoeKneel(ctx, 660, 1100, { arms: { L: [2.0, -.7], R: [2.0, -.7] }, face: { eyes: 'wide', mouth: 'flat', browAng: .3, look: [-.6, .5] } });
  kaiLying(ctx, 620, t, { shake: 1 });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'seizure', 540, 380, 62, '#8a4fd6', clamp(pop(t, c_(0, 'seizure', 1.58) - .1)));
  const ph = pop(t, c_(0, 'hold', 2.48) - .15); if (ph > 0) { label(ctx, "don't hold him down", 520, 480, 54, '#e8352e', clamp(ph)); badge(ctx, 860, 450, 32, 'x', clamp(ph)); }
  questHUD(ctx, 0, t - L(0));
} });
// 3 — "Move hard things away. Cushion his head."
SHOTS.push({ start: L(1), end: L(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 540, 990, 1.15, 2), cM = c_(1, 'move', 3.95), cC = c_(1, 'cushion', 5.36);
  const mv = ease(clamp((t - cM) / .7)), cu = ease(clamp((t - cC + .15) / .5));
  room(ctx, cam, t, { screen: 'paused', deskX: -120 }); applyCam(ctx, cam, 1);
  gamingChair(ctx, lerp(900, 1260, mv), 1130, 1.5, .75); controller(ctx, lerp(470, 120, mv), 1238, 110, -.3 - mv * 2);
  if (mv > 0 && mv < 1) { ctx.save(); ctx.globalAlpha = Math.sin(mv * Math.PI); for (const [x0, x1, y] of [[1000, 1140, 980], [400, 250, 1290]]) { line(ctx, x0, y, x1, y, 16, INK); path(ctx, [[x1, y - 22], [x1 + Math.sign(x1 - x0) * 34, y], [x1, y + 22]]); fillStroke(ctx, '#ffd23a', 5); line(ctx, x0, y, x1, y, 8, '#ffd23a'); } ctx.restore(); }
  const head = [620 + .3 * KS - .765 * KS, GY - .19 * KS];
  zoeKneel(ctx, 520, 1100, { arms: cu < 1 ? { L: { ik: [-.55, -.6] }, R: { ik: [-.45, -.62] } } : { L: [.4, -.2], R: [.4, -.2] }, face: { eyes: 'normal', mouth: 'flat', browAng: .2, look: [-.7, .5] } });
  if (cu > 0) pillowProp(ctx, lerp(260, head[0] - 10, cu), lerp(760, GY - 34, cu), 260, 84, '#ffffff', (1 - cu) * .5);
  kaiLying(ctx, 620, t, { shake: 1 });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'move hard things away', 540, 380, 54, '#ff8a3d', clamp(pop(t, cM - .1)));
  label(ctx, 'cushion his head', 540, 470, 54, '#3fb35b', clamp(pop(t, cC - .1)));
  questHUD(ctx, 0, 9);
} });
// 4 — "Now, spot the three mistakes." + a 1.3 s look
const PCX = 540, PCY = 815, PSC = .95;
function spotBg(ctx, t) { bgSoft(ctx, c => { const cm = { x: 540, y: 960, z: 1, r: 0 }; drawBedroom(c, cm, t, { floor: FY, screen: 'paused' }); }, 10); ctx.fillStyle = 'rgba(20,20,50,.35)'; ctx.fillRect(0, 0, W, H); }
function spotHeader(ctx, p) { if (p <= 0) return; ctx.save(); ctx.translate(540, 352); ctx.rotate(-.03); ctx.scale(p, p); rrect(ctx, -340, -58, 680, 116, 58); fillStroke(ctx, '#ffd23a', 8); text(ctx, 'SPOT 3 MISTAKES', 0, 5, 64, INK); ctx.restore(); }
SHOTS.push({ start: L(2), end: L(3), tr: 'cut', draw(ctx, lt, t) {
  spotBg(ctx, t);
  const pp = pop(lt, .05, .3); mistakePanel(ctx, PCX, lerp(1300, PCY, ease(clamp(pp))), PSC, t, clamp(pp));
  spotHeader(ctx, clamp(pop(lt, 0)));
  const t0 = c_(2, 'mistakes', 8.05) + .4, sp = clamp((t - t0) / (L(3) - t0 - .1));
  if (t > t0 - .3) { const a = t * 1.7; magnifier(ctx, 540 + Math.cos(a) * 230, 800 + Math.sin(a * 1.3) * 170, 70); }
  if (sp > 0) { rrect(ctx, 240, 1212, 600, 24, 12); fillStroke(ctx, '#ffffff', 5); rrect(ctx, 243, 1215, 594 * sp, 18, 9); ctx.fillStyle = '#ff8a3d'; ctx.fill(); }
  questHUD(ctx, 1, t - L(2));
} });
// 5 — "Holding him down. A spoon in his mouth. A drink. All wrong."
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  spotBg(ctx, t);
  const P = mistakePanel(ctx, PCX, PCY, PSC, t);
  spotHeader(ctx, 1);
  [['hold', 'holding', 10.62, 'holding him down', 60, 95], ['spoon', 'spoon', 11.68, 'spoon', -40, -95], ['drink', 'drink', 12.92, 'a drink', 0, -200]].forEach(([k, w, fb, str, ox, oy]) => {
    const c0 = c_(3, w, fb), p = pop(t, c0 - .12, .3); if (p <= 0) return;
    const [x, y] = P[k]; ring(ctx, x, y, 62, clamp((t - c0 + .12) / .35)); badge(ctx, x + 48, y - 48, 26, 'x', clamp(p));
    label(ctx, str, clamp(x + ox, 230, 850), y + oy, 40, '#e8352e', clamp(p));
  });
  const pa = pop(t, c_(3, 'all', 13.37) - .05, .25);
  if (pa > 0) { ctx.save(); ctx.translate(560, 525); ctx.rotate(-.08); ctx.scale(1 + (1 - clamp(pa)) * .6, 1 + (1 - clamp(pa)) * .6); ctx.globalAlpha = clamp(pa); rrect(ctx, -270, -62, 540, 124, 24); fillStroke(ctx, '#e8352e', 9); text(ctx, 'ALL WRONG', 0, 4, 76, '#ffffff'); ctx.restore(); }
  questHUD(ctx, 1, 9);
} });
// 6 — "Nothing goes in his mouth. Not even fingers." Big face, spoon and finger stopped by NO stamps
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 600, y: 1100, z: 1.3, r: 0 }; drawBedroom(c, cm, t, { floor: FY, screen: 'paused' }); }, 12); ctx.fillStyle = 'rgba(20,20,50,.25)'; ctx.fillRect(0, 0, W, H);
  const s = 1450, w = Math.sin(t * 22);
  ctx.save(); circle(ctx, 540, 790, 430); ctx.fillStyle = '#d79b62'; ctx.fill(); ctx.clip(); pillowProp(ctx, 540, 1110, 760, 240, '#ffffff');
  drawStick(ctx, C(KAI, { x: 540 + w * 3, y: 760 + .765 * s, s, shadow: false, headTilt: w * .025, face: { eyes: 'squint', mouth: 'flat' }, arms: { L: [.3, -.1], R: [.3, -.1] } }));
  ctx.restore(); circle(ctx, 540, 790, 430); ctx.lineWidth = 14; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  const cN = c_(4, 'nothing', 14.71), cF = c_(4, 'fingers', 16.62), mY = 760 + .08 * s;
  const sp = ease(clamp((t - cN + .3) / .5)); spoon(ctx, lerp(-100, 200, sp), mY + 10, 230, -Math.PI / 2 - .1);
  noStamp(ctx, 205, mY + 10, 110, clamp(pop(t, cN + .25)));
  const fp = ease(clamp((t - cF + .45) / .5)); if (fp > 0) fingerHand(ctx, lerp(1220, 900, fp), mY + 20, 120, Math.PI);
  noStamp(ctx, 880, mY + 15, 110, clamp(pop(t, cF + .05)));
  label(ctx, 'nothing in his mouth', 540, 375, 58, '#e8352e', clamp(pop(t, cN - .1)));
  label(ctx, 'not even fingers', 540, 1222, 54, '#e8352e', clamp(pop(t, cF - .25)));
  questHUD(ctx, 1, 9);
} });
// 7 — "Time it. Over five minutes, or his first one ever? Call emergency services."
SHOTS.push({ start: L(5), end: L(6), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 540, y: 1000, z: 1.15, r: 0 }; drawBedroom(c, cm, t, { floor: FY, screen: 'paused' }); kaiLying(c, 620, t, { shake: 1 }); }, 10); ctx.fillStyle = 'rgba(20,20,50,.25)'; ctx.fillRect(0, 0, W, H);
  const cT = c_(5, 'time', 18.09), cV = c_(5, 'over', 18.69), cFi = c_(5, 'first', 19.91), cC = c_(5, 'call', 21.0);
  const mv = ease(clamp((t - cC + .1) / .45)), pw = pop(t, cT - .1, .3);
  const secs = clamp((t - cT) / (cC - cT)) * 47;
  if (pw > 0) stopwatch(ctx, lerp(540, 220, mv), lerp(700, 470, mv), lerp(230, 110, mv) * clamp(pw), secs);
  const la = 1 - mv;
  if (la > 0) { label(ctx, 'over 5 min?', 540, 1030, 60, '#e8352e', clamp(pop(t, cV - .05)) * la); label(ctx, 'first one ever?', 540, 1130, 56, '#8a4fd6', clamp(pop(t, cFi - .1)) * la); }
  if (t > cC - .1) phoneUp(ctx, t - cC + .1, t, 930);
  questHUD(ctx, 2, t - L(5));
} });
// 8 — "Or if he's hurt, or doesn't wake up properly."
SHOTS.push({ start: L(6), end: L(7), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 540, y: 1000, z: 1.15, r: 0 }; drawBedroom(c, cm, t, { floor: FY, screen: 'paused' }); kaiLying(c, 620, t, { shake: .4 }); }, 10); ctx.fillStyle = 'rgba(20,20,50,.3)'; ctx.fillRect(0, 0, W, H);
  label(ctx, 'call too if', 540, 400, 58, '#2f7fe0', clamp(pop(t, L(6) - .05)));
  card(ctx, 290, 760, 420, 440, 'hurt?', c => plaster(c, 110), clamp(pop(t, c_(6, 'hurt', 23.75) - .15, .3)));
  card(ctx, 790, 760, 420, 440, 'not waking up?', c => sleepyHead(c, 90), clamp(pop(t, c_(6, 'wake', 24.73) - .15, .3)), '#e8352e');
  for (const [x, w, fb] of [[290, 'hurt', 23.75], [790, 'wake', 24.73]]) { const p = clamp(pop(t, c_(6, w, fb) + .25)); if (p > 0) { ctx.save(); ctx.translate(x, 1060); ctx.scale(p, p); rrect(ctx, -110, -40, 220, 80, 40); fillStroke(ctx, '#e8352e', 6); text(ctx, 'call 911', 0, 3, 36, '#ffffff'); ctx.restore(); } }
  questHUD(ctx, 2, 9);
} });
// 9 — "Shaking stops? Roll him onto his side. Stay with him."
SHOTS.push({ start: L(7), end: L(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 1000, 1.25, 2), cS = c_(7, 'stops', 26.86), cR = c_(7, 'roll', 27.52), cY = c_(7, 'stay', 28.86);
  const sh = 1 - ease(clamp((t - cS + .2) / .5)), rl = ease(clamp((t - cR) / .6));
  room(ctx, cam, t, { screen: 'paused', deskX: -120 }); applyCam(ctx, cam, 1);
  const head = [600 + .3 * KS - .765 * KS, GY - .19 * KS];
  const zo = { x: 700, y: 1100 + .1 * ZS, s: ZS };
  const ka = { shoulder: [600 + .3 * KS - .55 * KS, GY - .19 * KS - .08 * KS] };
  zoeKneel(ctx, 700, 1100, { arms: rl > .3 ? { L: [.4, -.2], R: { ik: loc(zo, ka.shoulder[0] + 60, ka.shoulder[1] - 30), bend: 1 } } : { L: [.4, -.2], R: [.5, -.3] }, face: { eyes: t > cY ? 'happy' : 'normal', mouth: t > cY ? 'smile' : 'flat', look: [-.7, .5] } });
  pillowProp(ctx, head[0] - 10, GY - 34, 260, 84, '#ffffff');
  kaiLying(ctx, 600, t, { shake: sh, roll: rl, face: sh > .1 ? { eyes: 'squint', mouth: 'flat' } : { eyes: 'happy', mouth: 'flat' } });
  if (rl > 0 && rl < 1) curvedArrow(ctx, 560, 980, 150, Math.PI * 1.15, Math.PI * (1.15 + .7 * rl), '#3fb35b');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'shaking stopped', 540, 380, 54, '#2f7fe0', clamp(pop(t, cS - .1)));
  label(ctx, 'on his side', 540, 470, 60, '#3fb35b', clamp(pop(t, c_(7, 'side', 28.21) - .1)));
  const pb = pop(t, cY - .05); if (pb > 0) { ctx.save(); ctx.translate(430, 640); ctx.scale(pb, pb); path(ctx, [[130, -20], [215, -55], [130, 22]]); fillStroke(ctx, '#ffffff', 7); rrect(ctx, -150, -50, 300, 100, 50); fillStroke(ctx, '#ffffff', 7); rrect(ctx, 110, -24, 40, 48, 6); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, "I'm here", 0, 4, 46, '#8a4fd6'); ctx.restore(); }
  questHUD(ctx, 3, t - L(7));
} });
// 10 — payoff: Kai sitting up on the bed in a blanket, Zoe beside him, the monitor says QUEST COMPLETE; comment prompt
SHOTS.push({ start: L(8), end: END, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 640, 880, 1.05, 2);
  room(ctx, cam, t, { screen: 'quest', bedX: 880, deskX: 300, blanket: false }); applyCam(ctx, cam, 1);
  const seat = FY - 260, ky = seat + .28 * KS, zy = seat + .28 * ZS;
  drawStick(ctx, C(ZOE, { x: 930, y: zy, s: ZS, shadow: false, legs: { L: [1.5, -1.6], R: [1.45, -1.5] }, arms: { L: { ik: [-.4, -.62] }, R: [2.6, -.4] }, face: { eyes: 'happy', mouth: 'grin' } }));
  drawStick(ctx, C(KAI, { x: 700, y: ky, s: KS, shadow: false, legs: { L: [1.5, -1.6], R: [1.45, -1.5] }, arms: { L: [.5, -.6], R: [.5, -.6] }, headTilt: .06, face: { eyes: 'happy', mouth: 'smile' } }));
  ctx.beginPath(); ctx.moveTo(700 - .2 * KS, ky - .62 * KS); ctx.quadraticCurveTo(700 - .3 * KS, ky - .3 * KS, 700 - .26 * KS, ky - .12 * KS); ctx.lineTo(700 + .26 * KS, ky - .12 * KS); ctx.quadraticCurveTo(700 + .3 * KS, ky - .3 * KS, 700 + .2 * KS, ky - .62 * KS); ctx.quadraticCurveTo(700, ky - .5 * KS, 700 - .2 * KS, ky - .62 * KS); ctx.closePath(); fillStroke(ctx, '#ff8a3d', 7);
  for (let i = 0; i < 3; i++) heart(ctx, 820 + Math.sin(t * 2 + i * 2) * 30, 520 - ((t * 60 + i * 70) % 210), 22, '#ff4d6d', .8);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pc = pop(t, c_(8, 'comment', 31.83) - .2, .3);
  if (pc > 0) { ctx.save(); ctx.translate(540, 1560); ctx.scale(pc, pc); rrect(ctx, -390, -56, 780, 112, 56); fillStroke(ctx, '#ffffff', 7); ctx.save(); ctx.translate(-320, 0); rrect(ctx, -34, -26, 68, 48, 14); fillStroke(ctx, '#2f7fe0', 5); path(ctx, [[-14, 20], [-22, 36], [4, 20]]); fillStroke(ctx, '#2f7fe0', 4); ctx.restore(); text(ctx, 'how many did you spot?', 30, 4, 46, INK); ctx.restore(); }
  [['3!', 260, 0], ['2?', 820, .35], ['all 3 ✓', 540, .7]].forEach(([s, x, d]) => { const p = pop(t, c_(8, 'spot', 31.12) + d, .25); if (p <= 0) return; ctx.save(); ctx.translate(x, 1720 - clamp((t - c_(8, 'spot', 31.12) - d) / 2) * 60); ctx.scale(p, p); rrect(ctx, -90, -40, 180, 80, 30); fillStroke(ctx, '#ffd23a', 5); text(ctx, s, 0, 3, 38, INK); ctx.restore(); });
  questHUD(ctx, 3, t - L(8), true);
} });
SHOTS.push(endCardShot(END, TOTAL));
