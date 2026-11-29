/* Numeric-answer tolerance check (u4/numtol.js, build(..., numtol=True)).
   For every answer box of every slide of the given lessons it asks the lesson's own checker (window.NUMTOL.accept) about
     - the exact answer rounded to 2, 3 and 4 significant figures (never dropping a digit of the whole part): must be ACCEPTED, except in molar-mass / relative-mass boxes (unit g/mol, or a tight margin on a number with at most one decimal), which stay exact;
     - a molar-mass box answered with its rounded value (64 for 63.5): must be REFUSED;
     - clearly wrong values (10 % off, double, half, +1 on a short answer, ten times, a tenth, zero): must be REFUSED, unless the question's own margin already accepted them.
   It also reads typed text: 24,000 and 24 000 mean 24000, 1,5 means 1.5, Arabic digits and ٫ are understood.
   node ../_core/tools/numtol_check.js lesson32.html [lesson33.html ...]   (paths relative to the current folder) */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),os=require('os');
(async()=>{const files=process.argv.slice(2); if(!files.length){ console.log('give at least one lesson html'); process.exit(1) }
 const b=await chromium.launch(); let totalBad=0, total=0;
 for(const f of files){
   let h=fs.readFileSync(path.resolve(f),'utf8'); const a='var SLIDES=[], CUR=-1, SC={};', bn='bindNum=function(box,ans,tol,res){';
   if(!h.includes(a)||!h.includes(bn)){ console.log(f+': not a numtol lesson (build(..., numtol=True))'); totalBad++; continue }
   h=h.replace(a,a+'window.__S=SLIDES;window.__build=build;').replace(bn,bn+'(window.__LOG=window.__LOG||[]).push({slide:window.__CUR,n:box.getAttribute("data-n"),ans:ans,tol:tol,box:box});');
   const tmp=path.join(os.tmpdir(),'numtol_'+process.pid+'_'+path.basename(f)); fs.writeFileSync(tmp,h);
   const p=await b.newPage({viewport:{width:1280,height:720}}), errs=[]; p.on('pageerror',e=>errs.push(e.message));
   await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort()); await p.goto('file://'+tmp+'?pts=all'); await p.waitForTimeout(1500);
   const r=await p.evaluate(()=>{
     const S=window.__S; for(let i=0;i<S.length;i++){ window.__CUR=(S[i].id||i)+''; try{ window.__build(i) }catch(e){} }
     const sf=(v,n)=>+Number(v).toPrecision(n), bad=[]; let n=0, exact=0, roundOk=0, roundNeed=0;
     for(const e of window.__LOG){ const a=e.ans, t=e.tol; if(typeof a!=='number'||!isFinite(a)) continue; n++;
       const ex=NUMTOL.isExact(e.box,a,t), acc=v=>NUMTOL.accept(v,a,t,ex), whole=Math.abs(a)>=1?Math.floor(Math.log10(Math.abs(a)))+1:0, where=e.slide+'/'+e.n;
       if(!acc(a)) bad.push(where+': the exact answer '+a+' is refused');
       if(ex){ exact++; const v=Math.round(a); if(Math.abs(v-a)>t&&acc(v)) bad.push(where+': molar mass '+a+' accepted as '+v) }
       else for(const s of [2,3,4]){ if(s<Math.max(2,whole)) continue; const v=sf(a,s); if(v===a) continue; roundNeed++; if(acc(v)) roundOk++; else bad.push(where+': '+v+' ('+s+' s.f. of '+a+') is refused') }
       for(const w of [a*1.1,a*0.9,a*2,a/2,a*10,a/10,0]){ if(w===a||Math.abs(w-a)<=t) continue; if(acc(w)) bad.push(where+': wrong value '+w+' accepted for '+a) }
       if(Math.abs(a)>=10&&sig(a)<=3&&Math.abs(a+1-a)>t&&acc(a+1)&&!ex) bad.push(where+': '+(a+1)+' accepted for '+a);
     }
     function sig(v){ let t=Number(v).toPrecision(12).replace(/e.*$/,'').replace(/^-/,''); if(t.indexOf('.')>=0) t=t.replace(/0+$/,''); return t.replace('.','').replace(/^0+/,'').length }
     const rd=s=>JSON.stringify(NUMTOL.readings(s)), reads={'24,000':rd('24,000'),'24 000':rd('24 000'),'1,5':rd('1,5'),'١٫٥':rd('١٫٥'),'abc':rd('abc')};
     return {n,exact,roundOk,roundNeed,bad,reads} });
   const want={'24,000':'[24,24000]','24 000':'[24000]','1,5':'[1.5]','١٫٥':'[1.5]','abc':'[]'};
   for(const k in want) if(r.reads[k]!==want[k]) r.bad.push('typed "'+k+'" read as '+r.reads[k]+', expected '+want[k]);
   console.log(f+': '+r.n+' boxes · '+r.exact+' molar-mass boxes kept exact · roundings accepted '+r.roundOk+'/'+r.roundNeed+(r.bad.length?'\n  '+r.bad.slice(0,12).join('\n  '):' · ok')+(errs.length?'\n  page errors: '+errs.slice(0,2):''));
   totalBad+=r.bad.length+errs.length; total+=r.n; fs.unlinkSync(tmp); await p.close();
 }
 console.log(totalBad?'numtol check FAILED ('+totalBad+')':'numtol check ok ('+total+' answer boxes)'); await b.close(); process.exit(totalBad?1:0)})();
