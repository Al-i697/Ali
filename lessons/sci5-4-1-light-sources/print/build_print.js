/* Builds the two printable sheets of a lesson (4-1 or 4-2; A4, PDF): the student's copy (questions only) and the teacher's copy (the same questions with the full model answers).
   usage:  node build_print.js [4-1|4-2]  → out/sci5-<lesson>_student.pdf  and  out/sci5-<lesson>_teacher.pdf  (+ img/*.png, 300 dpi)
   Needs playwright (Chromium). Fonts are in ./fonts. */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { renderAll, LISTS } = require('./render_figs.js');
const LESSON = process.argv[2] || '4-1';
const C = require(LESSON === '4-1' ? './content.js' : './content' + LESSON.replace('-', '') + '.js');
const LIST = LISTS[LESSON];

const FIGMM = {}; LIST.forEach(l => FIGMM[l[0]] = l[3]);
const OUT = path.join(__dirname, 'out'), IMG = path.join(__dirname, 'img');

const CSS = `
@font-face{font-family:Cairo;font-weight:500;src:url('../fonts/Cairo-500.ttf')}
@font-face{font-family:Cairo;font-weight:700;src:url('../fonts/Cairo-700.ttf')}
@font-face{font-family:Cairo;font-weight:800;src:url('../fonts/Cairo-800.ttf')}
@font-face{font-family:Marhey;font-weight:700;src:url('../fonts/Marhey-700.ttf')}
@page{size:A4;margin:0}
:root{--ink:#26233f;--pur:#6c4bb8;--pur2:#8f74d6;--lil:#efe9fb;--grn:#17803f;--red:#c92a2a;--dot:#7d7a99}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff}
body{font-family:Cairo,Tajawal,sans-serif;color:var(--ink);direction:rtl;font-size:11.5pt;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
#src{position:absolute;left:-9999px;top:0;width:182mm}
.page{width:210mm;height:297mm;padding:11mm 14mm 0;position:relative;page-break-after:always;overflow:hidden}
.page:last-child{page-break-after:auto}
.pbody{height:262mm}
.pfoot{position:absolute;left:14mm;right:14mm;bottom:7mm;display:flex;justify-content:space-between;align-items:center;font-size:8.5pt;color:#6a6788;border-top:1px solid #ddd6f3;padding-top:2mm}
.pfoot b{color:var(--pur)}
/* heading */
.hdr{margin-bottom:5mm}
.hdr .row1{display:flex;align-items:center;justify-content:space-between;gap:6mm}
.hdr .meta{font-size:10pt;color:var(--pur);font-weight:700}
.hdr h1{margin:1mm 0 0;font-family:Marhey,Cairo,sans-serif;font-weight:700;font-size:25pt;line-height:1.25;color:var(--pur)}
.hdr .topic{font-size:13pt;font-weight:700;color:var(--ink);margin-top:-.5mm}
.hdr .fields{display:flex;gap:7mm;margin-top:3mm;font-weight:700;font-size:10.5pt}
.hdr .fields span{flex:1;border-bottom:1.5px dotted var(--dot);white-space:nowrap;padding-bottom:.5mm}
.hdr .fields span.s{flex:.7}
.tbadge{display:inline-block;background:var(--grn);color:#fff;border-radius:99px;padding:.6mm 4.5mm;font-weight:800;font-size:10.5pt;white-space:nowrap}
.tkey{font-size:9pt;color:#555;margin-top:1.5mm}
.tkey b.g{color:var(--grn)} .tkey b.r{color:var(--red)}
.sec{margin:0 0 3.5mm;font-family:Marhey,Cairo,sans-serif;font-weight:700;font-size:19pt;color:var(--pur);line-height:1.2}
.sec span{background:linear-gradient(transparent 62%,#ddd0f7 62%);padding:0 2mm}
/* a question */
.q{display:flex;gap:5mm;align-items:flex-start;margin-bottom:5.5mm;break-inside:avoid}
.q .txt{flex:1;min-width:0}
.q.full .txt{width:100%}
.fig{flex:none}
.fig img{display:block;width:100%;height:auto}
.fig .cap{display:flex;gap:4mm;justify-content:center;font-size:8.5pt;color:#555;margin-top:1mm}
.fig .cap i{display:inline-block;width:3.2mm;height:3.2mm;border-radius:50%;margin-left:1.2mm;vertical-align:-.4mm}
.qn{font-weight:800;color:var(--pur);font-size:12.5pt}
.stem{margin:0 0 1.2mm;font-weight:700}
.part{margin:0 0 1.2mm}
.part b{color:var(--pur)}
.chips{margin:1mm 0 1.4mm;display:flex;gap:2.5mm;flex-wrap:wrap}
.chip{border:1.5px solid var(--pur2);color:var(--pur);background:var(--lil);border-radius:2.5mm;padding:.2mm 3.2mm;font-weight:800;font-size:11pt}
.mcq{display:grid;grid-template-columns:1fr 1fr;gap:1.2mm 4mm;margin:.5mm 0 2mm;padding-right:2mm}
.mcq.row{grid-template-columns:auto auto;justify-content:start;gap:1mm 9mm}
.opt{display:flex;align-items:center;gap:2.2mm;font-weight:600}
.opt i{flex:none;width:4.6mm;height:4.6mm;border:1.6px solid var(--pur);border-radius:50%;display:inline-block;position:relative}
.opt.ok{color:var(--grn);font-weight:800}
.opt.ok i{background:var(--grn);border-color:var(--grn)}
.opt.ok i::after{content:"✓";position:absolute;inset:0;color:#fff;font-size:9pt;line-height:4.2mm;text-align:center;font-weight:800}
.ruled{line-height:9mm;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='6' height='34' viewBox='0 0 6 34'%3E%3Ccircle cx='3' cy='31.6' r='.85' fill='%237d7a99'/%3E%3C/svg%3E");background-size:6px 9mm;background-repeat:repeat;margin:.5mm 0 1.5mm}
.ans{color:var(--grn);font-weight:700;font-size:11pt;line-height:7.4mm;margin:.5mm 0 1.5mm}
.ans .l{display:block}
.ans.tight{line-height:7.2mm}
.ruled.k{color:var(--grn);font-weight:700}
.tag{display:inline-block;background:var(--grn);color:#fff;border-radius:2mm;padding:0 2.2mm;font-size:9pt;font-weight:800;margin-left:2mm;line-height:1.5;vertical-align:.3mm}
.note{color:var(--red);font-weight:600;font-size:10pt;line-height:1.45;margin:.5mm 0 1.5mm;padding-right:3mm;border-right:2.5px solid var(--red)}
.inl{display:inline-block;min-width:26mm;border-bottom:1.5px dotted var(--dot);text-align:center;font-weight:800;margin:0 2mm;line-height:1.2}
.inl.k{color:var(--grn)}
/* true / false */
table.tf{width:100%;border-collapse:separate;border-spacing:0;margin-top:1.5mm;border:1.6px solid var(--pur2);border-radius:3mm;overflow:hidden}
.tf th{background:var(--pur);color:#fff;font-weight:800;padding:1.2mm 2mm;font-size:11pt}
.tf td{padding:1.4mm 3mm;border-top:1.4px solid #d9cff3;vertical-align:middle}
.tf td.n{width:11mm;text-align:center;font-weight:800;color:var(--pur)}
.tf td.a{width:34mm;text-align:center;font-weight:800;font-size:17pt;color:var(--grn)}
.tf td.s{border-right:1.4px solid #d9cff3;border-left:1.4px solid #d9cff3}
.tf .why{display:block;color:var(--grn);font-weight:700;font-size:10pt;line-height:1.35;margin-top:.4mm}
.tf tr.bad .why{color:var(--grn)}
.tf td.m{width:24mm;text-align:center;font-weight:800;font-size:17pt;color:var(--grn)}
.tf td.m+td.m{border-right:1.4px solid #d9cff3}
/* a wide figure under the question, or a row of figures */
.q.stack{display:block}
.q.stack .fig{margin:2mm auto 3mm}
.figrow{display:flex;gap:6mm;justify-content:center;align-items:flex-end;margin:2mm 0 3mm}
.figrow .fig{margin:0}
.fcap{text-align:center;font-weight:800;font-size:10pt;color:var(--pur);margin-top:1mm}
/* ordering the steps */
.ords{margin:1mm 0 2mm}
.ord{display:flex;align-items:flex-start;gap:3.5mm;margin:0 0 2.2mm;font-weight:600}
.ord .bx{flex:none;width:8.5mm;height:8.5mm;border:1.8px solid var(--pur);border-radius:2mm;text-align:center;font-weight:800;font-size:14pt;line-height:6.9mm;color:var(--grn);background:#fff}
.ord .tx{padding-top:.6mm}
`;

const esc = s => String(s);
function figHTML(c, teacher) {
  if (!c.fig) return '';
  const name = teacher ? c.fig[1] : c.fig[0], mm = FIGMM[name];
  const cap = (teacher && c.legend) ? '<div class="cap"><span><i style="background:#e8590c"></i>الشعاع الساقط</span><span><i style="background:#1c7ed6"></i>الشعاع المنعكس</span></div>' : '';
  return `<div class="fig" style="width:${mm}mm"><img src="../img/${name}.png" alt="">${cap}</div>`;
}
function figsHTML(c, teacher) {
  return '<div class="figrow">' + c.figs.map(f => { const name = teacher ? f[1] : f[0], mm = FIGMM[name];
    return `<div><div class="fig" style="width:${mm}mm"><img src="../img/${name}.png" alt=""></div><div class="fcap">${f[2]}</div></div>`; }).join('') + '</div>';
}
function partHTML(p, teacher) {
  let h = '';
  if (p.t) {
    if (p.blank) {
      h += `<p class="part">${p.t} <span class="inl${teacher ? ' k' : ''}">${teacher ? p.ans[0].replace(/^الموضع\s*/, '') : '&nbsp;'}</span></p>`;
      return h;
    }
    h += `<p class="part">${p.t}</p>`;
  }
  if (p.chips) h += '<div class="chips">' + p.chips.map(x => `<span class="chip">${x}</span>`).join('') + '</div>';
  if (p.order) h += '<div class="ords">' + p.order.map(o => `<div class="ord"><span class="bx">${teacher ? o[1] : ''}</span><span class="tx">${o[0]}</span></div>`).join('') + '</div>';
  if (p.opts) h += `<div class="mcq${p.row ? ' row' : ''}">` + p.opts.map((o, i) => `<div class="opt${teacher && i === p.ok ? ' ok' : ''}"><i></i><span>${o}</span></div>`).join('') + '</div>';
  if (teacher) {
    const same = p.opts && p.ans && p.opts.indexOf(p.ans[0]) >= 0;
    if (p.ans && p.lines) h += `<div class="ruled k" style="min-height:${p.lines * 9}mm">${p.ans.join(' ')}</div>`;
    else if (p.ans && !same) h += `<div class="ans"><span class="tag">الإجابة</span>${p.ans.join(p.list ? '<br>' : ' ')}</div>`;
    if (p.note) h += `<div class="note"><b>ملاحظة للمعلم:</b> ${p.note}</div>`;
  } else if (p.lines) {
    h += `<div class="ruled" style="height:${p.lines * 9}mm"></div>`;
  }
  return h;
}
function actHTML(c, i, teacher) {
  let body = `<p class="stem"><span class="qn">س${i + 1}:</span> ${c.stem}</p>`;
  if (c.chips) body += '<div class="chips">' + c.chips.map(x => `<span class="chip">${x}</span>`).join('') + '</div>';
  if (c.stack) body += c.figs ? figsHTML(c, teacher) : figHTML(c, teacher);
  body += c.parts.map(p => partHTML(p, teacher)).join('');
  return `<section class="q${c.stack ? ' stack' : ''}" data-id="${c.id}"><div class="txt">${body}</div>${c.stack ? '' : figHTML(c, teacher)}</section>`;
}
function tfHTML(c, i, teacher) {
  const lead = c.nonum ? '' : `<span class="qn">س${i + 1}:</span> `;
  if (c.two) {
    const r2 = c.rows.map((r, k) => `<tr><td class="n">${k + 1}</td><td class="s">${r.s}${teacher ? `<span class="why">${r.why}</span>` : ''}</td><td class="m">${teacher && r.ok ? '√' : ''}</td><td class="m">${teacher && !r.ok ? '√' : ''}</td></tr>`).join('');
    return `<section class="q full" data-id="${c.id}"><div class="txt"><p class="stem">${lead}${c.stem}</p>
    <table class="tf"><thead><tr><th>م</th><th>العبارة</th><th>صواب</th><th>خطأ</th></tr></thead><tbody>${r2}</tbody></table></div></section>`;
  }
  const rows = c.rows.map((r, k) => `<tr><td class="n">${k + 1}</td><td class="s">${r.s}${teacher ? `<span class="why">${r.why}</span>` : ''}</td><td class="a">${teacher ? (r.ok ? '√' : '×') : ''}</td></tr>`).join('');
  return `<section class="q full" data-id="${c.id}"><div class="txt"><p class="stem">${lead}${c.stem}</p>
    <table class="tf"><thead><tr><th>م</th><th>العبارة</th><th>الإجابة</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}
function build(teacher) {
  const items = [];
  items.push({ k: 'hdr', h: `<div class="hdr"><div class="row1"><div><div class="meta">${C.grade} · ${C.subject} · ${C.unit}</div>
    <h1>${C.title} ${C.code}</h1><div class="topic">${C.topic}</div></div>${teacher ? '<div><span class="tbadge">نموذج الإجابة · نسخة المعلم</span><div class="tkey">الإجابات <b class="g">بالأخضر</b> · ملاحظات التصحيح <b class="r">بالأحمر</b></div></div>' : ''}</div>
    ${teacher ? '' : '<div class="fields"><span>الاسم: </span><span class="s">الشعبة: </span><span class="s">التاريخ:&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;/</span></div>'}</div>` });
  const SECS = [['أنشطة صفية', C.act], ['أنشطة التحدّي', C.chal]].concat(C.hw ? [['الواجب المنزلي', C.hw]] : []);
  SECS.forEach(([title, list]) => {
    items.push({ k: 'sec', h: `<h2 class="sec"><span>${title}</span></h2>` });
    list.forEach((c, i) => items.push({ k: 'q', h: c.table ? tfHTML(c, i, teacher) : actHTML(c, i, teacher) }));
  });
  return items;
}

/* the page: items are measured in a hidden column, then spread over A4 pages (a heading is never left alone at the bottom) */
const PAGER = `
(function(){
  var src=document.getElementById('src'), nodes=[].slice.call(src.children), BODY=262*3.7795, pages=[], cur=null, used=0;
  function mm(px){return px/3.7795}
  function newPage(){ cur=document.createElement('div'); cur.className='page'; var b=document.createElement('div'); b.className='pbody'; cur.appendChild(b); document.body.appendChild(cur); pages.push(cur); used=0; return b }
  var body=newPage(), meas=[];
  nodes.forEach(function(n){ var cs=getComputedStyle(n); meas.push({n:n,h:n.getBoundingClientRect().height+parseFloat(cs.marginBottom||0)+parseFloat(cs.marginTop||0),k:n.getAttribute('data-k')}) });
  for(var i=0;i<meas.length;i++){
    var m=meas[i], need=m.h;
    if(m.k==='sec'&&meas[i+1]) need+=meas[i+1].h;
    if(used+need>BODY && used>0){ body=newPage() }
    body.appendChild(m.n); used+=m.h;
  }
  var total=pages.length, over=[];
  pages.forEach(function(p,i){
    var f=document.createElement('div'); f.className='pfoot'; f.innerHTML='<span>${C.credit}</span><span>صفحة <b>'+(i+1)+'</b> من '+total+'</span>'; p.appendChild(f);
    var b=p.querySelector('.pbody'), h=0; [].slice.call(b.children).forEach(function(c){ h+=c.getBoundingClientRect().height+parseFloat(getComputedStyle(c).marginBottom) });
    if(h>BODY+1) over.push({page:i+1,mm:+mm(h).toFixed(1)});
  });
  src.remove(); window.__pages=total; window.__over=over;
})();`;

async function makePDF(browser, teacher) {
  const items = build(teacher);
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${C.title} ${C.code} · ${teacher ? 'نسخة المعلم' : 'ورقة الطالب'}</title><style>${CSS}</style></head><body><div id="src">${items.map(x => `<div data-k="${x.k}">${x.h}</div>`).join('')}</div><script>window.addEventListener('load',function(){document.fonts.ready.then(function(){${PAGER}})})</script></body></html>`;
  const name = 'sci5-' + LESSON + (teacher ? '_teacher' : '_student');
  const htmlPath = path.join(OUT, name + '.html');
  fs.writeFileSync(htmlPath, html);
  const page = await browser.newPage();
  await page.goto('file://' + htmlPath);
  await page.waitForFunction('window.__pages', null, { timeout: 15000 });
  const info = await page.evaluate(() => ({ pages: window.__pages, over: window.__over }));
  const pdfPath = path.join(OUT, name + '.pdf');
  await page.pdf({ path: pdfPath, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await page.close();
  return { name, pdfPath, ...info };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const figs = await renderAll(IMG, LESSON);
  const low = Object.entries(figs).filter(([n, f]) => f.pxW / (f.mm / 25.4) < 299);
  if (low.length) console.log('LOW RES', low.map(x => x[0]));
  const browser = await chromium.launch();
  for (const t of [false, true]) { const r = await makePDF(browser, t); console.log(r.name, 'pages', r.pages, 'overflow', JSON.stringify(r.over)); }
  await browser.close();
})();
