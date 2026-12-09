/* check.js: the wording of the sheets of practical investigation (1) against the investigation pack.
   1) every string of tools/prac_text.json appears in the sheet (student copy for "s", teacher copy for "t"); white space, vowel marks, digit style and direction marks are ignored;
   2) with  --pack <text file of the pack>  (pdftotext of its pages 2-5), the Arabic words of every string also appear, in the same order, in the pack's own text layer;
   3) the student's copy has no answer (no green key) and every teacher's copy has some; the exam's marks add up to 10 (the page throws when they do not, so a page error fails this check).
   usage: node tools/check.js [--pack pack.txt]      (from the lesson folder; exit 1 when anything fails) */
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
const here=path.resolve(__dirname,'..'), file=path.join(here,'photosynthesis-practical.html'), spec=JSON.parse(fs.readFileSync(path.join(here,'tools/prac_text.json'),'utf8'));
const packArg=process.argv.indexOf('--pack'), packFile=packArg>0?process.argv[packArg+1]:null;
const MARKS='ً-ْٰ', DIRS='‎‏‪-‮⁦-⁩​﻿', ARABIC='ء-ي';
function norm(s){
  return String(s).normalize('NFKC').replace(new RegExp('['+DIRS+']','g'),'')
    .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-0x660)).replace(new RegExp('['+MARKS+']','g'),'').replace(/[‐-―−]/g,'-').replace(/\s+/g,' ').trim();
}
/* The pack's text layer stores a ligature glyph (لا، لم، ني، ما ...) with its two letters swapped and breaks words around a shadda or a vowel mark.
   So a text is cut into Arabic words (a stray space before a vowel mark closed up, vowel marks and everything that is not an Arabic letter dropped, أإآ = ا, ى = ي, ة = ه)
   and the letters of each word are sorted: a swapped pair gives the same word. */
function tokens(s){
  return String(s).normalize('NFKC').replace(new RegExp('['+DIRS+']','g'),'').replace(new RegExp('\\s+(['+MARKS+'])','g'),'$1').replace(new RegExp('['+MARKS+']','g'),'').replace(/ـ/g,'')
    .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(new RegExp('[^'+ARABIC+']+','g'),' ').split(' ').filter(Boolean).map(w=>w.split('').sort().join(''));
}
function words(s){ return ' '+tokens(s).join(' ')+' ' }
(async()=>{
  const b=await chromium.launch(), p=await b.newPage({viewport:{width:1600,height:900}}), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort()); await p.goto('file://'+file); await p.waitForTimeout(1000);
  let bad=0,total=0; const pack=packFile?words(fs.readFileSync(packFile,'utf8')):null;
  for(const id of Object.keys(spec).filter(k=>k[0]!=='_')) for(const m of ['s','t']){
    const got=await p.evaluate(([id,m])=>{ PSHEET.select(id); PSHEET.setMode(m); const r=document.querySelector('.wsheet .wspr'); return {text:r.textContent, keys:r.querySelectorAll('.pr-key').length, pages:r.querySelectorAll('.pr-pg').length} },[id,m]);
    const nt=norm(got.text).replace(/ /g,'');
    spec[id][m].forEach(s=>{ total++; if(nt.indexOf(norm(s).replace(/ /g,''))<0){ bad++; console.log('NOT AS PRINTED',id,m==='s'?'(student)':'(teacher)','->',s.slice(0,80)) } });
    if(m==='s'&&got.keys){ bad++; console.log('ANSWERS ON THE STUDENT COPY',id,got.keys) }
    if(m==='t'&&!got.keys){ bad++; console.log('NO ANSWERS ON THE TEACHER COPY',id) }
    console.log(id,m==='s'?'student':'teacher','| A4 pages of the sheet:',got.pages,'| answers:',got.keys);
  }
  if(pack){ const seen=new Set(spec._layer_glitch||[]);
    for(const id of Object.keys(spec).filter(k=>k[0]!=='_')) for(const m of ['s','t']) spec[id][m].forEach(s=>{ if(seen.has(s)) return; seen.add(s); const w=words(s); if(w.trim() && pack.indexOf(w)<0){ bad++; console.log('NOT IN THE PACK',s.slice(0,90)) } });
    console.log('looked up in the pack:',seen.size-(spec._layer_glitch||[]).length,'strings; compared by eye instead:',(spec._layer_glitch||[]).length);
  }
  console.log('strings:',total,'| problems:',bad,errs.length?'| page errors: '+errs.join(';'):'| no page errors');
  await b.close(); process.exit(bad||errs.length?1:0);
})();
