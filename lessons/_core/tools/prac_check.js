/* prac_check.js: the wording of the printable PRACTICAL sheets (var WSEXTRA, u4/pracsheet.js) is the printed wording of the books (teacher's request, December 2026).
   Like verbatim_check.js, but for the sheets: tools/prac_text.json = { "sheetId": { "s": [strings that must appear in the STUDENT's copy], "t": [strings that must appear in the TEACHER's copy] } }
   (the exam sheets leave the apparatus, safety and steps blank for the student, so those are listed under "t").
   The sheet is opened through the worksheet viewer in each mode and its text compared the way verbatim_check.js compares (white space, vowel marks, digit style and direction marks ignored).
   usage: node ../_core/tools/prac_check.js lesson43.html tools/prac_text.json   (exit 1 when a string is missing) */
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
const file=path.resolve(process.argv[2]||''), spec=JSON.parse(fs.readFileSync(path.resolve(process.argv[3]||''),'utf8'));
function norm(s){
  return String(s).normalize('NFKC').replace(/[‎‏‪-‮⁦-⁩​﻿]/g,'')
    .replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[ً-ٰٟ]/g,'').replace(/[‐-―−]/g,'-').replace(/\s+/g,' ').trim();
}
(async()=>{
  const b=await chromium.launch(), p=await b.newPage({viewport:{width:1600,height:900}}), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort()); await p.goto('file://'+file+'?pts=all'); await p.waitForTimeout(1500);
  let bad=0, total=0; const ids=Object.keys(spec).filter(k=>k[0]!=='_');
  for(const id of ids) for(const m of ['s','t']){
    const list=spec[id][m]||[]; if(!list.length) continue;
    const txt=await p.evaluate(([id,m])=>{ WORKSHEET.collect(); WORKSHEET.select(x=>x.id===id); WORKSHEET.setMode(m); WORKSHEET.open(); document.querySelector('.wsmode button[data-m="'+m+'"]').click();
      const t=[].map.call(document.querySelectorAll('.wsheet .wspr'),e=>e.textContent).join(' '); WORKSHEET.close(); return t },[id,m]);
    if(!txt.trim()){ console.log('NO SHEET TEXT',id,m); bad++; continue }
    const nt=norm(txt);
    list.forEach(s=>{ total++; if(nt.indexOf(norm(s))<0){ bad++; console.log('NOT AS PRINTED',id,m==='s'?'(student)':'(teacher)','→',s) } });
  }
  console.log(path.basename(file),'| sheets:',ids.length,'| strings:',total,'| missing:',bad,errs.length?'| page errors: '+errs.join(';'):'');
  await b.close(); process.exit(bad?1:0);
})();
