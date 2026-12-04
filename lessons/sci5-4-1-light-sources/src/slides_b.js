/* ---------- Grade 5 science 4-1 «مصادر الضوء», part B: the four challenge activities («نشاط تحدٍّ» 1-4) of the worksheet ---------- */

/* a small helper: shows a hidden block with a pop */
function reveal(e){ if(!e) return; e.classList.remove('hide'); e.classList.add('pop') }

/* 5 challenge 1: draw the path of the light: lamp, then the object, then the eye */
slide({id:'c1',ch:2,title:'نشاط تحدٍّ ١: كيف تبصر العين الجسم؟',
 html:function(){
  return `<div class="row" style="flex:1;gap:26px;align-items:center">
   <div class="figbox" style="flex:1.5"><div class="sc5" id="c1sc">${ART5.lampBox()}
    <button type="button" class="hs" data-k="0" style="left:15%;top:42%">مصدر الضوء</button>
    <button type="button" class="hs" data-k="1" style="left:63%;top:13%">الجسم</button>
    <button type="button" class="hs" data-k="2" style="left:19%;top:93%">العين</button></div>
    <div class="legend"><span><i style="background:${ART5.OR}"></i>شعاع ساقط</span><span><i style="background:${ART5.BL}"></i>شعاع منعكس</span></div></div>
   <div class="vstack" style="flex:1;gap:12px">
    <div class="panel flat" style="padding:12px 20px;font-size:26px;font-weight:800;line-height:1.45"><b style="color:var(--cyan)">(أ)</b> ارسم المسار الصحيح للأشعة الساقطة والمنعكسة التي تمكّن العين من رؤية الجسم بشكل صحيح.</div>
    <div class="sticky" style="font-size:23px;padding:10px 18px">اضغط بالترتيب: من أين يبدأ الضوء؟ وإلى أين يصل؟</div>
    <div class="fb" id="c1fb" style="min-height:40px;font-size:23px"></div>
    <div class="c1b hide"><div class="panel flat" style="padding:12px 20px;font-size:26px;font-weight:800;line-height:1.45"><b style="color:var(--cyan)">(ب)</b> اعطِ تفسيراً يوضّح كيف يتمكّن الإنسان من رؤية الأجسام.</div>
     <div style="margin-top:10px">${S6.nbox('تسقط الأشعة الضوئية من مصدر الضوء على الجسم ثم تنعكس إلى العين.','key m')}</div></div>
   </div></div>`;},
 init:function(el){
  var pos=0, fb=$('#c1fb',el), hs=$$('.hs',el);
  var HINT=['ابدأ من مصدر الضوء.','يسقط الضوء من المصدر على الجسم أولاً.','يصل الضوء إلى العين بعد أن ينعكس عن الجسم.'];
  hs.forEach(function(b){ b.addEventListener('click',function(){
   if(b.classList.contains('done')) return;
   var k=+b.getAttribute('data-k');
   if(k!==pos){ b.classList.add('bad','shake'); later(function(){ b.classList.remove('bad','shake') },420); say(fb,HINT[pos],'bad'); return }
   b.classList.add('done'); b.classList.add('lock');
   if(pos===1) $('.ray.l1',el).classList.add('on');
   if(pos===2) $('.ray.l2',el).classList.add('on');
   pos++;
   if(pos<3) say(fb,pos===1?'✓ والآن، إلى أين يسقط الضوء؟':'✓ ثم إلى أين ينعكس؟','ok');
   else{ say(fb,'✓ أحسنت! هذا هو المسار الصحيح للضوء','ok'); later(function(){ reveal($('.c1b',el)) },1500) }
  }) });
 },
 note:'<ul><li>نشاط تحدٍّ ١: (أ) «ارسم المسار الصحيح للأشعة الساقطة والمنعكسة التي تمكّن العين من رؤية الجسم بشكل صحيح». بدل الرسم بالقلم يضغط الطالب بالترتيب: مصدر الضوء ← الجسم ← العين، فيُرسم السهم الساقط (برتقالي) ثم السهم المنعكس (أزرق). الضغط بغير هذا الترتيب يعطيه تلميحاً.</li><li>(ب) التفسير من دليل الإجابات: «تسقط الأشعة الضوئية من مصدر الضوء على الجسم ثم تنعكس إلى العين». يظهر بعد اكتمال المسار.</li><li>أخطر فكرة خاطئة هنا هي أن العين «ترسل» الضوء إلى الجسم؛ اسأل الطلبة عنها قبل الضغط.</li></ul>'});

/* 6 challenge 2: true or false, four statements */
slide({id:'c2',ch:2,title:'نشاط تحدٍّ ٢: صح أم خطأ؟',
 html:function(){
  var R=[['الأشياء التي تنتج الضوء تسمى مصدر الضوء.'],['ينتقل الضوء من الأجسام المرئية إلى مصدر الضوء.'],['ينعكس الضوء عن أعيننا إلى الأجسام.'],['الشمس هي المصدر الرئيسي للضوء.']];
  return `<div class="col grow" style="gap:4px;justify-content:center"><div class="tfh">ضع علامة (√) أو (×) أمام العبارة حسب ما يناسبها:</div>
   <table class="tf"><tbody>${R.map(function(r,i){return '<tr data-i="'+i+'"><td>'+ar(i+1)+'</td><td><span class="stm">'+r[0]+'</span><span class="why"></span></td><td><button type="button" class="tfb" data-v="1" aria-label="صح">√</button><button type="button" class="tfb" data-v="0" aria-label="خطأ">×</button></td></tr>'}).join('')}</tbody></table></div>`;},
 init:function(el){
  var ANS=[1,0,0,1];
  var OK=['العبارة صحيحة: كل ما ينتج الضوء مصدر ضوء، مثل المصباح والشمس.','العبارة خطأ: ينتقل الضوء من مصدر الضوء إلى الأجسام.','العبارة خطأ: ينعكس الضوء عن الأجسام إلى أعيننا.','العبارة صحيحة: الشمس هي المصدر الرئيسي للضوء.'];
  var NO=['فكّر: المصباح والشمس ينتجان الضوء.','من أين يخرج الضوء: من الأجسام أم من مصدر الضوء؟','هل ينعكس الضوء عن أعيننا أم عن الأجسام؟','الشمس ترسل ضوءها لجميع أرجاء الأرض.'];
  $$('tr',el).forEach(function(tr,i){
   var why=$('.why',tr);
   $$('.tfb',tr).forEach(function(b){ b.addEventListener('click',function(){
    if(tr.classList.contains('ok')) return;
    if(+b.getAttribute('data-v')===ANS[i]){ b.classList.add('right'); tr.classList.add('ok'); why.style.color=''; why.textContent=OK[i] }
    else{ b.classList.add('wrong','shake'); later(function(){ b.classList.remove('shake') },420); why.style.color='var(--bad)'; why.textContent=NO[i] }
   }) });
  });
 },
 note:'<ul><li>نشاط تحدٍّ ٢: الإجابات من دليل الإجابات: ١ صح (√)، ٢ خطأ (×)، ٣ خطأ (×)، ٤ صح (√). الطالب يضغط العلامة، فإن أخطأ ظهر له تلميح، وإن أصاب ظهر سبب الإجابة.</li><li>العبارتان الخاطئتان تحمل كل منهما فكرة الدرس معكوسة: الضوء يخرج من المصدر إلى الأجسام، وينعكس عن الأجسام إلى العين.</li></ul>'});

/* 7 challenge 3: the best place for the lamp */
slide({id:'c3',ch:2,title:'نشاط تحدٍّ ٣: أين نضع المصباح؟',
 html:function(){
  return `<div class="row" style="flex:1;gap:26px;align-items:center">
   <div class="figbox" style="flex:1.5"><div class="sc5" id="c3sc">${ART5.positions()}
    <button type="button" class="hs" data-k="1" style="left:64%;top:20%">${ar(1)}</button>
    <button type="button" class="hs" data-k="2" style="left:83%;top:36%">${ar(2)}</button>
    <button type="button" class="hs" data-k="3" style="left:25%;top:13%">${ar(3)}</button></div></div>
   <div class="vstack" style="flex:1;gap:12px">
    <div class="panel flat" style="padding:12px 20px;font-size:26px;font-weight:800;line-height:1.45">يوضّح الشكل استذكار طالب لأحد المواد ليلاً. حدّد الموقع الأفضل لوضع المصباح، ثم فسّر إجابتك.</div>
    <div class="sticky" style="font-size:23px;padding:10px 18px">اضغط على رقم الموقع الذي تختاره</div>
    <div class="fb" id="c3fb" style="min-height:62px;font-size:23px"></div>
    <div class="c3b hide">${S6.nbox('الموقع الأفضل هو <b>'+ar(1)+'</b>: تسقط الأشعة الضوئية من مصدر الضوء على الكتاب مباشرة ثم تنعكس إلى العين.','key m')}</div>
   </div></div>`;},
 init:function(el){
  var fb=$('#c3fb',el), done=false;
  var NO={2:'في الموقع '+ar(2)+' تذهب الأشعة إلى العين مباشرة، ولا تسقط على الكتاب ثم تنعكس إلى العين.',3:'في الموقع '+ar(3)+' تسقط الأشعة خلف الطالبة، ولا تصل إلى الكتاب.'};
  $$('.hs',el).forEach(function(b){ b.addEventListener('click',function(){
   if(done||b.classList.contains('lock')) return;
   var k=+b.getAttribute('data-k');
   if(k===1){
    done=true; b.classList.add('done','lock'); $$('.hs',el).forEach(function(x){ if(x!==b) x.classList.add('lock') });
    ['k2','k3'].forEach(function(c){ $('.ray.'+c,el).classList.remove('on') });
    $('.ray.k1a',el).classList.add('on'); later(function(){ $('.ray.k1b',el).classList.add('on') },900);
    say(fb,'✓ أحسنت! الموقع '+ar(1)+' هو الأفضل','ok'); later(function(){ reveal($('.c3b',el)) },1700);
   }else{
    b.classList.add('bad','lock'); $('.ray.k'+k,el).classList.add('on'); say(fb,NO[k],'bad');
   }
  }) });
 },
 note:'<ul><li>نشاط تحدٍّ ٣: «يوضح الشكل استذكار طالب لأحد المواد ليلاً، حدد الموقع الأفضل لوضع المصباح، فسّر إجابتك». الإجابة من دليل الإجابات: الموقع ١؛ «تسقط الأشعة الضوئية من مصدر الضوء على الكتاب مباشرة ثم تنعكس إلى العين».</li><li>إذا اختار الطالب الموقع ٢ أو ٣ ظهر السهم الذي يوضّح لماذا لا يصلح، ويبقى يستطيع أن يجرّب غيره.</li></ul>'});

/* 8 challenge 4: which box can we see inside? */
slide({id:'c4',ch:2,title:'نشاط تحدٍّ ٤: ماذا في الصندوق؟',
 html:function(){
  return `<div class="row" style="flex:1;gap:26px;align-items:center">
   <div class="figbox" style="flex:1.5"><div class="sc5" id="c4sc">${ART5.boxes()}
    <button type="button" class="hs" data-k="1" style="left:72%;top:94%">الشكل ${ar(1)}</button>
    <button type="button" class="hs" data-k="2" style="left:27%;top:94%">الشكل ${ar(2)}</button></div></div>
   <div class="vstack" style="flex:1;gap:12px">
    <div class="panel flat" style="padding:12px 20px;font-size:26px;font-weight:800;line-height:1.5">يوضّح المخطط محاولة لرؤية ما بداخل الصندوق. أي الشكلين نستطيع رؤية ما بداخل الصندوق؟ ثم فسّر إجابتك.</div>
    <div class="sticky" style="font-size:23px;padding:10px 18px">اضغط على الشكل الذي تختاره</div>
    <div class="fb" id="c4fb" style="min-height:40px;font-size:23px"></div>
    <div class="c4b hide">${S6.nbox('نستطيع رؤية ما بداخل الشكل '+ar(2)+' بسبب وجود <b>مصدر ضوء</b>.','key m')}</div>
   </div></div>`;},
 init:function(el){
  var fb=$('#c4fb',el), done=false;
  $$('.hs',el).forEach(function(b){ b.addEventListener('click',function(){
   if(done||b.classList.contains('lock')) return;
   if(+b.getAttribute('data-k')===2){
    done=true; b.classList.add('done','lock'); $$('.hs',el).forEach(function(x){ if(x!==b) x.classList.add('lock') });
    $('#c4sc',el).classList.add('lit'); say(fb,'✓ أحسنت! ظهر ما بداخل الصندوق','ok'); later(function(){ reveal($('.c4b',el)) },1100);
   }else{
    b.classList.add('bad','shake','lock'); later(function(){ b.classList.remove('shake') },420); say(fb,'لا؛ ليس في هذا الصندوق مصدر ضوء، فلا نرى ما بداخله.','bad');
   }
  }) });
 },
 note:'<ul><li>نشاط تحدٍّ ٤: «يوضح المخطط محاولة لرؤية ما بداخل الصندوق، أي الشكلين نستطيع رؤية ما بداخل الصندوق؟ فسّر إجابتك». الإجابة من دليل الإجابات: الشكل الذي فيه المصباح اليدوي؛ «بسبب وجود مصدر ضوء». عند الاختيار الصحيح يضيء الصندوق ويظهر ما بداخله.</li></ul>'});
