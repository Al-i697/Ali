/* slide_text.js: prints the text of slides of a standalone lesson file, as a reader sees it (for comparing a slide with the page of the book it was taken from).
   usage: node lessons/_core/tools/slide_text.js <lessonNN.html> [id1,id2,...|all]   (default: all) */
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
(async()=>{
  const file=path.resolve(process.argv[2]), want=(process.argv[3]||'all');
  let h=fs.readFileSync(file,'utf8'); const a='var SLIDES=[], CUR=-1, SC={};';
  h=h.replace(a,a+'window.__S=SLIDES;window.__build=build;');
  const TMP=fs.mkdtempSync(path.join(require('os').tmpdir(),'st_')); const tf=path.join(TMP,path.basename(file)); fs.writeFileSync(tf,h);
  const b=await chromium.launch(), p=await b.newPage({viewport:{width:1280,height:720}});
  await p.goto('file://'+tf,{waitUntil:'load'}).catch(()=>{}); await p.waitForTimeout(500);
  const out=await p.evaluate((want)=>{
    const ids=want==='all'?null:want.split(','), r=[];
    window.__S.forEach((s,i)=>{
      if(ids&&ids.indexOf(s.id)<0) return;
      let el; try{ el=window.__build(i) }catch(e){ r.push([i+1,s.id,'ERR '+e.message]); return }
      /* keep line breaks between blocks and a space between inline cells */
      const t=el.innerText!==undefined&&el.innerText.length?el.innerText:el.textContent;
      r.push([i+1,s.id,String(t).replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n').trim()]);
    });
    return r;
  },want);
  out.forEach(x=>console.log('=== '+x[0]+' '+x[1]+'\n'+x[2]+'\n'));
  await b.close(); fs.rmSync(TMP,{recursive:true,force:true});
})();
