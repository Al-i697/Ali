/* Numeric answers that accept a sensible shortening (teacher's request, November 2026).
   The engine's bindNum accepts a number only inside a margin written by hand for each question, and some margins are narrow:
   0.022 was refused for 0.0217391 although it is the same number rounded to two figures, and 24,000 was read as 24.
   This file replaces bindNum (build(..., numtol=True) in _core/tools/u4build.py) with a check that accepts a value when ANY of these holds:
     1. it is inside the question's own margin (so nothing that was accepted before is refused now);
     2. it is the exact answer rounded to 2 or more significant figures, without dropping a digit of the whole part (132 is not 130);
     3. the exact answer is a long number (4+ significant digits) and the value is within 1 % of it (covers a rounded value carried into the next step).
   Molar masses and relative masses stay exact: a box with the unit g/mol, or whose margin is tight and whose answer has at most one decimal (63.5, 132, 249.5),
   keeps rule 1 only, so 64 is not accepted for 63.5.
   The typed text is also read more kindly: a comma between groups of three digits is a thousands separator (24,000 or 24 000 -> 24000); both readings of "1,500" are tried (1.5 and 1500). */
(function(){
  function toNum(s){ var v=parseFloat(s); return isNaN(v)?null:v }
  /* every number the typed text could mean (first = the engine's own reading) */
  function readings(raw){
    var s=String(raw==null?'':raw).replace(/[٠-٩]/g,function(d){return AD.indexOf(d)}).replace(/[ \s]/g,''), out=[];
    if(!s) return out;
    s=s.replace(/٫/g,'.').replace(/٬/g,',');
    if(/[,،]/.test(s)){
      var a=toNum(s.replace(/[,،]/g,'.')); if(a!==null) out.push(a);
      if(/^\d{1,3}([,،]\d{3})+(\.\d+)?$/.test(s)){ var b=toNum(s.replace(/[,،]/g,'')); if(b!==null&&out.indexOf(b)<0) out.push(b) }
    }else{ var c=toNum(s); if(c!==null) out.push(c) }
    return out;
  }
  function sig(v){ /* significant digits of a number as it is written */
    var t=Number(v).toPrecision(12).replace(/e.*$/,'').replace(/^-/,''); if(t.indexOf('.')>=0) t=t.replace(/0+$/,'');
    t=t.replace('.','').replace(/^0+/,''); return t.length;
  }
  function decimals(v){ var t=String(+Number(v).toPrecision(12)); var i=t.indexOf('.'); return i<0?0:t.length-i-1 }
  function same(x,y){ return Math.abs(x-y)<=Math.abs(y)*1e-9 }
  function isExact(box,ans,tol){
    var u=box.querySelector('.u'), unit=u?u.textContent.replace(/\s/g,''):'';
    if(unit==='g/mol') return true;
    var A=Math.abs(ans);
    return A>=1&&tol/A<0.001&&decimals(ans)<=1;
  }
  function accept(v,ans,tol,exact){
    if(Math.abs(v-ans)<=tol) return true;                       /* 1: the question's own margin */
    if(exact||!isFinite(ans)||ans===0) return false;
    var A=Math.abs(ans), whole=A>=1?Math.floor(Math.log10(A))+1:0;
    for(var s=Math.max(2,whole); s<=8; s++) if(same(v,+Number(ans).toPrecision(s))) return true;   /* 2: any sensible rounding */
    if(sig(ans)>=4&&Math.abs(v-ans)<=0.01*A) return true;      /* 3: a long number, rounded on the way */
    return false;
  }
  bindNum=function(box,ans,tol,res){
    var inp=$('input',box), go=$('.go',box), done=false, tries=0, exact=isExact(box,ans,tol);
    function chk(){
      if(done) return;
      var rd=readings(inp.value);
      if(!rd.length){inp.classList.add('shake'); later(function(){inp.classList.remove('shake')},340); return}
      var v=rd[0], ok=false;
      for(var i=0;i<rd.length;i++) if(accept(rd[i],ans,tol,exact)){ ok=true; v=rd[i]; break }
      inp.classList.remove('ok-b','bad-b'); void inp.offsetWidth;
      if(ok){done=true; inp.classList.add('ok-b'); inp.readOnly=true; go.classList.add('hide')}
      else{tries++; inp.classList.add('bad-b','shake'); later(function(){inp.classList.remove('shake')},340)}
      if(res) res(ok,v,tries);
    }
    go.addEventListener('click',chk);
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault(); chk()}});
    inp.addEventListener('input',function(){inp.classList.remove('bad-b')});
    return {check:chk,reveal:function(){inp.value=String(ans); done=true; inp.classList.add('ok-b'); inp.readOnly=true; go.classList.add('hide')}};
  };
  window.NUMTOL={accept:accept,readings:readings,isExact:isExact};
})();
