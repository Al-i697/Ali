/* Render every figure of the lesson-4-1 print sheets to PNG (300 dpi at the size it is printed).
   usage: node render_figs.js [lesson 4-1|4-2] [outDir]  ·  default outDir = ./img */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const F = require('./figs.js'), G = require('./figs42.js');

/* [file name, figure function, options, printed width in mm] for each lesson */
const LISTS = {
  '4-1': [
    ['reading',          F.reading,   {},                    96],
    ['reading_rays',     F.reading,   { rays: true },        96],
    ['sunrise',          F.sunrise,   {},                    104],
    ['sunrise_key',      F.sunrise,   { fill: true },        104],
    ['palm',             F.palm,      {},                    104],
    ['palm_key',         F.palm,      { fill: true },        104],
    ['lampbox',          F.lampBox,   {},                    80],
    ['lampbox_rays',     F.lampBox,   { rays: true },        80],
    ['positions',        F.positions, {},                    96],
    ['positions_key',    F.positions, { rays: true },        96],
    ['boxes',            F.boxes,     {},                    96],
    ['boxes_key',        F.boxes,     { rays: true },        96],
  ],
  '4-2': [
    ['mirror_duo',       G.mirrorDuo,   {},                  164],
    ['mirror_duo_key',   G.mirrorDuo,   { key: true },       164],
    ['mirror1',          G.mirror1,     {},                  76],
    ['mirror1_key',      G.mirror1,     { key: true },       76],
    ['mirrors2',         G.mirrors2,    {},                  76],
    ['mirrorpaths',      G.mirrorPaths, {},                  92],
    ['mirrorpaths_key',  G.mirrorPaths, { key: true },       92],
    ['mirrorman',        G.mirrorMan,   {},                  96],
    ['mirrorman_key',    G.mirrorMan,   { key: true },       96],
    ['peri_seq',         G.periSeq,     {},                  92],
    ['peri_seq_key',     G.periSeq,     { key: true },       92],
    ['peri_tube',        G.periTube,    {},                  88],
    ['peri_tube_key',    G.periTube,    { key: true },       88],
    ['peri_sub',         G.periSub,     {},                  76],
    ['peri_sub_key',     G.periSub,     { key: true },       76],
    ['peri_cut',         G.periCut,     {},                  56],
  ],
};
const LIST = LISTS['4-1'];
const DPI = 300;

async function renderAll(outDir, lesson) {
  outDir = outDir || path.join(__dirname, 'img');
  const LIST = LISTS[lesson || '4-1'];
  fs.mkdirSync(outDir, { recursive: true });
  const fontCss = ['Cairo-500:Cairo:500', 'Cairo-700:Cairo:700', 'Cairo-800:Cairo:800', 'Tajawal-700:Tajawal:700']
    .map(s => { const [f, fam, w] = s.split(':'); return `@font-face{font-family:'${fam}';font-weight:${w};src:url('file://${path.join(__dirname, 'fonts', f + '.ttf')}')}`; }).join('');
  const browser = await chromium.launch();
  const out = {};
  for (const [name, fn, opts, mm] of LIST) {
    const fig = fn(opts), pxW = Math.round(mm / 25.4 * DPI), pxH = Math.round(pxW * fig.h / fig.w);
    const page = await browser.newPage({ viewport: { width: pxW, height: pxH }, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${fontCss}html,body{margin:0;background:transparent}svg{display:block;width:${pxW}px;height:${pxH}px}</style>${fig.svg}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const file = path.join(outDir, name + '.png');
    await page.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: pxW, height: pxH } });
    await page.close();
    out[name] = { file, pxW, pxH, mm, mmH: +(mm * fig.h / fig.w).toFixed(1) };
  }
  await browser.close();
  return out;
}
module.exports = { renderAll, LIST, LISTS };
if (require.main === module) renderAll(process.argv[3], process.argv[2]).then(o => console.log(JSON.stringify(o, null, 1)));
