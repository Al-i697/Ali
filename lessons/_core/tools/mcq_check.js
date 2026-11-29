/* Multiple-choice fairness check: students pick "the long answer" and "the first one" without reading the question, so neither may give the answer away.
   Opens the built lesson, builds every slide, and reads each group of choices (.opts, and the .sel cards of the exam-style questions) with the engine's own answer flags (bindMcq / data-ok).
   Only choices made of words are judged (some choice at least 14 letters long); number and symbol choices cannot be told apart by length.
   A difference of a few letters is not seen, so "longer" means 10% or more longer than every wrong choice, "much longer" 25% or more.
   Per lesson it fails when
     - the right choice is the longest (even by a letter) in more than 50% of the questions (guessing at random gives 25-33%),
     - the right choice is 10% or more longer than every wrong one in more than 35% of the questions, or 25% or more longer in more than 12%,
     - one place (first, second ...) holds the right choice in more than 60% of the questions (10 or more questions with three or more choices).
   node ../_core/tools/mcq_check.js lesson33.html [--list] [--short]   (--list prints the questions whose right choice is much longer, --short those whose longest wrong choice is much longer than the right one)
   The lesson file is read as it is; a copy with a tiny export (window.__H) is served to the page, the file itself is not changed. */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const LIM={longest:0.50,margin:0.35,much:0.12,place:0.60,minText:6,minPlace:10,minLen:14,marginK:1.1,muchK:1.25};
(async()=>{
  const args=process.argv.slice(2), list=args.includes('--list'), file=path.resolve(args.find(a=>!a.startsWith('--'))||'lesson33.html');
  let html=fs.readFileSync(file,'utf8'); const k=html.lastIndexOf('})();\n</script>'); if(k<0){ console.log('mcq_check: cannot find the end of the lesson script'); process.exit(2) }
  html=html.slice(0,k)+"window.__H={slides:function(){return SLIDES},build:function(i){return build(i)},hook:function(f){ bindMcq=f(bindMcq) }};\n"+html.slice(k);
  const b=await chromium.launch(), p=await b.newPage({viewport:{width:1600,height:900}}), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const url='file://'+file;
  await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  await p.route(url,r=>r.fulfill({body:html,contentType:'text/html; charset=utf-8'}));
  await p.goto(url); await p.waitForTimeout(1300);
  const groups=await p.evaluate(()=>{
    const rec=[]; __H.hook(function(_bm){ return function(root,opts){ rec.push({root:root,opts:opts}); return _bm.apply(this,arguments) } });
    const SLIDES=__H.slides(), build=__H.build, out=[];
    const plain=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
    SLIDES.forEach((s,i)=>{
      let el; try{ el=build(i) }catch(e){ return }
      /* two kinds of choice groups: .opts (engine, bindMcq) and .sel (a card with buttons, the right ones carry data-ok="1") */
      el.querySelectorAll('.opts,.sel').forEach(box=>{
        const isSel=box.classList.contains('sel'), btns=[...box.querySelectorAll(isSel?'button':'.opt')]; if(btns.length<2) return;
        if(isSel&&!btns.some(bn=>bn.getAttribute('data-ok')==='1')) return;
        const opts=btns.map(bn=>{
          const di=+bn.getAttribute('data-i'); let ok=null;
          if(!isSel) for(let j=rec.length-1;j>=0;j--) if(rec[j].root&&rec[j].root.contains(bn)&&rec[j].opts[di]){ ok=!!rec[j].opts[di].ok; break }
          if(ok===null&&bn.getAttribute('data-ok')!=null) ok=bn.getAttribute('data-ok')==='1';
          if(ok===null&&isSel) ok=false;
          const sp=bn.querySelectorAll('span'); return {t:plain(isSel?bn.innerHTML:(sp[1]||bn).innerHTML),ok:ok}
        });
        /* the question: the text around the choices, without the choices, the feedback line and the buttons */
        const q=(box.closest('.pq,.tq,.qr,.panel')||box.parentNode).cloneNode(true);
        q.querySelectorAll('.opts,.sel,.fb,button,.go,.score,.rd').forEach(x=>x.remove());
        out.push({slide:s.id,q:plain(q.innerHTML).slice(0,150),opts:opts});
      });
    });
    return out;
  });
  const len=t=>t.replace(/\s/g,'').length, rows=[], bad=[], warn=[], unk=[]; let unknown=0, pos={}, np=0;
  groups.forEach(g=>{
    if(g.opts.some(o=>o.ok===null)){ unknown++; unk.push(g.slide); return }
    if(g.opts.filter(o=>o.ok).length!==1) return;
    if(g.opts.length>=3){ const i=g.opts.findIndex(o=>o.ok); pos[i]=(pos[i]||0)+1; np++ }
    const L=g.opts.map(o=>len(o.t)); if(Math.max(...L)<LIM.minLen) return;
    const ok=g.opts.find(o=>o.ok), lo=len(ok.t), lw=g.opts.filter(o=>!o.ok).map(o=>len(o.t)), mw=Math.max(...lw);
    rows.push({g,lo,mw,longest:lo>mw,margin:lo>=LIM.marginK*mw,much:lo>=LIM.muchK*mw,ratio:lo/(lw.reduce((a,c)=>a+c,0)/lw.length)});
  });
  const T=rows.length, S=rows.filter(r=>r.longest).length, M=rows.filter(r=>r.margin).length, MM=rows.filter(r=>r.much).length, pct=x=>Math.round(100*x)+'%';
  const mean=T?rows.reduce((a,r)=>a+r.ratio,0)/T:0, maxPos=np?Math.max(...Object.values(pos)):0;
  console.log('groups of choices',groups.length,'· with words',T,'· right choice strictly longest',S+' ('+(T?pct(S/T):'-')+')','· 10%+ longer than all wrong',M+' ('+(T?pct(M/T):'-')+')','· 25%+ longer',MM+' ('+(T?pct(MM/T):'-')+')','· average right/wrong length',mean.toFixed(2));
  console.log('place of the right choice (3+ choices, '+np+' questions):',Object.keys(pos).sort().map(i=>(+i+1)+'→'+pos[i]).join('  ')||'-');
  if(T>=LIM.minText){
    if(S/T>LIM.longest) bad.push('the right choice is the longest in '+pct(S/T)+' of the questions (limit '+pct(LIM.longest)+')');
    if(M/T>LIM.margin) bad.push('the right choice is 10%+ longer than all wrong ones in '+pct(M/T)+' of the questions (limit '+pct(LIM.margin)+')');
    if(MM/T>LIM.much) bad.push('the right choice is 25%+ longer than all wrong ones in '+pct(MM/T)+' of the questions (limit '+pct(LIM.much)+')');
  }
  if(np>=LIM.minPlace&&maxPos/np>LIM.place) bad.push('one place holds the right choice in '+pct(maxPos/np)+' of the questions (limit '+pct(LIM.place)+')');
  if(unknown) warn.push(unknown+' group(s) of choices could not be read (no answer flag): not judged ('+[...new Set(unk)].join(', ')+')');
  if(list){
    rows.filter(r=>r.margin).sort((a,c)=>c.lo/c.mw-a.lo/a.mw).slice(0,80).forEach(r=>{ console.log('\n['+r.g.slide+'] '+r.g.q+'   (right '+r.lo+' / longest wrong '+r.mw+')'); r.g.opts.forEach(o=>console.log('   '+(o.ok?'✓':'✗')+' '+len(o.t)+'  '+o.t)) });
  }
  if(T>=10&&S/T<0.18) warn.push('the right choice is the longest in only '+pct(S/T)+' of the questions: the longest choice now gives the wrong answer away (aim near 25-35%)');
  if(args.includes('--short')){
    rows.filter(r=>r.mw>=1.15*r.lo).sort((a,c)=>c.mw/c.lo-a.mw/a.lo).slice(0,80).forEach(r=>{ console.log('\n['+r.g.slide+'] '+r.g.q+'   (right '+r.lo+' / longest wrong '+r.mw+')'); r.g.opts.forEach(o=>console.log('   '+(o.ok?'✓':'✗')+' '+len(o.t)+'  '+o.t)) });
  }
  warn.forEach(w=>console.log('warning:',w)); console.log(bad.length?bad.map(x=>'FAIL: '+x).join('\n'):'mcq fairness ok'); console.log('errors',errs.length?errs.slice(0,3):'none');
  await b.close(); process.exit(bad.length||errs.length?1:0);
})();
