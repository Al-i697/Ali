/* faces_check.js: the phrase «من عندي» is written nowhere in a lesson: not on a slide face (answers, examples, captions, hints) and not in a teacher note
   (say what the source is instead: «الكتاب بلا إجابات نموذجية»، «دليل المعلم غير متوفر»). Builds every slide of the given standalone lesson files (not the .slim ones)
   and looks at the DOM and the notes.
   usage: node lessons/_core/tools/faces_check.js <lesson files...>  (exit 1 when a face or a note carries it) */
const {chromium}=require('playwright');
const fs=require('fs'), path=require('path');
const files=process.argv.slice(2).map(f=>path.resolve(f)).filter(f=>!/slim|preview/.test(f));
const TMP=fs.mkdtempSync(path.join(require('os').tmpdir(),'faces_'));
(async()=>{
  const b=await chromium.launch();
  let total=0;
  for(const f of files){
    let h=fs.readFileSync(f,'utf8'); const a='var SLIDES=[], CUR=-1, SC={};';
    if(h.indexOf(a)<0){ console.log(path.basename(f),'marker missing'); continue }
    h=h.replace(a,a+'window.__S=SLIDES;window.__build=build;');
    const tf=path.join(TMP,path.basename(f)); fs.writeFileSync(tf,h);
    const p=await b.newPage({viewport:{width:1280,height:720}});
    await p.goto('file://'+tf,{waitUntil:'load'}).catch(()=>{});
    await p.waitForTimeout(500);
    const r=await p.evaluate(()=>{
      const out=[]; const S=window.__S;
      S.forEach((s,i)=>{
        let el=null; try{ el=window.__build(i) }catch(e){ out.push({i:i+1,id:s.id,where:'ERR '+e.message}); return }
        const t=el.innerHTML; let k=t.indexOf('من عندي');
        if(k>=0) out.push({i:i+1,id:s.id,where:'face',ctx:t.slice(Math.max(0,k-60),k+30)});
        if(JSON.stringify(s.note||'').indexOf('من عندي')>=0) out.push({i:i+1,id:s.id,where:'note'});
        if(JSON.stringify(s.title||'').indexOf('من عندي')>=0) out.push({i:i+1,id:s.id,where:'face',ctx:'title'});
      });
      return {n:S.length,out};
    }).catch(e=>({err:String(e)}));
    const faces=(r.out||[]).filter(x=>x.where==='face'), notes=(r.out||[]).filter(x=>x.where==='note'), errs=(r.out||[]).filter(x=>/^ERR/.test(x.where));
    console.log(path.basename(f).padEnd(16),'slides',r.n,'| face:',faces.length,'| note:',notes.length,'| errs:',errs.length, r.err||'');
    faces.forEach(x=>console.log('   FACE',x.i,x.id,x.ctx.replace(/\s+/g,' ')));
    notes.slice(0,3).forEach(x=>console.log('   NOTE',x.i,x.id));
    errs.slice(0,2).forEach(x=>console.log('   ',x.where));
    total+=faces.length+notes.length;
    await p.close();
  }
  console.log('TOTAL occurrences (faces + notes):',total);
  await b.close(); fs.rmSync(TMP,{recursive:true,force:true}); process.exit(total?1:0);
})();
