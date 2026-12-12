/* مختبر التمثيل الضوئي التفاعلي: أقراص السبانخ (صفحة مستقلة، بلا مكتبات).
   يتبع خطوات الاستقصاء العملي (1) كما في ورقة التنفيذ: تحضير المحاليل، قطع الأقراص، إخراج الهواء بالمحقن، التعريض للضوء وتسجيل عدد الأقراص الطافية كل دقيقة،
   ثم الخزانة المظلمة والأسئلة. النموذج الحسابي (من إعدادنا، لا من الكتاب) في قسم MODEL: زمن طفو كل قرص = (زمن أساسي عشوائي) ÷ (توفّر CO2 × شدة الضوء).
   ?fast في عنوان الصفحة يسرّع المؤقتات للفحص الآلي. */
(function(){
'use strict';
var FAST=/[?&]fast\b/.test(location.search), K=FAST?0.06:1;

/* ================= helpers ================= */
function $(s,r){ return (r||document).querySelector(s) }
function $$(s,r){ return [].slice.call((r||document).querySelectorAll(s)) }
function fmt(n,d){ return Number(n).toFixed(d==null?0:d) }
function bdi(t){ return '<bdi dir="ltr">'+t+'</bdi>' }
function mul32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296 } }
function gauss(r){ var u=0,v=0; while(!u) u=r(); while(!v) v=r(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v) }
function clamp(x,a,b){ return Math.max(a,Math.min(b,x)) }
/* an SVG text: o.a = 'start' | 'middle' | 'end' means the LEFT end / centre / RIGHT end of the text at x, whatever its language */
function T(x,y,t,o){ o=o||{}; var rtl=/[؀-ۿ]/.test(t), a=o.a||'middle'; if(rtl) a=a==='start'?'end':(a==='end'?'start':a);
  return '<text x="'+x+'" y="'+y+'" direction="'+(rtl?'rtl':'ltr')+'" text-anchor="'+a+'" font-size="'+(o.s||15)+'" font-weight="'+(o.w||700)+'" fill="'+(o.f||'#14202b')+'"'+(o.x||'')+'>'+t+'</text>' }
function tagc(cx,cy,ch,r){ r=r||14; return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff" stroke="#14202b" stroke-width="2.2"/>'+T(cx,cy+6,ch,{s:17,w:800}) }
function arrowSvg(x1,y1,x2,y2){ var a=Math.atan2(y2-y1,x2-x1), h=8; return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#14202b" stroke-width="2.2"/><path d="M'+x2+' '+y2+'L'+(x2-h*Math.cos(a-.5))+' '+(y2-h*Math.sin(a-.5))+'M'+x2+' '+y2+'L'+(x2-h*Math.cos(a+.5))+' '+(y2-h*Math.sin(a+.5))+'" stroke="#14202b" stroke-width="2.2" fill="none" stroke-linecap="round"/>' }
function beaker(x,y,w,h,lvl,col){   /* x,y: top-left; lvl: 0..1 of the height filled */
  var ly=y+h-4-(h-8)*lvl, liq=lvl>0?'<rect x="'+(x+2)+'" y="'+ly+'" width="'+(w-4)+'" height="'+(y+h-4-ly)+'" fill="'+col+'"/><line x1="'+(x+2)+'" y1="'+ly+'" x2="'+(x+w-2)+'" y2="'+ly+'" stroke="#14202b" stroke-width="1.2" stroke-dasharray="3 3"/>':'';
  return liq+'<path d="M'+x+' '+y+'V'+(y+h-9)+'Q'+x+' '+(y+h)+' '+(x+9)+' '+(y+h)+'H'+(x+w-9)+'Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-9)+'V'+y+'" class="glassln"/>';
}
var WATER='#bfe0f2', BICW='#cfeadf';

/* ================= MODEL (ours) ================= */
/* CO2 available in the liquid: 1 at 0.2 % bicarbonate (0.6 g in 300 mL), tap water 0.35 (a little dissolved CO2), saturating at higher concentrations */
function fC(c){ var s=c/(c+0.1)/(0.2/0.3); return 0.35+0.65*s }
/* light: the lamp 20 cm away = 1; the intensity falls with the square of the distance; 0 = dark */
function fL(d){ return d<=0?0:clamp(Math.pow(20/d,2),0.12,4) }
/* the minutes a disc needs to float: a random base time (median 2.9 min) divided by what the reaction gets; a disc cut near a vein or the edge behaves unpredictably (air in the veins) */
function floatTime(r,bad,rate){ var base=2.9*Math.exp(0.3*gauss(r))*(bad?(0.3+1.4*r()):1); return base/Math.max(rate,0.02) }

/* ================= state ================= */
var S, TM={run:false,last:0,raf:0}, ACT={};
function reset(){
  cancelAnimationFrame(TM.raf); TM.run=false;
  S={stage:0,max:0,pred:null,why:null,g:0.6,ml:300,named:false,mixed:false,conc:0,cDone:false,dDone:false,
     punch:[],cutDone:false,discs:[],loaded:false,filled:false,cyc:0,vacDone:false,hold:0,
     poured:false,lampOn:false,t:0,speed:6,rec:[],wait:0,lightDone:false,lightMsg:'',
     darkStarted:false,darkT:0,darkDone:false,q:{},runs:[],seed:(Math.random()*1e9)|0};
}
var ST=[{id:'pred',t:'تنبّأ'},{id:'prep',t:'حضّر المحاليل'},{id:'cut',t:'اقطع الأقراص'},{id:'vac',t:'أخرج الهواء'},{id:'light',t:'عرّض للضوء'},{id:'dark',t:'الظلام'},{id:'ana',t:'حلّل واستنتج'},{id:'free',t:'جرّب متغيرات'}];

/* ================= page frame ================= */
function renderSteps(){
  $('#steps').innerHTML=ST.map(function(s,i){
    var open=i<=S.max||(i===7&&S.lightDone), done=(i<S.max)||(i===7&&false);
    return '<li><button type="button" class="stp'+(i===S.stage?' cur':'')+(done?' done':'')+'" data-i="'+i+'"'+(open?'':' disabled')+(i===S.stage?' aria-current="step"':'')+'><b>'+(done&&i!==S.stage?'✓':(i+1))+'</b><span>'+s.t+'</span></button></li>';
  }).join('');
  var cur=$('#steps .stp.cur'); if(cur&&cur.scrollIntoView) try{ cur.scrollIntoView({block:'nearest',inline:'center'}) }catch(e){}
}
function go(i){
  stopLoop(); S.stage=i; if(i>S.max&&i<7) S.max=i;
  document.body.setAttribute('data-stage',ST[i].id);
  $('#grid').className='grid'+(ST[i].id==='free'?' solo':'');
  $('#recbox').hidden=(ST[i].id==='free');
  renderSteps(); V[ST[i].id](); renderRec();
  var m=$('#main'); if(m&&m.getBoundingClientRect().top<0) window.scrollTo({top:0});
}
function scene(svg){ var e=$('#scene'); e.innerHTML=svg; e.hidden=!svg }
function task(html){ $('#task').innerHTML=html }
function nav(can,nextLabel){
  var i=S.stage, prev=i>0?'<button type="button" class="btn sec" data-go="'+(i-1)+'">→ السابق</button>':'<span></span>';
  var nxt=i<6?'<button type="button" class="btn" data-go="'+(i+1)+'"'+(can?'':' disabled')+'>'+(nextLabel||'التالي')+' ←</button>':'<span></span>';
  return '<div class="navb">'+prev+nxt+'</div>';
}
function step(n,ok,off,body){ return '<li class="'+(ok?'ok':'')+(off&&!ok?' off':'')+'"><span class="n">'+(ok?'✓':n)+'</span><div class="b">'+body+'</div></li>' }
function say(id,txt,cls){ var e=$('#'+id); if(e){ e.className='msg'+(cls?' '+cls:''); e.innerHTML=txt; e.hidden=!txt } }
function stopLoop(){ TM.run=false; cancelAnimationFrame(TM.raf) }

/* ================= charts ================= */
/* series: [{name,color,shape,dash,pts:[[x,y],...]}] ; the axes' titles are always printed */
function chart(o){
  var W=o.w||520, H=o.h||300, L=58, R=14, Tp=12, B=50, pw=W-L-R, ph=H-Tp-B, xm=o.xmax, ym=o.ymax, i, s='';
  var xs=xm>12?2:1, ys=ym>20?5:(ym>10?2:1);
  function X(v){ return L+v/xm*pw } function Y(v){ return Tp+ph-v/ym*ph }
  for(i=0;i<=ym;i+=ys) s+='<line x1="'+L+'" y1="'+Y(i)+'" x2="'+(L+pw)+'" y2="'+Y(i)+'" stroke="#d3dde2"/>'+T(L-8,Y(i)+5,i,{a:'end',s:13});
  for(i=0;i<=xm;i+=xs) s+='<line x1="'+X(i)+'" y1="'+Tp+'" x2="'+X(i)+'" y2="'+(Tp+ph)+'" stroke="#e5ecef"/>'+T(X(i),Tp+ph+18,i,{s:13});
  s+='<rect x="'+L+'" y="'+Tp+'" width="'+pw+'" height="'+ph+'" fill="none" stroke="#14202b" stroke-width="1.6"/>';
  o.series.forEach(function(se){
    var p=se.pts; if(!p.length) return;
    s+='<polyline fill="none" stroke="'+se.color+'" stroke-width="2.6" stroke-linejoin="round"'+(se.dash?' stroke-dasharray="7 4"':'')+' points="'+p.map(function(q){ return X(q[0])+','+Y(q[1]) }).join(' ')+'"/>';
    p.forEach(function(q){ s+=marker(se.shape,X(q[0]),Y(q[1]),se.color) });
  });
  s+=T(L+pw/2,H-8,o.xl,{s:15})+'<g transform="translate(14 '+(Tp+ph/2)+') rotate(-90)">'+T(0,0,o.yl,{s:15})+'</g>';
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+o.alt+'">'+s+'</svg>';
}
function marker(shape,x,y,c){
  if(shape==='sq') return '<rect x="'+(x-6)+'" y="'+(y-6)+'" width="12" height="12" fill="'+c+'"/>';
  if(shape==='tri') return '<path d="M'+x+' '+(y-8)+'L'+(x+7.5)+' '+(y+6)+'H'+(x-7.5)+'Z" fill="'+c+'"/>';
  if(shape==='dia') return '<path d="M'+x+' '+(y-8)+'L'+(x+8)+' '+y+'L'+x+' '+(y+8)+'L'+(x-8)+' '+y+'Z" fill="'+c+'"/>';
  if(shape==='cir') return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+c+'"/>';
  return '<circle cx="'+x+'" cy="'+y+'" r="6.2" fill="#fff" stroke="'+c+'" stroke-width="2.6"/>';
}
function legendItem(color,shape,name){ var m=shape==='sq'?'<svg width="16" height="16"><rect x="2" y="2" width="12" height="12" fill="'+color+'"/></svg>':(shape==='hol'?'<svg width="16" height="16"><circle cx="8" cy="8" r="6" fill="#fff" stroke="'+color+'" stroke-width="2.4"/></svg>':'<svg width="16" height="16"><circle cx="8" cy="8" r="6" fill="'+color+'"/></svg>'); return '<span><i>'+m+'</i>'+name+'</span>' }

/* ================= the lab record (table 1-1 + graph) ================= */
function nPer(){ var a=0,b=0; S.discs.forEach(function(d){ d.syr==='A'?a++:b++ }); return {A:a,B:b} }
function renderRec(){
  var rec=S.rec, M=Math.max(6,rec.length), h='<h2>سجلّ المختبر</h2>', i;
  if(S.pred){ var PO={a:'تبقى في القاع',b:'تطفو بعد فترة من تعريضها للضوء',c:'تطفو فوراً',d:'تذوب في المحلول'}; h+='<p class="hint">تنبؤك: <span class="chip">'+PO[S.pred]+'</span></p>' }
  h+='<h3>الجدول '+bdi('1-1')+': عدد الأقراص الطافية</h3><div class="tbw"><table class="tb"><thead><tr><th class="l">الزمن / دقائق</th>';
  for(i=1;i<=M;i++) h+='<th>'+i+'</th>'; h+='</tr></thead><tbody><tr><td class="l">في الماء (أ)</td>';
  for(i=0;i<M;i++) h+='<td>'+(rec[i]?rec[i].a:'')+'</td>'; h+='</tr><tr><td class="l">في البيكربونات (د)</td>';
  for(i=0;i<M;i++) h+='<td>'+(rec[i]?rec[i].b:'')+'</td>'; h+='</tr></tbody></table></div>';
  var np=nPer(), ym=Math.max(10,np.A,np.B,rec.reduce(function(m,r){ return Math.max(m,r.a,r.b) },0));
  h+='<h3 style="margin-top:12px">التمثيل البياني</h3>'+chart({xmax:Math.max(6,rec.length),ymax:ym,xl:'الزمن (دقائق)',yl:'عدد الأقراص الطافية',alt:'منحنى عدد الأقراص الطافية مقابل الزمن',
    series:[{pts:[[0,0]].concat(rec.map(function(r){ return [r.m,r.b] })),color:'#1f7a4d',shape:'sq'},{pts:[[0,0]].concat(rec.map(function(r){ return [r.m,r.a] })),color:'#2f78a6',shape:'hol',dash:true}]});
  h+='<div class="lg">'+legendItem('#1f7a4d','sq','في محلول البيكربونات')+legendItem('#2f78a6','hol','في الماء (التجربة الضابطة)')+'</div>';
  if(!rec.length) h+='<p class="hint">يمتلئ الجدول وينمو المنحنى تلقائياً حين تسجّل أعداد الأقراص الطافية في مرحلة «عرّض للضوء».</p>';
  $('#rec').innerHTML=h;
}

/* ================= views ================= */
var V={};

/* ---- 1: predict ---- */
function radios(name,legend,list){
  return '<fieldset class="fld"><legend>'+legend+'</legend>'+list.map(function(o){ return '<label class="opt"><input type="radio" name="'+name+'" value="'+o[0]+'"'+(S[name]===o[0]?' checked':'')+'><span>'+o[1]+'</span></label>' }).join('')+'</fieldset>';
}
function sceneIntro(){
  var s='<svg viewBox="0 0 760 360" class="sv" role="img" aria-label="أقراص سبانخ في كأس تحت مصباح">';
  s+='<line x1="30" y1="330" x2="730" y2="330" class="bench"/><rect x="120" y="318" width="110" height="12" rx="3" fill="#37464f"/><rect x="170" y="70" width="10" height="250" fill="#d5dde2" stroke="#14202b" stroke-width="2"/><rect x="164" y="76" width="22" height="16" rx="2" fill="#6b7780"/><rect x="180" y="80" width="260" height="9" fill="#d5dde2" stroke="#14202b" stroke-width="2"/>';
  s+='<rect x="428" y="92" width="22" height="16" rx="2" fill="#6b7780"/><circle cx="439" cy="134" r="28" fill="#fff3b8" stroke="#14202b" stroke-width="2.6"/>';
  [-1,0,1].map(function(k){ s+='<line x1="'+(439+k*18)+'" y1="170" x2="'+(439+k*40)+'" y2="236" stroke="#14202b" stroke-width="1.8" stroke-dasharray="5 5"/>' });
  s+=beaker(370,236,140,94,0.72,BICW);
  [[400,320],[422,322],[444,319],[466,322],[488,320],[410,314],[455,314]].forEach(function(p){ s+='<ellipse class="disc" cx="'+p[0]+'" cy="'+p[1]+'" rx="9" ry="3.2"/>' });
  s+=T(560,200,'ماذا سيحدث',{a:'start',s:20,w:800})+T(560,228,'لأقراص السبانخ؟',{a:'start',s:20,w:800})+'<text x="640" y="300" font-size="70" font-weight="800" fill="#2f78a6" text-anchor="middle">؟</text>';
  return s+'</svg>';
}
V.pred=function(){
  scene(sceneIntro());
  var ok=S.pred&&S.why;
  task('<h2>١ — تنبّأ قبل أن تبدأ</h2><p>ستقطع أقراصاً من ورقة سبانخ، وتُخرج الهواء منها بالمحقن، ثم تضعها في ماء فيه <b>بيكربونات الصوديوم</b> وتعرّضها للضوء. اكتب تنبؤك وتبريره الآن، وسنعود إليهما في النهاية.</p>'+
    radios('pred','تنبأ (Predict): ما الذي سيحدث لأقراص السبانخ في ماء يحتوي على بيكربونات الصوديوم عند تعريضها للضوء؟',[['a','تبقى في القاع طوال الوقت'],['b','تطفو بعد فترة من تعريضها للضوء'],['c','تطفو فوراً'],['d','تذوب في المحلول']])+
    radios('why','برّر (Justify): ما الدليل أو الحجّة التي تدعم تنبؤك؟',[['a','يتحرّر غاز من القرص أثناء التمثيل الضوئي ويتجمّع حوله فيرفعه'],['b','البيكربونات أخفّ من الماء فترفع القرص'],['c','حرارة المصباح تسخّن الماء فيرتفع القرص'],['d','لا أعرف، أخمّن']])+
    nav(ok,'ابدأ التحضير'));
};
ACT.radio=function(e){ S[e.name]=e.value; V.pred(); renderRec() };

/* ---- 2: prepare the solutions ---- */
function scenePrep(){
  var g=S.g, ml=S.ml, c=conc(g,ml), s='<svg viewBox="0 0 760 360" class="sv" id="prepsvg" role="img" aria-label="طاولة التحضير: ميزان ومخبار مدرج وأربعة كؤوس">', i;
  s+='<line x1="10" y1="334" x2="750" y2="334" class="bench"/>';
  s+='<rect x="26" y="284" width="168" height="50" rx="7" fill="#37464f"/><rect x="48" y="292" width="124" height="28" rx="4" fill="#d6ecdc"/>'+T(110,313,fmt(g,2)+' g',{s:19,w:800})+'<ellipse cx="110" cy="276" rx="52" ry="7" fill="#9aa7b0" stroke="#14202b" stroke-width="2"/>';
  if(g>0) s+='<path d="M'+(110-Math.min(40,10+g*14))+' 272Q110 '+(272-Math.min(26,4+g*9))+' '+(110+Math.min(40,10+g*14))+' 272Z" fill="#fff" stroke="#9aa7b0" stroke-width="1.4"/>';
  s+=T(110,352,'ميزان إلكتروني',{s:14,f:'#52626d'});
  var cx=230, top=64, ch=270, lv=(S.mixed?S.ml:ml)/500*(ch-8);
  s+='<rect x="'+cx+'" y="'+(top+ch-lv-4)+'" width="42" height="'+lv+'" fill="'+WATER+'"/><rect x="'+cx+'" y="'+top+'" width="42" height="'+ch+'" rx="4" fill="none" stroke="#14202b" stroke-width="2.4"/>';
  for(i=1;i<=5;i++){ var ty=top+ch-4-i*100/500*(ch-8); s+='<line x1="'+(cx+42)+'" y1="'+ty+'" x2="'+(cx+(i%1?32:26)+16)+'" y2="'+ty+'" stroke="#14202b" stroke-width="1.6"/>'+T(cx+62,ty+5,i*100,{a:'start',s:12,f:'#52626d'}) }
  s+=T(cx+21,top-10,'مخبار مدرج (mL)',{s:13,f:'#52626d'});
  var bx=[330,440,550,660], nm=['أ','ب','ج','د'], lab=['ماء الصنبور','بيكربونات','منظف','بيكربونات + منظف'], lvl=[0.7,S.mixed?clamp(S.ml/500,0.1,1)*0.85:0,S.cDone?0.5:0,S.dDone?0.42:0], col=[WATER,BICW,'#e9eef2',BICW];
  for(i=0;i<4;i++){
    s+=beaker(bx[i]-4,206,84,128,lvl[i],col[i]);
    s+=S.named?tagc(bx[i]+38,258+0,nm[i]):'';
    s+=T(bx[i]+38,356,S.named?lab[i]:'',{s:13,f:'#52626d'});
  }
  if(S.dDone) s+='<circle cx="718" cy="188" r="3.4" fill="#e9c46a" stroke="#14202b"/>';
  return s+'</svg>';
}
function conc(g,ml){ return ml>0?g/ml*100:0 }
function concNote(c){
  if(c<0.12) return ['warn','التركيز منخفض ('+bdi(fmt(c,2)+' %')+'): سيقلّ ثاني أكسيد الكربون المتاح فيبطؤ طفو الأقراص.'];
  if(c>0.32) return ['warn','التركيز مرتفع ('+bdi(fmt(c,2)+' %')+') عن المطلوب: المقدار المطلوب '+bdi('0.6 g')+' في '+bdi('300 mL')+'. كل انحراف يغيّر النتائج.'];
  return ['ok','تركيز المحلول '+bdi(fmt(c,2)+' %')+': قريب من المطلوب ('+bdi('0.6 g')+' في '+bdi('300 mL')+').'];
}
V.prep=function(){
  scene(scenePrep());
  var lock=S.mixed, done=S.named&&S.mixed&&S.cDone&&S.dDone;
  task('<h2>٢ — حضّر المحاليل (الخطوات '+bdi('1-4')+')</h2><p>الكأس (أ) فيها ماء صنبور تُرك جانباً '+bdi('24')+' ساعة، وهي التجربة الضابطة. حضّر الباقي بدقّة.</p><ol class="steps-l">'+
    step(1,S.named,false,'<div>اكتب مسمّيات الكؤوس الزجاجية بقلم الزجاج: (أ) ماء، (ب) محلول البيكربونات، (ج) محلول منظف، (د) بيكربونات ومحلول منظف.</div><button type="button" class="btn sm" data-act="name"'+(S.named?' disabled':'')+'>اكتب المسمّيات</button>')+
    step(2,S.mixed,!S.named,'<div>اخلط في الكأس (ب) كمية من بيكربونات الصوديوم في ماء الصنبور. المطلوب: ثُمن ملعقة صغيرة ('+bdi('0.6 g')+') في '+bdi('300 mL')+'.</div>'+
      '<label class="rng"><span>كتلة البيكربونات</span><input type="range" id="gr" min="0" max="2" step="0.05" value="'+S.g+'"'+(lock||!S.named?' disabled':'')+'><output id="go">'+fmt(S.g,2)+' g</output></label>'+
      '<label class="rng"><span>حجم الماء</span><input type="range" id="mr" min="100" max="500" step="10" value="'+S.ml+'"'+(lock||!S.named?' disabled':'')+'><output id="mo">'+S.ml+' mL</output></label>'+
      '<button type="button" class="btn sm" data-act="mix"'+(lock||!S.named?' disabled':'')+'>اخلط</button><div id="m1" class="msg" hidden></div>')+
    step(3,S.cDone,!S.mixed,'<div>ضع في الكأس (ج) '+bdi('200 mL')+' ماء وقطرة من سائل تنظيف الأطباق، واخلط بلطف لتفادي تكوّن الفقاعات.</div><button type="button" class="btn sm" data-act="cc"'+(S.cDone||!S.mixed?' disabled':'')+'>حضّر الكأس (ج)</button>')+
    step(4,S.dDone,!S.cDone,'<div>اسكب نصف المحلول ('+bdi('150 mL')+') في الكأس (د) وأضف قطرة واحدة من سائل التنظيف، وتأكد من عدم وجود فقاعات.</div><button type="button" class="btn sm" data-act="dd"'+(S.dDone||!S.cDone?' disabled':'')+'>حضّر الكأس (د)</button>')+
    '</ol>'+(S.mixed?'<div class="msg '+concNote(S.conc)[0]+'">'+concNote(S.conc)[1]+'</div>':'')+
    (S.mixed&&!S.dDone?'<p class="hint"><button type="button" class="btn sec sm" data-act="remix">أعد التحضير بكمية أخرى</button></p>':'')+nav(done,'اقطع الأقراص'));
  var gr=$('#gr'), mr=$('#mr');
  if(gr) gr.oninput=function(){ S.g=+gr.value; $('#go').textContent=fmt(S.g,2)+' g'; scene(scenePrep()); say('m1',concNote(conc(S.g,S.ml))[1],concNote(conc(S.g,S.ml))[0]) };
  if(mr) mr.oninput=function(){ S.ml=+mr.value; $('#mo').textContent=S.ml+' mL'; scene(scenePrep()); say('m1',concNote(conc(S.g,S.ml))[1],concNote(conc(S.g,S.ml))[0]) };
};
ACT.name=function(){ S.named=true; V.prep() };
ACT.mix=function(){ if(S.g<=0){ say('m1','ضع كمية من البيكربونات أولاً.','bad'); return } S.mixed=true; S.conc=conc(S.g,S.ml); V.prep() };
ACT.remix=function(){ S.mixed=false; S.cDone=false; S.dDone=false; V.prep() };
ACT.cc=function(){ S.cDone=true; V.prep() };
ACT.dd=function(){ S.dDone=true; V.prep() };

/* ---- 3: cut the discs ---- */
var LEAF='M24 196C70 70 250 24 410 52C520 72 590 130 622 190C590 255 520 322 410 338C250 366 70 322 24 196Z';
var MID=[[24,196],[130,192],[240,188],[350,186],[460,187],[560,189],[618,190]];
var SIDE=(function(){ var v=[], xs=[110,190,270,350,430,510], i; for(i=0;i<xs.length;i++){ var x=xs[i], y=190-(x-130)*0.02, a=96-i*9; v.push([[x,y],[x+34,y-a*0.55],[x+82,y-a]]); v.push([[x,y],[x+34,y+a*0.55],[x+82,y+a]]) } return v })();
function distSeg(px,py,a,b){ var dx=b[0]-a[0], dy=b[1]-a[1], t=clamp(((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy||1),0,1); return Math.hypot(px-(a[0]+t*dx),py-(a[1]+t*dy)) }
function distLines(px,py,lines){ var m=1e9; lines.forEach(function(l){ for(var i=0;i<l.length-1;i++) m=Math.min(m,distSeg(px,py,l[i],l[i+1])) }); return m }
function sceneLeaf(){
  var s='<svg viewBox="0 0 640 380" class="sv" id="leafsvg" role="img" aria-label="ورقة سبانخ: اضغط لقطع قرص" style="touch-action:manipulation;cursor:crosshair">';
  s+='<path d="M24 196L2 202" class="vein" stroke-width="6"/><path id="leafp" d="'+LEAF+'" fill="#8fbf7b" stroke="#2c5a26" stroke-width="3" stroke-linejoin="round"/>';
  s+='<polyline class="vein" stroke-width="5" points="'+MID.map(function(p){ return p.join(',') }).join(' ')+'"/>';
  SIDE.forEach(function(l){ s+='<polyline class="vein" stroke-width="2.6" points="'+l.map(function(p){ return p.join(',') }).join(' ')+'"/>' });
  S.punch.forEach(function(p,i){ s+='<circle class="hole'+(p.bad?' bad':'')+'" cx="'+p.x+'" cy="'+p.y+'" r="13"/>' });
  s+='<g id="straw" style="display:none;pointer-events:none"><circle r="13" fill="rgba(255,255,255,.35)" stroke="#14202b" stroke-width="2.6"/><circle r="9" fill="none" stroke="#14202b" stroke-width="1.2" stroke-dasharray="3 3"/></g>';
  return s+'</svg>';
}
function inLeaf(path,x,y){ try{ return path.isPointInFill(new DOMPoint(x,y)) }catch(e){ return Math.pow((x-323)/300,2)+Math.pow((y-196)/150,2)<=1 } }
V.cut=function(){
  scene(sceneLeaf());
  var n=S.punch.length, bad=S.punch.filter(function(p){ return p.bad }).length;
  task('<h2>٣ — اقطع الأقراص (الخطوة '+bdi('5')+')</h2><p>استخدم المثقاب (مصاصة الشرب) لتكوين '+bdi('20-30')+' قرصاً من أوراق السبانخ. <b>تجنّب عروق الورقة وحوافّها</b>، واثقب في المناطق المسطحة. اضغط على الورقة لقطع قرص.</p>'+
    '<div class="sw"><div><b>الأقراص المقطوعة:</b> <bdi dir="ltr" id="pn">'+n+' / 30</bdi></div><div id="pb"><b>قرب عرق أو حافة:</b> <bdi dir="ltr">'+bad+'</bdi></div></div><div id="pm" class="msg" hidden></div>'+
    '<p style="margin-top:10px"><button type="button" class="btn" data-act="cutok"'+(n>=20&&!S.cutDone?'':' disabled')+'>'+(S.cutDone?'✓ تم القطع':'تم: انقل الأقراص إلى المحقنين')+'</button> <button type="button" class="btn sec" data-act="cutreset"'+(S.cutDone||!n?' disabled':'')+'>ابدأ من جديد</button></p>'+nav(S.cutDone,'أخرج الهواء'));
  if(S.cutDone){ say('pm','قطعت '+bdi(n)+' قرصاً'+(bad?' منها '+bdi(bad)+' قرب العروق أو الحواف، وقد تعطي نتائج غير منتظمة.':' كلها في مناطق مسطحة: ممتاز.'),bad?'warn':'ok'); return }
  var svg=$('#leafsvg'), lp=$('#leafp'), straw=$('#straw');
  function pt(ev){ var p=svg.createSVGPoint(); p.x=ev.clientX; p.y=ev.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()) }
  svg.onpointermove=function(ev){ var p=pt(ev); straw.style.display=''; straw.setAttribute('transform','translate('+p.x+' '+p.y+')') };
  svg.onpointerleave=function(){ straw.style.display='none' };
  svg.onclick=function(ev){
    var p=pt(ev), x=p.x, y=p.y, i;
    if(S.punch.length>=30){ say('pm','يكفي '+bdi('30')+' قرصاً.','warn'); return }
    if(!inLeaf(lp,x,y)){ say('pm','اثقب داخل الورقة.','warn'); return }
    for(i=0;i<S.punch.length;i++) if(Math.hypot(S.punch[i].x-x,S.punch[i].y-y)<27){ say('pm','هذا الموضع قريب من ثقب سابق؛ اختر مكاناً آخر.','warn'); return }
    var edge=false; for(i=0;i<8;i++) if(!inLeaf(lp,x+Math.cos(i*Math.PI/4)*24,y+Math.sin(i*Math.PI/4)*24)) edge=true;
    var vein=Math.min(distLines(x,y,[MID]),distLines(x,y,SIDE))<20;
    S.punch.push({x:x,y:y,bad:edge||vein}); say('pm',(edge||vein)?'هذا القرص قريب من '+(vein?'عرق':'حافة')+' الورقة: قد يعطي نتائج غير منتظمة.':'',(edge||vein)?'warn':'');
    var h=document.createElementNS('http://www.w3.org/2000/svg','circle'); h.setAttribute('class','hole'+((edge||vein)?' bad':'')); h.setAttribute('cx',x); h.setAttribute('cy',y); h.setAttribute('r',13); svg.insertBefore(h,straw);
    var nn=S.punch.length, bb=S.punch.filter(function(q){ return q.bad }).length; $('#pn').textContent=nn+' / 30'; $('#pb').innerHTML='<b>قرب عرق أو حافة:</b> <bdi dir="ltr">'+bb+'</bdi>';
    var ok=$('[data-act=cutok]'); if(ok) ok.disabled=nn<20; var rs=$('[data-act=cutreset]'); if(rs) rs.disabled=false;
  };
};
ACT.cutok=function(){
  var r=mul32(S.seed); S.discs=S.punch.map(function(p,i){ return {id:i,bad:p.bad,syr:i%2?'B':'A',r:r()} });
  S.cutDone=true; S.max=Math.max(S.max,3); V.cut(); renderSteps();
};
ACT.cutreset=function(){ S.punch=[]; V.cut() };

/* ---- 4: remove the air with the syringe ---- */
var SY={A:{cx:190,name:'أ',liq:'ماء الصنبور'},B:{cx:450,name:'ب',liq:'بيكربونات + منظف'}};
var SY_TOP=120, SY_BOT=320, SY_H=SY_BOT-SY_TOP;
function syrSlots(k){ var list=S.discs.filter(function(d){ return d.syr===k }); list.forEach(function(d,j){ d.col=j%3; d.row=Math.floor(j/3) }); return list }
function syrDiscXY(d,state,k){
  var x=SY[k].cx-17+d.col*17+((d.id*7)%5-2), y;
  if(state==='sunk'||state==='dry') y=SY_BOT-6-d.row*6.5; else y=SY_BOT-(S.filled?SY_H*0.3:0)+7+d.row*6.5;
  return [x,y];
}
function sceneSyr(){
  var s='<svg viewBox="0 0 640 400" class="sv" id="syrsvg" role="img" aria-label="محقنان فيهما أقراص السبانخ">', k;
  for(k in SY){
    var cx=SY[k].cx;
    s+='<rect id="liq'+k+'" x="'+(cx-30)+'" y="'+(SY_BOT-SY_H*0.3)+'" width="60" height="'+SY_H*0.3+'" fill="'+(k==='B'?BICW:WATER)+'" style="display:none"/>';
    s+='<g id="vac'+k+'"><rect x="'+(cx-30)+'" y="'+(SY_BOT-SY_H*0.3-90)+'" width="60" height="90" fill="url(#hatch)" style="display:none" id="vg'+k+'"/></g>';
    s+='<path d="M'+(cx-34)+' '+SY_TOP+'V'+SY_BOT+'L'+(cx-9)+' '+(SY_BOT+22)+'V'+(SY_BOT+46)+'H'+(cx+9)+'V'+(SY_BOT+22)+'L'+(cx+34)+' '+SY_BOT+'V'+SY_TOP+'" class="glassln"/>';
    for(var i=1;i<10;i++) s+='<line x1="'+(cx+34)+'" y1="'+(SY_BOT-i*SY_H/10)+'" x2="'+(cx+(i%5?42:52))+'" y2="'+(SY_BOT-i*SY_H/10)+'" stroke="#14202b" stroke-width="1.4"/>';
    s+='<rect x="'+(cx-48)+'" y="'+(SY_TOP-5)+'" width="96" height="8" rx="3" fill="#fff" stroke="#14202b" stroke-width="2.2"/>';
    s+='<g id="pl'+k+'" style="transition:transform .5s"><rect x="'+(cx-4)+'" y="-60" width="8" height="'+(SY_BOT-SY_H*0.3+60)+'" fill="#fff" stroke="#14202b" stroke-width="2"/><rect x="'+(cx-31)+'" y="'+(SY_BOT-SY_H*0.3)+'" width="62" height="9" rx="2" fill="#37464f"/><rect x="'+(cx-30)+'" y="-66" width="60" height="9" rx="4" fill="#fff" stroke="#14202b" stroke-width="2.2"/></g>';
    s+=tagc(cx,52,SY[k].name,15)+T(cx,SY_BOT+78,k==='A'?'ماء الصنبور':'بيكربونات + منظف',{s:15,f:'#14202b'})+'<g id="fin'+k+'" style="display:none"><ellipse cx="'+cx+'" cy="'+(SY_BOT+58)+'" rx="17" ry="12" fill="#f0c9a6" stroke="#14202b" stroke-width="2"/></g>';
    S.discs.filter(function(d){ return d.syr===k }).length;
  }
  s+='<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#9aa7b0" stroke-width="1.3"/></pattern></defs>';
  S.discs.forEach(function(d){ s+='<g class="dg" id="vd'+d.id+'" style="display:none"><ellipse class="disc'+(d.bad?' bad':'')+'" rx="8.5" ry="3.2"/></g>' });
  s+='<g id="vb"></g>';
  return s+'</svg>';
}
function updSyr(fast){
  ['A','B'].forEach(function(k){ syrSlots(k) });
  var show=S.loaded, vcy=S.hold>0;
  S.discs.forEach(function(d){
    var g=$('#vd'+d.id); if(!g) return; var st=d.vs||'dry';
    g.style.display=show?'':'none'; g.setAttribute('class','dg'+(fast?' fast':''));
    var xy=syrDiscXY(d,st,d.syr); g.style.transform='translate('+xy[0]+'px,'+xy[1]+'px)';
  });
  ['A','B'].forEach(function(k){
    var liq=$('#liq'+k), pl=$('#pl'+k); if(liq) liq.style.display=S.filled?'':'none';
    var pull=S.hold>0?-SY_H*0.34*Math.min(1,S.hold):0; if(pl) pl.style.transform='translateY('+(S.filled?pull:SY_H*0.3-SY_H*0.3)+'px)';
    var vg=$('#vg'+k); if(vg){ vg.style.display=S.hold>0.05?'':'none'; vg.setAttribute('y',SY_BOT-SY_H*0.3-SY_H*0.34*Math.min(1,S.hold)); vg.setAttribute('height',SY_H*0.34*Math.min(1,S.hold)) }
    var fg=$('#fin'+k); if(fg) fg.style.display=(S.hold>0)?'':'none';
  });
}
V.vac=function(){
  scene(sceneSyr());
  var left=S.discs.filter(function(d){ return d.vs==='float' }).length;
  task('<h2>٤ — أخرج الهواء من الأقراص (الخطوات '+bdi('6-8')+')</h2><p>الأقراص مليئة بالهواء فتطفو. بسحب المكبس بعد سدّ الفوهة يُسحب الهواء من فراغات الورقة ويحلّ المحلول محلّه، فتصبح الأقراص أثقل من الماء وتغوص.</p><ol class="steps-l">'+
    step(1,S.loaded,false,'<div>اكتب مسمّيات المحقنَين: (أ) ماء، (ب) بيكربونات ومحلول سائل تنظيف الأطباق. أزل المكبس وضع نصف الأقراص في كل محقن، ثم أعد المكبس برفق لإخراج الهواء (لا تسحق الأقراص).</div><button type="button" class="btn sm" data-act="load"'+(S.loaded?' disabled':'')+'>ضع نصف الأقراص في كل محقن</button>')+
    step(2,S.filled,!S.loaded,'<div>اسحب '+bdi('3 mL')+' من ماء الصنبور في المحقن (أ)، ومن خليط البيكربونات والسائل المنظف (الكأس د) في المحقن (ب)، وانقر بلطف لتعليق الأقراص.</div><button type="button" class="btn sm" data-act="fill"'+(S.filled||!S.loaded?' disabled':'')+'>اسحب المحلول</button>')+
    step(3,S.vacDone,!S.filled,'<div>ضع إصبعك على نهاية كل محقن واسحب المكبس لتكوين فراغ، وحافظ عليه نحو '+bdi('10')+' ثوانٍ مع التحريك بلطف. كرّر حتى تغوص كل الأقراص.</div><button type="button" class="hold" id="holdb"'+(S.filled&&!S.vacDone?'':' disabled')+'><i class="bar" id="holdbar"></i><span>'+(S.vacDone?'✓ غاصت كل الأقراص':'اضغط مطوّلاً (واستمر) لتكوين الفراغ')+'</span></button><div id="vm" class="msg" hidden></div>')+
    '</ol>'+nav(S.vacDone,'اصبب الأقراص'));
  updSyr(true);
  var b=$('#holdb'); if(b&&S.filled&&!S.vacDone) bindHold(b);
  if(S.vacDone) say('vm','غاصت الأقراص كلها بعد '+bdi(S.cyc)+' '+(S.cyc===1?'مرة':'مرات')+' من تكوين الفراغ.','ok');
};
ACT.load=function(){ S.loaded=true; S.discs.forEach(function(d){ d.vs='dry' }); V.vac() };
ACT.fill=function(){ S.filled=true; S.discs.forEach(function(d){ d.vs='float' }); V.vac(); say('vm','الأقراص تطفو لأن فيها هواءً. ابدأ بتكوين الفراغ.','') };
function bindHold(b){
  var t0=0, raf=0, need=4000*K, on=false;
  function frame(now){ if(!on) return; var p=clamp((now-t0)/need,0,1); S.hold=p; $('#holdbar').style.width=(p*100)+'%'; updSyr(true);
    if(p>=1){ finish(); return } raf=requestAnimationFrame(frame) }
  function start(ev){ if(ev&&ev.preventDefault) ev.preventDefault(); if(on||S.vacDone) return; on=true; t0=performance.now(); $('#fin'+'A').style.display=''; $('#finB').style.display=''; say('vm','حافظ على الفراغ...',''); raf=requestAnimationFrame(frame) }
  function stop(){ if(!on) return; on=false; cancelAnimationFrame(raf); S.hold=0; $('#holdbar').style.width='0'; updSyr(true); if(S.hold===0) say('vm','تركت المكبس مبكراً: أبقِ الضغط مدة أطول ('+bdi('10')+' ثوانٍ تقريباً).','warn') }
  function finish(){
    on=false; var cyc=++S.cyc, p=Math.min(1,0.45+cyc*0.17), sunk=0, still=0, r=mul32(S.seed+cyc*131);
    S.discs.forEach(function(d){ if(d.vs==='float'){ if(r()<p){ d.vs='sunk'; sunk++ } else still++ } });
    S.hold=0; $('#holdbar').style.width='0'; updSyr(false); bubblesBurst();
    if(!still){ S.vacDone=true; setTimeout(function(){ if(S.stage===3) V.vac() },700*K+50) }
    else say('vm','غاص '+bdi(sunk)+' قرصاً وبقي '+bdi(still)+' طافياً: كرّر تكوين الفراغ.','warn');
  }
  b.addEventListener('pointerdown',start); b.addEventListener('pointerup',stop); b.addEventListener('pointerleave',stop); b.addEventListener('pointercancel',stop);
  b.addEventListener('keydown',function(e){ if((e.key===' '||e.key==='Enter')&&!e.repeat) start(e) }); b.addEventListener('keyup',function(e){ if(e.key===' '||e.key==='Enter') stop() });
}
function bubblesBurst(){
  var g=$('#vb'); if(!g) return; var h='';
  S.discs.forEach(function(d){ var xy=syrDiscXY(d,d.vs,d.syr); for(var i=0;i<3;i++) h+='<circle class="bub" cx="'+(xy[0]+(i-1)*7)+'" cy="'+(xy[1]-8-i*7)+'" r="'+(2+i*0.6)+'"/>' });
  g.innerHTML=h; setTimeout(function(){ if(g) g.innerHTML='' },900*K+100);
}

/* ---- 5: expose to light and record ---- */
var BG={A:{cx:270,name:'أ',label:'ماء'},B:{cx:480,name:'د',label:'بيكربونات + منظف'}};
var FLOOR=368, SURF=277;
function benchLayout(){ ['A','B'].forEach(function(k){ S.discs.filter(function(d){ return d.syr===k }).forEach(function(d,j){ d.bc=j%5; d.br=Math.floor(j/5) }) }) }
function dX(d){ return BG[d.syr].cx-52+d.bc*26+((d.id*5)%7-3) }
function sceneBench(dark){
  var s='<svg viewBox="0 0 760 430" class="sv" id="bsvg" role="img" aria-label="كأسان تحت مصباح على حامل">', k, i;
  s+='<line x1="10" y1="388" x2="750" y2="388" class="bench"/><rect x="34" y="374" width="136" height="14" rx="3" fill="#37464f" stroke="#14202b" stroke-width="1.6"/>';
  s+='<rect x="88" y="44" width="10" height="332" fill="#d5dde2" stroke="#14202b" stroke-width="2"/><rect x="80" y="50" width="26" height="16" rx="2" fill="#6b7780" stroke="#14202b" stroke-width="1.4"/><rect x="104" y="54" width="272" height="9" fill="#d5dde2" stroke="#14202b" stroke-width="2"/>';
  s+='<rect x="362" y="66" width="22" height="16" rx="2" fill="#6b7780" stroke="#14202b" stroke-width="1.4"/><circle id="bulb" cx="373" cy="108" r="27" fill="#e8ecee" stroke="#14202b" stroke-width="2.6"/>';
  s+='<g id="glow" class="glow"><circle cx="373" cy="108" r="40" fill="#f2b632" opacity=".28"/>'+[-1,0,1].map(function(m){ return '<line x1="'+(373+m*18)+'" y1="142" x2="'+(373+m*44)+'" y2="230" stroke="#c98a05" stroke-width="2" stroke-dasharray="6 5"/>' }).join('')+'<line x1="352" y1="140" x2="270" y2="232" stroke="#c98a05" stroke-width="2" stroke-dasharray="6 5"/><line x1="394" y1="140" x2="480" y2="232" stroke="#c98a05" stroke-width="2" stroke-dasharray="6 5"/></g>';
  for(k in BG){ var cx=BG[k].cx; s+=beaker(cx-72,236,144,152,0.74,k==='B'?BICW:WATER)+tagc(cx,414,BG[k].name,13)+T(cx+22,419,BG[k].label,{a:'start',s:14,f:'#52626d'}) }
  benchLayout();
  S.discs.forEach(function(d){ s+='<g id="bd'+d.id+'" class="dg" style="transform:translate('+dX(d)+'px,'+(S.poured?FLOOR-d.br*5:80)+'px);'+(S.poured?'':'display:none')+'"><g id="bb'+d.id+'" style="opacity:0"><circle class="bub" cx="-6" cy="-9" r="2.4"/><circle class="bub" cx="3" cy="-13" r="2.8"/><circle class="bub" cx="9" cy="-7" r="2"/></g><ellipse class="disc'+(d.bad?' bad':'')+'" rx="9" ry="3.3"/></g>' });
  if(dark) s+='<g id="door" style="transform:translateX(-300px)"><rect x="170" y="206" width="420" height="214" rx="8" fill="#1b2631" stroke="#14202b" stroke-width="3"/><rect x="182" y="218" width="190" height="190" rx="5" fill="#243342"/><rect x="388" y="218" width="190" height="190" rx="5" fill="#243342"/><circle cx="366" cy="318" r="6" fill="#9aa7b0"/><circle cx="394" cy="318" r="6" fill="#9aa7b0"/>'+T(380,196,'الخزانة المظلمة',{s:16,f:'#14202b'})+'</g>';
  return s+'</svg>';
}
/* where a disc is at time t (minutes since the lamp was switched on) */
function discPos(d,t){
  var fl=FLOOR-d.br*5, sf=SURF+d.br*4.5, ti=d.ti, y=fl, b=0, st='sunk';
  if(t>=ti){ y=sf+Math.sin(t*2+d.id)*0.7; st='float'; }
  else if(t>=ti-0.3){ var u=(t-(ti-0.3))/0.3; y=fl+(sf-fl)*(1-Math.pow(1-u,2)); b=1; st='rise'; }
  else if(t>=ti-0.8){ b=(t-(ti-0.8))/0.5; }
  return {y:y,b:b,st:st};
}
function updBench(){
  var cnt={A:0,B:0,rA:0,rB:0};
  S.discs.forEach(function(d){
    var g=$('#bd'+d.id); if(!g) return; var t=S.darkStarted?S.darkLight:S.t, p;
    if(S.darkStarted){ /* in the dark: a disc that was floating sinks again after its own delay */
      var u=S.darkT, fl=FLOOR-d.br*5, sf=SURF+d.br*4.5, y=d.ti<=S.darkLight?sf:fl, b=0;
      if(d.ti<=S.darkLight){ var f=clamp((u-d.sd)/0.9,0,1); y=sf+(fl-sf)*f; b=u<d.sd?1:(1-f) }
      p={y:y,b:b,st:(d.ti<=S.darkLight&&u<d.sd)?'float':'sunk'};
    } else p=discPos(d,t);
    g.style.transform='translate('+dX(d)+'px,'+p.y+'px)'; $('#bb'+d.id).style.opacity=p.b?clamp(p.b,0,1):0;
    if(p.st==='float') cnt[d.syr]++; if(p.st==='rise') cnt['r'+d.syr]++;
  });
  return cnt;
}
function clockTxt(t){ var m=Math.floor(t+1e-9), s=Math.floor((t-m)*60); return (m<10?'0':'')+m+':'+(s<10?'0':'')+s }
V.light=function(){
  scene(sceneBench(false));
  var np=nPer(), nm=S.rec.length+1;
  task('<h2>٥ — عرّض الأقراص للضوء وسجّل (الخطوات '+bdi('9-12')+')</h2><ol class="steps-l">'+
    step(1,S.poured,false,'<div>انزع مكبس كل محقن وصبّ الأقراص: من (أ) في الكأس (أ) التي فيها الماء، ومن (ب) في الكأس (د) التي فيها البيكربونات وسائل التنظيف. تأكد من وصول كل الأقراص إلى القاع.</div><button type="button" class="btn sm" data-act="pour"'+(S.poured?' disabled':'')+'>اصبب الأقراص</button>')+
    step(2,S.lampOn||S.lightDone,!S.poured,'<div>عرّض الكؤوس للضوء (مصباح على بعد '+bdi('20 cm')+') وشغّل ساعة الإيقاف. راقب الفقاعات الصغيرة حول الأقراص.</div><div class="sw"><button type="button" class="btn sm" data-act="lamp"'+(S.lampOn||S.lightDone||!S.poured?' disabled':'')+'>شغّل المصباح وابدأ</button><span class="seg" role="group" aria-label="سرعة الزمن"><button type="button" data-sp="9" class="'+(S.speed===9?'on':'')+'">بطيء</button><button type="button" data-sp="6" class="'+(S.speed===6?'on':'')+'">عادي</button><button type="button" data-sp="3" class="'+(S.speed===3?'on':'')+'">سريع</button></span></div>')+
    step(3,S.lightDone,!S.lampOn&&!S.lightDone,'<div>سجّل في الجدول '+bdi('1-1')+' عدد الأقراص الطافية في كل كأس عند نهاية كل دقيقة، حتى تطفو جميع الأقراص في كأس البيكربونات.</div><div class="sw"><div class="clock" id="clk">'+clockTxt(S.t)+'</div><div id="cb"></div></div><div id="lm" class="msg" hidden></div>')+'</ol>'+nav(S.lightDone,'الخزانة المظلمة'));
  $$('[data-sp]').forEach(function(b){ b.onclick=function(){ S.speed=+b.getAttribute('data-sp'); V.lightKeep() } });
  if(S.poured) updBench();
  if(S.lampOn||S.lightDone){ $('#glow').classList.add('on'); $('#bulb').setAttribute('fill','#fff3b8') }
  if(S.lightDone) say('lm',S.lightMsg,'ok'); else if(S.wait) askCount(S.wait); else if(S.lampOn) resumeLoop();
};
V.lightKeep=function(){ $$('[data-sp]').forEach(function(b){ b.classList.toggle('on',+b.getAttribute('data-sp')===S.speed) }) };
ACT.pour=function(){
  var r=mul32(S.seed+77), cb=S.conc, rateA=fC(0)*fL(20), rateB=fC(cb)*fL(20);
  S.discs.forEach(function(d){ d.ti=floatTime(r,d.bad,d.syr==='A'?rateA:rateB); d.sd=2+r()*9 });
  S.poured=true; V.light();
  S.discs.forEach(function(d,i){ var g=$('#bd'+d.id); if(g){ g.style.display=''; g.style.transform='translate('+dX(d)+'px,80px)'; g.getBoundingClientRect(); g.classList.add('fast'); g.style.transform='translate('+dX(d)+'px,'+(FLOOR-d.br*5)+'px)' } });
};
ACT.lamp=function(){ S.lampOn=true; S.t=0; V.light() };
function resumeLoop(){
  TM.run=true; TM.last=performance.now(); cancelAnimationFrame(TM.raf);
  function tick(now){
    if(!TM.run) return; var dt=(now-TM.last)/1000; TM.last=now; dt=Math.min(dt,0.1);
    var nt=S.t+dt/(S.speed*K), nm=Math.floor(S.t+1e-9)+1;
    if(nt>=nm){ S.t=nm; updBench(); var ck=$('#clk'); if(ck) ck.textContent=clockTxt(S.t); TM.run=false; S.wait=nm; askCount(nm); return }
    S.t=nt; updBench(); var c=$('#clk'); if(c) c.textContent=clockTxt(S.t); TM.raf=requestAnimationFrame(tick);
  }
  TM.raf=requestAnimationFrame(tick);
}
function askCount(m){
  var cb=$('#cb'); if(!cb) return; var np=nPer(); S.cnt=S.cnt||{a:0,b:0,tries:0}; S.cnt={a:0,b:0,tries:0};
  cb.innerHTML='<b>الدقيقة '+bdi(m)+': كم قرصاً طافياً؟</b><div class="cnt"><div><span>في الماء (أ)</span><button type="button" data-c="a-" aria-label="أنقص">−</button><output id="ca">0</output><button type="button" data-c="a+" aria-label="زِد">+</button></div><div><span>في البيكربونات (د)</span><button type="button" data-c="b-" aria-label="أنقص">−</button><output id="cbv">0</output><button type="button" data-c="b+" aria-label="زِد">+</button></div></div><button type="button" class="btn sm" data-act="rec">سجّل في الجدول</button>';
}
ACT.cstep=function(el){ var k=el.getAttribute('data-c'), who=k[0], d=k[1]==='+'?1:-1, np=nPer(), mx=who==='a'?np.A:np.B; S.cnt[who]=clamp(S.cnt[who]+d,0,mx); $(who==='a'?'#ca':'#cbv').textContent=S.cnt[who] };
ACT.rec=function(){
  var m=S.wait, tr=countAt(m), ok=function(v,t,r){ return v===t||v===t+r }, np=nPer();
  var okA=ok(S.cnt.a,tr.A,tr.rA), okB=ok(S.cnt.b,tr.B,tr.rB); S.cnt.tries++;
  if(!(okA&&okB)){
    if(S.cnt.tries<3){ say('lm','العدد غير دقيق: عُدّ الأقراص '+bdi('الطافية على السطح')+' في الكأسين مرة أخرى.','warn'); var cb=$('#cb'); cb.classList.remove('shake'); void cb.offsetWidth; cb.classList.add('shake'); return }
    S.cnt.a=tr.A; S.cnt.b=tr.B;
  }
  S.rec.push({m:m,a:S.cnt.a,b:S.cnt.b}); S.wait=0; renderRec();
  var allB=S.cnt.b>=np.B, over=m>=15;
  say('lm',okA&&okB?'':'العدد الصحيح: '+bdi(S.cnt.a)+' في الماء و'+bdi(S.cnt.b)+' في البيكربونات.',okA&&okB?'':'warn');
  $('#cb').innerHTML='';
  if(allB||over){
    S.lampOn=false; S.lightDone=true; S.max=Math.max(S.max,5);
    S.lightMsg=allB?'طفت كل أقراص كأس البيكربونات عند الدقيقة '+bdi(m)+'، بينما طفا '+bdi(S.cnt.a)+' من '+bdi(np.A)+' في الماء.':'انتهى الوقت (الدقيقة '+bdi(m)+'): طفا '+bdi(S.cnt.b)+' من '+bdi(np.B)+' في البيكربونات. التركيز الذي حضّرته أبطأ التفاعل.';
    V.light(); renderSteps(); return;
  }
  resumeLoop();
};
function countAt(m){ var o={A:0,B:0,rA:0,rB:0}; S.discs.forEach(function(d){ if(d.ti<=m) o[d.syr]++; else if(d.ti-0.3<m) o['r'+d.syr]++ }); return o }

/* ---- 6: the dark cupboard ---- */
V.dark=function(){
  S.darkLight=S.rec.length?S.rec[S.rec.length-1].m:6;
  scene(sceneBench(true)); S.discs.forEach(function(d){ var g=$('#bd'+d.id); if(g) g.style.display='' });
  if(!S.darkStarted){ S.discs.forEach(function(d){ var p=discPos(d,S.darkLight); var g=$('#bd'+d.id); if(g){ g.style.transform='translate('+dX(d)+'px,'+p.y+'px)'; $('#bb'+d.id).style.opacity=0 } }) }
  else updBench();
  $('#glow').classList.remove('on'); $('#bulb').setAttribute('fill','#e8ecee');
  var qs=S.q.dark;
  task('<h2>٦ — الظلام (الخطوة '+bdi('13')+')</h2><p>عندما طفت جميع الأقراص ضع الكأس في خزانة مظلمة لمدة '+bdi('15')+' دقيقة ولاحظ ما يحدث.</p>'+
    '<p><button type="button" class="btn" data-act="darkgo"'+(S.darkStarted||!S.lightDone?' disabled':'')+'>ضع الكؤوس في الخزانة المظلمة</button></p><div class="sw"><div class="clock" id="dclk">'+clockTxt(S.darkStarted?S.darkT:0)+'</div></div><div id="dm" class="msg" hidden></div>'+
    '<div id="dq">'+(S.darkDone?darkQ():'')+'</div>'+nav(S.darkDone&&S.q.dark,'حلّل واستنتج'));
  if(S.darkDone){ say('dm','بعد '+bdi('15')+' دقيقة في الظلام غاصت الأقراص الطافية إلى القاع.','ok') }
};
function darkQ(){
  var a=S.q.dark, opts=[['a','غاصت الأقراص إلى القاع'],['b','بقيت الأقراص طافية'],['c','ارتفعت الأقراص أكثر']];
  return '<div class="qc'+(a?' done':'')+'"><div class="q"><i>د</i><span>ماذا يحدث لأقراص السبانخ عند إيقاف مصدر الإضاءة؟ ولماذا؟</span></div>'+opts.map(function(o){ return '<label class="opt'+(a?(o[0]==='a'?' right':(a===o[0]?' wrong':'')):'')+'"><input type="radio" name="dq" value="'+o[0]+'"'+(a===o[0]?' checked':'')+(a?' disabled':'')+'><span>'+o[1]+'</span></label>' }).join('')+
    (a?'<div class="ex">تغوص / تغرق إلى القاع. في الظلام يتوقف التمثيل الضوئي فلا يتكوّن أكسجين جديد، ويستمر استهلاك الأكسجين في التنفس، فتتلاشى الفقاعات التي تحمل القرص وتزداد كثافته.</div>':'')+'</div>';
}
ACT.darkgo=function(){
  S.darkStarted=true; S.darkT=0; V.dark(); var door=$('#door'); door.getBoundingClientRect(); door.style.transform='translateX(0)';
  var t0=performance.now(), tot=7000*K;
  function f(now){ var p=clamp((now-t0)/tot,0,1); S.darkT=p*15; updBench(); var c=$('#dclk'); if(c) c.textContent=clockTxt(S.darkT); if(p<1&&S.stage===5&&!S.darkDone) TM.raf=requestAnimationFrame(f); else if(p>=1){ S.darkDone=true; S.max=Math.max(S.max,6); if(S.stage===5){ door.style.transform='translateX(-300px)'; setTimeout(function(){ if(S.stage===5) V.dark() },900*K+60); renderSteps() } } }
  TM.raf=requestAnimationFrame(f);
};
ACT.dq=function(e){ S.q.dark=e.value; $('#dq').innerHTML=darkQ(); var n=$('[data-go="6"]'); if(n) n.disabled=false };

/* ---- 7: analyse ---- */
var QL={a:'أ',b1:'ب',b2:'ب',c:'ج',e:'هـ'};
var QS=[
 {id:'a',q:'اذكر سبب استخدام بيكربونات الصوديوم في هذه التجربة.',o:['توفّر مصدراً لثاني أكسيد الكربون لعملية التمثيل الضوئي','توفّر الأكسجين للأقراص كي تتنفس','تمنع تلف أقراص السبانخ','ترفع درجة حرارة الماء'],c:0,ex:'توفر مصدرًا لثاني أكسيد الكربون لعملية التمثيل الضوئي.'},
 {id:'b1',q:'حدّد التجربة الضابطة في هذا الاستقصاء.',o:['اختبار معدل التمثيل الضوئي في الماء','اختبار معدل التمثيل الضوئي في محلول البيكربونات','اختبار الأقراص في الظلام فقط'],c:0,ex:'اختبار معدل التمثيل الضوئي في الماء هو التجربة الضابطة.'},
 {id:'b2',q:'لماذا ينبغي إجراء التجربتَين في الوقت نفسه؟',o:['لتتعرضا للظروف نفسها (درجة الحرارة والرطوبة ومستويات شدة الضوء) فتقارَن النتائج بعدل','لأن الوقت المتاح للحصة قصير','لأن البيكربونات تتبخر إن تأخّرنا'],c:0,ex:'تُجرى التجربتان في الوقت نفسه بحيث تتعرضان للظروف نفسها (درجة الحرارة والرطوبة ومستويات شدة الضوء). ويضمن ذلك إمكانية مقارنة النتائج بشكل عادل فيما بينها بما يجعلها تجربة دقيقة وفعالة.'},
 {id:'c',q:'ماذا حدث لأقراص السبانخ عندما أطلقت الأكسجين أثناء التمثيل الضوئي؟',o:['تلتصق فقاعات الأكسجين بأقراص الأوراق من الأسفل، ما يجعلها تطفو','تلتصق الفقاعات بجدران الكأس','تذوب الأقراص في المحلول'],c:0,ex:'تلتصق فقاعات الأكسجين بأقراص الأوراق من الأسفل، ما يجعلها تطفو.'},
 {id:'e',q:'ما المركبان الضروريان لحدوث عملية التمثيل الضوئي؟',o:['ثاني أكسيد الكربون والماء','الأكسجين والجلوكوز','النيتروجين والملح'],c:0,ex:'ثاني أكسيد الكربون والماء.'}
];
var FACT=[['a','تأثير بيكربونات الصوديوم ومحلول التنظيف في الرقم الهيدروجيني '+bdi('pH')+' للمحلول',1],['b','التحيّز الذاتي في الحكم على ما إذا كان القرص «طافياً» أم لا',1],['c','اسم الكأس المكتوب على الزجاج',0],['d','لون الطاولة',0]];
V.ana=function(){
  scene('<svg viewBox="0 0 760 140" class="sv"><rect x="0" y="0" width="760" height="140" fill="none"/>'+T(380,60,'أكملت التجربة. حلّل نتائجك في سجلّ المختبر ثم أجب.',{s:22,w:800})+T(380,98,'انظر إلى المنحنى: أيّ التجربتين ارتفع أسرع؟',{s:18,f:'#52626d'})+'</svg>');
  var h='<h2>٧ — حلّل واستنتج: أسئلة نهاية الاستقصاء</h2>';
  var PN={a:'تبقى في القاع',b:'تطفو بعد فترة من تعريضها للضوء',c:'تطفو فوراً',d:'تذوب في المحلول'}, good=S.pred==='b';
  h+='<div class="msg '+(good?'ok':'warn')+'"><b>أعد النظر فيما تنبأت به:</b> تنبّأت أن الأقراص «'+PN[S.pred]+'». '+(good?'وهذا ما حدث فعلاً: طفت بعد فترة من التعريض للضوء.':'لكن ما حدث: طفت الأقراص بعد فترة من تعريضها للضوء في محلول البيكربونات. هل كان تنبؤك صحيحاً؟ ولماذا اختلف؟')+'</div>';
  QS.forEach(function(q,i){ var a=S.q[q.id]; h+='<div class="qc'+(a!=null?' done':'')+'"><div class="q"><i>'+QL[q.id]+'</i><span>'+q.q+'</span></div>'+q.o.map(function(o,j){ return '<label class="opt'+(a!=null?(j===q.c?' right':(a===j?' wrong':'')):'')+'"><input type="radio" name="q_'+q.id+'" value="'+j+'"'+(a===j?' checked':'')+(a!=null?' disabled':'')+'><span>'+o+'</span></label>' }).join('')+(a!=null?'<div class="ex">'+(a===q.c?'أحسنت. ':'الصحيح: '+q.o[q.c]+'. ')+q.ex+'</div>':'')+'</div>' });
  var fa=S.q.f; h+='<div class="qc'+(fa?' done':'')+'"><div class="q"><i>و</i><span>ما العوامل غير المعروفة والتي تؤثر في نتائج التجربة؟ (اختر كل ما ينطبق)</span></div>'+FACT.map(function(o){ return '<label class="opt'+(fa?(o[2]?' right':(fa.indexOf(o[0])>=0?' wrong':'')):'')+'"><input type="checkbox" name="f" value="'+o[0]+'"'+(fa&&fa.indexOf(o[0])>=0?' checked':'')+(fa?' disabled':'')+'><span>'+o[1]+'</span></label>' }).join('')+
    (fa?'<div class="ex">قد تؤثر بيكربونات الصوديوم ومحلول التنظيف في الرقم الهيدروجيني للمحلول. وهناك تحيّز ذاتي عند تحديد ما إذا كان القرص يطفو: لا يوجد معيار علمي دقيق، فقد يرى شخص القرص طافياً بالكامل، وآخر يراه غارقاً جزئياً لكنه يطفو بما يكفي، وثالث يراه غارقاً جزئياً ولا يعتبره طافياً.</div>':'<p><button type="button" class="btn sm" data-act="fcheck">تحقّق</button></p>')+'</div>';
  var done=QS.every(function(q){ return S.q[q.id]!=null })&&S.q.f;
  h+='<div class="msg ok" '+(done?'':'hidden')+'><b>خلاصة:</b> يوفّر البيكربونات ثاني أكسيد الكربون، فيحدث التمثيل الضوئي في الضوء ويتحرر الأكسجين الذي يتجمع حول الأقراص فتطفو؛ وفي الظلام يتوقف ذلك فتغوص. جرّب الآن ما يتغيّر إن غيّرت شدة الضوء أو تركيز البيكربونات.</div><div class="navb"><button type="button" class="btn sec" data-go="5">→ السابق</button><button type="button" class="btn" data-go="7">جرّب متغيرات ←</button></div>';
  task(h);
};
ACT.q=function(e){ var id=e.name.slice(2); S.q[id]=+e.value; var y=window.scrollY; V.ana(); window.scrollTo(0,y) };
ACT.fcheck=function(){ S.q.f=$$('input[name=f]:checked').map(function(i){ return i.value }); if(!S.q.f.length) S.q.f=['x']; var y=window.scrollY; V.ana(); window.scrollTo(0,y) };

/* ---- 8: free exploration ---- */
var RUNCOL=['#1f7a4d','#2f78a6','#b4540a','#7a3fa0','#b3261e','#3b3b3b'], RUNSH=['sq','tri','dia','cir','hol','sq'];
V.free=function(){
  scene('');
  var h='<h2>جرّب متغيرات</h2><p>غيّر شدة الضوء أو تركيز البيكربونات، وشغّل التجربة، وقارن المنحنيات. في كل تجربة '+bdi('12')+' قرصاً في الكأس.</p>'+
    '<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:14px"><div>'+
    '<label class="rng"><span>بُعد المصباح</span><select id="fd"><option value="10">'+'10 cm (قريب جداً)</option><option value="20" selected>20 cm</option><option value="30">30 cm</option><option value="40">40 cm</option><option value="50">50 cm (بعيد)</option><option value="0">لا ضوء (ظلام)</option></select><span></span></label>'+
    '<label class="rng"><span>تركيز البيكربونات</span><select id="fc"><option value="0">0 % (ماء فقط)</option><option value="0.05">0.05 %</option><option value="0.1">0.1 %</option><option value="0.2" selected>0.2 % (التركيز المعياري)</option><option value="0.5">0.5 %</option><option value="1">1 %</option></select><span></span></label>'+
    '<p><button type="button" class="btn" data-act="frun"'+(S.runs.length>=6?' disabled':'')+'>شغّل التجربة (12 دقيقة)</button> <button type="button" class="btn sec" data-act="fclear"'+(S.runs.length?'':' disabled')+'>امسح</button></p>'+
    '<h3 style="margin-top:10px">تحدّيات</h3><ul class="mut" style="margin:4px 0; padding-inline-start:20px"><li>قرّب المصباح إلى النصف: هل يزيد معدل التمثيل الضوئي؟ بأي مقدار؟</li><li>ارفع التركيز من '+bdi('0.2 %')+' إلى '+bdi('1 %')+': هل يزيد المعدل بنفس النسبة؟ (ما الذي يحدّه؟)</li><li>أطفئ الضوء: ماذا يحدث للأقراص؟ ولماذا؟</li></ul>'+
    '</div><div id="fch"></div></div><div class="navb"><button type="button" class="btn sec" data-go="6">→ السابق</button><span></span></div>';
  task(h); drawFree();
};
function freeRun(d,c,seed){
  var r=mul32(seed), rate=fC(c)*fL(d), N=12, ts=[], i, pts=[[0,0]];
  for(i=0;i<N;i++) ts.push(floatTime(r,r()<0.08,rate));
  for(var m=1;m<=12;m++) pts.push([m,ts.filter(function(t){ return t<=m }).length]);
  ts.sort(function(a,b){ return a-b }); var t50=d>0?ts[5]:null;
  return {pts:pts,t50:t50};
}
ACT.frun=function(){
  var d=+$('#fd').value, c=+$('#fc').value, n=S.runs.length, run=freeRun(d,c,S.seed+n*911+Math.round(d*3+c*100));
  S.runs.push({d:d,c:c,pts:run.pts,t50:run.t50}); var y=window.scrollY; V.free(); window.scrollTo(0,y);
};
ACT.fclear=function(){ S.runs=[]; V.free() };
function drawFree(){
  var box=$('#fch'); if(!box) return;
  var ser=S.runs.map(function(r,i){ return {pts:r.pts,color:RUNCOL[i],shape:RUNSH[i]} });
  var h=chart({xmax:12,ymax:12,xl:'الزمن (دقائق)',yl:'عدد الأقراص الطافية (من 12)',alt:'منحنيات التجارب',series:ser});
  if(S.runs.length){
    h+='<div class="tbw"><table class="tb"><thead><tr><th>#</th><th>بُعد المصباح</th><th>التركيز</th><th>زمن طفو نصف الأقراص</th></tr></thead><tbody>'+S.runs.map(function(r,i){ return '<tr><td><svg width="16" height="16" style="vertical-align:middle">'+marker(RUNSH[i],8,8,RUNCOL[i]).replace(/(cx|x)="([\d.]+)"/g,function(m){return m})+'</svg> '+(i+1)+'</td><td>'+(r.d?bdi(r.d+' cm'):'ظلام')+'</td><td>'+bdi(r.c+' %')+'</td><td>'+(r.t50==null||r.t50>12?'لم يطفُ النصف':bdi(fmt(r.t50,1)+' min'))+'</td></tr>' }).join('')+'</tbody></table></div>';
    var last=S.runs[S.runs.length-1];
    if(!last.d) h+='<div class="msg">في الظلام لا يحدث تمثيل ضوئي فلا تتكوّن فقاعات أكسجين، فتبقى الأقراص في القاع.</div>';
  } else h+='<p class="hint">اضغط «شغّل التجربة» لرسم أول منحنى.</p>';
  box.innerHTML=h;
}

/* ================= events ================= */
document.addEventListener('click',function(ev){
  var t=ev.target.closest&&ev.target.closest('[data-go],[data-act],[data-c],.stp');
  if(!t) return;
  if(t.hasAttribute('data-go')){ go(+t.getAttribute('data-go')); return }
  if(t.classList.contains('stp')){ if(!t.disabled) go(+t.getAttribute('data-i')); return }
  if(t.hasAttribute('data-c')){ ACT.cstep(t); return }
  var a=t.getAttribute('data-act'); if(ACT[a]) ACT[a](t);
});
document.addEventListener('change',function(ev){
  var e=ev.target; if(e.name==='pred'||e.name==='why') ACT.radio(e); else if(e.name==='dq') ACT.dq(e); else if(e.name&&e.name.indexOf('q_')===0) ACT.q(e);
});
(function(){ var b=$('#restart'), t=0, lab=b.textContent;   /* two-step confirmation inside the page (the viewer shows no confirm() dialogs) */
  b.addEventListener('click',function(){
    if(!t){ b.textContent='اضغط مرة أخرى للتأكيد'; b.style.borderColor='#b3261e'; t=setTimeout(function(){ t=0; b.textContent=lab; b.style.borderColor='' },3000); return }
    clearTimeout(t); t=0; b.textContent=lab; b.style.borderColor=''; reset(); go(0);
  }); })();
reset(); go(0);
window.LAB={S:function(){ return S },go:go,ACT:ACT,
  probe:function(x,y){ var lp=document.getElementById('leafp'); if(!lp) return null; var edge=false,i; for(i=0;i<8;i++) if(!inLeaf(lp,x+Math.cos(i*Math.PI/4)*24,y+Math.sin(i*Math.PI/4)*24)) edge=true;
    return {inside:inLeaf(lp,x,y),bad:edge||Math.min(distLines(x,y,[MID]),distLines(x,y,SIDE))<20} }};
})();
