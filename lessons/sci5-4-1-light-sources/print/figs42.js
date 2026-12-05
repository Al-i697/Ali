/* Illustrations for the printable sheets of lesson 4-2 «المرايا» (mirrors, reflection, the periscope). Same flat colour style as figs.js (lesson 4-1).
   Every function returns {w,h,svg}. Option  key  = the teacher's copy (answers drawn on the figure). */
'use strict';
const H = require('./figs.js').H;
const { wrap, st, arrow, badge, ring, girl, man, boy, pendant, glowDefs, INK, OR, BL, GREEN, PURPLE, LILAC, SKIN, SKIN2, HAIR, FONT } = H;

/* ---------- small helpers ---------- */
function pill(x, y, w, h, text, fs) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + fs * 0.36) + '" text-anchor="middle" font-family="' + FONT + '" font-weight="700" font-size="' + fs + '" fill="' + INK + '">' + text + '</text>';
}
function leader(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><circle cx="' + x2 + '" cy="' + y2 + '" r="6.5" fill="' + INK + '" stroke="#fff" stroke-width="2.5"/>'; }
function gtext(x, y, t, fs, col, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-family="' + FONT + '" font-weight="800" font-size="' + (fs || 30) + '" fill="' + (col || GREEN) + '">' + t + '</text>'; }
function gbox(x, y, w, h, text, tx, ty, key) {   /* an empty writing box with a leader (a green answer on the teacher's copy) */
  return leader(x + w / 2, y + h / 2, tx, ty) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="' + PURPLE + '" stroke-width="3.5" stroke-dasharray="9 7"/>' + (key ? gtext(x + w / 2, y + h / 2 + 11, text, 31) : '');
}
function soccer(cx, cy, r) {
  var p = [], k, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff"' + st(4) + '/>';
  for (k = 0; k < 5; k++) { var a = -Math.PI / 2 + k * 2 * Math.PI / 5; p.push((cx + Math.cos(a) * r * 0.34).toFixed(1) + ',' + (cy + Math.sin(a) * r * 0.34).toFixed(1)); }
  s += '<polygon points="' + p.join(' ') + '" fill="' + INK + '"/>';
  for (k = 0; k < 5; k++) { var b = -Math.PI / 2 + k * 2 * Math.PI / 5; s += '<line x1="' + (cx + Math.cos(b) * r * 0.34).toFixed(1) + '" y1="' + (cy + Math.sin(b) * r * 0.34).toFixed(1) + '" x2="' + (cx + Math.cos(b) * r * 0.78).toFixed(1) + '" y2="' + (cy + Math.sin(b) * r * 0.78).toFixed(1) + '" stroke="' + INK + '" stroke-width="3.5"/><circle cx="' + (cx + Math.cos(b) * r * 0.92).toFixed(1) + '" cy="' + (cy + Math.sin(b) * r * 0.92).toFixed(1) + '" r="' + (r * 0.17).toFixed(1) + '" fill="' + INK + '"/>'; }
  return s;
}
function duck(cx, cy, s, op, flip, vflip) {
  var f = flip ? -1 : 1, v = vflip ? -1 : 1;
  return '<g opacity="' + (op == null ? 1 : op) + '" transform="translate(' + cx + ' ' + cy + ') scale(' + (s * f) + ' ' + (s * v) + ')">' +
    '<ellipse cx="0" cy="0" rx="36" ry="27" fill="#ffd43b"' + st(4) + '/><circle cx="26" cy="-30" r="19" fill="#ffd43b"' + st(4) + '/>' +
    '<path d="M42 -32L62 -26L42 -20Z" fill="#ff922b"' + st(3.5) + '/><circle cx="32" cy="-36" r="3.6" fill="' + INK + '"/>' +
    '<path d="M-20 -4Q-4 -20 14 -2Q-2 14 -20 -4Z" fill="#fab005"' + st(3.2) + '/><path d="M-34 -8l-10 -8" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>';
}
function eye(cx, cy, s, flip) {
  var f = flip ? -1 : 1;
  return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + (s * f) + ' ' + s + ')"><path d="M-34 0Q0 -30 34 0Q0 30 -34 0Z" fill="#fff"' + st(4) + '/><circle cx="-2" cy="0" r="13" fill="#3b8fd4"' + st(3) + '/><circle cx="-2" cy="0" r="6" fill="' + INK + '"/><circle cx="-6" cy="-4" r="3" fill="#fff"/>' +
    '<path d="M-24 -14l-8 -12M-8 -22l-3 -14M10 -22l4 -14" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/></g>';
}
function mirrorBar(x1, x2, y, hatch) {   /* a plane mirror seen from the side: a shiny strip with a hatched back */
  var h = '', x;
  if (hatch !== false) for (x = x1 + 14; x <= x2; x += 17) h += '<line x1="' + x + '" y1="' + (y + 15) + '" x2="' + (x - 11) + '" y2="' + (y + 33) + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
  return h + '<rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="15" rx="5" fill="url(#silver)"' + st(4) + '/><path d="M' + (x1 + 10) + ' ' + (y + 5) + 'H' + (x2 - 10) + '" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>';
}
function silverDefs() { return '<linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7ff"/><stop offset=".5" stop-color="#b8c4dc"/><stop offset="1" stop-color="#8f9cba"/></linearGradient>'; }
/* a straight ray with a small arrowhead at its middle (dir = 1 points toward the end, -1 toward the start) and an optional head at the end */
function mid(x1, y1, x2, y2, col, w, dir, endHead) {
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L * dir, uy = dy / L * dir, mx = x1 + dx * 0.5, my = y1 + dy * 0.5, s = 15;
  var o = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>';
  o += '<polygon points="' + (mx + ux * s).toFixed(1) + ',' + (my + uy * s).toFixed(1) + ' ' + (mx - ux * s - uy * s * 0.75).toFixed(1) + ',' + (my - uy * s + ux * s * 0.75).toFixed(1) + ' ' + (mx - ux * s + uy * s * 0.75).toFixed(1) + ',' + (my - uy * s - ux * s * 0.75).toFixed(1) + '" fill="' + col + '"/>';
  if (endHead) { var ex = x2, ey = y2, d = endHead; o += '<polygon points="' + ex + ',' + ey + ' ' + (ex - dx / L * d * 22 - dy / L * d * 12).toFixed(1) + ',' + (ey - dy / L * d * 22 + dx / L * d * 12).toFixed(1) + ' ' + (ex - dx / L * d * 22 + dy / L * d * 12).toFixed(1) + ',' + (ey - dy / L * d * 22 - dx / L * d * 12).toFixed(1) + '" fill="' + col + '"/>'; }
  return o;
}

/* ================= CA1 · which figure shows how Suad sees the ball? (two cards side by side) ================= */
function mirrorDuo(o) {
  o = o || {}; var key = !!o.key, W = 1120, Hh = 420, i = '', defs = glowDefs();
  function card(x, right) {   /* right = the correct one */
    var g = '<clipPath id="cc' + x + '"><rect x="' + x + '" y="0" width="540" height="' + Hh + '" rx="28"/></clipPath><g clip-path="url(#cc' + x + ')"><rect x="' + x + '" y="0" width="540" height="' + Hh + '" fill="#fff3df"/>';
    g += '<rect x="' + x + '" y="352" width="540" height="70" fill="#e9d2a8"/><rect x="' + x + '" y="348" width="540" height="8" fill="#d6b883"/>';
    g += girl(x + 110, 226, 38, 420);
    g += pendant(x + 372, 18, 0.95, true);
    g += '<ellipse cx="' + (x + 420) + '" cy="338" rx="40" ry="9" fill="#000" opacity=".12"/>' + soccer(x + 420, 296, 42);
    g += pill(x + 440, 40, 84, 38, 'مصباح', 22) + pill(x + 452, 352, 70, 36, 'كرة', 22) + pill(x + 16, 372, 84, 36, 'سعاد', 22);
    var lamp = [x + 372, 120], ball = [x + 404, 258], ey = [x + 150, 224];
    if (right) {
      g += key ? arrow(lamp[0], lamp[1] + 14, ball[0], ball[1] - 8, OR, 9) + arrow(ball[0] - 36, ball[1] + 40, ey[0] + 10, ey[1] + 4, BL, 9) : arrow(lamp[0], lamp[1] + 14, ball[0], ball[1] - 8, INK, 7) + arrow(ball[0] - 36, ball[1] + 40, ey[0] + 10, ey[1] + 4, INK, 7);
    } else {
      g += arrow(ball[0], ball[1] - 8, lamp[0], lamp[1] + 14, INK, 7) + arrow(ey[0] + 10, ey[1] + 4, ball[0] - 44, ball[1] + 34, INK, 7);
    }
    return g + '</g><rect x="' + (x + 3) + '" y="3" width="534" height="' + (Hh - 6) + '" rx="26" fill="none" stroke="' + LILAC + '" stroke-width="6"/>';
  }
  i += card(580, true) + card(0, false);   /* the right-hand card is the first one in an Arabic sheet */
  i += badge(628, 48, '1', 22) + badge(48, 48, '2', 22);
  if (key) i += ring(628, 48, 29);
  return { w: W, h: Hh, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '"><defs>' + defs + '</defs>' + i + '</svg>' };
}

/* ================= CA2 · a ray falls on a plane mirror ================= */
function mirror1(o) {
  o = o || {}; var key = !!o.key, w = 700, h = 440, i = '';
  var defs = silverDefs() + '<linearGradient id="bgm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f3ff"/><stop offset="1" stop-color="#d4e6fb"/></linearGradient>';
  i += '<rect width="' + w + '" height="' + h + '" fill="url(#bgm)"/>';
  i += '<rect y="360" width="' + w + '" height="80" fill="#cfd9ee"/>';
  i += mirrorBar(40, 660, 318);
  i += '<text x="86" y="300" font-family="' + FONT + '" font-weight="800" font-size="30" fill="' + INK + '">مرآة</text>';
  /* the incident ray: from the point A to the mirror at O */
  i += arrow(150, 70, 340, 300, OR, 10);
  i += '<circle cx="136" cy="54" r="22" fill="#fff"' + st(4) + '/><text x="136" y="64" text-anchor="middle" font-family="' + FONT + '" font-weight="800" font-size="28" fill="' + INK + '">A</text>';
  i += '<circle cx="344" cy="318" r="8" fill="' + INK + '"/>';
  if (key) {
    i += arrow(350, 304, 540, 80, BL, 10);
    i += gbox(24, 150, 196, 62, 'شعاع ساقط', 258, 202, true) + gbox(506, 130, 176, 62, 'شعاع منعكس', 480, 152, true);
  }
  return wrap(w, h, '#fff', i, defs);
}

/* ================= CA3 · two mirrors at a right angle (top view), a toy duck and its three images ================= */
function mirrors2(o) {
  o = o || {}; var w = 700, h = 500, i = '', cx = 260, cy = 310, k, sc = 0.9;
  var defs = silverDefs();
  i += '<rect width="' + w + '" height="' + h + '" fill="#f1ecff"/>';
  i += '<rect x="' + (cx - 14) + '" y="50" width="14" height="' + (cy - 50 + 14) + '" rx="4" fill="url(#silver)"' + st(4) + '/>';
  i += '<rect x="' + (cx - 14) + '" y="' + cy + '" width="' + (w - cx - 50) + '" height="14" rx="4" fill="url(#silver)"' + st(4) + '/>';
  for (k = 66; k < cy; k += 22) i += '<line x1="' + (cx - 14) + '" y1="' + k + '" x2="' + (cx - 32) + '" y2="' + (k + 10) + '" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>';
  for (k = cx + 24; k < w - 56; k += 22) i += '<line x1="' + k + '" y1="' + (cy + 14) + '" x2="' + (k - 10) + '" y2="' + (cy + 32) + '" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>';
  var px = cx - 7, py = cy + 7, tx = 400, ty = 205;   /* mirror planes and the toy */
  i += duck(tx, ty, sc, 1, false);
  i += duck(2 * px - tx, ty, sc, 0.4, true);
  i += duck(tx, 2 * py - ty, sc, 0.4, false, true);
  i += duck(2 * px - tx, 2 * py - ty, sc, 0.4, true, true);
  i += '<path d="M' + (cx + 4) + ' ' + (cy - 46) + 'L' + (cx + 46) + ' ' + (cy - 46) + 'L' + (cx + 46) + ' ' + (cy - 2) + '" fill="none" stroke="' + PURPLE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  i += '<circle cx="' + (cx + 22) + '" cy="' + (cy - 22) + '" r="4" fill="' + PURPLE + '"/>';
  i += '<text x="' + (cx + 62) + '" y="' + (cy - 20) + '" font-family="' + FONT + '" font-weight="800" font-size="27" fill="' + PURPLE + '">زاوية قائمة</text>';
  i += '<text x="' + (cx + 22) + '" y="62" font-family="' + FONT + '" font-weight="800" font-size="26" fill="' + INK + '">مرآة 1</text>';
  i += '<text x="' + (w - 56) + '" y="' + (cy - 14) + '" text-anchor="end" font-family="' + FONT + '" font-weight="800" font-size="26" fill="' + INK + '">مرآة 2</text>';
  return wrap(w, h, '#f1ecff', i, defs);
}

/* ================= CA4 · which figure shows the correct path of a light ray at a mirror? (four cells) ================= */
function mirrorPaths(o) {
  o = o || {}; var key = !!o.key, W = 800, Hh = 560, i = '', defs = silverDefs(), CW = 380, CH = 262, OKCELL = 3;
  var cells = [[10, 10], [410, 10], [10, 288], [410, 288]];
  function cell(n, x, y) {
    var g = '<clipPath id="pc' + n + '"><rect x="' + x + '" y="' + y + '" width="' + CW + '" height="' + CH + '" rx="26"/></clipPath><g clip-path="url(#pc' + n + ')">' +
      '<rect x="' + x + '" y="' + y + '" width="' + CW + '" height="' + CH + '" fill="#f7f5ff"/>';
    var my = y + 188, ox = x + 190, S = 120, good = (n === OKCELL), col1 = INK, col2 = INK;
    if (key && good) { col1 = OR; col2 = BL; }
    g += mirrorBar(x + 30, x + CW - 30, my, true);
    g += '<text x="' + (x + 44) + '" y="' + (my - 14) + '" font-family="' + FONT + '" font-weight="800" font-size="24" fill="' + INK + '">مرآة</text>';
    if (n === 1) {          /* the incident ray points away from the mirror */
      g += mid(ox - S, my - S, ox, my, INK, 6, -1, 0) + mid(ox, my, ox + S, my - S, INK, 6, 1, 0.9);
    } else if (n === 2) {   /* both arrows point toward the mirror */
      g += mid(ox - S, my - S, ox, my, INK, 6, 1, 0) + mid(ox, my, ox + S, my - S, INK, 6, -1, 0);
    } else if (n === 3) {   /* the correct path */
      g += good && key ? mid(ox - S, my - S, ox, my, col1, 7, 1, 0) + mid(ox, my, ox + S, my - S, col2, 7, 1, 1) : mid(ox - S, my - S, ox, my, INK, 6, 1, 0) + mid(ox, my, ox + S, my - S, INK, 6, 1, 1);
    } else {                // the ray goes straight through the mirror
      g += mid(ox - S, my - S, ox + 62, my + 62, INK, 6, 1, 1);
    }
    g += '<circle cx="' + ox + '" cy="' + my + '" r="5" fill="' + INK + '"/>';
    return g + '</g><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (CW - 4) + '" height="' + (CH - 4) + '" rx="26" fill="none" stroke="' + (key && good ? GREEN : LILAC) + '" stroke-width="' + (key && good ? 8 : 6) + '"/>';
  }
  cells.forEach(function (c, k) { i += cell(k + 1, c[0], c[1]); });
  cells.forEach(function (c, k) { i += badge(c[0] + CW - 34, c[1] + 34, String(k + 1), 22); });
  return { w: W, h: Hh, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '"><defs>' + defs + '</defs>' + i + '</svg>' };
}

/* ================= CA5 · the man, the plane mirror and the lamp ================= */
function mirrorMan(o) {
  o = o || {}; var key = !!o.key, w = 780, h = 460, i = '', mx = 430;
  var defs = silverDefs() + glowDefs();
  i += '<rect y="380" width="' + w + '" height="80" fill="#e9d2a8"/><rect y="376" width="' + w + '" height="8" fill="#d6b883"/>';
  /* the plane mirror (upright, side view) */
  i += '<rect x="' + (mx - 8) + '" y="70" width="16" height="320" rx="5" fill="url(#silver)"' + st(4) + '/>';
  for (var k = 90; k < 380; k += 24) i += '<line x1="' + (mx + 8) + '" y1="' + k + '" x2="' + (mx + 24) + '" y2="' + (k + 12) + '" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>';
  i += '<text x="' + mx + '" y="54" text-anchor="middle" font-family="' + FONT + '" font-weight="800" font-size="27" fill="' + INK + '">مرآة مستوية</text>';
  /* the man, and his image in the mirror */
  i += '<g transform="translate(' + (2 * mx) + ' 0) scale(-1 1)" opacity=".55">' + man(200, 252, 40) + '</g>';
  i += man(200, 252, 40);
  /* the lamp */
  i += pendant(96, 4, 0.9, true) + '<text x="150" y="62" font-family="' + FONT + '" font-weight="800" font-size="25" fill="' + INK + '">مصدر ضوء</text>';
  if (key) {
    i += arrow(112, 100, 196, 196, OR, 9) + arrow(250, 286, 412, 268, OR, 9) + arrow(412, 226, 242, 246, BL, 9);
    i += badge(196, 140, '1', 20) + badge(330, 308, '2', 20) + badge(330, 196, '3', 20);
  }
  return wrap(w, h, '#fff7e8', i, defs);
}

/* ---------- the periscope tube: an upper arm, a vertical arm, a lower arm; a mirror at each bend ----------
   o: vx (centre x of the vertical arm), yT / yB (centre y of the upper / lower arm), xL (left end), xR (right end), tw (channel width), mirror '\\' or '/'. Returns {svg, ...points} */
function zTube(o) {
  var vx = o.vx, yT = o.yT, yB = o.yB, xL = o.xL, xR = o.xR, tw = o.tw, pad = 15, r = [];
  var arms = o.flip
    ? [[vx - tw / 2, yT - tw / 2, xR - (vx - tw / 2), tw], [vx - tw / 2, yT - tw / 2, tw, yB - yT + tw], [xL, yB - tw / 2, vx + tw / 2 - xL, tw]]
    : [[xL, yT - tw / 2, vx + tw / 2 - xL, tw], [vx - tw / 2, yT - tw / 2, tw, yB - yT + tw], [vx - tw / 2, yB - tw / 2, xR - (vx - tw / 2), tw]];
  var s = '', col = o.color || '#4f9bd9';
  arms.forEach(function (a) { s += '<rect x="' + (a[0] - pad) + '" y="' + (a[1] - pad) + '" width="' + (a[2] + 2 * pad) + '" height="' + (a[3] + 2 * pad) + '" rx="10" fill="' + INK + '" stroke="' + INK + '" stroke-width="8" stroke-linejoin="round"/>'; });
  arms.forEach(function (a) { s += '<rect x="' + (a[0] - pad) + '" y="' + (a[1] - pad) + '" width="' + (a[2] + 2 * pad) + '" height="' + (a[3] + 2 * pad) + '" rx="10" fill="' + col + '"/>'; });
  arms.forEach(function (a) { s += '<rect x="' + a[0] + '" y="' + a[1] + '" width="' + a[2] + '" height="' + a[3] + '" fill="#eef4ff"/>'; });
  /* a lighter band on the casing */
  arms.forEach(function (a) { s += '<rect x="' + (a[0] - pad + 4) + '" y="' + (a[1] - pad + 4) + '" width="' + (a[2] + 2 * pad - 8) + '" height="5" rx="2.5" fill="#fff" opacity=".4"/>'; });
  return s;
}
function tubeMirror(cx, cy, L, back, green) {   /* back = true draws '\\' (top-left to bottom-right); false draws '/' */
  var d = L * 0.7, x1 = cx - d, y1 = back ? cy - d : cy + d, x2 = cx + d, y2 = back ? cy + d : cy - d;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (green ? '#fff' : INK) + '" stroke-width="19" stroke-linecap="round"/>' +
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (green ? GREEN : '#b8c4dc') + '" stroke-width="11" stroke-linecap="round"/>' +
    (green ? '' : '<line x1="' + (x1 + 6) + '" y1="' + (y1 + (back ? 6 : -6)) + '" x2="' + (x2 - 14) + '" y2="' + (y2 - (back ? 14 : -14)) + '" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>');
}
function bat(cx, cy, s) {
  return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')"><path d="M0 -4C-14 -26 -44 -30 -62 -8C-52 -10 -44 -4 -40 8C-30 0 -20 4 -14 14C-10 8 -4 8 0 14C4 8 10 8 14 14C20 4 30 0 40 8C44 -4 52 -10 62 -8C44 -30 14 -26 0 -4Z" fill="#6f4db3"' + st(3.6) + '/>' +
    '<ellipse cx="0" cy="2" rx="12" ry="18" fill="#5a3b9a"' + st(3.6) + '/><path d="M-10 -14L-14 -30L-2 -18M10 -14L14 -30L2 -18" fill="#5a3b9a"' + st(3) + '/><circle cx="-4.5" cy="-2" r="3" fill="#fff"/><circle cx="4.5" cy="-2" r="3" fill="#fff"/></g>';
}
function apple(cx, cy, r) {
  return '<path d="M' + cx + ' ' + (cy - r * 0.55) + 'C' + (cx - r * 0.2) + ' ' + (cy - r * 1.05) + ' ' + (cx - r * 1.2) + ' ' + (cy - r * 0.8) + ' ' + (cx - r) + ' ' + (cy + r * 0.1) + 'C' + (cx - r * 0.8) + ' ' + (cy + r * 1) + ' ' + (cx - r * 0.2) + ' ' + (cy + r * 1.1) + ' ' + cx + ' ' + (cy + r * 0.92) + 'C' + (cx + r * 0.2) + ' ' + (cy + r * 1.1) + ' ' + (cx + r * 0.8) + ' ' + (cy + r) + ' ' + (cx + r) + ' ' + (cy + r * 0.1) + 'C' + (cx + r * 1.2) + ' ' + (cy - r * 0.8) + ' ' + (cx + r * 0.2) + ' ' + (cy - r * 1.05) + ' ' + cx + ' ' + (cy - r * 0.55) + 'Z" fill="#e03131"' + st(4) + '/>' +
    '<path d="M' + cx + ' ' + (cy - r * 0.5) + 'q2-' + (r * 0.5) + ' ' + (r * 0.3) + '-' + (r * 0.7) + '" fill="none" stroke="#5c3a1e" stroke-width="5" stroke-linecap="round"/><path d="M' + (cx + r * 0.3) + ' ' + (cy - r * 0.85) + 'q' + (r * 0.5) + '-' + (r * 0.4) + ' ' + (r * 0.8) + '-' + (r * 0.1) + 'q-' + (r * 0.3) + ' ' + (r * 0.5) + '-' + (r * 0.8) + ' ' + (r * 0.1) + 'Z" fill="#40a02b"' + st(3) + '/>' +
    '<path d="M' + (cx - r * 0.6) + ' ' + (cy - r * 0.1) + 'q0-' + (r * 0.4) + ' ' + (r * 0.3) + '-' + (r * 0.5) + '" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
}

/* ================= CH2 · the periscope: arrange the reflections ================= */
function periSeq(o) {
  o = o || {}; var key = !!o.key, w = 740, h = 440, i = '', vx = 480, yT = 150, yB = 320, xL = 170, xR = 610, tw = 70;
  i += '<rect width="' + w + '" height="' + h + '" fill="#eef4ff"/>';
  i += zTube({ vx: vx, yT: yT, yB: yB, xL: xL, xR: xR, tw: tw, color: '#5aa9e6' });
  i += tubeMirror(vx, yT, tw * 0.7, true) + tubeMirror(vx, yB, tw * 0.7, true);
  i += bat(78, yT, 0.9) + eye(676, yB, 0.95, true);
  /* the path of the light that comes from the bat (given in the figure, as in the worksheet) */
  i += arrow(196, yT, vx - 26, yT, INK, 7) + arrow(vx, yT + 30, vx, yB - 30, INK, 7) + arrow(vx + 30, yB, xR - 8, yB, INK, 7);
  i += pill(150, 26, 190, 40, 'مرآة علوية', 25) + leader(330, 66, vx - 12, yT - 14);
  i += pill(140, 372, 190, 40, 'مرآة سفلية', 25) + leader(300, 372, vx - 12, yB + 14);
  if (key) i += badge(330, 118, '2', 21) + badge(530, 236, '3', 21) + badge(540, 366, '4', 21);
  return wrap(w, h, '#eef4ff', i, glowDefs());
}

/* ================= CH3 · Fatima looks at her toy through a bent tube: where do the mirrors go? ================= */
function periTube(o) {
  o = o || {}; var key = !!o.key, w = 740, h = 470, i = '', vx = 340, yT = 120, yB = 340, xL = 150, xR = 600, tw = 74;
  i += '<rect width="' + w + '" height="' + h + '" fill="#fff4e2"/><rect y="410" width="' + w + '" height="60" fill="#e9d2a8"/>';
  i += zTube({ vx: vx, yT: yT, yB: yB, xL: xL, xR: xR, tw: tw, flip: true, color: '#e6a23c' });
  /* the toy on the left, the eye on the right */
  i += duck(66, yB + 8, 1, 1, false) + eye(676, yT, 0.95, true);
  i += pill(150, 410, 150, 40, 'أنبوب', 26).replace('y="410"', 'y="418"') + leader(230, 420, 230, yB + 36);
  if (key) {
    i += tubeMirror(vx, yB, tw * 0.7, false, true) + tubeMirror(vx, yT, tw * 0.7, false, true);
    i += arrow(190, yB, vx - 22, yB, OR, 8) + arrow(vx, yB - 24, vx, yT + 24, BL, 8) + arrow(vx + 26, yT, 590, yT, BL, 8);
  }
  return wrap(w, h, '#fff4e2', i, glowDefs());
}

/* ================= CH4 · figure 1: a submarine with a periscope ================= */
function periSub(o) {
  o = o || {}; var key = !!o.key, w = 640, h = 520, i = '', sea = 190;
  var defs = '<linearGradient id="skyc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec8f5"/><stop offset="1" stop-color="#e5f4ff"/></linearGradient><linearGradient id="seac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8e0"/><stop offset="1" stop-color="#1c5fa8"/></linearGradient>';
  i += '<rect width="' + w + '" height="' + sea + '" fill="url(#skyc)"/><rect y="' + sea + '" width="' + w + '" height="' + (h - sea) + '" fill="url(#seac)"/>';
  i += '<path d="M0 ' + sea + 'q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>';
  /* the object above the water: a sailing boat */
  i += '<g transform="translate(120 ' + (sea - 10) + ')"><path d="M-8 -20L0 -110L10 -20Z" fill="#fff"' + st(3.5) + '/><path d="M18 -20L18 -92L72 -20Z" fill="#fff6d6"' + st(3.5) + '/><path d="M-60 -20H96L74 16H-38Z" fill="#c2255c"' + st(4) + '/><path d="M0 -110v-18l22 8-22 8" fill="#f59f00"' + st(3) + '/></g>';
  i += '<text x="130" y="' + (sea - 150) + '" text-anchor="middle" font-family="' + FONT + '" font-weight="800" font-size="27" fill="' + INK + '">الجسم</text>';
  /* the submarine */
  i += '<ellipse cx="350" cy="410" rx="260" ry="78" fill="#ffd43b"' + st(5) + '/><path d="M82 410l-40-30v60Z" fill="#fab005"' + st(4) + '/>';
  i += '<ellipse cx="350" cy="440" rx="250" ry="38" fill="#fab005" opacity=".45"/>';
  i += '<circle cx="190" cy="410" r="21" fill="#a5d8ff"' + st(4) + '/><circle cx="270" cy="410" r="21" fill="#a5d8ff"' + st(4) + '/>';
  /* the periscope sticks out of the submarine up above the water */
  var vx = 420, yT = 108, yB = 352, tw = 36;
  i += zTube({ vx: vx, yT: yT, yB: yB, xL: vx - 70, xR: vx + 96, tw: tw, color: '#868e96' });
  i += tubeMirror(vx, yT, tw * 0.7, true) + tubeMirror(vx, yB, tw * 0.7, true);
  i += '<g transform="translate(590 ' + (yB + 4) + ') scale(-1 1)">' + boy(0, 0, 25).replace('rotate(-14)', 'rotate(0)') + '</g>';
  if (key) i += arrow(190, 112, vx - 18, yT, OR, 7) + arrow(vx, yT + 20, vx, yB - 22, BL, 7) + arrow(vx + 18, yB, vx + 84, yB, BL, 7);
  return wrap(w, h, '#fff', i, defs);
}

/* ================= CH4 · figure 2: a periscope (the parts are left for the student to name) ================= */
function periCut(o) {
  o = o || {}; var w = 460, h = 520, i = '', vx = 270, yT = 130, yB = 380, tw = 54;
  i += '<rect width="' + w + '" height="' + h + '" fill="#f2f0ff"/><rect y="470" width="' + w + '" height="50" fill="#dcd4f5"/>';
  i += zTube({ vx: vx, yT: yT, yB: yB, xL: 124, xR: 376, tw: tw, color: '#69b36a' });
  i += tubeMirror(vx, yT, tw * 0.7, true) + tubeMirror(vx, yB, tw * 0.7, true);
  i += apple(60, yT + 4, 30) + eye(420, yB, 0.72, true);
  i += arrow(138, yT, vx - 18, yT, INK, 6);
  return wrap(w, h, '#f2f0ff', i, '');
}

module.exports = { mirrorDuo: mirrorDuo, mirror1: mirror1, mirrors2: mirrors2, mirrorPaths: mirrorPaths, mirrorMan: mirrorMan, periSeq: periSeq, periTube: periTube, periSub: periSub, periCut: periCut };
