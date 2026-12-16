// Icons for the new cards. Same 480x360 space and helpers as cheat-sheet/icons.js.
function phoneIcon(ctx, x, y, s, num) {
  rrect(ctx, x - s * .28, y - s * .5, s * .56, s, s * .1); fillStroke(ctx, '#2a2f3a', 6);
  rrect(ctx, x - s * .2, y - s * .4, s * .4, s * .7, s * .04); fillStroke(ctx, '#7cc8ff', 3);
  if (num) text(ctx, num, x, y - s * .02, s * .2, '#ffffff');
}
function zig(ctx, x, y, s, col) {   // lightning bolt
  path(ctx, [[x, y - s], [x - s * .45, y + s * .05], [x - s * .05, y + s * .05], [x - s * .25, y + s], [x + s * .45, y - s * .15], [x + s * .05, y - s * .15], [x + s * .25, y - s]]); fillStroke(ctx, col || '#ffd23a', 5);
}
function cloth(ctx, x, y, w, h, col, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, 10); fillStroke(ctx, col, 6); ctx.restore(); }
function glassOf(ctx, x, y, s, col) {   // y = bottom
  path(ctx, [[x - s * .3, y - s], [x + s * .3, y - s], [x + s * .24, y], [x - s * .24, y]]); fillStroke(ctx, 'rgba(220,240,255,.7)', 5);
  path(ctx, [[x - s * .27, y - s * .65], [x + s * .27, y - s * .65], [x + s * .24, y - 3], [x - s * .24, y - 3]]); ctx.fillStyle = col; ctx.fill();
  path(ctx, [[x - s * .3, y - s], [x + s * .3, y - s], [x + s * .24, y], [x - s * .24, y]]); fillStroke(ctx, null, 5);
}
function waves(ctx, y, col) {
  ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= 480; x += 40) ctx.quadraticCurveTo(x + 20, y - 14, x + 40, y);
  ctx.lineTo(480, 360); ctx.lineTo(0, 360); ctx.closePath(); fillStroke(ctx, col, 5);
}
function tweezers(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  path(ctx, [[0, 0], [-s * .08, -s], [s * .02, -s]], true); fillStroke(ctx, '#b8c2cc', 4);
  path(ctx, [[0, 0], [s * .08, -s], [-s * .02, -s]], true); fillStroke(ctx, '#9aa6b2', 4);
  ctx.restore();
}
function tickBug(ctx, x, y, r) {
  for (let i = 0; i < 4; i++) for (const d of [-1, 1]) line(ctx, x + d * r * .5, y - r * .3 + i * r * .25, x + d * r * 1.15, y - r * .5 + i * r * .4, 4);
  ellipse(ctx, x, y + r * .1, r * .6, r * .8); fillStroke(ctx, '#5a3a26', 5);
  circle(ctx, x, y - r * .75, r * .25); fillStroke(ctx, '#3a2a22', 4);
}
function sling(ctx, o, col) {   // triangle sling across the chest
  const s = o.s, sx = o.x, sy = o.y;
  path(ctx, [[sx - .18 * s, sy - .62 * s], [sx + .22 * s, sy - .36 * s], [sx - .14 * s, sy - .34 * s]]); fillStroke(ctx, col, 6);
  line(ctx, sx - .18 * s, sy - .62 * s, sx + .05 * s, sy - .7 * s, 7, col);
}

Object.assign(ICONS, {
  co(ctx) {
    // heater on the left, wavy gas, figure walking out of a door on the right
    rrect(ctx, 40, 200, 110, 118, 12); fillStroke(ctx, '#d9d4cc', 6); for (let i = 0; i < 4; i++) line(ctx, 58, 222 + i * 22, 132, 222 + i * 22, 5, '#9a90a0');
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(70 + i * 30, 190); ctx.bezierCurveTo(50 + i * 30, 160, 100 + i * 30, 140, 75 + i * 30, 100); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(120,110,130,.55)'; ctx.stroke(); }
    rrect(ctx, 330, 80, 120, 238, 8); fillStroke(ctx, '#c98a52', 6); circle(ctx, 350, 210, 7); ctx.fillStyle = INK; ctx.fill();
    const o = stand(UNC, 280, 250, { face: { eyes: 'squint', mouth: 'flat', browAng: .25 }, legs: { L: [.5, -.2], R: [-.35, -.3] } });
    withIK(o, [o.x + 4, o.y - .82 * 250], null, [-1, 1]); drawStick(ctx, o);
    smallLabel(ctx, 'get out', 230, 60, '#e8352e');
  },
  shock(ctx) {
    // a switch-off at the wall: hand on the mains switch, a big tick
    rrect(ctx, 60, 70, 150, 200, 16); fillStroke(ctx, '#f6f2ea', 6);
    rrect(ctx, 95, 110, 80, 120, 10); fillStroke(ctx, '#d9d4cc', 5); rrect(ctx, 110, 170, 50, 46, 8); fillStroke(ctx, '#e8352e', 5);
    text(ctx, 'OFF', 135, 150, 26, INK);
    const o = stand(MOM, 300, 270, { face: { eyes: 'normal', mouth: 'flat', browAng: .3 } });
    withIK(o, [180, 195], null, [1, 1]); drawStick(ctx, o);
    zig(ctx, 420, 150, 46, '#ffd23a'); badge(ctx, 440, 210, 26, 'x');
    smallLabel(ctx, 'mains off', 135, 40, '#f2b51d');
  },
  battery(ctx) {
    // big coin battery + hospital sign
    ellipse(ctx, 150, 220, 100, 34); fillStroke(ctx, '#9aa6b2', 6); rrect(ctx, 50, 170, 200, 50, 4); ctx.fillStyle = '#c3ccd5'; ctx.fill();
    line(ctx, 50, 170, 50, 220, 6); line(ctx, 250, 170, 250, 220, 6); ellipse(ctx, 150, 170, 100, 34); fillStroke(ctx, '#dfe6ee', 6);
    text(ctx, '+', 150, 186, 46, INK); text(ctx, 'CR2032', 150, 214, 20, '#5c5260');
    rrect(ctx, 300, 70, 150, 120, 16); fillStroke(ctx, '#e8352e', 6); text(ctx, 'A&E', 375, 125, 40, '#ffffff'); text(ctx, 'NOW', 375, 170, 30, '#ffd23a');
    stopwatch(ctx, 375, 265, 44, 5);
  },
  panic(ctx) {
    const a = stand(ZOE, 160, 270, { face: { eyes: 'wide', mouth: 'o', browAng: .35 } }); withIK(a, [a.x + 12, a.y - .5 * 270], null, [1, 1]); drawStick(ctx, a);
    const b = stand(KAI, 320, 270, { face: { eyes: 'happy', mouth: 'smile' }, flip: -1 }); withIK(b, [a.x + 60, a.y - .66 * 270], null, [1, 1]); drawStick(ctx, b);
    heart(ctx, 240, 70, 26, '#ff4d6d');
    smallLabel(ctx, 'in... out', 400, 60, '#20a39a');
  },
  tooth(ctx) {
    // tooth held by the top over a glass of milk
    ctx.save(); ctx.translate(170, 150);
    path(ctx, [[-50, -40], [50, -40], [45, 10], [22, 70], [8, 20], [-8, 20], [-22, 70], [-45, 10]]); fillStroke(ctx, '#ffffff', 7);
    ctx.restore();
    for (const d of [-1, 1]) { line(ctx, 170 + d * 70, 40, 170 + d * 44, 104, 16); circle(ctx, 170 + d * 44, 104, 18); ctx.fillStyle = INK; ctx.fill(); }
    glassOf(ctx, 360, 318, 170, '#ffffff'); text(ctx, 'MILK', 360, 250, 26, '#2f7fe0');
    badge(ctx, 170, 280, 26, 'check');
  },
  crash(ctx) {
    // car with hazard light + phone
    rrect(ctx, 40, 190, 280, 90, 30); fillStroke(ctx, '#2f7fe0', 6);
    path(ctx, [[90, 190], [130, 130], [240, 130], [280, 190]]); fillStroke(ctx, '#2f7fe0', 6);
    path(ctx, [[110, 186], [140, 145], [180, 145], [180, 186]]); fillStroke(ctx, '#bfe8ff', 5); path(ctx, [[195, 186], [195, 145], [235, 145], [262, 186]]); fillStroke(ctx, '#bfe8ff', 5);
    for (const x of [100, 260]) { circle(ctx, x, 288, 32); fillStroke(ctx, '#2a2f3a', 6); circle(ctx, x, 288, 12); ctx.fillStyle = '#b8c2cc'; ctx.fill(); }
    burst(ctx, 60, 120, 34, 9, '#ffd23a', 3, .55);
    phoneIcon(ctx, 410, 200, 160, '999');
    smallLabel(ctx, 'safe? call', 380, 60, '#e8352e');
  },
  bone(ctx) {
    // forearm resting on a cushion, hand supporting it
    rrect(ctx, 60, 230, 360, 80, 36); fillStroke(ctx, '#ffd23a', 6); line(ctx, 90, 270, 390, 270, 3, 'rgba(34,28,34,.25)');
    ctx.save(); ctx.translate(240, 200); ctx.rotate(-.05); rrect(ctx, -170, -26, 300, 52, 26); fillStroke(ctx, '#ffe0b8', 6);
    ctx.save(); rrect(ctx, -170, -26, 300, 52, 26); ctx.clip(); ctx.fillStyle = '#d0508f'; ctx.fillRect(-180, -40, 90, 80); ctx.restore(); rrect(ctx, -170, -26, 300, 52, 26); fillStroke(ctx, null, 6);
    circle(ctx, 150, 0, 32); fillStroke(ctx, '#ffe0b8', 6); ctx.restore();
    line(ctx, 210, 150, 230, 180, 6, '#e8352e'); line(ctx, 230, 150, 210, 180, 6, '#e8352e');
    smallLabel(ctx, 'support it', 240, 70, '#f28c28');
  },
  shoulder(ctx) {
    const o = stand(MOM, 210, 290, { face: { eyes: 'squint', mouth: 'flat', browAng: .3 } });
    withIK(o, [o.x + 60, o.y - .45 * 290], [o.x + 40, o.y - .47 * 290], [-1, 1]); drawStick(ctx, o);
    sling(ctx, o, '#ffffff');
    icePack(ctx, 360, 130, 70, -.3, 1);
    smallLabel(ctx, 'sling', 380, 250, '#d0508f');
  },
  blackeye(ctx) {
    const o = stand(UNC, 190, 290, { face: { eyes: 'normal', eyesR: 'squint', mouth: 'flat', browAng: .15 } });
    const hd = [o.x, o.y - .765 * 290];
    withIK(o, null, [hd[0] + 40, hd[1] - 4], [1, -1]); drawStick(ctx, o);
    peasBag(ctx, hd[0] + 44, hd[1] - 6, 80, .3, 1);
    smallLabel(ctx, '10-20 min', 380, 230, '#6c3fc0');
  },
  dehyd(ctx) {
    const o = C(GRAN, { x: 200, y: IGY - 40 + .28 * 260, s: 260, shadow: false, legs: { L: [1.5, -1.6], R: [1.5, -1.6] }, face: { eyes: 'half', mouth: 'flat', browAng: .2 } });
    rrect(ctx, 100, IGY - 40, 210, 40, 10); fillStroke(ctx, '#3f9a6b', 6);
    const mouth = [o.x + 10, o.y - .66 * 260];
    withIK(o, null, [mouth[0] + 36, mouth[1] + 16], [1, -1]); drawStick(ctx, o);
    glassOf(ctx, mouth[0] + 50, mouth[1] + 60, 60, 'rgba(111,195,245,.9)');
    smallLabel(ctx, 'small sips', 380, 80, '#3d8fd1');
  },
  tick(ctx) {
    rrect(ctx, 30, 220, 420, 90, 44); fillStroke(ctx, '#ffe0b8', 6);
    tickBug(ctx, 220, 200, 30);
    tweezers(ctx, 220, 160, 150, -.1);
    curvedArrow(ctx, 300, 140, 50, 2.2, 3.8, '#3fa35b');
    smallLabel(ctx, 'pull up slowly', 340, 60, '#3fa35b');
  },
  dog(ctx) {
    // tap and soap over a hand
    tap(ctx, 260, 70, 120); stream(ctx, 290, 98, 280, 240, 20);
    rrect(ctx, 120, 230, 260, 60, 30); fillStroke(ctx, '#ffe0b8', 6);
    rrect(ctx, 380, 220, 70, 46, 16); fillStroke(ctx, '#bfe8ff', 5); for (let i = 0; i < 3; i++) { circle(ctx, 390 + i * 22, 206 - (i % 2) * 10, 9); fillStroke(ctx, '#ffffff', 3); }
    smallLabel(ctx, 'soap + water', 120, 70, '#c98a52');
  },
  jelly(ctx) {
    waves(ctx, 250, '#7cc8ff');
    ctx.save(); ctx.translate(140, 140);
    ctx.beginPath(); ctx.arc(0, 0, 70, Math.PI, 0); ctx.closePath(); fillStroke(ctx, 'rgba(240,160,220,.9)', 6);
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 25, 0); ctx.bezierCurveTo(-60 + i * 25, 40, -40 + i * 25, 70, -50 + i * 25, 110); ctx.lineWidth = 5; ctx.strokeStyle = '#d0508f'; ctx.stroke(); }
    circle(ctx, -22, -24, 6); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 22, -24, 6); ctx.fill();
    ctx.restore();
    rrect(ctx, 290, 90, 150, 100, 18); fillStroke(ctx, '#ffffff', 6); text(ctx, '30', 365, 145, 46, '#e8352e'); text(ctx, 'min warm', 365, 178, 22, INK);
    smallLabel(ctx, 'seawater', 365, 290, '#2f7fe0');
  },
  snake(ctx) {
    // zigzag snake slithering away + phone
    ctx.beginPath(); ctx.moveTo(40, 290); for (let i = 0; i < 6; i++) ctx.quadraticCurveTo(70 + i * 40, i % 2 ? 250 : 320, 90 + i * 40, 290);
    ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 24; ctx.strokeStyle = '#8b7a4a'; ctx.stroke();
    ellipse(ctx, 340, 284, 30, 20); fillStroke(ctx, '#8b7a4a', 6); circle(ctx, 350, 278, 5); ctx.fillStyle = INK; ctx.fill();
    line(ctx, 368, 288, 386, 292, 4, '#e8352e');
    phoneIcon(ctx, 400, 140, 150, '999'); badge(ctx, 120, 120, 30, 'x'); text(ctx, 'suck?', 120, 190, 30, INK);
  },
  frost(ctx) {
    const o = stand(ZOE, 200, 290, { face: { eyes: 'normal', mouth: 'flat', browAng: .25 } });
    withIK(o, [o.x + 26, o.y - .6 * 290], [o.x - 26, o.y - .6 * 290], [-1, 1]); drawStick(ctx, o);
    snowflake(ctx, 70, 80, 24); snowflake(ctx, 410, 60, 18); snowflake(ctx, 60, 220, 14);
    rrect(ctx, 320, 220, 130, 90, 20); fillStroke(ctx, '#bfe8ff', 6); text(ctx, 'WARM', 385, 260, 24, '#f28c28'); text(ctx, 'not hot', 385, 290, 18, INK);
    smallLabel(ctx, 'armpits', 360, 140, '#3d8fd1');
  },
  ice(ctx) {
    // frozen pond with a hole, figure on bank reaching with a branch
    ellipse(ctx, 300, 300, 200, 50); fillStroke(ctx, '#dff3ff', 6);
    ellipse(ctx, 340, 300, 56, 20); fillStroke(ctx, '#2f7fe0', 5);
    circle(ctx, 340, 280, 22); fillStroke(ctx, '#ffe0b8', 5);
    line(ctx, 320, 282, 300, 254, 8); line(ctx, 360, 282, 380, 250, 8);
    const o = stand(SON, 90, 260, { face: { eyes: 'normal', mouth: 'flat', browAng: .3 }, lean: -.15 });
    withIK(o, [o.x + 70, o.y - .55 * 260], [o.x + 60, o.y - .5 * 260], [1, 1]); drawStick(ctx, o);
    line(ctx, 140, 175, 300, 250, 10, '#8b5a2b');
    smallLabel(ctx, "reach, don't go", 290, 60, '#2f7fe0');
  },
});
