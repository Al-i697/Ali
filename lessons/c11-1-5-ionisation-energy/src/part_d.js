/* ---------- part D: chapter 4 (the trends across a period and down a group, and the exceptions): figure 1-17, the cloze, Be/B, N/O, the hinge question, group I, activity 1-5, questions 15-18 ---------- */

/* 22 figure 1-17: the first ionisation energies of Z = 1-20 */
slide({id:'per',ch:4,title:'التدرج عبر الدورة الواحدة',tag:'اكتشف',
 html:function(){
  var g=chart({w:780,h:380,l:64,r:16,t:16,b:56,fs:14,x0:0,x1:21,y0:0,y1:2600,xt:numTicks(0,20,2),yt:numTicks(0,2500,500),vl:[2,10,18],xl:'العدد الذرّي (Z)',yl:'طاقة التأيّن الأولى (kJ/mol)',
    series:[{p:IE1Z.map(function(v,i){return [i+1,v]}),r:6,lab:SYM,fs:14}]});
  return `<div style="display:flex;gap:18px;flex:1;align-items:stretch">
   <div class="col grow" style="gap:8px;justify-content:center"><div class="panel" style="padding:8px 10px;align-items:center" id="gr">${g}</div>
    <div class="pbtns"><button type="button" class="btn sm" data-p="0">الكل</button><button type="button" class="btn sm" data-p="2">الدورة الثانية</button><button type="button" class="btn sm" data-p="3">الدورة الثالثة</button></div></div>
   <div class="col" style="width:340px;flex:none;gap:12px;justify-content:center">
    <div class="frm brk" style="padding:12px 18px;gap:6px;min-height:130px;justify-content:center" id="inf"><div style="font-size:21px;font-weight:700;line-height:1.45">اضغط على أي نقطة في الرسم لترى عنصرها وقيمة طاقة التأيّن الأولى له.</div></div>
    ${hintHTML('اقرأ الرسم',['الخطوط المتقطعة تفصل بين الدورات.','ماذا يحدث داخل كل دورة؟','وماذا يحدث عند بداية دورة جديدة؟'])}</div></div>`;},
 init:function(el){
  var P={0:[1,20],2:[3,10],3:[11,18]};
  function sel(k){ var r=P[k]; $$('#gr .pt',el).forEach(function(c,i){ c.style.opacity=(k==0||(i+1>=r[0]&&i+1<=r[1]))?1:.18 }); $$('.pbtns .btn',el).forEach(function(b){b.classList.toggle('acc',b.getAttribute('data-p')==k)}) }
  $$('.pbtns .btn',el).forEach(function(b){b.addEventListener('click',function(){sel(b.getAttribute('data-p'))})});
  $$('#gr .pt',el).forEach(function(c,i){ c.classList.add('pk'); c.addEventListener('click',function(){
    $$('#gr .pt',el).forEach(function(x){x.classList.remove('sel')}); c.classList.add('sel');
    $('#inf',el).innerHTML='<div style="font-size:24px;font-weight:800">'+ANAME[SYM[i]]+' ('+SYM[i]+')</div><div style="font-size:21px;font-weight:700">العدد الذرّي Z = '+(i+1)+'</div><div class="num" style="font-size:24px;font-weight:800;color:var(--gold)">IE<sub>1</sub> = '+IE1Z[i]+' kJ/mol</div>';
  })});
  sel(0);
 },
 note:'<ul><li>الشكل ١-١٧ «طاقات التأيّن الأولى لعناصر الدورات الأولى والثالثة ولعنصرين من الدورة الرابعة» في كتاب الطالب ص٤٣. القيم: العناصر ١–١١ من الجدول ١-٤، وMg وAl وSi من السؤال ١٥، وP وS وCl وAr من السؤال ٥ في نهاية الوحدة، وK من الجدول ١-٥، وCa من معادلة ص٣٨ (590). الرسم في الكتاب بيانات تقريبية، وهنا نقاطه بهذه القيم.</li><li>دليل المعلم ص٦٩: النشاط الرابع «بحث متنوع يتناول تغيرات طاقات التأين وأنصاف الأقطار الأيونية والذرية في الجدول الدوري» (عمل المجموعات).</li></ul>'});

/* 23 why does it rise across a period? (student book p.42) */
slide({id:'perwhy',ch:4,title:'لماذا تزداد IE₁ عبر الدورة؟',tag:'تعلّم',
 html:function(){
  var E=['Na','Mg','Al','Si','P','S','Cl','Ar'];
  return `<div style="display:flex;gap:18px;flex:1;align-items:stretch">
   <div class="col" style="width:330px;flex:none;align-items:center;justify-content:center;gap:6px"><div class="panel" style="padding:6px;align-items:center;gap:2px"><div id="atm">${atomSVG(11,{w:300})}</div><div style="font-size:26px;font-weight:800" id="nm"></div></div></div>
   <div class="col grow" style="gap:10px;justify-content:center">
    <div>${stepHTML('z','العنصر (العدد الذرّي)',11)}</div>
    <table class="tbl" style="width:100%"><tr><th>عدد البروتونات (الشحنة النووية)</th><td class="num" id="pz" style="font-size:24px"></td></tr><tr><th>إلكترونات المستويات الداخلية (الحجب)</th><td class="num" style="font-size:24px">10</td></tr><tr><th>إلكترونات المستوى الخارجي (الثالث)</th><td class="num" id="oz" style="font-size:24px"></td></tr></table>
    <div class="bar2" style="direction:ltr"><span class="t">IE<sub>1</sub></span><div class="b" id="bar" style="width:20px"></div><span class="num" id="ie" style="font-weight:800;color:var(--gold)"></span><span>kJ/mol</span></div>
    ${remHTML({sm:true,t:'تزداد IE₁ عبر الدورة للأسباب الآتية',items:['زيادة عدد الإلكترونات الخارجية في مستوى الطاقة نفسه.','ازدياد الشحنة النووية بزيادة العدد الذري.','بقاء الحجب من قبل إلكترونات مستويات الطاقة الرئيسية الداخلية ثابتًا تقريبًا.']})}</div></div>`;},
 init:function(el){
  var E=['Na','Mg','Al','Si','P','S','Cl','Ar'];
  bindStep(el,'z',11,18,function(z){
   $('#atm',el).innerHTML=atomSVG(z,{w:300}); $('#nm',el).innerHTML=ANAME[E[z-11]]+' <span dir="ltr">'+E[z-11]+'</span>';
   $('#pz',el).textContent=z; $('#oz',el).textContent=z-10; $('#ie',el).textContent=IE1Z[z-1];
   $('#bar',el).style.width=Math.round(IE1Z[z-1]/1520*300)+'px';
  });
 },
 note:'<ul><li>الأسباب الثلاثة من كتاب الطالب ص٤٢ (التدرج عبر الدورة الواحدة، النقطة ١) بنصّها. القيم: Na 494، Mg 736، Al 577، Si 786 (السؤال ١٥)، وP 1060، S 1000، Cl 1260، Ar 1520 (السؤال ٥ في نهاية الوحدة).</li><li>يمر الطلاب على العناصر من Na إلى Ar: الإلكترونات الداخلية ثابتة (10) فلا يتغير الحجب، بينما تزداد الشحنة النووية. قد يلاحظ الطلاب أن القيمة تنخفض قليلاً عند Al وS: سنفسّر ذلك بعد قليل (هذه استثناءات صغيرة).</li></ul>'});

/* 24 the cloze of activity 1-5 (activity book p.27), tap a word and then its blank */
slide({id:'cloze',ch:4,title:'نشاط ١-٥: أكمل الجمل',tag:'نشاط',
 html:function(){
  var W=['الجذب','الشحنة','الإلكترونات','تزداد','الداخلية','التأيُّن','النواة','الرئيسي'];
  var B=function(a){return '<span class="blank" data-a="'+a+'"></span>'};
  return `<div class="col grow" style="gap:12px;justify-content:center">
   <div style="font-size:22px;font-weight:800;color:var(--cyan)">أكمل الجمل الآتية باستخدام الكلمات الموجودة في القائمة أدناه. اضغط على كلمة ثم على المكان الذي تناسبه:</div>
   <div class="panel flat" id="wb" style="padding:10px 18px;text-align:center">${W.map(function(w){return '<span class="wchip" data-w="'+w+'">'+w+'</span>'}).join('')}</div>
   <div class="panel" style="padding:16px 24px;font-size:26px;line-height:2.05;font-weight:600" id="tx">${B('تزداد')} قيم طاقات التأيُّن IE<sub>1</sub> بشكل عام، عبر الدورة من اليسار إلى اليمين. ويعود ذلك إلى زيادة ${B('الشحنة')} النووية. تُضاف الإلكترونات إلى مستوى الطاقة الكمّ ${B('الرئيسي')} نفسه، عبر الدورة، لذا تزداد قُوى ${B('الجذب')} بين ${B('النواة')} والإلكترونات الخارجية تدريجيًّا. وبالتالي تزداد طاقة ${B('التأيُّن')} الأولى تدريجيًّا. لا يوجد تأثير كبير في قوّة الحجب عبر الدورة، لأن العدد نفسه من ${B('الإلكترونات')} موجود في مستويات الطاقة ${B('الداخلية')}.</div>
   <div class="gbar hide" id="gb" style="font-size:22px">ممتاز! أكملت الفقرة كلها.</div></div>`;},
 init:function(el){
  var cur=null, left=$$('.blank',el).length;
  $$('.wchip',el).forEach(function(c){c.addEventListener('click',function(){ $$('.wchip',el).forEach(function(x){x.classList.remove('sel')}); cur=c; c.classList.add('sel') })});
  $$('.blank',el).forEach(function(b){b.addEventListener('click',function(){
   if(!cur||b.classList.contains('ok')) return;
   if(cur.getAttribute('data-w')===b.getAttribute('data-a')){ b.textContent=cur.getAttribute('data-w'); b.classList.add('ok'); cur.classList.remove('sel'); cur.classList.add('used'); cur=null; left--; if(!left) unhide(el) }
   else{ b.classList.add('shake'); later(function(){b.classList.remove('shake')},340) }
  })});
 },
 note:'<ul><li>نشاط ١-٥ (السؤال ١) في كتاب النشاط ص٢٧ بنصّه والكلمات الثماني بترتيبها في الكتاب. الإجابات من دليل المعلم ص٧٩: تزداد، الشحنة، الرئيسي، الجذب، النواة، التأيُّن، الإلكترونات، الداخلية.</li><li>الدليل ص٦٦ (فكرة أنشطة المراجعة): تمرين ملء الفراغ بكلمات من قائمة يعطي الطلاب أسبقية في فهم المفاهيم.</li></ul>'});

/* 25 beryllium and boron (figure 1-19) */
slide({id:'bbe',ch:4,title:'استثناء: من البريليوم إلى البورون',tag:'تعلّم',
 html:function(){
  var items=[['البريليوم 1s² 2s²','إلكترونا التكافؤ في المستوى الفرعي 2s الممتلئ بالإلكترونات، الأمر الذي يعطي العنصر استقرارًا أكثر.'],['البورون 1s² 2s² 2p¹','له إلكترون إضافي في المستوى الفرعي 2p الأبعد نسبيًّا عن النواة.'],['لماذا ينخفض IE₁؟','ازدياد الحجب من قبل الإلكترونات الموجودة في المستويين الفرعيين 1s و2s يقلل الجذب بالنسبة إلى الإلكترون الموجود في المستوى الفرعي 2p.']];
  var o=function(n,l){return '<div class="panel" style="padding:12px 16px;gap:8px;align-items:center"><div style="font-size:24px;font-weight:800">'+n+'</div>'+l+'</div>'};
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col" style="width:470px;flex:none;gap:12px;justify-content:center">
    ${o('Be &nbsp; 1s²2s² &nbsp;<span class="num" style="color:var(--gold)">IE<sub>1</sub> = 900</span>',orbHTML([['2p',['','','']],['2s',['ud']],['1s',['ud']]]))}
    ${o('B &nbsp; 1s²2s²2p¹ &nbsp;<span class="num" style="color:var(--gold)">IE<sub>1</sub> = 799</span>',orbHTML([['2p',['u','','']],['2s',['ud']],['1s',['ud']]]))}</div>
   <div class="col grow" style="gap:12px;justify-content:center">
    <div style="font-size:21px;font-weight:800;color:var(--cyan)">يوجد انخفاض طفيف في IE<sub>1</sub> بين البريليوم (Be) والبورون (B). اضغط على كل بطاقة:</div>
    ${cardsHTML(items)}
    <div class="gbar hide" id="gb" style="font-size:22px">إلكترون 2p أبعد قليلاً ومحجوب أكثر، فنزعه أسهل من نزع إلكترون 2s.</div></div></div>`;},
 init:function(el){ bindCards(el,function(){unhide(el)}) },
 note:'<ul><li>الشكل ١-١٩ (التوزيع الإلكتروني للبورون والبريليوم) والفقرة التي تسبقه في كتاب الطالب ص٤٤ (النقطة ٣): «يوجد انخفاض طفيف في قيمة طاقة التأيّن الأولى بين البريليوم والبورون».</li><li>القيمتان 900 و799 من الجدول ١-٤. تظهر هذه الحالة في نشاط ١-٥ (٣ ج).</li></ul>'});

/* 26 nitrogen and oxygen (figure 1-20) */
slide({id:'no',ch:4,title:'استثناء: من النيتروجين إلى الأكسجين',tag:'تعلّم',
 html:function(){
  var items=[['النيتروجين 1s² 2s² 2p³','إلكترونات مفردة في الأفلاك 2p، وهي أكثر استقراراً.'],['الأكسجين 1s² 2s² 2p⁴','الإلكترون الإضافي يقترن بالإلكترون المفرد الموجود في فلك 2p الأول ليشكل زوجًا مغزليًّا متنافرًا.'],['لماذا ينخفض IE₁؟','هذا التنافر يقلل من الطاقة اللازمة لنزع الإلكترون من الأكسجين.']];
  var o=function(n,l){return '<div class="panel" style="padding:12px 16px;gap:8px;align-items:center"><div style="font-size:24px;font-weight:800">'+n+'</div>'+l+'</div>'};
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col" style="width:470px;flex:none;gap:12px;justify-content:center">
    ${o('N &nbsp; <span class="num" style="color:var(--gold)">IE<sub>1</sub> = 1400</span>',orbHTML([['2p',['u','u','u']],['2s',['ud']],['1s',['ud']]]))}
    ${o('O &nbsp; <span class="num" style="color:var(--gold)">IE<sub>1</sub> = 1310</span>',orbHTML([['2p',['ud','u','u']],['2s',['ud']],['1s',['ud']]]))}</div>
   <div class="col grow" style="gap:12px;justify-content:center">
    <div style="font-size:21px;font-weight:800;color:var(--cyan)">يوجد انخفاض طفيف في IE<sub>1</sub> بين النيتروجين والأكسجين. اضغط على كل بطاقة:</div>
    ${cardsHTML(items)}
    <div class="gbar hide" id="gb" style="font-size:22px">يتكرر هذا التدرج نفسه عبر الدورة الثالثة (P ← S)، إلا أنه يتغيّر في الدورة الرابعة.</div></div></div>`;},
 init:function(el){ bindCards(el,function(){unhide(el)}) },
 note:'<ul><li>الشكل ١-٢٠ (التوزيع الإلكتروني للنيتروجين والأكسجين) والفقرة التي تسبقه في كتاب الطالب ص٤٤ (النقطة ٤). الإطار الأحمر في الأكسجين يبرز زوج الإلكترونات المتنافر في الفلك 2p الأول. «يتكرر هذا التدرج نفسه عبر الدورة الثالثة، إلا أنه يتغيّر في الدورة الرابعة» (ص٤٤).</li><li>القيمتان 1400 و1310 من الجدول ١-٤. وفي السؤال ١٨ سيطبّق الطلاب الفكرة نفسها على P وS.</li></ul>'});

/* 27 the hinge question of the teacher's guide (table 1-11) */
slide({id:'hinge',ch:4,title:'سؤال مفصلي: أيّ العبارتين صحيحتان؟',tag:'سؤال مفصلي',
 html:function(){
  var P=function(a,b){return '<span style="display:block;line-height:1.35">• '+a+'</span><span style="display:block;line-height:1.35">• '+b+'</span>'};
  return `<div class="col grow panel cmpct" style="gap:8px;justify-content:center;padding:10px 20px">
   <div style="font-size:19px;font-weight:800;line-height:1.4">إذا تم رسم قيم طاقة التأيّن الأولى لعناصر من الليثيوم إلى النيون مقابل العدد الذرّي، ستظهر سلسلة من الانخفاضات والارتفاعات في قيم طاقة التأيّن الأولى. أيّة مجموعة من العبارات في الجدول أدناه تُعدّان صحيحتين؟</div>
   ${optsHTML([
    {t:P('يظهر انخفاض في طاقة التأيّن الأولى IE<sub>1</sub> عند الانتقال من النيتروجين إلى الأكسجين.','يوجد انخفاض في الشحنة النووية عند الانتقال من النيتروجين إلى الأكسجين.')},
    {t:P('يظهر ارتفاع تدريجي في قيمة طاقة التأيّن الأولى IE<sub>1</sub> عند الانتقال من البورون إلى النيتروجين.','يزداد عدد الإلكترونات الحاجبة عند الانتقال من البورون إلى النيتروجين.')},
    {t:P('يظهر انخفاض في طاقة التأيّن الأولى IE<sub>1</sub> عند الانتقال من البريليوم إلى البورون.','يكون الإلكترون 2p أبعد قليلًا من النواة من الإلكترونات 2s ويُعدّ نزعه أسهل مقارنة بإلكترونات 2s.')},
    {t:P('تظهر زيادة تدريجية متواصلة في طاقة التأيّن الأولى IE<sub>1</sub> عند الانتقال من الليثيوم إلى النيتروجين.','ازدياد الشحنة النووية يعني أن الإلكترونات تكون أشدّ انجذابًا نحو النواة وتتطلب طاقة أكبر لنزعها.')}])}
   <div class="fb" style="min-height:54px;font-size:20px"></div></div>`;},
 init:function(el){
  bindMcq($('.panel',el),[
   {t:'',why:'غير صحيحة: العبارة الأولى صحيحة والثانية غير صحيحة، فالشحنة النووية ترتفع عند الانتقال في الدورة من اليسار إلى اليمين'},
   {t:'',why:'غير صحيحة: العبارة الأولى صحيحة، لكن العنصرين في الدورة نفسها، فإلكتروناتهما الخارجية في مستوى الطاقة الرئيسي نفسه ولا يتغير عدد الإلكترونات التي تحجب'},
   {t:'',ok:true,why:'صحيحة: كلا العبارتين صحيحتان'},
   {t:'',why:'غير صحيحة: العبارة الأولى غير صحيحة، فهناك انخفاض عند الانتقال من البريليوم إلى البورون. والعبارة الثانية صحيحة'}],$('.fb',el));
 },
 note:'<ul><li>«السؤال المفصلي» في دليل المعلم ص٧١ (الجدول ١-١١): غالبًا ما تكون الأسئلة المفصلية فكرة جيدة لتشخيص المشكلات وتحفيز المناقشة. الإجابة الصحيحة: المجموعة (ج). والتعليقات على الخيارات من نموذج الدليل.</li><li>اطلب من الطلاب رفع الإشارة (أ، ب، ج، د) قبل الضغط، ثم ناقش سبب خطأ كل بديل.</li></ul>'});

/* 28 down a group: table 1-5 (student book p.44) */
slide({id:'group',ch:4,title:'التدرج عبر المجموعة الواحدة',tag:'تعلّم',
 html:function(){
  var E=[['Li',3,519],['Na',11,494],['K',19,418],['Rb',37,403]];
  var cols=E.map(function(e){return '<div class="col" style="align-items:center;gap:2px;flex:1"><div class="panel" style="padding:4px;align-items:center;gap:0">'+atomSVG(e[1],{w:150})+'</div><div style="font-size:26px;font-weight:800" dir="ltr">'+e[0]+'</div><div class="bar2" style="direction:ltr;width:100%"><div class="b" style="width:'+Math.round(e[2]/519*100)+'px"></div><span class="num" style="font-weight:800;color:var(--gold)">'+e[2]+'</span></div></div>'}).join('');
  var items=[['المسافة','يزداد عدد مستويات الطاقة الرئيسية كلما اتجهنا من الأعلى إلى الأسفل في المجموعة، الأمر الذي يجعل المسافة بين الإلكترونات والنواة تزيد، فتقل قوة جذب النواة لها.'],['الحجب','يزداد تأثير حجب مستويات الطاقة الرئيسية الداخلية على الإلكترونات الخارجية فتقل قوة جذب النواة لها.']];
  return `<div class="col grow" style="gap:10px;justify-content:center">
   <div style="font-size:22px;font-weight:800;line-height:1.4;color:var(--cyan)">تتناقص قيم طاقة التأيّن الأولى عند الانتقال من الأعلى إلى الأسفل في المجموعة الواحدة. الجدول ١-٥: قيم IE<sub>1</sub> للعناصر الأربعة الأولى في المجموعة (I) (kJ/mol)</div>
   <div style="display:flex;gap:14px;align-items:flex-end">${cols}</div>
   ${cardsHTML(items,'two')}
   <div class="gbar hide" id="gb" style="font-size:22px">الاتجاه نحو الأسفل: مسافة أكبر وحجب أكبر ← جذب أضعف ← IE<sub>1</sub> أقل.</div></div>`;},
 init:function(el){ bindCards(el,function(){unhide(el)}) },
 note:'<ul><li>الجدول ١-٥ (Li 519، Na 494، K 418، Rb 403) والفقرتان التفسيريتان في كتاب الطالب ص٤٤. الذرات مرسومة بتوزيع مستويات الطاقة: Li (٢، ١)، Na (٢، ٨، ١)، K (٢، ٨، ٨، ١)، Rb (٢، ٨، ٨، ١٨، ١).</li><li>سؤال ١٥ ب في الشريحة التالية يطبّق هذه الفكرة على الفلور واليود في المجموعة 17.</li></ul>'});

/* 29 activity 1-5: pick the points on the graph (activity book pp.27-28) */
slide({id:'act15',ch:4,title:'نشاط ١-٥: طاقات التأيّن والجدول الدوري',tag:'نشاط',
 html:function(){
  var V=[2370,519,900,799,1090,1400,1310,1680,2080,494,736,577,786], L=['أ','ب','ج','د','هـ','و','ز','ح','ط','ي','ك','ل','م'];
  var g=chart({w:760,h:330,l:64,r:16,t:22,b:44,fs:14,x0:0,x1:14,y0:0,y1:2700,xt:[],yt:numTicks(400,2400,400),xl:'العدد الذرّي لعناصر متتالية',yl:'طاقة التأيّن الأولى (kJ/mol)',
   series:[{p:V.map(function(v,i){return [i+1,v]}),r:7,lab:L,fs:18,dy:-14}]});
  return `<div class="col grow" style="gap:8px;justify-content:center">
   <div class="panel" style="padding:8px 16px;gap:4px"><div style="font-size:19px;color:var(--muted);font-weight:700">يوضّح الرسم البياني طاقات التأيّن الأولى IE<sub>1</sub> للعناصر المتتالية من (أ) إلى (م) في الجدول الدوري.</div><div id="q" style="font-size:23px;font-weight:800;line-height:1.4"></div></div>
   <div class="panel" style="padding:6px 10px;align-items:center" id="gr">${g}</div>
   <div style="display:flex;align-items:center;gap:14px"><div class="fb grow" style="min-height:30px;font-size:21px"></div><button type="button" class="btn acc hide" id="nx">السؤال التالي ▸</button></div></div>`;},
 init:function(el){
  var Q=[
   {q:'٢. أيّ عنصرَين من (أ) إلى (م) ينتميان إلى مجموعة الغازات النبيلة؟',n:2,ok:[[0,8]],m:'أ و ط: الغازان النبيلان (أعلى قيمتين، ويأتي بعد كل منهما انخفاض حاد)'},
   {q:'٣. على أيّ عنصرَين متتاليَين تنطبق العبارات الآتية؟ <b>أ.</b> عندما تبدأ دورة جديدة، يكون هناك انخفاض حادّ في قيمة IE<sub>1</sub>، والسبب في ذلك أن الإلكترون التالي المُضاف يكون في مستوى طاقة رئيسي أبعد عن النواة.',n:2,ok:[[0,1],[8,9]],m:'أ ← ب أو ط ← ي: انخفاض حاد عند بداية دورة جديدة'},
   {q:'<b>ب.</b> عندما يزداد العدد الذرّي بمقدار واحد، يحدث انخفاض في قيمة IE<sub>1</sub> بسبب تنافر زوج الإلكترونات المغزلي.',n:2,ok:[[5,6]],m:'و ← ز: من النيتروجين إلى الأكسجين'},
   {q:'<b>ج.</b> عندما يزداد العدد الذرّي بمقدار واحد، يحدث انخفاض في قيمة IE<sub>1</sub> لأن الإلكترون التالي يدخل في مستويات الطاقة الفرعية p.',n:2,ok:[[2,3],[10,11]],m:'ج ← د أو ك ← ل: من Be إلى B أو من Mg إلى Al'},
   {q:'٤. أيّ عنصرَين ينتميان إلى المجموعة II؟',n:2,ok:[[2,10]],m:'ج و ك: البريليوم والماغنيسيوم'},
   {q:'٥. ما العنصر الآخر الموجود في نفس مجموعة العنصر (م)؟',n:1,ok:[[4]],m:'هـ: الكربون في المجموعة 14 مع السيليكون (م)'},
   {q:'٦. ما العنصر الموجود في المجموعة 17 (VII)؟',n:1,ok:[[7]],m:'ح: الفلور'}];
  var qi=0, sel=[], busy=false, fb=$('.fb',el), nx=$('#nx',el), pts=$$('#gr .pt',el);
  pts.forEach(function(c,i){ c.classList.add('pk'); c.addEventListener('click',function(){
   if(busy||nx.classList.contains('up')&&!nx.classList.contains('hide')) return;
   var k=sel.indexOf(i); if(k>=0){sel.splice(k,1); c.classList.remove('sel'); return}
   sel.push(i); c.classList.add('sel');
   var d=Q[qi]; if(sel.length<d.n) return;
   var s=sel.slice().sort(function(a,b){return a-b}), good=d.ok.some(function(o){return o.length===s.length&&o.every(function(v,j){return v===s[j]})});
   if(good){ sel.forEach(function(x){pts[x].classList.remove('sel'); pts[x].classList.add('good')}); say(fb,'✓ '+d.m,'ok'); nx.textContent=qi<Q.length-1?'السؤال التالي ▸':'السؤال ٧ ▸'; nx.classList.remove('hide'); nx.classList.add('up'); busy=true }
   else{ sel.forEach(function(x){pts[x].classList.remove('sel'); pts[x].classList.add('bad')}); say(fb,'فكّر مرة ثانية: اختر '+(d.n===2?'العنصرين':'العنصر')+' الصحيح من الرسم','bad'); busy=true; var old=sel.slice(); later(function(){old.forEach(function(x){pts[x].classList.remove('bad')}); busy=false},900); sel=[] }
  })});
  function show(){ $('#q',el).innerHTML=Q[qi].q; fb.textContent=''; fb.className='fb grow'; nx.classList.add('hide'); nx.classList.remove('up'); sel=[]; busy=false; pts.forEach(function(x){x.classList.remove('sel','good','bad')}) }
  nx.addEventListener('click',function(){
   if(qi<Q.length-1){qi++; show()}
   else{ $('#q',el).innerHTML='٧. ما الدليل الموجود في التمثيل البياني على أن قيمة IE<sub>1</sub> تقلّ في المجموعة عند الانتقال من أعلى إلى أسفل؟'; say(fb,'النقاط المماثلة أو المقابلة الموجودة على الرسم البياني تُظهر قيمًا أقل، على سبيل المثال: ط أقل من أ، ي أقل من ب، ك أقل من ج، إلخ…','ok'); nx.classList.add('hide'); pts.forEach(function(x){x.classList.remove('sel','good','bad')}); busy=true }
  });
  show();
 },
 note:'<ul><li>نشاط ١-٥ في كتاب النشاط ص٢٧–٢٨: الأسئلة ٢ إلى ٧ بنصّها (والسؤال ١ في الشريحة السابقة). اضغط على نقطة (أو نقطتين) في الرسم لاختيار الإجابة. العناصر من (أ) إلى (م) هي: He وLi وBe وB وC وN وO وF وNe وNa وMg وAl وSi (الشكل ١-٣).</li><li>الإجابات من دليل المعلم ص٧٩: ٢ (أ) و(ط)؛ ٣ أ: (أ و ب أو ط و ي)، ب: (و و ز)، ج: (ج و د أو ك و ل)؛ ٤ (ج و ك)؛ ٥ (هـ)؛ ٦ (ح)؛ ٧: النقاط المماثلة تُظهر قيمًا أقل، على سبيل المثال: ط أقل من أ، ي أقل من ب، ك أقل من ج…</li></ul>'});

/* 30 question 15 (student book p.45), word for word */
qaSlide({id:'q15',ch:4,title:'السؤال ١٥: طاقات التأيّن الأولى',tag:'أجب',
 items:[
  {q:'<b>١٥ أ.</b> في ما يلي قيم طاقات التأيّن الأولى لأربعة عناصر متتالية في الجدول الدوري:<br>١. اشرح سبب ازدياد قيم طاقات التأيّن الأولى من الصوديوم (Na) إلى السيليكون (Si) بشكل عام.',
   fig:'<table class="tbl" style="font-size:20px"><tr><th>العنصر</th><th>طاقة التأيّن (kJ/mol)</th></tr><tr><td>الصوديوم (Na)</td><td class="num">494</td></tr><tr><td>الماغنيسيوم (Mg)</td><td class="num">736</td></tr><tr><td>الألومنيوم (Al)</td><td class="num">577</td></tr><tr><td>السيليكون (Si)</td><td class="num">786</td></tr></table>',
   ans:'عند الانتقال من الصوديوم إلى السيليكون تزداد الشحنة النووية، ويبقى حجب مستويات الطاقة الداخلية ثابتًا نسبيًّا. فتزداد طاقة التأيّن الأولى لتتناسب مع زيادة جذب النواة للإلكترونات مع ازدياد الشحنة النووية.',
   marks:['تزداد الشحنة النووية عبر الدورة','يبقى حجب مستويات الطاقة الداخلية ثابتًا نسبيًّا','يزداد جذب النواة للإلكترونات فتزداد طاقة التأيّن الأولى']},
  {q:'٢. اشرح سبب امتلاك الألومنيوم (Al) قيمة طاقة تأيّن أولى أقل من الماغنيسيوم (Mg).',
   ans:'التوزيع الإلكتروني للماغنيسيوم: [Ne] 3s² والتوزيع الإلكتروني للألومنيوم: [Ne] 3s² 3p¹. يحتوي الألومنيوم على إلكترون واحد منفرد على مستوى الطاقة الفرعي p، أي أنه موجود في مستوى طاقة أعلى (على مسافة أبعد عن النواة)، حيث يكون حجب مستويات الطاقة الداخلية أكبر، لذا يكون نزعه أسهل. في هذه الحالة يكون تأثير العاملين (الحجب والمسافة) أكبر من تأثير عامل ازدياد الشحنة النووية.',
   marks:['Mg: [Ne] 3s² وAl: [Ne] 3s² 3p¹','إلكترون الألومنيوم الخارجي في المستوى الفرعي 3p الأبعد عن النواة','حجب مستويات الطاقة الداخلية أكبر','تأثير الحجب والمسافة أكبر من تأثير ازدياد الشحنة النووية: نزعه أسهل']},
  {q:'<b>ب.</b> فسر سبب امتلاك الفلور (F) طاقة تأيّن أولى أكبر من طاقة التأيّن الأولى لليود (I)، على الرغم من أن الفلور (F) يمتلك شحنة نووية أصغر. (علمًا أن طاقة التأيّن الأولى للفلور (F) 1680 kJ/mol (F)، وطاقة التأيّن الأولى لليود ((1010 kJ/mol).)',
   ans:'تزداد المسافة بين النواة والإلكترونات الخارجية عند الانتقال من F إلى I، ويزداد تأثير حجب مستويات الطاقة الداخلية. حيث إن تأثير هذين العاملين (المسافة والحجب) أكبر من تأثير ازدياد الشحنة النووية.',
   marks:['تزداد المسافة بين النواة والإلكترونات الخارجية من F إلى I','يزداد حجب مستويات الطاقة الداخلية','تأثير المسافة والحجب أكبر من تأثير ازدياد الشحنة النووية']}],
 note:'<ul><li>السؤال ١٥ في كتاب الطالب ص٤٥ بنصّه (والعبارة بين القوسين في (ب) كما طُبعت). الإجابات من دليل المعلم ص٧٥.</li><li>فكرة مراجعة من دليل المعلم ص٦٨: «ما سبب: قيمة IE₁ للألومنيوم أقل من السيليكون؟ انخفاض قيمة IE₁ كثيراً عندما تنتقل من النيون إلى الصوديوم؟».</li></ul>'});

/* 31 question 16 (student book p.45): which graph? */
slide({id:'q16',ch:4,title:'السؤال ١٦: أي مخطط يمثل السلسلة؟',tag:'أجب',
 html:function(){
  function mini(v){var w=170,h=110,pts=v.map(function(y,i){return (20+i*(w-40)/(v.length-1)).toFixed(1)+','+(h-14-y*(h-30)).toFixed(1)}), s='<svg viewBox="0 0 '+w+' '+h+'" width="190" aria-hidden="true" style="direction:ltr"><line x1="10" y1="4" x2="10" y2="'+(h-8)+'" stroke="var(--ink)" stroke-width="2.4"/><line x1="10" y1="'+(h-8)+'" x2="'+(w-4)+'" y2="'+(h-8)+'" stroke="var(--ink)" stroke-width="2.4"/><polyline points="'+pts.join(' ')+'" fill="none" stroke="var(--ink)" stroke-width="2.4"/>'; pts.forEach(function(p){var c=p.split(','); s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="5.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.4"/>'}); return noTxt(s+'</svg>')}
  var G=[['أ',[.05,.35,.6,1,.08]],['ب',[.05,.2,.35,.6,.7]],['ج',[0,.35,.15,.6,1]],['د',[.58,.47,.72,1,0]]];
  return `<div class="col grow panel" style="gap:10px;justify-content:center;padding:14px 22px">
   <div style="font-size:24px;font-weight:800;line-height:1.45"><b style="color:var(--gold)">١٦</b> أي من المخططات المبينة في الشكل أدناه يمكن أن يمثل رسمًا بيانيًّا لقيم طاقات التأيّن الأولى لسلسلة من العناصر المتتالية في أعدادها الذرية، والتي تبدأ بعنصر من المجموعة 15 (V)؟</div>
   <div class="gopts" id="gp">${G.map(function(g,i){return '<button type="button" class="opt" data-i="'+i+'"><span class="ix">'+g[0]+'</span>'+mini(g[1])+'</button>'}).join('')}</div>
   <div class="fb" style="min-height:54px;font-size:21px"></div></div>`;},
 init:function(el){
  bindMcq($('#gp',el),[{t:'',why:'ليس هذا: هذه السلسلة ترتفع ثم تنخفض دون أي انخفاض طفيف داخلها'},{t:'',why:'ليس هذا: ارتفاع تدريجي فقط، لا انخفاض حاد في نهايته'},{t:'',why:'ليس هذا: هذا الرسم يبدأ بقيمة منخفضة جداً'},{t:'',ok:true,why:'صح: تبدأ بالنيتروجين (المجموعة 15)، ثم انخفاض طفيف عند الأكسجين، ثم ارتفاع إلى النيون، ثم انخفاض حاد عند الصوديوم'}],$('.fb',el));
 },
 note:'<ul><li>السؤال ١٦ في كتاب الطالب ص٤٥ بنصّه؛ المخططات الأربعة مرسومة هنا على شكل الكتاب (لا قيم عددية). الإجابة من دليل المعلم ص٧٥: المخطط (د).</li><li>السلسلة التي تبدأ بعنصر من المجموعة 15: N ← O ← F ← Ne ← Na، أي: انخفاض طفيف (N إلى O)، ثم ارتفاع، ثم انخفاض حاد عند بداية الدورة التالية.</li></ul>'});

/* 32 question 17 (student book p.45): period 2, word for word */
(function(){
  var E=['Li','Be','B','C','N','O','F','Ne'], I=[520,900,801,1086,1402,1314,1681,2081], R=[152,112,85,77,75,73,72,70];
  var tb='<table class="tbl" style="font-size:19px"><tr><th>رمز العنصر</th>'+E.map(function(e){return '<th dir="ltr">'+e+'</th>'}).join('')+'</tr><tr><td>طاقة التأيّن الأولى (kJ/mol)</td>'+I.map(function(v){return '<td class="num">'+v+'</td>'}).join('')+'</tr><tr><td>نصف القطر الذرّي (pm)</td>'+R.map(function(v){return '<td class="num">'+v+'</td>'}).join('')+'</tr></table>';
  var gr=chart({w:520,h:230,l:54,r:14,t:10,b:50,fs:14,x0:0,x1:9,y0:0,y1:1.1,xt:E.map(function(e,i){return [i+1,e]}),yt:[],xl:'عناصر الدورة الثانية',yl:'قيم نسبية',
   series:[{p:I.map(function(v,i){return [i+1,v/2081]}),r:5,c:'var(--gold)'},{p:R.map(function(v,i){return [i+1,v/152]}),r:5,c:'#2a9d8f',dash:true}]});
  var head='يوضح الجدول الآتي قيم طاقات التأيّن الأولى وأنصاف الأقطار الذرّية للعناصر في الدورة الثانية من الجدول الدوري.';
  qaSlide({id:'q17',ch:4,title:'السؤال ١٧: الدورة الثانية',tag:'أجب',
   items:[
    {q:'<b>١٧</b> '+head+'<br><b>أ.</b> صف الاتجاه العام لتدرّج طاقة التأيّن الأولى عند الانتقال في الدورة الثانية من اليسار إلى اليمين واشرحه.',fig:tb,wide:true,
     ans:'الاتجاه العام هو ازدياد في طاقة التأيّن الأولى عبر الدورة الثانية (من اليسار إلى اليمين).',
     marks:['الاتجاه العام: ازدياد طاقة التأيّن الأولى من اليسار إلى اليمين','الشرح: تزداد الشحنة النووية والحجب ثابت تقريباً (الإلكترونات الجديدة في مستوى الطاقة نفسه)']},
    {q:'<b>ب.</b> صف، اتجاه تدرّج نصف القطر الذرّي عند الانتقال في الدورة الثانية من اليسار إلى اليمين واشرحه.',fig:tb,wide:true,
     ans:'يتناقص نصف القطر الذري في الدورة الثانية عند الانتقال من اليسار إلى اليمين مع ازدياد الشحنة النووية.',
     marks:['نصف القطر الذري يتناقص من اليسار إلى اليمين','السبب: ازدياد الشحنة النووية']},
    {q:'<b>ج.</b> ما العلاقة القائمة بين طاقة التأيّن الأولى ونصف القطر الذرّي عند الانتقال في دورة ما من اليسار إلى اليمين.',fig:tb,wide:true,
     ans:'<div style="display:flex;gap:16px;align-items:center"><div style="flex:none">'+gr+'</div><div style="font-size:19px;line-height:1.55">مع نقصان نصف القطر الذري عند الانتقال من اليسار إلى اليمين في دورة ما، تكون إلكترونات مستوى الطاقة الخارجي أقرب إلى النواة، لذا يلزم طاقة أكبر لنزع إلكترون من مستوى الطاقة الخارجي. ومع ازدياد نصف القطر الذري عند الانتقال من اليمين إلى اليسار في دورة ما، تكون إلكترونات مستوى الطاقة الخارجي أبعد عن النواة، لذا يلزم طاقة أقل لنزع إلكترون من مستوى الطاقة الخارجي.</div></div>',
     marks:['علاقة عكسية: نصف القطر الأصغر ← طاقة تأيّن أولى أكبر','الإلكترونات الخارجية أقرب إلى النواة عند نقصان نصف القطر','يلزم طاقة أكبر لنزع إلكترون من مستوى الطاقة الخارجي']}],
   note:'<ul><li>السؤال ١٧ في كتاب الطالب ص٤٥ بنصّه (القيم في الجدول كما طُبعت: Li 520، Be 900، B 801، C 1086، N 1402، O 1314، F 1681، Ne 2081). الإجابات من دليل المعلم ص٧٥–٧٦: (أ) ازدياد عام (من اليسار إلى اليمين)؛ (ب) يتناقص؛ (ج) نقصان نصف القطر يقابله ازدياد طاقة التأيّن.</li><li>الرسم في (ج): الخط الذهبي لطاقة التأيّن الأولى والمتقطع لنصف القطر، مقسومان على أكبر قيمة لكل منهما (قيم نسبية) ليظهر عكس الاتجاهين.</li></ul>'});
})();

/* 33 question 18 (student book p.45): sulfur and phosphorus */
qaSlide({id:'q18',ch:4,title:'السؤال ١٨: الكبريت والفوسفور',tag:'أجب',
 items:[
  {q:'<b>١٨</b> يحتوي الكبريت (S) على بروتون واحد إضافي في نواته أكثر مما يحتوي الفوسفور (P). ولكن قيمة طاقة التأيّن الأولى للكبريت (S) أقلّ من قيمة طاقة التأيّن الأولى للفوسفور (P). فسر ذلك من حيث التنافر بين الإلكترونات.',
   fig:'<div style="display:flex;gap:22px"><div style="text-align:center"><div style="font-size:21px;font-weight:800;margin-bottom:4px">P <span class="num" style="color:var(--gold)">1060</span></div>'+orbHTML([['3p',['u','u','u']],['3s',['ud']]])+'</div><div style="text-align:center"><div style="font-size:21px;font-weight:800;margin-bottom:4px">S <span class="num" style="color:var(--gold)">1000</span></div>'+orbHTML([['3p',['ud','u','u']],['3s',['ud']]])+'</div></div>',
   ans:'تظهر المربعات التوزيع الإلكتروني للفوسفور والكبريت. تتنافر الإلكترونات الموجودة في الفلك نفسه مع بعضها أكثر من الإلكترونات الموجودة في أفلاك منفصلة. الإلكترونات الثلاثة الموجودة في المستوى الفرعي 3p في الفوسفور غير متزاوجة (منفردة). أما في الكبريت، فيتزاوج إلكترونان في أحد الأفلاك 3p. ينتج عن ذلك بعض التنافر بين هذين الإلكترونين، فيقل تأثير الشحنة النووية. وهذا يعني أن هناك حاجة أقل لنزع أحد هذين الإلكترونين مقارنة بنزع إلكترون منفرد من الفوسفور.',
   marks:['الإلكترونات الثلاثة في 3p للفوسفور غير متزاوجة (منفردة)','في الكبريت يتزاوج إلكترونان في أحد أفلاك 3p','التنافر بين الإلكترونين المتزاوجين يقلل تأثير الشحنة النووية','طاقة أقل لنزع أحد هذين الإلكترونين مقارنة بنزع إلكترون منفرد من الفوسفور']}],
 note:'<ul><li>السؤال ١٨ في كتاب الطالب ص٤٥ بنصّه. الإجابة والمربعات من دليل المعلم ص٧٥ (القيمتان P 1060 وS 1000 من السؤال ٥ في نهاية الوحدة). الإطار الأحمر يبرز الزوج المتنافر في الكبريت.</li></ul>'});
