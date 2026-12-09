/* make_pdf.js: the PDFs of the sheets (student's copy and teacher's copy of each), A4, from photosynthesis-practical.html.
   usage: node tools/make_pdf.js <out dir>      ->  prace1a-student.pdf, prace1a-teacher.pdf, prace1b-student.pdf, prace1b-teacher.pdf */
const {chromium}=require('playwright'); const path=require('path'), fs=require('fs');
(async()=>{
  const file=path.resolve(__dirname,'..','photosynthesis-practical.html'), out=path.resolve(process.argv[2]||'pdf'); fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(), p=await b.newPage({viewport:{width:1600,height:900}}), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+file); await p.waitForTimeout(1500);
  const ids=await p.evaluate(()=>PSHEET.list());
  for(const id of ids) for(const mode of ['s','t']){
    await p.evaluate(([id,m])=>{ PSHEET.select(id); PSHEET.setMode(m) },[id,mode]); await p.waitForTimeout(500);
    await p.emulateMedia({media:'print'}); const pdf=await p.pdf({format:'A4',printBackground:true,preferCSSPageSize:true}); await p.emulateMedia({media:'screen'});
    fs.writeFileSync(path.join(out,id+'-'+(mode==='s'?'student':'teacher')+'.pdf'),pdf);
  }
  console.log('PDFs in',out,errs.length?'| page errors: '+errs.join(';'):'| no page errors'); await b.close();
})();
