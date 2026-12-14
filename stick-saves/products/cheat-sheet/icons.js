// Stick Saves cheat sheet: one small scene per card, drawn with the show's own rig (engine/web).
// Each icon draws into a 480x360 space; GY is the floor line.
const IW = 480, IH = 360, IGY = 318;
const KAI = { cols: ['#8cc63f', '#8cc63f'], hat: 'beanie', hatCol: '#e8352e', belt: false };
const ZOE = { cols: ['#8a4fd6', '#8a4fd6'], hat: 'pigtails', hatCol: '#5a3a26', belt: false };
const GRAN = { cols: ['#2fb3a6', '#2fb3a6'], hat: 'bun', hatCol: '#cfcfd6', belt: false };
const SAMI = { cols: ['#f28c28', '#f28c28'], hat: 'cap', hatCol: '#2f7fe0', belt: false };

function shadowAt(ctx, x, w) { ellipse(ctx, x, IGY + 2, w, 10); ctx.fillStyle = 'rgba(30,20,40,.18)'; ctx.fill(); }
// figure lying on its back, head on the left; returns handy points
function lying(ctx, x, s, base, o = {}) {
  const y = IGY - .19 * s, fx = x + .3 * s, legUp = o.legUp || 0;
  shadowAt(ctx, x - .2 * s, .55 * s);
  const m = C(base, { x: fx, y, s, lean: -Math.PI / 2, shadow: false, headTilt: o.tilt || 0,
    face: o.face || { eyes: 'x', mouth: 'flat' }, legs: o.legs || { L: [-legUp + .04, 0], R: [legUp + .04, 0] }, arms: o.arms || { L: [.25, -.1], R: [.25, -.1] } });
  if (o.under) o.under(fx, y);
  drawStick(ctx, m);
  return { m, head: [fx - .765 * s, y], chest: [fx - .45 * s, y - .125 * s], fx, y, knee: [fx - .16 * s, y - .1 * s] };
}
function kneel(ctx, base, x, s, extra = {}) {
  shadowAt(ctx, x, .28 * s);
  const o = C(base, Object.assign({ x, y: IGY + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] } }, extra));
  return o;
}
function withIK(o, L, R, bend = [1, 1]) { o.arms = { L: L ? { ik: loc(o, L[0], L[1]), bend: bend[0] } : (o.arms && o.arms.L) || [.3, -.1], R: R ? { ik: loc(o, R[0], R[1]), bend: bend[1] } : (o.arms && o.arms.R) || [.3, -.1] }; return o; }
function stand(base, x, s, extra = {}) { return C(base, Object.assign({ x, y: IGY, s, shadow: true, legs: POSE.idle.legs, arms: POSE.idle.arms }, extra)); }
function tap(ctx, x, y, s) {   // wall tap with a running stream
  rrect(ctx, x - s * .5, y - s * .18, s * .9, s * .26, s * .1); fillStroke(ctx, '#b8c2cc', 5);
  rrect(ctx, x + s * .2, y - s * .05, s * .22, s * .32, s * .06); fillStroke(ctx, '#b8c2cc', 5);
  rrect(ctx, x - s * .3, y - s * .38, s * .3, s * .2, s * .06); fillStroke(ctx, '#9aa6b2', 5);
}
function stream(ctx, x0, y0, x1, y1, w) {
  ctx.save(); ctx.beginPath(); ctx.moveTo(x0 - w / 2, y0); ctx.lineTo(x0 + w / 2, y0); ctx.lineTo(x1 + w * .7, y1); ctx.lineTo(x1 - w * .7, y1); ctx.closePath();
  ctx.fillStyle = 'rgba(111,195,245,.85)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#2f7fe0'; ctx.stroke();
  for (let i = 0; i < 3; i++) line(ctx, x0 - w * .2 + i * w * .2, y0 + 10 + i * 8, x1 - w * .3 + i * w * .3, y1 - 12, 2.5, 'rgba(255,255,255,.8)');
  ctx.restore();
}
function autoInjector(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .19, -s * .42, s * .38, s * .84, s * .12); fillStroke(ctx, '#ffffff', 6);
  rrect(ctx, -s * .19, -s * .62, s * .38, s * .24, s * .1); fillStroke(ctx, '#2f7fe0', 6);
  rrect(ctx, -s * .15, s * .38, s * .3, s * .2, s * .08); fillStroke(ctx, '#f28c28', 6);
  rrect(ctx, -s * .1, -s * .3, s * .2, s * .5, s * .04); fillStroke(ctx, '#ffd23a', 4);
  ctx.restore();
}
function blanket(ctx, x, y, w, h, col) { rrect(ctx, x - w / 2, y, w, h, w * .3); fillStroke(ctx, col, 6); ctx.save(); rrect(ctx, x - w / 2, y, w, h, w * .3); ctx.clip(); for (let i = 0; i < 4; i++) line(ctx, x - w, y + 20 + i * 34, x + w, y + 10 + i * 34, 6, 'rgba(255,255,255,.35)'); ctx.restore(); }
function snowflake(ctx, x, y, r) { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; line(ctx, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r, 4, '#ffffff'); } }
function smallLabel(ctx, str, x, y, fill) { label(ctx, str, x, y, 30, fill); }

const ICONS = {
  cpr(ctx) {
    const v0 = { chestX: 262 };
    const k = kneel(ctx, MOM, 262, 280, { face: { eyes: 'normal', mouth: 'flat', browAng: .25 }, arms: { L: [.3, -.1], R: [.3, -.1] } });
    drawStick(ctx, k);
    const v = lying(ctx, 300, 240, SON);
    armOver(ctx, k, -1, v.chest[0] - 6, v.chest[1] - 4, 1); armOver(ctx, k, 1, v.chest[0] + 6, v.chest[1] - 4, -1);
    heart(ctx, 400, 90, 28);
    for (const d of [-1, 1]) line(ctx, v.chest[0] + d * 40, v.chest[1] - 10, v.chest[0] + d * 58, v.chest[1] - 24, 5);
    smallLabel(ctx, '2 a sec', 90, 80, '#e8352e');
  },


  choke(ctx) {
    const o = stand(SAMI, 240, 300, { face: { eyes: 'wide', mouth: 'o', browAng: .4 } });
    withIK(o, [o.x - 10, o.y - .56 * 300], [o.x + 10, o.y - .56 * 300], [-1, -1]);
    drawStick(ctx, o);
    for (const d of [-1, 1]) { line(ctx, 240 + d * 92, 70, 240 + d * 118, 52, 6); line(ctx, 240 + d * 100, 100, 240 + d * 132, 96, 6); }
  },
  baby(ctx) {
    const o = stand(MOM, 170, 280, { face: { eyes: 'normal', mouth: 'flat', browAng: .2 } });
    const arm = [o.x + 120, o.y - .45 * 280];
    o.arms = { L: { ik: loc(o, arm[0] - 10, arm[1]), bend: -1 }, R: { ik: loc(o, arm[0] + 8, arm[1] - 70), bend: -1 } };
    drawStick(ctx, o);
    drawBaby(ctx, arm[0] + 10, arm[1] - 26, 92, { rot: Math.PI / 2 + .35, face: 'back', armA: .2 });
    armOver(ctx, o, 1, arm[0] + 6, arm[1] - 70, -1);
    for (let i = 0; i < 3; i++) line(ctx, arm[0] - 16 + i * 20, arm[1] - 108, arm[0] - 4 + i * 20, arm[1] - 126, 5);
    smallLabel(ctx, 'up to 5', 390, 80, '#e8352e');
  },

  stroke(ctx) {
    const o = stand(UNC, 175, 280, { headTilt: .16, face: { eyes: 'normal', eyesR: 'half', mouth: 'frown', browAng: .1 }, arms: { L: [2.3, .3], R: [.15, -.05] } });
    drawStick(ctx, o);
    const L = ['F', 'A', 'S', 'T'], cols = ['#e8352e', '#f28c28', '#2f7fe0', '#3fa35b'];
    L.forEach((c, i) => { rrect(ctx, 300 + (i % 2) * 78, 70 + Math.floor(i / 2) * 82, 66, 66, 14); fillStroke(ctx, cols[i], 6); text(ctx, c, 333 + (i % 2) * 78, 117 + Math.floor(i / 2) * 82, 44, '#ffffff'); });
  },
  heartattack(ctx) {
    const o = stand(UNC, 200, 290, { face: { eyes: 'squint', mouth: 'frown', browAng: .45 } });
    withIK(o, [o.x - 10, o.y - .48 * 290], [o.x + 26, o.y - .5 * 290], [1, -1]);
    drawStick(ctx, o); sweat(ctx, o.x + 70, o.y - .86 * 290, 1.2);
    heart(ctx, 360, 120, 48, '#e8352e');
    path(ctx, [[352, 82], [370, 108], [348, 126], [366, 152]], false); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  },
  allergy(ctx) {
    const o = stand(KAI, 170, 280, { face: { eyes: 'wide', mouth: 'o', browAng: .35 }, blush: true });
    const thigh = [o.x + 22, o.y - .2 * 280];
    withIK(o, null, [thigh[0] + 34, thigh[1] - 40], [1, 1]);
    drawStick(ctx, o);
    autoInjector(ctx, thigh[0] + 30, thigh[1] - 26, 120, -.45);
    // bee
    ctx.save(); ctx.translate(375, 110); ctx.rotate(-.2);
    ellipse(ctx, -14, -26, 18, 26, -.4); fillStroke(ctx, 'rgba(255,255,255,.9)', 5); ellipse(ctx, 14, -26, 18, 26, .4); fillStroke(ctx, 'rgba(255,255,255,.9)', 5);
    ellipse(ctx, 0, 0, 46, 32); fillStroke(ctx, '#ffd23a', 6); ctx.save(); ellipse(ctx, 0, 0, 46, 32); ctx.clip(); ctx.fillStyle = INK; ctx.fillRect(-14, -40, 11, 80); ctx.fillRect(10, -40, 11, 80); ctx.restore(); ellipse(ctx, 0, 0, 46, 32); fillStroke(ctx, null, 6);
    path(ctx, [[44, -6], [64, 0], [44, 6]]); fillStroke(ctx, INK, 3); circle(ctx, -30, -6, 5); ctx.fillStyle = INK; ctx.fill();
    ctx.restore();
  },

  bleed(ctx) {
    // close-up: a forearm, a white pad, two hands pressing down
    rrect(ctx, 40, 230, 400, 74, 37); fillStroke(ctx, '#ffe0b8', 6);
    ctx.save(); rrect(ctx, 40, 230, 400, 74, 37); ctx.clip(); ctx.fillStyle = '#8cc63f'; ctx.fillRect(330, 220, 140, 100); ctx.restore(); rrect(ctx, 40, 230, 400, 74, 37); fillStroke(ctx, null, 6);
    rrect(ctx, 160, 200, 130, 56, 12); fillStroke(ctx, '#ffffff', 6); line(ctx, 175, 228, 275, 228, 3, '#d9d4cc');
    for (const [hx, sx] of [[200, 120], [250, 330]]) { line(ctx, sx, 40, hx, 196, 16); circle(ctx, hx, 196, 20); ctx.fillStyle = INK; ctx.fill(); }
    for (let i = 0; i < 3; i++) { const ax = 120 + i * 120; line(ctx, ax, 110, ax, 160, 7, '#e8352e'); path(ctx, [[ax - 14, 152], [ax + 14, 152], [ax, 174]]); fillStroke(ctx, '#e8352e', 3); }
    smallLabel(ctx, 'press hard', 380, 80, '#e8352e');
  },

  seizure(ctx) {
    const v = lying(ctx, 270, 300, KAI, { face: { eyes: 'happy', mouth: 'flat' }, arms: { L: [.25, -.1], R: [-2.1, 1.3] }, legs: { L: [.04, 0], R: [-1.0, 1.5] }, under: (fx, y) => pillowProp(ctx, fx - .78 * 300, y + 34, 120, 44) });
    stopwatch(ctx, 380, 105, 58, 47);
  },
  burn(ctx) {
    tap(ctx, 290, 70, 120);
    const o = stand(SON, 200, 290, { face: { eyes: 'squint', mouth: 'flat', browAng: .3 } });
    const hand = [300, 190];
    withIK(o, null, hand, [1, 1]); drawStick(ctx, o);
    stream(ctx, 330, 98, 318, 300, 22);
    smallLabel(ctx, '20 min', 400, 250, '#2f7fe0');
  },
  asthma(ctx) {
    rrect(ctx, 130, 220, 170, 26, 8); fillStroke(ctx, '#c98a52', 6); line(ctx, 145, 246, 145, IGY, 8); line(ctx, 285, 246, 285, IGY, 8); line(ctx, 285, 220, 285, 120, 8);
    const o = C(ZOE, { x: 210, y: 220 + .28 * 250, s: 250, shadow: false, legs: { L: [1.5, -1.6], R: [1.5, -1.6] }, face: { eyes: 'normal', mouth: 'o' } });
    const mouth = [o.x - 8, o.y - .7 * 250];
    withIK(o, [mouth[0] - 26, mouth[1] + 26], [mouth[0] + 30, mouth[1] + 8], [-1, -1]);
    drawStick(ctx, o);
    const ins = (window.inhaler || null);
    ctx.save(); ctx.translate(mouth[0] + 56, mouth[1] + 18); ctx.rotate(-1.4);
    rrect(ctx, -14, -56, 28, 56, 8); fillStroke(ctx, '#2f7fe0', 5); rrect(ctx, -9, -70, 18, 18, 4); fillStroke(ctx, '#dfe8ff', 4); rrect(ctx, -14, -8, 38, 18, 6); fillStroke(ctx, '#2f7fe0', 5);
    ctx.restore();
    smallLabel(ctx, 'sit up', 380, 110, '#2f7fe0');
  },
  faint(ctx) {
    const v = lying(ctx, 230, 280, GRAN, { face: { eyes: 'x', mouth: 'flat' }, legUp: .55 });
    rrect(ctx, 300, IGY - 70, 110, 70, 18); fillStroke(ctx, '#ffd23a', 6);
    curvedArrow(ctx, 380, 150, 60, -2.6, -1.2, '#2f7fe0');
  },
  head(ctx) {
    const o = C(SON, { x: 210, y: IGY - 40 + .28 * 260, s: 260, shadow: false, legs: { L: [1.5, -1.6], R: [1.5, -1.6] }, face: { eyes: 'squint', mouth: 'flat', browAng: .2 } });
    rrect(ctx, 110, IGY - 40, 210, 40, 10); fillStroke(ctx, '#f28c28', 6);
    const hd = [o.x, o.y - .765 * 260];
    withIK(o, null, [hd[0] + 44, hd[1] - 40], [1, -1]); drawStick(ctx, o);
    peasBag(ctx, hd[0] + 40, hd[1] - 46, 90, .5, 1);
    smallLabel(ctx, 'watch 24h', 370, 220, '#8a4fd6');
  },

  hypo(ctx) {
    const o = C(UNC, { x: 200, y: IGY - 40 + .28 * 260, s: 260, shadow: false, legs: { L: [1.5, -1.6], R: [1.5, -1.6] }, face: { eyes: 'normal', mouth: 'flat', browAng: .2 } });
    rrect(ctx, 100, IGY - 40, 210, 40, 10); fillStroke(ctx, '#2f7fe0', 6);
    const mouth = [o.x + 10, o.y - .66 * 260];
    withIK(o, null, [mouth[0] + 40, mouth[1] + 10], [1, -1]); drawStick(ctx, o); sweat(ctx, o.x - 60, o.y - .9 * 260, 1);
    juiceBox(ctx, mouth[0] + 52, mouth[1] + 30, 70);
    sweetsBag(ctx, 390, IGY, 110);
  },
  poison(ctx) {
    podTub(ctx, 120, IGY, 150, .5, 'PODS'); pod(ctx, 240, IGY - 24, 60, .3);
    drawGlass(ctx, 320, IGY, 120, 0); badge(ctx, 350, 170, 34, 'x');
    rrect(ctx, 390, 170, 70, 130, 14); fillStroke(ctx, '#2a2f3a', 6); rrect(ctx, 400, 182, 50, 94, 6); fillStroke(ctx, '#7cc8ff', 3); text(ctx, '911', 425, 238, 20, '#ffffff'); circle(ctx, 425, 288, 6); ctx.fillStyle = '#fff'; ctx.fill();
  },
  eye(ctx) {
    tap(ctx, 300, 70, 120);
    const o = stand(KAI, 220, 290, { lean: .12, headTilt: .5, face: { eyes: 'normal', eyesR: 'squint', mouth: 'flat', browAng: .2 } });
    drawStick(ctx, o);
    stream(ctx, 340, 98, 330, 200, 18);
    smallLabel(ctx, '20 min', 400, 260, '#2f7fe0');
  },
  cold(ctx) {
    const o = C(GRAN, { x: 230, y: IGY - 40 + .28 * 270, s: 270, shadow: false, legs: { L: [1.5, -1.6], R: [1.5, -1.6] }, face: { eyes: 'normal', mouth: 'flat', browAng: .25 } });
    rrect(ctx, 120, IGY - 40, 230, 40, 10); fillStroke(ctx, '#3f9a6b', 6);
    drawStick(ctx, o);
    blanket(ctx, o.x, o.y - .66 * 270, 170, 150, '#e8352e');
    rrect(ctx, 330, 160, 56, 62, 12); fillStroke(ctx, '#ffffff', 6); ctx.beginPath(); ctx.arc(390, 190, 18, -1.3, 1.3); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(346 + i * 14, 150); ctx.quadraticCurveTo(336 + i * 14, 130, 350 + i * 14, 112); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(34,28,34,.45)'; ctx.stroke(); }
    snowflake(ctx, 70, 80, 22); snowflake(ctx, 420, 70, 18); snowflake(ctx, 60, 200, 14);
  },
  sprain(ctx) {
    const o = lying(ctx, 200, 260, SAMI, { face: { eyes: 'normal', mouth: 'smile' }, legUp: .42, under: () => {
      rrect(ctx, 205, IGY - 46, 130, 46, 18); fillStroke(ctx, '#ffffff', 6); rrect(ctx, 213, IGY - 84, 114, 40, 18); fillStroke(ctx, '#f6f2ea', 6); } });
    icePack(ctx, 290, IGY - 118, 66, -.3, 1);
    smallLabel(ctx, '10 min', 400, 70, '#2f7fe0');
  },


};
window.drawIcon = (canvas, id) => {
  const ctx = canvas.getContext('2d'); const k = canvas.width / IW; ctx.setTransform(k, 0, 0, k, 0, 0); ctx.clearRect(0, 0, IW, IH);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  try { ICONS[id](ctx); } catch (e) { console.log('ICON ERR', id, e.message); }
};
