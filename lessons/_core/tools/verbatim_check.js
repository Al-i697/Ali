/* verbatim_check.js: a question taken from the student book, the activity book or an exam is written on the slide EXACTLY as printed
   (teacher's request, December 2026): the same words, spaces, punctuation and the same way of writing the equation and the volumes under it.
   Each lesson keeps the printed wording in tools/book_text.json: { "slideId": ["a string that must appear on that slide, as printed", ...] }.
   The check builds every listed slide of the standalone lesson file and looks for each string in the slide's text (subscripts count as digits:
   <sub>2</sub> is read as 2; runs of white space are one space; vowel marks and the shadda are not compared; Arabic-Indic digits are read as Western ones; invisible direction marks are ignored).
   usage: node lessons/_core/tools/verbatim_check.js <lessonNN.html> <book_text.json>   (exit 1 when a string is missing) */
const {chromium}=require('playwright');
const fs=require('fs'), path=require('path');
const file=path.resolve(process.argv[2]||''), spec=JSON.parse(fs.readFileSync(path.resolve(process.argv[3]||''),'utf8'));
function norm(s){
  return String(s).normalize('NFKC').replace(/[‎‏‪-‮⁦-⁩​﻿]/g,'')
    .replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[\u064b-\u065f\u0670]/g,'')   /* vowel marks and shadda are not compared (their order and form differ between fonts and typesetters) */
    .replace(/[‐-―−]/g,'-')   /* every kind of minus or dash is the same character (the exponent in 10-24) */
    .replace(/\s+/g,' ').trim();
}
(async()=>{
  let h=fs.readFileSync(file,'utf8'); const a='var SLIDES=[], CUR=-1, SC={};';
  if(h.indexOf(a)<0){ console.log('marker missing in',file); process.exit(2) }
  h=h.replace(a,a+'window.__S=SLIDES;window.__build=build;');
  const TMP=fs.mkdtempSync(path.join(require('os').tmpdir(),'verb_')); const tf=path.join(TMP,path.basename(file)); fs.writeFileSync(tf,h);
  const b=await chromium.launch(), p=await b.newPage({viewport:{width:1280,height:720}});
  await p.goto('file://'+tf,{waitUntil:'load'}).catch(()=>{}); await p.waitForTimeout(500);
  const ids=Object.keys(spec).filter(k=>k[0]!=='_');
  const got=await p.evaluate((ids)=>{
    const out={}, S=window.__S;
    ids.forEach(id=>{
      const i=S.findIndex(s=>s.id===id); if(i<0){ out[id]=null; return }
      let el=null; try{ el=window.__build(i) }catch(e){ out[id]='ERR '+e.message; return }
      out[id]=el.textContent;
    });
    return out;
  },ids);
  let bad=0, total=0;
  ids.forEach(id=>{
    const t=got[id];
    if(t===null){ console.log('MISSING SLIDE',id); bad++; return }
    if(/^ERR/.test(t)){ console.log('BUILD ERROR',id,t); bad++; return }
    const nt=norm(t);
    spec[id].forEach(s=>{
      total++;
      if(nt.indexOf(norm(s))<0){ bad++; console.log('NOT VERBATIM',id,'→',s) }
    });
  });
  console.log(path.basename(file),'| slides checked:',ids.length,'| strings:',total,'| missing:',bad);
  await b.close(); fs.rmSync(TMP,{recursive:true,force:true}); process.exit(bad?1:0);
})();
