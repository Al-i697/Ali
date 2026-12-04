/* Interaction tests for the Grade-5 light-sources lesson (4-1): every slide is driven the way a student or the teacher would use it. Run from the lesson folder: node tools/test.js [id1,id2] */
const {chromium}=require('playwright');
const URL='file://'+process.cwd()+'/lessons541.html';
const IDS=['goals','a1','a2','a3','c1','c2','c3','c4','final','hw'];
const ONLY=process.argv[2]?process.argv[2].split(','):null;
const results=[]; const errs=[];
(async()=>{
  const b=await chromium.launch();
  async function open(id,all){
    const n=IDS.indexOf(id)+1; const p=await b.newPage({viewport:{width:1600,height:900}});
    p.on('console',m=>{if(m.type()==='error')errs.push('['+id+'] '+m.text())}); p.on('pageerror',e=>errs.push('['+id+'] PAGEERR '+e.message));
    await p.goto(URL+(all===false?'':'?pts=all')+'#s'+n); await p.waitForTimeout(1900); return p;
  }
  async function fits(p){ await p.waitForTimeout(400); return await p.evaluate(()=>{
    const st=document.querySelector('.stage').getBoundingClientRect(), k=st.width/1280, bad=[];
    document.querySelectorAll('.slide.on *').forEach(e=>{
      if(e.closest('.stk,.spk,.stk-pop')||(e.closest('svg')&&e.tagName.toLowerCase()!=='svg')) return;
      const cs=getComputedStyle(e); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0||e.closest('.pt-h')) return;
      const r=e.getBoundingClientRect(); if(r.width<4||r.height<4) return;
      if(r.bottom>st.bottom+2||r.top<st.top-2||r.left<st.left-2||r.right>st.right+2) bad.push((String(e.className).slice(0,18)||e.tagName)+' '+Math.round((r.top-st.top)/k)+'-'+Math.round((r.bottom-st.top)/k));
    }); return bad.slice(0,3).join(' | ') }) }
  async function T(id,fn,all){
    if(ONLY&&!ONLY.includes(id)) return;
    let p; try{ p=await open(id,all); const sl=p.locator('.slide.on'); const r=await fn(p,sl); const fit=await fits(p); results.push([id,r===false?'FAIL':(fit?'FAIL: leaves the stage: '+fit:'ok')]) }catch(e){ results.push([id,'ERR '+e.message.split('\n')[0]]) }
    if(p) await p.close();
  }
  const cnt=async l=>await l.count(), vis=async l=>await l.isVisible();
  /* slides whose points appear one click at a time: all hidden first, the Next button reveals them one by one, then goes on */
  async function points(p,sl,n){
    const hid=await cnt(sl.locator('.pt-h')); if(hid!==n) return false;
    for(let i=0;i<n;i++){ await p.locator('#bNext').click(); await p.waitForTimeout(250) }
    return (await cnt(sl.locator('.pt-h')))===0;
  }
  await T('goals',async(p,sl)=>{ const g=sl.locator('.gi'); if(await cnt(g)!==2) return false; await g.first().click(); return await cnt(sl.locator('.gi.done'))===1 });
  await T('a1',async(p,sl)=>{
    /* (أ): a wrong choice says why; the right one (المصباح) opens (ب); the arrows are drawn lamp -> book -> eye */
    if(!(await sl.locator('.a1b').evaluate(e=>e.classList.contains('hide')))) return false;
    await sl.locator('.opt').nth(2).click(); await p.waitForTimeout(150);
    if(!/ينتج/.test(await sl.locator('#a1fb').textContent())||!(await sl.locator('.a1b').evaluate(e=>e.classList.contains('hide')))) return false;
    await sl.locator('.opt').nth(3).click(); await p.waitForTimeout(300);
    if(await sl.locator('.a1b').evaluate(e=>e.classList.contains('hide'))) return false;
    await sl.locator('#a1go').click(); await p.waitForTimeout(2300);
    return await cnt(sl.locator('.ray.on'))===2&&await vis(sl.locator('#a1st'));
  },false);
  await T('a2',async(p,sl)=>{
    if(!(await points(p,sl,1))) return false;
    await sl.locator('.lchip[data-k="0"]').click(); await sl.locator('.lmk[data-k="1"]').click(); await p.waitForTimeout(150);
    if(await cnt(sl.locator('.lmk.done'))!==0) return false;   /* a wrong pair is refused */
    for(let k=0;k<2;k++){ await sl.locator('.lchip[data-k="'+k+'"]').click(); await sl.locator('.lmk[data-k="'+k+'"]').click(); await p.waitForTimeout(120) }
    return await cnt(sl.locator('.lmk.done'))===2&&await cnt(sl.locator('.ltxt.on'))===2;
  },false);
  await T('a3',async(p,sl)=>{
    await sl.locator('.lchip[data-k="1"]').click(); await sl.locator('.lmk[data-k="2"]').click(); await p.waitForTimeout(150);
    if(await cnt(sl.locator('.lmk.done'))!==0) return false;
    for(let k=0;k<3;k++){ await sl.locator('.lchip[data-k="'+k+'"]').click(); await sl.locator('.lmk[data-k="'+k+'"]').click(); await p.waitForTimeout(120) }
    return await cnt(sl.locator('.lmk.done'))===3&&await cnt(sl.locator('.ray.st'))===2;
  });
  await T('c1',async(p,sl)=>{
    /* the path must be tapped lamp -> object -> eye; starting from the eye is refused with a hint */
    await sl.locator('.hs[data-k="2"]').click(); await p.waitForTimeout(150);
    if(await cnt(sl.locator('.hs.done'))!==0||!/ابدأ/.test(await sl.locator('#c1fb').textContent())) return false;
    await sl.locator('.hs[data-k="0"]').click(); await sl.locator('.hs[data-k="1"]').click(); await p.waitForTimeout(900);
    if(await cnt(sl.locator('.ray.on'))!==1) return false;
    await sl.locator('.hs[data-k="2"]').click(); await p.waitForTimeout(1900);
    return await cnt(sl.locator('.ray.on'))===2&&!(await sl.locator('.c1b').evaluate(e=>e.classList.contains('hide')));
  },false);
  await T('c2',async(p,sl)=>{
    const rows=sl.locator('tr'); if(await cnt(rows)!==4) return false;
    const ans=[1,0,0,1];
    /* a wrong tap on the first row shows a hint and the row stays open */
    await rows.nth(0).locator('.tfb[data-v="0"]').click(); await p.waitForTimeout(150);
    if(await cnt(sl.locator('tr.ok'))!==0||!(await rows.nth(0).locator('.why').textContent())) return false;
    for(let i=0;i<4;i++){ await rows.nth(i).locator('.tfb[data-v="'+ans[i]+'"]').click(); await p.waitForTimeout(100) }
    return await cnt(sl.locator('tr.ok'))===4&&await cnt(sl.locator('.tfb.right'))===4;
  },false);
  await T('c3',async(p,sl)=>{
    await sl.locator('.hs[data-k="2"]').click(); await p.waitForTimeout(150);
    if(await cnt(sl.locator('.ray.k2.on'))!==1||!/مباشرة/.test(await sl.locator('#c3fb').textContent())) return false;
    await sl.locator('.hs[data-k="3"]').click(); await p.waitForTimeout(150);
    if(await cnt(sl.locator('.ray.k3.on'))!==1) return false;
    await sl.locator('.hs[data-k="1"]').click(); await p.waitForTimeout(2100);
    return await cnt(sl.locator('.ray.k1a.on'))===1&&await cnt(sl.locator('.ray.k1b.on'))===1&&await cnt(sl.locator('.ray.k2.on'))===0&&!(await sl.locator('.c3b').evaluate(e=>e.classList.contains('hide')));
  },false);
  await T('c4',async(p,sl)=>{
    await sl.locator('.hs[data-k="1"]').click(); await p.waitForTimeout(150);
    if(!/ليس/.test(await sl.locator('#c4fb').textContent())||await cnt(sl.locator('.lit'))!==0) return false;
    await sl.locator('.hs[data-k="2"]').click(); await p.waitForTimeout(1500);
    return await cnt(sl.locator('#c4sc.lit'))===1&&!(await sl.locator('.c4b').evaluate(e=>e.classList.contains('hide')));
  },false);
  await T('final',async(p,sl)=>{
    const seq=[1,0,1,2];
    for(const o of seq){ const q=sl.locator('.tq.cur'); await q.locator('.opt').nth(o).click(); await p.waitForTimeout(150); await sl.locator('#tkn').click(); await p.waitForTimeout(150) }
    const s=sl.locator('.score'); if(!(await vis(s))) return false; return (await s.locator('b').textContent()).replace(/\s/g,'')==='4/4';
  });
  await T('hw',async(p,sl)=>await cnt(sl.locator('.panel li'))===5);
  /* the student summary opens from the lesson index */
  if(!ONLY||ONLY.includes('print')){
    let p; try{ p=await open('goals'); await p.locator('#bIdx').click(); await p.waitForTimeout(300);
      await p.locator('#bSum').click(); await p.waitForTimeout(300);
      const goals=await p.locator('#sumov .ss.goals li').count();
      results.push(['print',goals===2?'ok':'FAIL goals='+goals]) }catch(e){ results.push(['print','ERR '+e.message.split('\n')[0]]) }
    if(p) await p.close();
  }
  console.table(results); console.log('errors',errs.length?errs:'none'); console.log(results.every(r=>r[1]==='ok')&&!errs.length?'ALL OK':'SOME FAILED');
  await b.close();
})();
