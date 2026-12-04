/* Interaction tests for lesson 1-5 (ionisation energy): every slide is driven the way a student would use it. Run from the lesson folder: node tools/test.js  [id1,id2 to run only those slides] */
const {chromium}=require('playwright');
const URL='file://'+process.cwd()+'/lesson115.html';
const IDS=['goals','hook','tf','def','eqspot','ca','eqb','q12','fac4','sim','shield','facq','succ','tbl14','na','na16','ex3','grp','q13','q14','act16','per','perwhy','cloze','bbe','no','hinge','group','act15','q15','q16','q17','q18','eou4','eou5','eou7','eou8','ab3','ab4','ab5','pe1','pe2','pe3','nm1','nm2','final','hw','enr1','enr2'];
const ONLY=process.argv[2]?process.argv[2].split(','):null;
const results=[]; const errs=[];
(async()=>{
  const b=await chromium.launch();
  async function open(id){
    const n=IDS.indexOf(id)+1; const p=await b.newPage({viewport:{width:1600,height:900}});
    p.on('console',m=>{if(m.type()==='error')errs.push('['+id+'] '+m.text())}); p.on('pageerror',e=>errs.push('['+id+'] PAGEERR '+e.message));
    await p.goto(URL+'?pts=all#s'+n); await p.waitForTimeout(1900); return p;
  }
  async function fill(sl,sel,v){const i=sl.locator(sel+' input').first(); await i.fill(String(v)); await i.press('Enter'); await sl.page().waitForTimeout(120)}
  async function T(id,fn){
    if(ONLY&&!ONLY.includes(id)) return;
    let p; try{ p=await open(id); const sl=p.locator('.slide.on'); const r=await fn(p,sl); let fit=r===false?'':await fits(p); results.push([id,r===false?'FAIL':(fit?'FAIL: nothing may leave the stage after the steps: '+fit:'ok')]) }catch(e){ results.push([id,'FAIL: '+String(e.message).split('\n')[0]]) }
    if(p) await p.close();
  }
  /* after the steps of a slide, no visible block may stick out of the stage (the stickers and sparkles do not count) */
  async function fits(p){ await p.waitForTimeout(500); return await p.evaluate(()=>{
    const st=document.querySelector('.stage').getBoundingClientRect(), k=st.width/1280, bad=[];
    document.querySelectorAll('.slide.on *').forEach(e=>{
      if(e.closest('.stk,.spk,.stk-pop')||(e.closest('svg')&&e.tagName.toLowerCase()!=='svg')) return;
      const cs=getComputedStyle(e); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0) return;
      const r=e.getBoundingClientRect(); if(r.width<4||r.height<4) return;
      if(r.bottom>st.bottom+2||r.top<st.top-2) bad.push((e.className&&e.className.baseVal===undefined?String(e.className).slice(0,18):e.tagName)+' '+Math.round((r.top-st.top)/k)+'-'+Math.round((r.bottom-st.top)/k));
    }); return bad.slice(0,3).join(' | ') }) }
  const cnt=async(l)=>await l.count(), vis=async(l)=>await l.isVisible();
  const gb=async(p,sl)=>{await p.waitForTimeout(300); return await vis(sl.locator('#gb'))};
  const cards=async(sl)=>{const n=await cnt(sl.locator('.rcard')); for(let i=0;i<n;i++) await sl.locator('.rcard').nth(i).click(); return n>0&&(await cnt(sl.locator('.rcard.on')))===n};
  /* a ticket (one question at a time): ans = for each question the data-i of the right option, or the number to type; the score must be full */
  async function ticket(p,sl,ans){
    ans=(ans||[]).slice(); let guard=0;
    while(await cnt(sl.locator('.tq.cur'))&&guard++<12){
      const q=sl.locator('.tq.cur'), a=ans.shift();
      if(await cnt(q.locator('.nin'))) await fill(q,'.nin',a); else await q.locator('.opt[data-i="'+a+'"]').click();
      await p.waitForTimeout(200); if(await vis(sl.locator('#tkn'))) await sl.locator('#tkn').click(); await p.waitForTimeout(200) }
    const s=sl.locator('.score'); if(!(await vis(s))) return false;
    const t=await s.locator('b').textContent(); const [a,c]=t.split('/').map(x=>x.trim()); return a===c&&+c>0;
  }
  /* a worked-answer slide: show the model answer, tick every marking point, go on; the score at the end must be full */
  async function qa(p,sl){
    const n=await cnt(sl.locator('.qi')); if(!n) return false;
    for(let i=0;i<n;i++){ const q=sl.locator('.qi.cur'); await q.locator('.qshow').click(); await p.waitForTimeout(150);
      const k=await cnt(q.locator('.gi')); for(let j=0;j<k;j++) await q.locator('.gi').nth(j).click();
      await sl.locator('.qn').click(); await p.waitForTimeout(200) }
    const s=sl.locator('.score'); if(!(await vis(s))) return false;
    const t=await s.locator('b').textContent(); const [a,c]=t.split('/').map(x=>x.trim()); return a===c&&+c>0;
  }
  /* any other slide: press every clickable thing once (nothing may throw) */
  async function poke(p,sl){
    const sels=['.rcard','.opt','.chipr button','.tab','.btn:not(.qn)','button[data-d]','.stp','tr.pick','.pbtns button','.wchip','.gi'];
    for(const s of sels){ const n=await cnt(sl.locator(s)); for(let i=0;i<Math.min(n,14);i++){ const e=sl.locator(s).nth(i); if(await vis(e)) await e.click({force:true,timeout:2000}).catch(()=>{}); await p.waitForTimeout(50) } }
    return true;
  }
  const step=async(sl,id,d,times)=>{for(let i=0;i<times;i++) await sl.locator('[data-st="'+id+'"] button[data-d="'+d+'"]').click()};

  await T('goals',async(p,sl)=>{await sl.locator('.gi').first().click(); return await sl.locator('.gi.done').count()===1});
  await T('hook',async(p,sl)=>{ if(!await cards(sl)) return false; await sl.locator('.opt[data-i="0"]').click(); return await gb(p,sl)});
  await T('tf',async(p,sl)=>{const r=sl.locator('.cls'); const ans=['f','f','t','f','t']; for(let i=0;i<5;i++) await r.nth(i).locator('button[data-v="'+ans[i]+'"]').click(); return await gb(p,sl)});
  await T('def',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('eqspot',async(p,sl)=>{await sl.locator('.opt[data-i="2"]').click(); await p.waitForTimeout(250); return (await sl.locator('.opt.ok-b').count())>=1});
  await T('ca',async(p,sl)=>{await step(sl,'n',1,3); const t=await sl.locator('#val').textContent(); return t.includes('4940')&&(await sl.locator('#eq').textContent()).includes('2+')});
  await T('eqb',async(p,sl)=>{await sl.locator('#els button').nth(3).click(); await step(sl,'k',1,2); const t=await sl.locator('#eq').textContent(); return /Ca/.test(t)&&/3\+/.test(t)});
  await T('q12',qa);
  await T('fac4',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('sim',poke);
  await T('shield',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('facq',async(p,sl)=>ticket(p,sl,[0,3,1,2]));
  await T('succ',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('tbl14',async(p,sl)=>{await sl.locator('#jb').click(); if((await cnt(sl.locator('td.hl')))<8) return false; await sl.locator('tr.pick').nth(7).click(); const t=await sl.locator('#info').textContent(); return /الأكسجين|O/.test(t)&&/المجموعة 16/.test(t)});
  await T('na',async(p,sl)=>{for(let i=0;i<11;i++) await sl.locator('[data-st="n"] button[data-d="1"]').click(); if((await cnt(sl.locator('.pt')))<11) return false; return true});
  await T('na16',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('ex3',async(p,sl)=>{ if(!await cards(sl)) return false; if((await cnt(sl.locator('td.hl')))!==1) return false; return await gb(p,sl)});
  await T('grp',async(p,sl)=>ticket(p,sl,[2,13,14,15,16,17]));
  await T('q13',qa); await T('q14',qa); await T('act16',qa);
  await T('per',async(p,sl)=>{ await poke(p,sl); const n=await cnt(sl.locator('circle.pt')); if(n<20) return false; await sl.locator('circle.pt').nth(9).click({force:true}); return true });
  await T('perwhy',async(p,sl)=>{ for(let i=0;i<7;i++) await sl.locator('[data-st="z"] button[data-d="1"]').click().catch(()=>{}); await poke(p,sl); return true });
  await T('cloze',async(p,sl)=>{ const W=await sl.locator('.wchip').evaluateAll(c=>c.map(x=>x.getAttribute('data-w'))); const bl=sl.locator('.blank'); const n=await bl.count(); for(let i=0;i<n;i++){ const a=await bl.nth(i).getAttribute('data-a'); await sl.locator('.wchip[data-w="'+a+'"]').click(); await bl.nth(i).click(); await p.waitForTimeout(100) } return (await cnt(sl.locator('.blank.ok')))===n&&n===8&&await gb(p,sl)});
  await T('bbe',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('no',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('hinge',async(p,sl)=>{await sl.locator('.opt[data-i="2"]').click(); await p.waitForTimeout(250); return (await sl.locator('.opt.ok-b').count())>=1});
  await T('group',async(p,sl)=>{ if(!await cards(sl)) return false; return await gb(p,sl)});
  await T('act15',async(p,sl)=>{
    const pts=sl.locator('#gr .pt'); const A=[[0,8],[1,2],[5,6],[2,3],[2,10],[4],[7]];
    /* Q2: He+Ne; Q3: three parts (period start Li-Be? the first part is checked below by trying pairs); the rest from the table */
    const tryPair=async(pairs)=>{ for(const pr of pairs){ for(const i of pr) await pts.nth(i).click({force:true}); await p.waitForTimeout(120); if(await sl.locator('#nx').isVisible()) return true; await p.waitForTimeout(500) } return false };
    if(!await tryPair([[0,8]])) return false; await sl.locator('#nx').click();
    /* Q3 أ: a new period starts - try every adjacent pair until the right one is accepted */
    const adj=[]; for(let i=0;i<12;i++) adj.push([i,i+1]); if(!await tryPair(adj)) return false; await sl.locator('#nx').click();
    if(!await tryPair([[5,6]])) return false; await sl.locator('#nx').click();
    if(!await tryPair([[2,3]])) return false; await sl.locator('#nx').click();
    if(!await tryPair([[2,10]])) return false; await sl.locator('#nx').click();
    if(!await tryPair([[4]])) return false; await sl.locator('#nx').click();
    if(!await tryPair([[7]])) return false; await sl.locator('#nx').click(); await p.waitForTimeout(300);
    return /[٧7]\./.test(await sl.locator('#q').textContent()) });
  await T('q15',qa);
  await T('q16',async(p,sl)=>{ await sl.locator('#gp .opt[data-i="3"]').click(); await p.waitForTimeout(250); const ok=await cnt(sl.locator('#gp .opt.ok-b'))||await cnt(sl.locator('.fb.ok')); return ok>=1 });
  await T('q17',qa); await T('q18',qa);
  await T('eou4',qa); await T('eou5',qa); await T('eou7',qa); await T('eou8',qa); await T('ab3',qa); await T('ab4',qa); await T('ab5',qa); await T('pe1',qa); await T('pe2',qa); await T('pe3',qa);
  await T('nm1',async(p,sl)=>ticket(p,sl,[0,0,0,0,0])); await T('nm2',qa);
  await T('final',async(p,sl)=>ticket(p,sl,[0,0,1,0,0]));
  await T('hw',async(p,sl)=>{ await sl.locator('.stp').first().click(); return (await sl.locator('.stp .sn').first().textContent()).trim()==='✓' });
  await T('enr1',async(p,sl)=>{ await sl.locator('#els button').nth(5).click(); const t=await sl.locator('#inf').textContent(); return /الأكسجين|O/.test(t)&&(await cnt(sl.locator('#gr svg')))>=1 });
  await T('enr2',qa);

  console.table(results.map(r=>({slide:r[0],result:r[1]})));
  const bad=results.filter(r=>r[1]!=='ok').length; console.log('page errors:',errs.length?errs:'none'); console.log(bad||errs.length?'FAILED':'ALL OK ('+results.length+' slides)');
  await b.close(); process.exit(bad||errs.length?1:0);
})();
