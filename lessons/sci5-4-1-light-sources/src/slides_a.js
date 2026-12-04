/* ---------- Grade 5 science 4-1 «مصادر الضوء», part A: the cover and the three class activities («نشاط صفي» 1-3) of the worksheet ----------
   The questions are the worksheet's own words (two small grammar slips are corrected); the answers are the ones written in the answer guide. */

/* 1 the cover and «أستطيع أن» */
slide({id:'goals',ch:0,bare:true,title:'أهداف الدرس',
 html:function(){
  var L=['أحدّد مصدر الضوء وأسمّي الشعاع الساقط والشعاع المنعكس.','أفسّر كيف نرى الأجسام: يسقط الضوء عليها ثم ينعكس إلى العين.'];
  return `<div class="row" style="flex:1;gap:30px;align-items:center">
   <div class="vstack" style="flex:1.25;gap:9px;align-items:flex-start">
    <span class="tagc dk">الصف الخامس · العلوم · الوحدة الرابعة: الضوء</span>
    <div style="font-size:30px;font-weight:800;color:var(--cyan)">الموضوع ٤-١</div>
    <h1 style="margin:0;font-family:var(--font-display);font-size:80px;line-height:1.02;font-weight:800">مصادر <span style="color:var(--gold)">الضوء</span></h1>
    <p class="lead" style="margin:0">كيف نرى الأجسام من حولنا؟</p>
    <div class="cloud" style="margin:2px 0 14px;font-size:28px;padding:8px 32px">أستطيع أن…</div>
    <div class="gl" style="width:100%">${L.map(function(t){return '<button type="button" class="gi"><span class="ck">✓</span><span>'+t+'</span></button>'}).join('')}</div>
    <div class="row" style="gap:10px;align-items:center;margin-top:2px;flex-wrap:wrap"><span style="font-size:24px;font-weight:800">مفردات التعلّم:</span><span class="tagc">مصدر ضوئي</span><span class="tagc">حزمة ضوئية</span><span class="tagc">شعاع ساقط</span><span class="tagc">شعاع منعكس</span></div>
   </div>
   <div class="figbox" style="flex:.95;align-self:center"><div class="sc5">${ART5.reading({rays:true})}</div>
    <div class="legend"><span><i style="background:${ART5.OR}"></i>شعاع ساقط</span><span><i style="background:${ART5.BL}"></i>شعاع منعكس</span></div></div></div>`;},
 init:function(el){ $$('.gi',el).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('done')})}) },
 note:'<ul><li>لا توجد خطة مكتوبة ولا كتاب لهذا الدرس بين يدي، فبنيتُه على ورقة «تدريبات وأنشطة ٤-١» وإجاباتها. «أستطيع أن» من صياغتي حسب أنشطة الورقة، فعدّلها كما تحب. اضغط على هدف لتظليله وأنت تراجع في نهاية الدرس.</li><li>مفردات التعلّم هي الكلمات التي تستعملها الورقة: مصدر ضوئي، حزمة ضوئية، شعاع ساقط، شعاع منعكس.</li><li>الرسم كله رسمناه بالكود: البرتقالي هو الشعاع الساقط (من المصباح إلى الكتاب)، والأزرق هو الشعاع المنعكس (من الكتاب إلى العين).</li></ul>'});

/* 2 class activity 1: the source of light, then the arrows that show how the student sees the book */
slide({id:'a1',ch:1,title:'نشاط صفي ١: ما مصدر الضوء؟',
 html:function(){
  return `<div class="row" style="flex:1;gap:26px;align-items:center">
   <div class="figbox" style="flex:1.5"><div class="sc5" id="a1sc">${ART5.reading()}</div></div>
   <div class="vstack" style="flex:1;gap:12px">
    <div class="panel flat" style="padding:12px 20px;font-size:27px;font-weight:800;line-height:1.45"><b style="color:var(--cyan)">(أ)</b> يوضّح الشكل طالباً يذاكر مادة العلوم، مصدر الضوء في الشكل هو:</div>
    <div class="a1q">${optsHTML([{t:'الشمس'},{t:'الشمعة'},{t:'الكتاب'},{t:'المصباح'}])}<div class="fb" id="a1fb" style="min-height:40px;font-size:23px"></div></div>
    <div class="a1b hide"><div class="panel flat" style="padding:12px 20px;font-size:27px;font-weight:800;line-height:1.45"><b style="color:var(--cyan)">(ب)</b> وضّح بأسهم كيف يمكن للطالب رؤية الكتاب؟</div>
     <div class="row" style="gap:14px;align-items:center;margin-top:10px"><button type="button" class="btn acc" id="a1go">ارسم الأسهم ▸</button><div class="sticky hide" id="a1st" style="font-size:23px;padding:10px 18px;flex:1">يسقط الضوء من المصباح على الكتاب، ثم ينعكس عن الكتاب إلى عين الطالب.</div></div></div>
   </div></div>`;},
 init:function(el){
  var O=[{t:'الشمس',why:'لا نرى الشمس في الشكل.'},{t:'الشمعة',why:'لا توجد شمعة في الشكل.'},{t:'الكتاب',why:'الكتاب لا ينتج الضوء؛ نراه لأن الضوء ينعكس عنه.'},{t:'المصباح',ok:true,why:'المصباح ينتج الضوء، فهو مصدر الضوء.'}];
  bindMcq($('.a1q',el),O,$('#a1fb',el),function(){ $$('.opt',el).forEach(function(o){ if(!o.classList.contains('ok-b')) o.classList.add('hide') }); var b=$('.a1b',el); b.classList.remove('hide'); b.classList.add('pop') });
  $('#a1go',el).addEventListener('click',function(){
   var g=$('#a1go',el); if(g.disabled) return; g.disabled=true;
   var r1=$('.ray.r1',el), r2=$('.ray.r2',el); r1.classList.add('on');
   later(function(){ r2.classList.add('on') },900);
   later(function(){ var s=$('#a1st',el); s.classList.remove('hide'); s.classList.add('pop'); g.classList.add('hide') },1900);
  });
 },
 note:'<ul><li>نشاط صفي ١ من ورقة «تدريبات وأنشطة ٤-١»: (أ) مصدر الضوء في الشكل هو «المصباح». اطلب من الطلبة أن يختاروا قبل أن يضغط أحدهم. الاختيار الخاطئ يظهر سبب خطئه.</li><li>(ب) «وضّح بأسهم كيف يمكن للطالب رؤية الكتاب؟»: اطلب من طالب أن يرسم الأسهم على السبّورة، ثم اضغط «ارسم الأسهم»: يسقط الضوء من المصباح على الكتاب (سهم برتقالي) ثم ينعكس إلى العين (سهم أزرق). صياغة التفسير مأخوذة من نشاط التحدّي ١ في الورقة نفسها.</li></ul>'});

/* 3 class activity 2: the Sun is a source of light, its rays are a beam of light; why can we see the Sun? */
slide({id:'a2',ch:1,title:'نشاط صفي ٢: المصدر الضوئي والحزمة الضوئية',
 html:function(){
  var I=[{t:'مصدر ضوئي',x:'50%',y:'58%',tx:'50%',ty:'83%'},{t:'حزمة ضوئية',x:'66%',y:'43.5%',tx:'81%',ty:'16%'}];
  var lab=S6.labelHTML(ART5.sunrise(),I,'ضع الكلمتين في مكانهما من الشكل: اضغط الاسم ثم اضغط رقمه').replace('<div class="fb lfb"></div>','<div class="fb lfb"></div><div class="panel flat" style="padding:10px 18px;font-size:25px;font-weight:800;line-height:1.45">اعطِ سبباً يفسّر قدرتك على رؤية المصدر الضوئي (الشمس).</div><div class="qa-a">'+S6.nbox('لأن الأشعة الضوئية تنتقل إلى العين مباشرة.','key')+'</div>');
  return `<div class="col grow" style="gap:12px"><div class="panel flat" style="padding:9px 20px;font-size:24px;font-weight:700;line-height:1.45">تشرق الشمس يومياً وترسل ضوءها لجميع أرجاء الأرض.</div>${lab}</div>`;},
 init:function(el){ S6.bindLabel(el,[0,1].map(function(i){return {t:i}})) },
 note:'<ul><li>نشاط صفي ٢: «تشرق الشمس يومياً وترسل ضوءها لجميع أرجاء الأرض، على الشكل ضع الكلمات (مصدر ضوئي / حزمة ضوئية) في المكان المناسب». الشمس هي المصدر الضوئي، والخطوط الصادرة منها هي الحزمة الضوئية.</li><li>السؤال الثاني: «اعطِ سبباً يفسّر قدرتك على رؤية المصدر الضوئي (الشمس)». الإجابة من دليل الإجابات: «لأن الأشعة الضوئية تنتقل إلى العين مباشرة». اطلب الإجابة من الطلبة ثم اضغط لتظهر.</li></ul>'});

/* 4 class activity 3: incident ray, reflected ray, source of light */
slide({id:'a3',ch:1,title:'نشاط صفي ٣: الشعاع الساقط والشعاع المنعكس',
 html:function(){
  var I=[{t:'مصدر ضوئي',x:'12.7%',y:'18.4%',tx:'14%',ty:'36%'},{t:'شعاع ساقط',x:'55%',y:'44.6%',tx:'44%',ty:'26%'},{t:'شعاع منعكس',x:'41.7%',y:'54.6%',tx:'40%',ty:'70%'}];
  var lab=S6.labelHTML(ART5.palm({rays:true}),I,'اضغط الكلمة ثم اضغط رقمها في الشكل').replace('<div class="fb lfb"></div>','<div class="fb lfb"></div><div class="legend" style="flex-direction:column;align-items:flex-start;gap:6px"><span><i style="background:'+ART5.OR+'"></i>الضوء الذي يسقط على الشجرة</span><span><i style="background:'+ART5.BL+'"></i>الضوء الذي ينعكس عنها إلى العين</span></div>');
  return `<div class="col grow" style="gap:12px"><div class="panel flat" style="padding:9px 20px;font-size:24px;font-weight:700;line-height:1.45">استخدم الكلمات الثلاث وضعها في المكان المناسب في الشكل.</div>${lab}</div>`;},
 init:function(el){ S6.bindLabel(el,[0,1,2].map(function(i){return {t:i}})) },
 note:'<ul><li>نشاط صفي ٣: «استخدم الكلمات في المربّع وضعها في المكان المناسب في الشكل»: شعاع ساقط، شعاع منعكس، مصدر ضوئي. الإجابة كما في دليل الإجابات: الشمس مصدر ضوئي، والسهم من الشمس إلى الشجرة شعاع ساقط، والسهم من الشجرة إلى عين الرجل شعاع منعكس.</li><li>الألوان نفسها في كل الدرس: برتقالي للساقط وأزرق للمنعكس.</li></ul>'});
