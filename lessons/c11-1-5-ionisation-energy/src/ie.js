/* ---------- helpers for the ionisation-energy lesson: the book's data, atom and graph drawings, equations, orbital boxes, and the question card with marking points ---------- */

/* Table 1-4 of the student book (kJ/mol): the successive ionisation energies of the first 11 elements */
var SYM=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
var ANAME={H:'الهيدروجين',He:'الهيليوم',Li:'الليثيوم',Be:'البريليوم',B:'البورون',C:'الكربون',N:'النيتروجين',O:'الأكسجين',F:'الفلور',Ne:'النيون',Na:'الصوديوم',Mg:'الماغنيسيوم',Al:'الألومنيوم',Si:'السيليكون',P:'الفوسفور',S:'الكبريت',Cl:'الكلور',Ar:'الأرغون',K:'البوتاسيوم',Ca:'الكالسيوم'};
var IET={H:[1310],He:[2370,5250],Li:[519,7300,11800],Be:[900,1760,14850,21000],B:[799,2420,3660,25000,32800],C:[1090,2350,4620,6220,37800,47300],
 N:[1400,2860,4580,7480,9450,53300,64400],O:[1310,3390,5320,7450,11000,13300,71300,84100],F:[1680,3370,6040,8410,11000,15200,17900,92000,106000],
 Ne:[2080,3950,6150,9290,12200,15200,20000,23000,117000,131400],Na:[494,4560,6940,9540,13400,16600,20100,25500,28900,141000,158700]};
/* first ionisation energies of Z = 1-20 (Table 1-4 for 1-11; Mg, Al, Si from question 15; P, S, Cl, Ar from end-of-unit question 5; K from Table 1-5; Ca from the equation on p.38) */
var IE1Z=[1310,2370,519,900,799,1090,1400,1310,1680,2080,494,736,577,786,1060,1000,1260,1520,418,590];
/* the 13 successive ionisation energies of aluminium (question 13 ب) */
var ALIE=[578,1817,2745,11578,14831,18378,23296,27460,31862,38458,42655,201276,222313];
function lg(v){return Math.round(Math.log(v)/Math.LN10*100)/100}
function shellsOf(Z){var cap=[2,8,8,18,18],out=[],left=Z,i;for(i=0;left>0;i++){var c=Math.min(cap[i],left);out.push(c);left-=c}return out}
function thou(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,',')}

/* ion label and the equations of the book:  X(g) -> X+(g) + e-  ...  X(n-1)+(g) -> Xn+(g) + e- */
function chg(n){return n<=0?'':(n===1?'+':n+'+')}
function ionF(sym,n){return sym+(n>0?'<sup>'+chg(n)+'</sup>':'')}
function ieEq(sym,n){return '<span class="num lbl eq">'+ionF(sym,n-1)+'(g) → '+ionF(sym,n)+'(g) + e<sup>−</sup></span>'}

/* a Bohr-style atom: the shells as rings, the electrons as dots; o.removed electrons are taken from the outer shell inwards (dashed ghosts); o.w is the width in px */
function atomSVG(Z,o){
  o=o||{}; var sh=o.shells||shellsOf(Z), ns=sh.length, rem=o.removed||0, st=ns>4?25:(ns>3?30:36), b0=ns>4?44:52, s='', k, i, gone={}, left=rem;
  for(k=ns-1;k>=0&&left>0;k--) for(i=sh[k]-1;i>=0&&left>0;i--){gone[k+'_'+i]=1; left--}
  for(k=0;k<ns;k++) s+='<circle cx="150" cy="150" r="'+(b0+k*st)+'" fill="none" stroke="'+(o.hl===k?'var(--gold)':'rgba(var(--t2),.55)')+'" stroke-width="'+(o.hl===k?5:2)+'"/>';
  s+='<circle cx="150" cy="150" r="25" fill="#d6453a" stroke="rgba(255,255,255,.7)" stroke-width="2"/><text x="150" y="157" text-anchor="middle" font-size="'+(Z>9?17:19)+'" font-weight="800" fill="#fff" font-family="Cairo,sans-serif">'+Z+'+</text>';
  for(k=0;k<ns;k++) for(i=0;i<sh[k];i++){
    var a=(-90+i*360/sh[k]+k*23)*Math.PI/180, r=b0+k*st, x=150+r*Math.cos(a), y=150+r*Math.sin(a);
    s+=gone[k+'_'+i]?'<circle class="el gone" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="7" fill="none" stroke="rgba(var(--t2),.8)" stroke-width="2" stroke-dasharray="3 3" opacity=".6"/>'
      :'<circle class="el" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(o.hl===k?9:7.5)+'" fill="'+(o.hl===k?'#e4a11b':'#1f6fd6')+'" stroke="#fff" stroke-width="1.5"/>';
  }
  return '<svg viewBox="0 0 300 300" width="'+(o.w||260)+'" aria-hidden="true" style="direction:ltr;overflow:visible">'+s+'</svg>';
}

/* a graph in a left-to-right svg like the book's: o = {w,h,x0,x1,y0,y1, xt:[[v,label]], yt:[[v,label]], xl, yl, series:[{p:[[x,y]], c, line, r, lab:[], dash}], grid}. Every point is a circle.pt with data-s and data-i */
function chart(o){
  var W=o.w||620,H=o.h||360,L=o.l||74,R=o.r||22,T=o.t||18,B=o.b||60,fs=o.fs||16,s='',i;
  function X(v){return L+(v-o.x0)/(o.x1-o.x0)*(W-L-R)}
  function Y(v){return H-B-(v-o.y0)/(o.y1-o.y0)*(H-T-B)}
  s+='<rect x="'+L+'" y="'+T+'" width="'+(W-L-R)+'" height="'+(H-T-B)+'" fill="rgba(var(--d2),.28)" stroke="rgba(var(--t2),.6)" stroke-width="1.6"/>';
  (o.yt||[]).forEach(function(t){var y=Y(t[0]); s+=(o.grid===false?'':'<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" stroke="rgba(var(--t2),.22)" stroke-width="1"/>')+'<text x="'+(L-9)+'" y="'+(y+fs*.35)+'" text-anchor="end" font-size="'+fs+'" fill="var(--muted)" font-family="Cairo,sans-serif">'+t[1]+'</text>'});
  (o.xt||[]).forEach(function(t){var x=X(t[0]); s+=(o.grid==='xy'?'<line x1="'+x+'" y1="'+T+'" x2="'+x+'" y2="'+(H-B)+'" stroke="rgba(var(--t2),.18)" stroke-width="1"/>':'')+'<text x="'+x+'" y="'+(H-B+fs+6)+'" text-anchor="middle" font-size="'+fs+'" fill="var(--muted)" font-family="Cairo,sans-serif">'+t[1]+'</text>'});
  (o.vl||[]).forEach(function(v){var x=X(v); s+='<line x1="'+x+'" y1="'+T+'" x2="'+x+'" y2="'+(H-B)+'" stroke="var(--gold)" stroke-width="1.6" stroke-dasharray="6 5" opacity=".8"/>'});
  if(o.xl) s+='<text x="'+((L+W-R)/2)+'" y="'+(H-6)+'" text-anchor="middle" font-size="'+(fs+1)+'" font-weight="700" fill="var(--ink)" font-family="Cairo,sans-serif">'+o.xl+'</text>';
  if(o.yl) s+='<text transform="translate(18 '+((T+H-B)/2)+') rotate(-90)" text-anchor="middle" font-size="'+(fs+1)+'" font-weight="700" fill="var(--ink)" font-family="Cairo,sans-serif">'+o.yl+'</text>';
  (o.series||[]).forEach(function(se,si){
    var c=se.c||'var(--gold)', pts=se.p.map(function(p){return X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)}).join(' ');
    if(se.line!==false&&se.p.length>1) s+='<polyline class="ln" data-s="'+si+'" points="'+pts+'" fill="none" stroke="'+c+'" stroke-width="'+(se.sw||2.5)+'"'+(se.dash?' stroke-dasharray="7 6"':'')+' stroke-linejoin="round"/>';
    se.p.forEach(function(p,i){
      var x=X(p[0]),y=Y(p[1]);
      s+='<circle class="pt" data-s="'+si+'" data-i="'+i+'" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(se.r||5.5)+'" fill="'+(se.f||c)+'" stroke="'+(se.k||'#fff')+'" stroke-width="1.5"/>';
      if(se.lab&&se.lab[i]!=null&&se.lab[i]!=='') s+='<text x="'+(x+(se.dx||0)).toFixed(1)+'" y="'+(y+(se.dy==null?-11:se.dy)).toFixed(1)+'" text-anchor="middle" font-size="'+(se.fs||fs)+'" font-weight="700" fill="var(--ink)" font-family="Cairo,sans-serif">'+se.lab[i]+'</text>';
    });
  });
  return '<svg viewBox="0 0 '+W+' '+H+'" width="'+(o.pw||W)+'" aria-hidden="true" style="direction:ltr;overflow:visible;max-width:100%">'+s+'</svg>';
}
/* ticks for a log10 axis from a to b */
function logTicks(a,b){var t=[],i;for(i=a;i<=b;i++)t.push([i,String(i)]);return t}
function numTicks(a,b,st,f){var t=[],v;for(v=a;v<=b+1e-9;v+=st)t.push([v,f?f(v):String(v)]);return t}

/* orbital boxes (the book's figures 1-19 and 1-20): rows = [[label, ['ud','u','']]] from the top row down; 'u' = one up arrow, 'ud' = a pair */
function orbHTML(rows,o){
  o=o||{};
  return '<div class="orb'+(o.cls?' '+o.cls:'')+'">'+rows.map(function(r){
    return '<div class="orow"><span class="olb">'+r[0]+'</span>'+r[1].map(function(b){
      return '<span class="obx'+(b==='ud'?' pair':'')+'">'+(b.indexOf('u')>=0?'<i class="up">↑</i>':'')+(b.indexOf('d')>=0?'<i class="dn">↓</i>':'')+'</span>'}).join('')+'</div>'}).join('')+'</div>';
}

/* ---- the question card: the printed question, the figure or table it comes with, a button for the model answer, then the marking points the student ticks for himself ---- */
function qaHTML(items,o){
  o=o||{};
  return '<div class="qa"><div class="tkbar"><div class="rounds">'+items.map(function(_,i){return '<span class="rd">'+ar(i+1)+'</span>'}).join('')+'</div><span class="sm muted">'+(o.hint||'أجب في دفترك أولاً، ثم اعرض نموذج الإجابة وصحّح بنفسك')+'</span></div>'+
   items.map(function(it,i){
    return '<div class="qi" data-i="'+i+'"><div class="qcols'+(it.fig&&!it.wide?' two':'')+(it.nar?' nar':'')+'"><div class="qq">'+it.q+'</div>'+(it.fig&&!it.wide?'<div class="qfig">'+it.fig+'</div>':'')+'</div>'+(it.fig&&it.wide?'<div class="qfig wide">'+it.fig+'</div>':'')+
     '<div class="qact"><button type="button" class="btn acc qshow">اعرض نموذج الإجابة</button></div>'+
     '<div class="qans hide"><div class="qam">'+it.ans+'</div>'+
     (it.marks&&it.marks.length?'<div class="qmk"><span class="qmh">نقاط التصحيح: اضغط على كل نقطة غطّتها إجابتك</span><div class="gl">'+it.marks.map(function(m){return '<button type="button" class="gi"><span class="ck">✓</span><span>'+m+'</span></button>'}).join('')+'</div></div>':'')+'</div></div>'}).join('')+
    '<div class="qnav"><button class="btn acc hide qn" type="button">السؤال التالي ▸</button></div><div class="score hide"><span>نقاطك</span><b class="num"></b><span class="msg"></span></div></div>';
}
function bindQa(el,items,key){
  var qs=$$('.qi',el), rds=$$('.rd',el), nb=$('.qn',el), idx=0, got=0, tot=0;
  items.forEach(function(it){tot+=(it.marks||[]).length});
  function show(i){idx=i; qs.forEach(function(q,j){q.classList.toggle('cur',j===i)}); rds.forEach(function(r,j){r.className='rd'+(j<i?' done':(j===i?' cur':''))}); nb.classList.add('hide')}
  qs.forEach(function(q){
    $('.qshow',q).addEventListener('click',function(){
      $('.qshow',q).classList.add('hide'); $('.qans',q).classList.remove('hide'); $('.qans',q).classList.add('up');
      if(idx<qs.length-1){nb.textContent='السؤال التالي ▸'} else {nb.textContent='اعرض نقاطك ▸'}
      nb.classList.remove('hide'); nb.classList.add('pop');
    });
    $$('.gi',q).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('done'); SC[key]={got:$$('.gi.done',el).length,total:tot}})});
  });
  nb.addEventListener('click',function(){
    if(idx<qs.length-1){show(idx+1)}
    else{
      got=$$('.gi.done',el).length; SC[key]={got:got,total:tot};
      qs.forEach(function(q){q.classList.remove('cur')}); nb.classList.add('hide'); rds.forEach(function(r){r.className='rd done'});
      var s=$('.score',el); s.classList.remove('hide'); s.classList.add('pop'); $('b',s).textContent=got+' / '+tot;
      $('.msg',s).textContent=tot?(got>=tot-1?'ممتاز! أجبت إجابة كاملة تقريباً 🎉':(got>=tot/2?'جيد، راجع النقاط التي فاتتك 👏':'نراجع الشرح ثم نعيد المحاولة 💪')):'';
    }
  });
  show(0);
}
function qaSlide(o){
  slide({id:o.id,ch:o.ch,title:o.title,tag:o.tag||'أجب',cls:o.cls,
   html:function(){return qaHTML(o.items,o)},
   init:function(el){bindQa(el,o.items,o.id)},
   note:o.note});
}

/* a small hint box on the slide only (not collected into the student summary, unlike the «تذكّر» cards) */
function hintHTML(t,items){ return '<div class="hint"><b>'+t+'</b><ul>'+items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>' }
