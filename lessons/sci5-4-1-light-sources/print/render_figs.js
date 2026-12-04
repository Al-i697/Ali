/* Render every figure of the lesson-4-1 print sheets to PNG (300 dpi at the size it is printed).
   usage: node render_figs.js [outDir]   ·  default outDir = ./img */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const F = require('./figs.js');

/* [file name, figure function, options, printed width in mm] */
const LIST = [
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
];
const DPI = 300;

async function renderAll(outDir) {
  outDir = outDir || path.join(__dirname, 'img');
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
module.exports = { renderAll, LIST };
if (require.main === module) renderAll(process.argv[2]).then(o => console.log(JSON.stringify(o, null, 1)));
