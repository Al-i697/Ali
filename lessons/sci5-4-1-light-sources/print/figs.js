/* Illustrations for the printable sheets of lesson 4-1 (light sources, how we see).
   Redrawn from scratch for print: full-colour scenes, each a self-contained rounded card (own background and border), drawn as SVG and rendered to PNG at 300 dpi by build_print.js.
   Every function returns {w,h,svg}. Options:  rays  (draw the arrows of the answer)  ·  fill  (write the answers in the label boxes, teacher's copy). */
'use strict';
var INK = '#2d2a4e', OR = '#e8590c', BL = '#1c7ed6', GREEN = '#1b8a4b', PURPLE = '#6c4bb8', LILAC = '#c9b8f0';
var SKIN = '#f2bd8f', SKIN2 = '#dc9a66', HAIR = '#3a2314', FONT = "Cairo,Tajawal,sans-serif";

function wrap(w, h, bg, inner, defs) {
  return { w: w, h: h, svg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '">' +
    '<defs><clipPath id="clipcard"><rect x="0" y="0" width="' + w + '" height="' + h + '" rx="30"/></clipPath>' + (defs || '') + '</defs>' +
    '<g clip-path="url(#clipcard)"><rect width="' + w + '" height="' + h + '" fill="' + bg + '"/>' + inner + '</g>' +
    '<rect x="3" y="3" width="' + (w - 6) + '" height="' + (h - 6) + '" rx="28" fill="none" stroke="' + LILAC + '" stroke-width="6"/></svg>' };
}
function st(w, c) { return ' stroke="' + (c || INK) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"'; }

/* an arrow of light: a white halo under a solid coloured line and head */
function arrow(x1, y1, x2, y2, col, w) {
  w = w || 8;
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, h = w * 2.7, hw = w * 1.45, bx = x2 - ux * h, by = y2 - uy * h;
  var head = (bx - uy * hw).toFixed(1) + ' ' + (by + ux * hw).toFixed(1) + ' ' + x2 + ' ' + y2 + ' ' + (bx + uy * hw).toFixed(1) + ' ' + (by - ux * hw).toFixed(1);
  return '<g stroke-linecap="round" stroke-linejoin="round">' +
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#fff" stroke-width="' + (w + 8) + '" opacity=".9"/>' +
    '<polygon points="' + head + '" fill="#fff" stroke="#fff" stroke-width="8" opacity=".9"/>' +
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '"/>' +
    '<polygon points="' + head + '" fill="' + col + '" stroke="' + col + '" stroke-width="3"/></g>';
}
/* a leader line with a dot at the target and a white writing box (dashed) at the other end; text is written in green when fill is on */
function labelBox(x, y, w, h, tx, ty, text, fill) {
  var cx = x + w / 2, cy = y + h / 2;
  return '<g><line x1="' + cx + '" y1="' + cy + '" x2="' + tx + '" y2="' + ty + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
    '<circle cx="' + tx + '" cy="' + ty + '" r="8" fill="' + INK + '" stroke="#fff" stroke-width="3"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="' + PURPLE + '" stroke-width="3.5" stroke-dasharray="9 7"/>' +
    (fill ? '<text x="' + cx + '" y="' + (cy + 11) + '" text-anchor="middle" font-family="' + FONT + '" font-weight="800" font-size="31" fill="' + GREEN + '">' + text + '</text>' : '') + '</g>';
}
function badge(cx, cy, n, r) {
  r = r || 25;
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PURPLE + '" stroke="#fff" stroke-width="5"/><text x="' + cx + '" y="' + (cy + r * 0.38) + '" text-anchor="middle" font-family="' + FONT + '" font-weight="800" font-size="' + (r * 1.15) + '" fill="#fff">' + n + '</text>';
}
function ring(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-dasharray="none"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 9) + '" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>'; }

/* ---------- people ---------- */
/* a schoolgirl in a white headscarf facing right; head centre (cx,cy), r = head radius; the uniform ends at y = bottom (the desk hides it) */
function girl(cx, cy, r, bottom) {
  var s = r / 40, B = ((bottom || cy + 190 * s) - cy) / s, o = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">';
  o += '<path d="M-78 ' + B + 'C-74 120 -52 78 -8 66L52 66C92 80 108 124 112 ' + B + 'Z" fill="#5aaae6"' + st(4) + '/>';
  o += '<path d="M-6 66L30 66L18 104Z" fill="#fff"' + st(3) + '/>';
  /* headscarf: the hood and the drape over the shoulders */
  o += '<path d="M-56 4C-64 -52 -22 -86 22 -78C58 -70 66 -34 58 -2C70 28 70 56 56 86C30 96 -34 96 -62 78C-52 54 -60 28 -56 4Z" fill="#f1edfa"' + st(4) + '/>';
  o += '<path d="M-52 60C-30 84 22 86 50 70" fill="none" stroke="#cfc6ea" stroke-width="5" stroke-linecap="round"/>';
  /* face, then the front fold of the scarf over the forehead */
  o += '<path d="M-12 -52C26 -62 56 -34 56 -2C56 30 34 52 6 50C-18 48 -24 24 -26 -2C-28 -26 -24 -44 -12 -52Z" fill="' + SKIN + '"' + st(4) + '/>';
  o += '<path d="M-27 2C-32 -40 -14 -62 10 -66C34 -68 54 -52 57 -28C44 -44 24 -48 8 -42C-6 -36 -13 -20 -14 2Z" fill="#fff"/>';
  o += '<path d="M57 -28C44 -44 24 -48 8 -42C-6 -36 -13 -20 -14 2" fill="none"' + st(4) + '/>';
  o += '<path d="M-27 2C-32 -40 -14 -62 10 -66C34 -68 54 -52 57 -28" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  o += '<circle cx="34" cy="-6" r="5.2" fill="' + INK + '"/><circle cx="35.6" cy="-7.6" r="1.8" fill="#fff"/>';
  o += '<path d="M25 -20q10-6 20-2" fill="none" stroke="' + HAIR + '" stroke-width="3.5" stroke-linecap="round"/>';
  o += '<path d="M54 4l9 12-11 3" fill="' + SKIN + '"' + st(3.2) + '/>';
  o += '<path d="M31 29q10 8 21 0" fill="none" stroke="#b5503a" stroke-width="4" stroke-linecap="round"/>';
  o += '<circle cx="12" cy="18" r="9" fill="#f59f8a" opacity=".5"/>';
  return o + '</g>';
}
/* an Omani man in a white dishdasha and an embroidered cap, facing right; eye at (cx+0.38r, cy) */
function man(cx, cy, r, noBody) {
  var s = r / 40, o = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">';
  if (!noBody) o += '<path d="M-60 330L-52 110C-50 80 -30 66 -6 64L34 64C60 66 76 84 78 110L88 330Z" fill="#fff"' + st(4) + '/><path d="M-6 64L12 120L30 64" fill="none"' + st(3) + '/><path d="M12 120V330" fill="none" stroke="#e1def0" stroke-width="3"/><path d="M8 72Q12 130 14 160" stroke="#a79bd0" stroke-width="3" fill="none"/><circle cx="14" cy="164" r="6" fill="#a79bd0"/>';
  o += '<rect x="-16" y="30" width="34" height="40" fill="' + SKIN2 + '"' + st(4) + '/>';
  o += '<ellipse cx="-30" cy="4" rx="9" ry="14" fill="' + SKIN2 + '"' + st(3.5) + '/>';
  o += '<path d="M-34 -20C-34 -50 -12 -62 10 -62C38 -62 52 -40 50 -10C52 16 38 40 12 42C-14 44 -34 24 -34 -20Z" fill="' + SKIN + '"' + st(4) + '/>';
  o += '<path d="M-38 -12C-42 -58 -6 -78 24 -72C48 -66 58 -40 52 -16C46 -36 30 -42 8 -40C-14 -38 -30 -30 -38 -12Z" fill="#fff"' + st(4) + '/>';
  o += '<path d="M-36 -40C-14 -52 28 -52 50 -34" fill="none" stroke="#6c4bb8" stroke-width="3.2" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M-37 -30C-14 -42 28 -42 52 -24" fill="none" stroke="#e8a317" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 5"/>';
  o += '<circle cx="30" cy="-2" r="4.6" fill="' + INK + '"/><path d="M20 -16q9-6 20-1" fill="none" stroke="' + HAIR + '" stroke-width="3.5" stroke-linecap="round"/>';
  o += '<path d="M48 4l8 11-10 3" fill="' + SKIN + '"' + st(3) + '/><path d="M26 24q10 6 20 -1" fill="none" stroke="#b5503a" stroke-width="4" stroke-linecap="round"/>';
  return o + '</g>';
}
/* a boy: white cap, looking up and to the right; head centre (cx,cy) radius r */
function boy(cx, cy, r) {
  var s = r / 40, o = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ') rotate(-14)">';
  o += '<path d="M-84 170C-80 112 -56 74 -10 64L44 64C86 76 104 116 108 170Z" fill="#fff"' + st(4) + '/><path d="M-4 64L16 110L34 64" fill="none"' + st(3) + '/>';
  o += '<rect x="-14" y="26" width="34" height="44" fill="' + SKIN2 + '"' + st(4) + '/>';
  o += '<ellipse cx="-30" cy="2" rx="9" ry="14" fill="' + SKIN2 + '"' + st(3.5) + '/>';
  o += '<path d="M-34 -18C-34 -50 -12 -62 10 -62C38 -62 52 -40 50 -10C52 16 38 40 12 42C-14 44 -34 24 -34 -18Z" fill="' + SKIN + '"' + st(4) + '/>';
  o += '<path d="M-38 -10C-42 -58 -6 -76 24 -70C48 -64 58 -40 52 -14C46 -34 30 -40 8 -38C-14 -36 -30 -28 -38 -10Z" fill="#fff"' + st(4) + '/>';
  o += '<path d="M-36 -38C-14 -50 28 -50 50 -32" fill="none" stroke="#e8a317" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 5"/><path d="M-37 -28C-14 -40 28 -40 52 -22" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>';
  o += '<circle cx="30" cy="-3" r="5" fill="' + INK + '"/><circle cx="31.5" cy="-4.5" r="1.8" fill="#fff"/><path d="M20 -17q9-6 20-1" fill="none" stroke="' + HAIR + '" stroke-width="3.5" stroke-linecap="round"/>';
  o += '<path d="M49 4l9 12-11 3" fill="' + SKIN + '"' + st(3) + '/><path d="M22 26q10 6 22-1" fill="none" stroke="#b5503a" stroke-width="4" stroke-linecap="round"/><circle cx="8" cy="14" r="9" fill="#f59f8a" opacity=".5"/>';
  return o + '</g>';
}

/* ---------- things ---------- */
function pendant(x, y, scale, glow) {   /* hanging lamp: cord from the top, a shade, a glowing bulb; the bulb centre is (x, y+78*scale) */
  var s = scale || 1, bx = x, by = y + 78 * s;
  return (glow ? '<circle cx="' + bx + '" cy="' + by + '" r="' + (118 * s) + '" fill="url(#glow)"/>' : '') +
    '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (y + 6 * s) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M' + (x - 44 * s) + ' ' + (y + 52 * s) + 'C' + (x - 40 * s) + ' ' + (y + 8 * s) + ' ' + (x - 18 * s) + ' ' + y + ' ' + x + ' ' + y + 'C' + (x + 18 * s) + ' ' + y + ' ' + (x + 40 * s) + ' ' + (y + 8 * s) + ' ' + (x + 44 * s) + ' ' + (y + 52 * s) + 'Z" fill="#ff8a3d"' + st(4) + '/>' +
    '<path d="M' + (x - 30 * s) + ' ' + (y + 30 * s) + 'C' + (x - 26 * s) + ' ' + (y + 14 * s) + ' ' + (x - 12 * s) + ' ' + (y + 8 * s) + ' ' + (x - 4 * s) + ' ' + (y + 8 * s) + '" fill="none" stroke="#ffd0a8" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="' + bx + '" cy="' + by + '" r="' + (17 * s) + '" fill="#fff6b0"' + st(4) + '/>' +
    '<path d="M' + (bx - 8 * s) + ' ' + (by - 5 * s) + 'q4-8 12-6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
}
function deskLamp(x, y, dir, scale) {  /* a lamp that stands on the desk (y = desk top); dir = -1 faces left; the bulb is at (x + dir*52*s, y - 130*s) */
  var s = scale || 1, h = y - 130 * s;
  return '<ellipse cx="' + x + '" cy="' + (y - 2) + '" rx="' + (38 * s) + '" ry="' + (9 * s) + '" fill="#6f7a95"' + st(4) + '/>' +
    '<path d="M' + x + ' ' + (y - 8) + 'V' + (y - 96 * s) + '" fill="none" stroke="' + INK + '" stroke-width="' + (13 * s) + '" stroke-linecap="round"/><path d="M' + x + ' ' + (y - 8) + 'V' + (y - 96 * s) + '" fill="none" stroke="#aab4cf" stroke-width="' + (6 * s) + '" stroke-linecap="round"/>' +
    '<path d="M' + (x - dir * 2) + ' ' + (y - 92 * s) + 'L' + (x + dir * 22 * s) + ' ' + (y - 130 * s) + 'L' + (x + dir * 62 * s) + ' ' + (y - 156 * s) + 'L' + (x + dir * 74 * s) + ' ' + (y - 104 * s) + 'L' + (x + dir * 34 * s) + ' ' + (y - 94 * s) + 'Z" fill="#ff8a3d"' + st(4) + '/>' +
    '<circle cx="' + (x + dir * 60 * s) + '" cy="' + (y - 118 * s) + '" r="' + (15 * s) + '" fill="#fff6b0"' + st(4) + '/>';
}
function book(cx, cy, w) {  /* an open book on the desk top; cx = middle, cy = the desk top line */
  var h = w * 0.3, x0 = cx - w / 2;
  return '<path d="M' + (x0 - 8) + ' ' + (cy) + 'L' + (cx) + ' ' + (cy + 4) + 'L' + (cx + w / 2 + 8) + ' ' + cy + 'L' + (cx + w / 2 + 8) + ' ' + (cy - 8) + 'L' + (x0 - 8) + ' ' + (cy - 8) + 'Z" fill="#2d7fd0"' + st(4) + '/>' +
    '<path d="M' + x0 + ' ' + (cy - 8) + 'L' + cx + ' ' + (cy - h * 0.2) + 'L' + cx + ' ' + (cy - h) + 'L' + x0 + ' ' + (cy - h + 12) + 'Z" fill="#fff"' + st(3.6) + '/>' +
    '<path d="M' + cx + ' ' + (cy - h * 0.2) + 'L' + (cx + w / 2) + ' ' + (cy - 8) + 'L' + (cx + w / 2) + ' ' + (cy - h + 12) + 'L' + cx + ' ' + (cy - h) + 'Z" fill="#fffdf6"' + st(3.6) + '/>' +
    '<g stroke="#a99b86" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M' + (x0 + 12) + ' ' + (cy - h * 0.62) + 'L' + (cx - 10) + ' ' + (cy - h * 0.4) + 'M' + (x0 + 12) + ' ' + (cy - h * 0.38) + 'L' + (cx - 10) + ' ' + (cy - h * 0.2) + 'M' + (cx + 10) + ' ' + (cy - h * 0.42) + 'L' + (cx + w / 2 - 12) + ' ' + (cy - h * 0.6) + 'M' + (cx + 10) + ' ' + (cy - h * 0.2) + 'L' + (cx + w / 2 - 12) + ' ' + (cy - h * 0.38) + '"/></g>' +'';
}
function room(w, h, deskTop, noShelf) {  /* the walls, a shelf, the floor and the desk (side view); returns markup drawn behind the girl */
  return '<rect y="' + (h - 70) + '" width="' + w + '" height="70" fill="#e9d2a8"/><rect y="' + (h - 74) + '" width="' + w + '" height="8" fill="#d6b883"/>' +
    (noShelf ? '' : '<rect x="26" y="40" width="170" height="10" rx="3" fill="#a56a34"' + st(3.5) + '/>' +
    '<g' + st(3.5) + '><rect x="40" y="2" width="22" height="38" fill="#e8590c"/><rect x="62" y="8" width="18" height="32" fill="#2a9d8f"/><rect x="80" y="0" width="24" height="40" fill="#f2c14e"/><rect x="104" y="10" width="18" height="30" fill="#7e5bc2"/><rect x="124" y="4" width="22" height="36" fill="#3b8fd4"/></g>') +
    '<rect x="' + (w - 140) + '" y="34" width="96" height="74" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="5"/><path d="M' + (w - 130) + ' 98l24-30 18 20 16-14 28 24z" fill="#9ad0a0"' + st(3) + '/><circle cx="' + (w - 76) + '" cy="58" r="9" fill="#ffd45b"' + st(3) + '/>';
}
function desk(w, h, top) {
  return '<rect x="24" y="' + top + '" width="' + (w - 48) + '" height="24" rx="8" fill="#d79a58"' + st(4) + '/><path d="M40 ' + (top + 8) + 'H' + (w - 90) + '" stroke="#efc08a" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="62" y="' + (top + 24) + '" width="20" height="' + (h - top - 70) + '" fill="#b87a3e"' + st(4) + '/><rect x="' + (w - 82) + '" y="' + (top + 24) + '" width="20" height="' + (h - top - 70) + '" fill="#b87a3e"' + st(4) + '/>';
}
function glowDefs() { return '<radialGradient id="glow"><stop offset="0" stop-color="#ffe680" stop-opacity=".85"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>'; }

/* ================= 1 · the girl studies at her desk (class activity 1) =================
   bulb (432,138) · middle of the book (318,318) · eye of the girl (≈148,170) */
function reading(o) {
  o = o || {}; var w = 640, h = 440, top = 336, i = '';
  i += room(w, h, top);
  i += girl(112, 176, 42, top + 12);
  i += desk(w, h, top);
  i += '<path d="M206 ' + (top - 8) + 'C200 ' + (top - 30) + ' 190 ' + (top - 46) + ' 176 ' + (top - 62) + '" fill="none" stroke="' + INK + '" stroke-width="26" stroke-linecap="round"/><path d="M206 ' + (top - 8) + 'C200 ' + (top - 30) + ' 190 ' + (top - 46) + ' 176 ' + (top - 62) + '" fill="none" stroke="#5aaae6" stroke-width="17" stroke-linecap="round"/><circle cx="212" cy="' + (top - 4) + '" r="13" fill="' + SKIN + '"' + st(4) + '/>';
  i += book(318, top, 168);
  i += '<g' + st(3.5) + '><rect x="500" y="' + (top - 46) + '" width="30" height="46" rx="5" fill="#9b72e8"/><rect x="536" y="' + (top - 34) + '" width="46" height="34" rx="5" fill="#5bc0a8"/></g><path d="M512 ' + (top - 46) + 'l6-24M522 ' + (top - 46) + 'l0-28" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  i += pendant(432, 60, 1, true);
  if (o.rays) i += arrow(432, 192, 324, 298, OR, 9) + arrow(300, 294, 168, 186, BL, 9);
  return wrap(w, h, '#fff3df', i, glowDefs());
}

/* ================= 2 · the Sun rises over the sea (class activity 2) ================= */
function sunrise(o) {
  o = o || {}; var w = 760, h = 450, hz = 282, i = '', k, a, L, tgt = null;
  var defs = '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fa3e6"/><stop offset=".55" stop-color="#ffd7a1"/><stop offset="1" stop-color="#ffe9a6"/></linearGradient>' +
    '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f0"/><stop offset="1" stop-color="#2f7fc4"/></linearGradient>' +
    '<radialGradient id="sungl"><stop offset="0" stop-color="#fff2a8" stop-opacity=".95"/><stop offset="1" stop-color="#fff2a8" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="sunbody" cx=".5" cy=".6"><stop offset="0" stop-color="#fff59a"/><stop offset="1" stop-color="#ffb62e"/></radialGradient>';
  i += '<rect width="' + w + '" height="' + hz + '" fill="url(#sky)"/>';
  i += '<circle cx="380" cy="' + hz + '" r="250" fill="url(#sungl)"/>';
  i += '<path d="M0 ' + hz + 'L0 214L70 168L128 206L196 150L262 212L300 ' + hz + 'Z" fill="#a994d6"' + st(3.5) + '/><path d="M470 ' + hz + 'L520 196L580 226L650 164L720 210L760 196V' + hz + 'Z" fill="#a994d6"' + st(3.5) + '/>';
  i += '<path d="M0 ' + hz + 'L0 246C40 226 90 232 140 ' + hz + 'Z" fill="#7a63b5"' + st(3.5) + '/><path d="M580 ' + hz + 'C620 244 690 232 760 246V' + hz + 'Z" fill="#7a63b5"' + st(3.5) + '/>';
  /* the beam of light: eleven rays leave the Sun */
  for (k = 0; k < 11; k++) {
    a = Math.PI * (1.04 + k * 0.092); L = (k % 2 ? 196 : 236);
    var x1 = 380 + Math.cos(a) * 98, y1 = hz + Math.sin(a) * 98, x2 = 380 + Math.cos(a) * L, y2 = hz + Math.sin(a) * L;
    i += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#fff" stroke-width="15" stroke-linecap="round" opacity=".45"/>';
    i += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#f59f00" stroke-width="7" stroke-linecap="round"/>';
    if (k === 8) tgt = [380 + Math.cos(a) * 170, hz + Math.sin(a) * 170];
  }
  i += '<path d="M300 ' + hz + 'A80 80 0 0 1 460 ' + hz + 'Z" fill="url(#sunbody)"' + st(5, '#d9780a') + '/>';
  i += '<path d="M326 ' + (hz - 24) + 'q12-20 36-24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>';
  i += '<rect y="' + hz + '" width="' + w + '" height="' + (h - hz) + '" fill="url(#sea)"/><path d="M0 ' + hz + 'H' + w + '" stroke="' + INK + '" stroke-width="4"/>';
  i += '<g stroke="#fff2a8" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M330 ' + (hz + 20) + 'h100M310 ' + (hz + 44) + 'h140M340 ' + (hz + 68) + 'h82M300 ' + (hz + 92) + 'h160M336 ' + (hz + 116) + 'h90"/></g>';
  i += '<g fill="none" stroke="#d6f0ff" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M30 ' + (hz + 50) + 'q16-12 32 0t32 0t32 0M80 ' + (hz + 112) + 'q16-12 32 0t32 0t32 0M600 ' + (hz + 140) + 'q16-12 32 0t32 0"/></g>';
  /* a dhow sails by */
  i += '<g transform="translate(610 ' + (hz + 22) + ')"><path d="M-6 -14L0 -92L8 -14Z" fill="#fff"' + st(3.5) + '/><path d="M16 -14L16 -78L56 -14Z" fill="#fffbe8"' + st(3.5) + '/><path d="M-50 -14H80L62 18H-30Z" fill="#9a5b2c"' + st(4) + '/><path d="M-42 -4H72" stroke="#e8a317" stroke-width="4" stroke-linecap="round"/></g>';
  i += labelBox(512, 40, 214, 62, tgt[0], tgt[1], 'حزمة ضوئية', o.fill);
  i += labelBox(486, 360, 204, 62, 392, hz - 22, 'مصدر ضوئي', o.fill);
  return wrap(w, h, '#fff', i, defs);
}

/* ================= 3 · the Sun, a palm tree and a man (class activity 3) ================= */
function palm(o) {
  o = o || {}; var w = 760, h = 450, gr = 352, i = '', k;
  var defs = '<linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cb9ee"/><stop offset="1" stop-color="#dff1fb"/></linearGradient><radialGradient id="sungl2"><stop offset="0" stop-color="#fff2a8" stop-opacity=".95"/><stop offset="1" stop-color="#fff2a8" stop-opacity="0"/></radialGradient>';
  i += '<rect width="' + w + '" height="' + gr + '" fill="url(#sky2)"/><circle cx="98" cy="84" r="150" fill="url(#sungl2)"/>';
  for (k = 0; k < 12; k++) { var a = k * Math.PI / 6; i += '<line x1="' + (98 + Math.cos(a) * 50).toFixed(1) + '" y1="' + (84 + Math.sin(a) * 50).toFixed(1) + '" x2="' + (98 + Math.cos(a) * 72).toFixed(1) + '" y2="' + (84 + Math.sin(a) * 72).toFixed(1) + '" stroke="#f59f00" stroke-width="6" stroke-linecap="round"/>'; }
  i += '<circle cx="98" cy="84" r="38" fill="#ffd43b"' + st(5, '#d9780a') + '/><path d="M80 72q8-12 22-12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>';
  /* the mountains of the Hajar: two jagged ridges */
  i += '<path d="M150 ' + gr + 'L186 296L214 306L246 252L270 262L300 214L330 246L352 232L388 286L420 262L452 300L492 270L526 304L560 280L600 312L640 292L676 318L720 300L760 316V' + gr + 'Z" fill="#cfae98"' + st(3.5) + '/>';
  i += '<path d="M290 ' + gr + 'L322 318L352 300L386 322L420 298L458 330L498 308L540 336L580 316L620 340L660 322L700 342L760 330V' + gr + 'Z" fill="#b48f78"' + st(3.5) + '/>';
  i += '<rect y="' + gr + '" width="' + w + '" height="' + (h - gr) + '" fill="#f1d89c"/><path d="M0 ' + gr + 'H' + w + '" stroke="' + INK + '" stroke-width="4"/>';
  i += '<path d="M0 396C80 376 150 392 230 384S380 378 470 396 650 384 760 392" fill="none" stroke="#dcbc78" stroke-width="6" stroke-linecap="round"/><path d="M40 430C120 416 200 424 300 420" fill="none" stroke="#dcbc78" stroke-width="5" stroke-linecap="round"/>';
  function palmTree(x, base, hgt, bend, sc) {
    var tx = x + bend, ty = base - hgt, o = '';
    o += '<path d="M' + (x - 14 * sc) + ' ' + base + 'C' + (x - 14 * sc) + ' ' + (base - hgt * 0.5) + ' ' + (tx - 10 * sc) + ' ' + (ty + hgt * 0.3) + ' ' + (tx - 7 * sc) + ' ' + ty + 'L' + (tx + 7 * sc) + ' ' + ty + 'C' + (tx + 8 * sc) + ' ' + (ty + hgt * 0.3) + ' ' + (x + 14 * sc) + ' ' + (base - hgt * 0.5) + ' ' + (x + 14 * sc) + ' ' + base + 'Z" fill="#b57a3d"' + st(4) + '/>';
    for (var r = 1; r < 9; r++) { var yy = base - hgt * r / 9; var xx = x + bend * Math.pow(r / 9, 1.8); o += '<path d="M' + (xx - 12 * sc * (1 - r / 14)) + ' ' + yy + 'q' + (12 * sc * (1 - r / 14)) + ' 6 ' + (24 * sc * (1 - r / 14)) + ' 0" fill="none" stroke="#7d4f22" stroke-width="3.2" stroke-linecap="round"/>'; }
    [-170, -140, -112, -80, -48, -18, 10, 160].forEach(function (d, j) {
      var c = d * Math.PI / 180, len = (96 + (j % 2) * 16) * sc, ex = tx + Math.cos(c) * len, ey = ty + Math.sin(c) * len * 0.62 + 36 * sc * Math.abs(Math.cos(c));
      var mx = tx + Math.cos(c) * len * 0.5, my = ty + Math.sin(c) * len * 0.55 - 26 * sc, nx = -Math.sin(c) * 15 * sc, ny = Math.cos(c) * 15 * sc;
      o += '<path d="M' + tx + ' ' + ty + 'Q' + (mx + nx).toFixed(1) + ' ' + (my + ny).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + 'Q' + (mx - nx).toFixed(1) + ' ' + (my - ny + 8 * sc).toFixed(1) + ' ' + tx + ' ' + ty + 'Z" fill="' + (j % 2 ? '#3fa34d' : '#2f8f43') + '"' + st(3.6) + '/>' +
        '<path d="M' + tx + ' ' + ty + 'Q' + mx.toFixed(1) + ' ' + (my + 3).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" fill="none" stroke="#b6e5a8" stroke-width="3" stroke-linecap="round"/>';
    });
    o += '<circle cx="' + (tx - 4 * sc) + '" cy="' + (ty + 14 * sc) + '" r="' + 7 * sc + '" fill="#e8590c"' + st(3) + '/><circle cx="' + (tx + 10 * sc) + '" cy="' + (ty + 20 * sc) + '" r="' + 7 * sc + '" fill="#d9480f"' + st(3) + '/>';
    return o;
  }
  i += palmTree(702, gr + 30, 196, 16, 0.78);
  i += palmTree(580, gr + 40, 262, -26, 1);
  i += '<ellipse cx="132" cy="' + (gr + 78) + '" rx="46" ry="9" fill="#000" opacity=".12"/>';
  i += man(132, 240, 33);
  i += arrow(138, 124, 548, 190, OR, 9) + arrow(548, 216, 172, 240, BL, 9);
  i += labelBox(196, 8, 196, 54, 134, 74, 'مصدر ضوئي', o.fill);
  i += labelBox(236, 66, 190, 52, 330, 158, 'شعاع ساقط', o.fill);
  i += labelBox(240, 300, 196, 54, 340, 227, 'شعاع منعكس', o.fill);
  return wrap(w, h, '#fff', i, defs);
}

/* ================= 4 · challenge 1: the lamp, an object and the boy's eye ================= */
function lampBox(o) {
  o = o || {}; var w = 640, h = 440, i = '';
  i += '<rect y="372" width="' + w + '" height="68" fill="#e9d2a8"/><rect y="368" width="' + w + '" height="8" fill="#d6b883"/>';
  i += pendant(112, 62, 1.05, true);
  i += '<text x="112" y="196" text-anchor="middle" font-family="' + FONT + '" font-weight="800" font-size="26" fill="' + INK + '">مصدر الضوء</text>';
  i += '<g transform="translate(386 60)"><path d="M0 40L50 0H200L150 40Z" fill="#f0c58a"' + st(4) + '/><path d="M150 40L200 0V104L150 148Z" fill="#b47a40"' + st(4) + '/><rect x="0" y="40" width="150" height="108" fill="#dca061"' + st(4) + '/><path d="M20 76H128M20 104H100" stroke="#a96a31" stroke-width="5" stroke-linecap="round"/><circle cx="124" cy="112" r="10" fill="#a96a31"/></g>';
  i += '<text x="460" y="262" text-anchor="middle" font-family="' + FONT + '" font-weight="800" font-size="26" fill="' + INK + '">الجسم</text>';
  i += boy(150, 330, 44);
  if (o.rays) i += arrow(140, 150, 372, 150, OR, 9) + arrow(378, 178, 204, 306, BL, 9);
  return wrap(w, h, '#eef6ff', i, glowDefs());
}

/* ================= 5 · challenge 3: three places for the lamp ================= */
function positions(o) {
  o = o || {}; var w = 760, h = 470, top = 356, i = '';
  i += room(w, h, top, true);
  i += girl(130, 196, 42, top + 12);
  i += desk(w, h, top);
  i += '<path d="M224 ' + (top - 8) + 'C218 ' + (top - 30) + ' 208 ' + (top - 46) + ' 194 ' + (top - 62) + '" fill="none" stroke="' + INK + '" stroke-width="26" stroke-linecap="round"/><path d="M224 ' + (top - 8) + 'C218 ' + (top - 30) + ' 208 ' + (top - 46) + ' 194 ' + (top - 62) + '" fill="none" stroke="#5aaae6" stroke-width="17" stroke-linecap="round"/><circle cx="230" cy="' + (top - 4) + '" r="13" fill="' + SKIN + '"' + st(4) + '/>';
  i += book(344, top, 172);
  /* 1: a lamp hanging above the book  ·  2: a lamp on the desk beyond the book, facing her  ·  3: a lamp hanging behind her head */
  i += pendant(352, 58, 0.95, !!o.rays);
  i += deskLamp(676, top, -1, 1.02);
  i += pendant(62, 18, 0.9, false);
  i += badge(430, 66, '1') + badge(640, 190, '2') + badge(142, 52, '3');
  if (o.rays) {
    i += arrow(352, 158, 346, 322, OR, 9) + arrow(322, 318, 188, 204, BL, 9);
    i += ring(430, 66, 36);
  }
  return wrap(w, h, '#fff3df', i, glowDefs());
}

/* ================= 6 · challenge 4: which box shows what is inside? ================= */
function boxes(o) {
  o = o || {}; var w = 760, h = 430, i = '';
  var defs = '<radialGradient id="litbox" cx=".5" cy=".4"><stop offset="0" stop-color="#fff6c2"/><stop offset="1" stop-color="#f6d56b"/></radialGradient>';
  i += '<rect y="372" width="' + w + '" height="60" fill="#e9d2a8"/><rect y="368" width="' + w + '" height="8" fill="#d6b883"/>';
  function ball(cx, cy, r, dim) {
    var s = '<g opacity="' + (dim ? 0.55 : 1) + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (dim ? '#b9b5d3' : '#fff') + '"' + st(4, dim ? '#d9d5ee' : INK) + '/>';
    var p = []; for (var k = 0; k < 5; k++) { var a = -Math.PI / 2 + k * 2 * Math.PI / 5; p.push((cx + Math.cos(a) * r * 0.34).toFixed(1) + ',' + (cy + Math.sin(a) * r * 0.34).toFixed(1)); }
    s += '<polygon points="' + p.join(' ') + '" fill="' + INK + '"/>';
    for (k = 0; k < 5; k++) { var b = -Math.PI / 2 + k * 2 * Math.PI / 5; s += '<line x1="' + (cx + Math.cos(b) * r * 0.34).toFixed(1) + '" y1="' + (cy + Math.sin(b) * r * 0.34).toFixed(1) + '" x2="' + (cx + Math.cos(b) * r * 0.78).toFixed(1) + '" y2="' + (cy + Math.sin(b) * r * 0.78).toFixed(1) + '" stroke="' + INK + '" stroke-width="3.5"/><circle cx="' + (cx + Math.cos(b) * r * 0.92).toFixed(1) + '" cy="' + (cy + Math.sin(b) * r * 0.92).toFixed(1) + '" r="' + (r * 0.17).toFixed(1) + '" fill="' + INK + '"/>'; }
    return s + '</g>';
  }
  function box(x, lit) {
    var s = '<ellipse cx="' + (x + 120) + '" cy="368" rx="150" ry="14" fill="#000" opacity=".12"/>';
    s += '<path d="M' + x + ' 150L' + (x + 40) + ' 116H' + (x + 280) + 'L' + (x + 240) + ' 150Z" fill="#f0c58a"' + st(4) + '/><path d="M' + (x + 240) + ' 150L' + (x + 280) + ' 116V318L' + (x + 240) + ' 360Z" fill="#b47a40"' + st(4) + '/><rect x="' + x + '" y="150" width="240" height="210" fill="#dca061"' + st(4) + '/>';
    s += '<rect x="' + (x + 112) + '" y="128" width="62" height="12" rx="3" fill="' + INK + '"/>';
    s += '<rect x="' + (x + 30) + '" y="188" width="180" height="136" rx="16" fill="' + (lit ? 'url(#litbox)' : '#2a2640') + '"' + st(4.5) + '/>';
    s += ball(x + 120, 262, 44, !lit);
    return s;
  }
  i += box(60, false) + box(420, true);
  /* the torch above the second box, its beam enters through the slot */
  i += '<path d="M546 124L520 84H574Z" fill="#ffe680" opacity=".75"/>';
  i += '<path d="M498 -2L548 -2L556 52L490 52Z" fill="#6f7a95"' + st(4) + '/><path d="M486 52H560L572 86H474Z" fill="#aab4cf"' + st(4) + '/><path d="M492 -2H554" stroke="' + INK + '" stroke-width="4"/>';
  i += '<path d="M510 88L474 126M586 88L618 126M548 92V120" stroke="#f59f00" stroke-width="6" stroke-linecap="round" opacity=".9"/>';
  i += badge(180, 394, '1', 24) + badge(540, 394, '2', 24);
  if (o.rays) i += ring(540, 394, 31);
  return wrap(w, h, '#f1f6ff', i, defs);
}

module.exports = { H: { wrap: wrap, st: st, arrow: arrow, labelBox: labelBox, badge: badge, ring: ring, girl: girl, man: man, boy: boy, pendant: pendant, glowDefs: glowDefs, INK: INK, OR: OR, BL: BL, GREEN: GREEN, PURPLE: PURPLE, LILAC: LILAC, SKIN: SKIN, SKIN2: SKIN2, HAIR: HAIR, FONT: FONT }, reading: reading, sunrise: sunrise, palm: palm, lampBox: lampBox, positions: positions, boxes: boxes, OR: OR, BL: BL, GREEN: GREEN, PURPLE: PURPLE, INK: INK };
