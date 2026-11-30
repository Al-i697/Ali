/* ---------- part C: binomial nomenclature and the dichotomous key (student book pp. 121-122 and end-of-unit question 4 p. 148) ---------- */

/* 8 binomial nomenclature (student book pp. 121-122) */
explain({id:'binom1',ch:2,title:'التسمية الثنائية',tag:'اضغط لتظهر',
 lead:{q:'من الذي ابتكر نظام التسمية الثنائية للكائنات الحية؟',
  opts:[{t:'عالم النبات السويدي كارولوس لينيوس',ok:true,why:'صح: ابتكره لأول مرة في عام 1736م'},{t:'عالم الأحياء البحرية الفرنسي جاك كوستو',why:'ابتكر نظام التسمية عالم النبات السويدي لينيوس'},{t:'عالم الطبيعة البريطاني تشارلز داروين',why:'داروين اشتهر بنظرية التطور، والتسمية الثنائية للينيوس'}]},
 leadTop:true,leadRow:true,pgrid:true,gap:10,
 figTop:'<div data-pt>'+dfcHTML({t:'التسمية الثنائية',en:'Binomial nomenclature',sm:true,h:'الاسم اللاتيني لكل نوع من الكائنات الحية، يتكوّن من جزأين: الجنس والنوع.'})+'</div>',
 pts:['ابتكره عالم النبات السويدي <b>كارولوس لينيوس</b> <span class="en">Carolus Linnaeus</span> لأول مرة في عام <b class="num">1736</b>م.',
  'يُكتب الحرف الأول من <b>الجنس كبيراً</b>، ويُكتب الحرف الأول من <b>النوع صغيراً</b>.',
  'عند <b>الطباعة</b> يُكتب الاسم بالخط <b>المائل</b>، وعند <b>الكتابة بخط اليد</b> يوضع <b>خط تحت كل كلمة</b>.'],
 fig2:photoFrame('linnaeus',{h:210,ar:'كارولوس لينيوس',pos:'50% 15%'})+
   '<div class="panel" style="padding:10px 14px;gap:4px;text-align:center"><div class="sm" style="font-size:16px">بطريق جالاباجوس عند الطباعة</div><div style="font-size:28px">'+sciName('Spheniscus','mendiculus')+'</div><div class="sm" style="font-size:16px">وبخط اليد</div><div style="font-size:28px">'+sciName('Spheniscus','mendiculus',true)+'</div></div>',
 fw:340,
 note:'<ul><li>كتاب الطالب ص١٢١–١٢٢: يُعطى كل كائن بحري اسماً باللغة اللاتينية مكوّناً من جزأين: الجنس متبوعاً بالنوع، ويسمى «التسمية الثنائية» Binomial nomenclature وقد ابتكره عالم النبات السويدي كارولوس لينيوس لأول مرة في عام ١٧٣٦م؛ يُكتب الحرف الأول من الجنس كبيراً والحرف الأول من النوع صغيراً، وعند الطباعة يُكتب بالخط المائل (مثل <em>Spheniscus mendiculus</em> لبطريق جالاباجوس) وعند الكتابة بخط اليد يوضع خط تحت كل كلمة.</li><li>سؤال البداية من عندي. صورة لينيوس: لوحة قديمة (ملكية عامة) من ويكيميديا كومنز.</li></ul>'});

/* 9 write the scientific name correctly (our own activity; student book p. 122, exam question 9 of the final exam 2024/2025 is on the exam slides) */
slide({id:'binom2',ch:2,title:'اكتب الاسم العلمي بطريقة صحيحة',tag:'صحيح أم خطأ؟',
 html:function(){
  var R=[[sciName('Spheniscus','mendiculus'),'t','صحيح: الجنس بحرف كبير والنوع بحرف صغير، وعند الطباعة بالخط المائل'],
   ['<span class="lat">spheniscus mendiculus</span>','f','خطأ: الحرف الأول من الجنس يُكتب كبيراً'],
   ['<span class="lat">Spheniscus Mendiculus</span>','f','خطأ: الحرف الأول من النوع يُكتب صغيراً'],
   ['<span style="font-family:Georgia,serif">Spheniscus mendiculus</span> <span class="sm">(مطبوع بخط عادي)</span>','f','خطأ: عند الطباعة يُكتب الاسم الثنائي بالخط المائل'],
   [sciName('Spheniscus','mendiculus',true)+' <span class="sm">(بخط اليد، خط تحت كل كلمة)</span>','t','صحيح: عند الكتابة بخط اليد يوضع خط تحت كل كلمة'],
   ['<span style="text-decoration:underline;text-underline-offset:6px;font-family:Georgia,serif">Spheniscus mendiculus</span> <span class="sm">(بخط اليد، خط واحد تحت الاسم كله)</span>','f','خطأ: يوضع خط تحت <b>كل كلمة</b> وليس خطاً واحداً تحت الاسم كله']];
  return '<div class="col grow" style="gap:10px;justify-content:center"><div class="panel" style="padding:10px 18px"><p class="lead" style="font-size:22px;margin:0">اسم بطريق جالاباجوس العلمي هو الجنس <span class="lat">Spheniscus</span> والنوع <span class="lat">mendiculus</span>. هل كُتب كل اسم بطريقة صحيحة؟</p></div>'+
   '<div class="col" style="gap:7px">'+clsHTML(R,[['t','صحيح'],['f','خطأ']],21)+'</div><div class="fb" style="min-height:26px;text-align:center"></div>'+
   '<div class="gbar hide" id="gb" style="font-size:20px">الجنس بحرف كبير والنوع بحرف صغير؛ مائل عند الطباعة، وخط تحت كل كلمة عند الكتابة باليد.</div></div>';
 },
 init:function(el){ bindCls(el,$('.fb',el),function(){ unhide(el) },'فكّر في قاعدة كتابة الجنس والنوع') },
 note:'<ul><li>نشاط من عندي على قاعدة كتابة التسمية الثنائية في كتاب الطالب ص١٢١–١٢٢ (الجنس بحرف كبير والنوع بحرف صغير؛ مائل عند الطباعة، وخط تحت كل كلمة بخط اليد). ويشبه سؤال الاختبار النهائي ٢٠٢٤/٢٠٢٥ (س٩: اختيار الكتابة الصحيحة للاسم <em>Ursus thibetanus</em>) في شرائح تدريب الاختبار.</li></ul>'});

/* 10 the dichotomous key (student book p. 122) */
explain({id:'key1',ch:3,title:'مفتاح التشعيب الثنائي',tag:'اضغط لتظهر',
 lead:{q:'ماذا يستخدم علماء الأحياء البحرية لتحديد نوع عيّنة معيّنة؟',
  opts:[{t:'مفتاح التشعيب الثنائي: سلسلة من الاختيارات بين سمات الكائن',ok:true,why:'صح: وبحسب الاختيار نُوجَّه إلى مرحلة أخرى في المفتاح'},{t:'مفتاح لتشفير الأسماء يحوّل اسم الكائن إلى رمز',why:'المفتاح هنا أداة تعرّف لا أداة تشفير'},{t:'خريطة لتوزيع الأنواع تبيّن أين يعيش كل كائن',why:'الخريطة تبيّن المواقع ولا تحدّد النوع'}]},
 leadTop:true,leadRow:true,pgrid:true,gap:10,
 figTop:'<div data-pt>'+dfcHTML({t:'مفتاح التشعيب الثنائي',en:'Dichotomous key',sm:true,h:'أداة تعرّف تستخدم سلسلة من الاختيارات لسمات مميزة بديلة، مع التوجيه إلى مرحلة أخرى في المفتاح، إلى أن يتم تحديد النوع.'})+'</div>',
 pts:['في كل <b>خطوة</b> نختار بين سمتين (أ) و(ب) فنُوجَّه إلى الخطوة التالية أو إلى <b>اسم النوع</b>.',
  'نبني المفتاح على <b>سمات يسهل تحديدها</b> في العيّنة أو صورتها، كالشكل وعدد الشقوق الخيشومية.',
  'نختار سمة تقسم المجموعة قسمين <b>بالتساوي قدر الإمكان</b>، ونكرر حتى يتميّز كل نوع.'],
 fig2:'<div class="plate" style="padding:8px">'+keyFlowSVG()+'</div><div class="sm" style="text-align:center;font-size:15px">مثال من عندي: مفتاح من ثلاث خطوات</div>',
 fw:420,
 note:'<ul><li>كتاب الطالب ص١٢٢: «مفتاح التشعيب الثنائي <em>Dichotomous key</em>: أداة تعرّف تستخدم سلسلة من الاختيارات لسمات مميزة بديلة، مع التوجيه إلى مرحلة أخرى في المفتاح، إلى أن يتم تحديد النوع» (الجدول ٤-١ مثال له). والهدف ٤-٣ يشمل تصميم مفاتيح بسيطة تعتمد على سمات يمكن تحديدها بسهولة.</li><li>النقطة الرابعة (تقسيم المجموعة بالتساوي قدر الإمكان) من الاستقصاء العملي ٤-١ (كتاب النشاط ص١٥٥–١٥٦ «مهم»).</li><li>الرسم التخطيطي للمفتاح وسؤال البداية من عندي.</li></ul>'});

/* 11 use the key on the blue shark (student book p. 122, table 1-4, photo 1-4 and figure 2-4) */
slide({id:'keyshark',ch:3,title:'استخدم مفتاح التشعيب: حدّد القرش الأزرق',tag:'اختر',
 html:function(){
  return '<div style="display:flex;gap:20px;flex:1;align-items:stretch">'+
   '<div class="col" style="width:360px;flex:none;gap:10px;justify-content:center">'+photoFrame('shark',{h:150,lat:'Prionace glauca',ar:'الصورة 1-4',pos:'50% 55%'})+'<div class="plate" style="padding:6px 6px 2px">'+sharkDrawSVG()+'</div><div class="sm" style="font-size:15px;text-align:center">الشكل 2-4: رسم بيولوجي لقرش أزرق</div></div>'+
   '<div class="col grow" style="gap:8px;justify-content:center"><div class="panel" style="padding:10px 16px"><p class="lead" style="font-size:20px;margin:0 0 6px">استخدم الجدول 4-1 مع الصورة والرسم لتحديد <b>القرش الأزرق</b> من أنواع القرش (A–F). اختر السمة المنطبقة عليه في كل خطوة.</p>'+keyHTML()+'</div><div class="fb" style="min-height:26px;text-align:center"></div>'+
   '<div class="gbar hide" id="gb" style="font-size:19px;line-height:1.5">المسار: 1ب ← 3ب ← 4ب ← 5ب ← 6أ؛ فالقرش الأزرق هو النوع F.</div></div></div>';
 },
 init:function(el){
  bindKey(el,{start:'1',stepWord:'الخطوة',
   steps:{'1':{a:{t:'شكل الجسم يشبه الطائرة الورقية',go:'2'},b:{t:'شكل الجسم لا يشبه الطائرة الورقية',go:'3'}},
    '2':{a:{t:'زوائد على الخطم تشبه القرون',res:'نوع القرش A'},b:{t:'لا توجد زوائد تشبه القرون على الخطم',res:'نوع القرش B'}},
    '3':{a:{t:'ستة شقوق خيشومية',res:'نوع القرش C'},b:{t:'خمسة شقوق خيشومية',go:'4'}},
    '4':{a:{t:'أشواك على الزعنفة الظهرية',res:'نوع القرش D'},b:{t:'لا توجد أشواك على الزعنفة الظهرية',go:'5'}},
    '5':{a:{t:'نهاية الخطم طويلة مدببة',res:'نوع القرش E'},b:{t:'نهاية الخطم ليست طويلة مدببة',go:'6'}},
    '6':{a:{t:'عينان كبيرتان محاطتان بحلقة صغيرة',res:'نوع القرش F ← هو القرش الأزرق'},b:{t:'العينان في نهاية نتوء شبيه بالمطرقة',res:'(نوع آخر: قرش المطرقة)'}}},
   truth:{'1':'b','3':'b','4':'b','5':'b','6':'a'},
   bad:'هذه السمة لا تنطبق على القرش الأزرق: انظر إلى الصورة والرسم (الجسم، الشقوق الخيشومية، الزعنفة الظهرية، الخطم، العينين)'},$('.fb',el));
 },
 note:'<ul><li>كتاب الطالب ص١٢٢: «يمكنك استخدام الجدول ٤-١ مع الشكل ٢-٤ الذي يُظهر السمات المميزة للقرش الأزرق لتحديد القرش الأزرق من نوع القرش F». الخطوات الاثنتا عشرة (١أ إلى ٦ب) كما في الجدول ٤-١؛ والمسار الصحيح للقرش الأزرق هو ١ب، ٣ب، ٤ب، ٥ب، ٦أ (باللون الأحمر في الكتاب).</li><li>الصورة: القرش الأزرق من ويكيميديا كومنز (CC BY-SA 4.0)؛ الرسم البيولوجي بالكود (من عندي) يوضح الخطم والعين والشقوق الخيشومية والزعنفة الذيلية غير المتناظرة. ويتكرر المفتاح في كتاب النشاط (نشاط ٤-١ س١ ج، الجدول ٤-٤).</li><li>اختيار خاطئ لا ينقلك إلى الخطوة التالية؛ راجع الصورة واختر السمة الصحيحة.</li></ul>'});

/* 12 use a key on six marine animals (student book end-of-unit question 4, p. 148, photo 15-4).
   Rebuilt after the teacher's remark (we do not know the species): the student never has to know a name. He picks a photograph and answers the five questions of the key one at a time by LOOKING at it;
   each question shows what the feature looks like (a small drawing and one line), a wrong answer shows the feature on the photograph, and the name appears under the photograph at the end of the path. */
var KSEA_Q=[ /* the five steps of the key (the book's table: "كائن حي له ..."), with what each feature means (our own wording) */
 {q:'هل للكائن <b>لوامس</b>؟',def:'اللوامس: خيوط أو أذرع طويلة رفيعة تتدلى من الجسم.',row:'كائن حي له لوامس',yes:'قنديل البحر العادي'},
 {q:'هل للكائن <b>قرون استشعار</b>؟',def:'قرون الاستشعار: زوائد تشبه القرون تبرز من الرأس.',row:'كائن حي له قرون استشعار',yes:'بزّاق البحر'},
 {q:'هل يسبح الكائن بوضع <b>رأسي</b> وله <b>زعنفة ظهرية بارزة</b>؟',def:'الوضع الرأسي: الجسم منتصب ورأسه إلى أعلى، والزعنفة الظهرية على ظهره.',row:'كائن حي يسبح بوضع رأسي وله زعنفة ظهرية بارزة',yes:'فرس البحر'},
 {q:'هل جسم الكائن <b>طويل</b>؟',def:'الجسم الطويل: أطول بكثير من عرضه، كالثعبان.',row:'كائن حي جسمه طويل',yes:'ثعبان البحر موراي الأخضر'},
 {q:'هل للكائن <b>أشرطة</b>؟',def:'الأشرطة: خطوط عريضة ملوّنة تلتف حول الجسم.',row:'كائن حي له أشرطة',yes:'سمكة المهرج'}];
var KSEA=[ /* ans: the right answer at each step (y/n) until the name; ar: width / height of the photograph; marks: [x,y,w,h] in percent where the feature is; hint: our own note for a mistake that is easy to make */
 {k:'a',L:'أ',key:'nudi',ar:760/507,ans:'ny',name:'بزّاق البحر',lab:'قرن استشعار',marks:[[75,41,9,22]],hint:{1:'الريشة الصفراء في وسط ظهره خياشيم وليست لوامس. اللوامس تتدلى من الجسم.'}},
 {k:'b',L:'ب',key:'moray',ar:760/570,ans:'nnny',name:'ثعبان البحر موراي الأخضر',lab:'جسم طويل',marks:[[54,60,44,30]]},
 {k:'c',L:'ج',key:'snapper',ar:760/570,ans:'nnnnn',name:'سمكة النهاش الأحمر',lab:'',marks:[]},
 {k:'d',L:'د',key:'clown',ar:760/518,ans:'nnnny',name:'سمكة المهرج',lab:'أشرطة',marks:[[44,60,10,30],[65,61,9,28]],hint:{1:'اللوامس التي تراها في الخلفية للشقائق البحرية، وليست للسمكة. السؤال عن الكائن الذي نحدّده.'}},
 {k:'e',L:'هـ',key:'jelly',ar:760/507,ans:'y',name:'قنديل البحر العادي',lab:'لوامس',marks:[[32,70,27,42],[72,72,21,38]]},
 {k:'f',L:'و',key:'seahorse',ar:601/760,ans:'nny',name:'فرس البحر',lab:'وضع رأسي',marks:[[45,40,60,62]],hint:{1:'النتوءات الصغيرة على جسمه ليست لوامس: اللوامس خيوط طويلة تتدلى من الجسم.',2:'هذه النتوءات تغطي جسمه كله وليست قرون استشعار على الرأس.'}}];
slide({id:'keysea',ch:3,title:'مفتاح التشعيب: ستة أنواع بحرية',tag:'اختر',
 html:function(){
  var tb='<table class="ktab"><thead><tr><th></th><th>نعم</th><th>لا</th></tr></thead><tbody>'+KSEA_Q.map(function(r,i){
   var no=i<4?'اذهب إلى الرقم '+(i+2):'سمكة النهاش الأحمر';
   return '<tr data-r="'+(i+1)+'"><th><span class="krn"><span class="rno num">'+(i+1)+'</span>'+featIcon(i+1,34)+'</span>'+r.row+'</th><td>'+r.yes+'</td><td>'+no+'</td></tr>' }).join('')+'</tbody></table>';
  var th=KSEA.map(function(p){ return '<button type="button" class="kth" data-k="'+p.k+'"><div class="kimg" data-ph="'+p.key+'" role="img" aria-label="الصورة '+p.L+'"></div><b class="kl">'+p.L+'</b><div class="kn">؟</div></button>' }).join('');
  return '<div style="display:flex;gap:18px;flex:1;align-items:stretch"><div class="col" style="width:440px;flex:none;gap:8px;justify-content:center"><div class="panel" style="padding:8px 12px;font-size:17px;line-height:1.4">لا تحتاج إلى معرفة اسم الكائن: اختر صورة ثم أجب عن أسئلة المفتاح <b>بالنظر إليها</b>، وسيظهر الاسم في نهاية الطريق.</div>'+tb+'</div>'+
   '<div class="col grow" style="gap:8px;justify-content:center;min-width:0"><div class="kst6">'+th+'</div><div class="kstage"><div class="kbig"><div class="kfr"></div></div><div class="kq kwk panel"></div></div><div class="fb" style="min-height:26px;text-align:center"></div>'+
   '<div class="gbar hide" id="gb" style="font-size:18px">قنديل البحر (هـ) · بزّاق البحر (أ) · فرس البحر (و) · ثعبان موراي (ب) · سمكة المهرج (د) · سمكة النهاش الأحمر (ج)</div></div></div>';
 },
 init:function(el){
  var st={}, cur=null, ths=$$('.kth',el), fr=$('.kfr',el), q=$('.kq',el), fb=$('.fb',el), rows=$$('.ktab tbody tr',el);
  KSEA.forEach(function(p){ st[p.k]={i:0,trail:[],done:false,marked:false}; });
  $$('.kimg',el).forEach(function(d){ d.style.backgroundImage='url('+PHOTO[d.getAttribute('data-ph')]+')' });
  function byK(k){ return KSEA.filter(function(p){return p.k===k})[0] }
  function frame(p){ /* the photograph whole, inside a box of 340 x 250, with the rings of its feature */
   var W=340,H=250,w=Math.min(W,H*p.ar),h=w/p.ar, s=st[p.k];
   fr.style.width=w+'px'; fr.style.height=h+'px'; fr.style.backgroundImage='url('+PHOTO[p.key]+')'; fr.setAttribute('aria-label','الصورة '+p.L);
   fr.innerHTML=(s.marked?p.marks.map(function(m,i){ return '<span class="kmk" style="left:'+(m[0]-m[2]/2)+'%;top:'+(m[1]-m[3]/2)+'%;width:'+m[2]+'%;height:'+m[3]+'%">'+(i===0&&p.lab?'<em>'+p.lab+'</em>':'')+'</span>' }).join(''):'');
  }
  function select(k){
   cur=byK(k); var p=cur, s=st[k];
   ths.forEach(function(b){ b.classList.toggle('sel',b.getAttribute('data-k')===k) });
   frame(p);
   if(s.done){
    var left=KSEA.filter(function(x){return !st[x.k].done}).length;
    q.innerHTML='<div class="ktrail"><span class="kt0">المسار</span>'+s.trail.map(function(c){return '<span class="kc1">'+c+'</span>'}).join('')+'</div><div class="kres">'+p.name+'</div>'+(left?'<button type="button" class="knext">الصورة التالية ←</button>':'');
    rows.forEach(function(r){ r.classList.remove('cur') });
    var nb=$('.knext',q); if(nb) nb.addEventListener('click',function(){ var nx=KSEA.filter(function(x){return !st[x.k].done})[0]; if(nx) select(nx.k) });
   }else{
    var n=s.i+1, Q=KSEA_Q[n-1];
    q.innerHTML='<div class="ktrail"><span class="kt0">الصورة ('+p.L+')</span>'+s.trail.map(function(c){return '<span class="kc1">'+c+'</span>'}).join('')+'</div>'+
     '<div class="kqrow"><div class="kic">'+featIcon(n,56)+'</div><div><div class="kqq"><span class="kn1 num">'+n+'</span> '+Q.q+'</div><div class="kdef">'+Q.def+'</div></div></div>'+
     '<div class="kch"><button type="button" class="kbtn yn" data-v="y">نعم</button><button type="button" class="kbtn yn" data-v="n">لا</button></div>';
    rows.forEach(function(r,i){ r.classList.toggle('cur',i===n-1) });
    $$('.kbtn',q).forEach(function(b){ b.addEventListener('click',function(){ pick(b.getAttribute('data-v'),b) }) });
   }
  }
  function pick(v,b){
   var p=cur, s=st[p.k], want=p.ans.charAt(s.i), n=s.i+1, Q=KSEA_Q[s.i];
   if(v!==want){
    b.classList.add('bad-b','shake'); later(function(){ b.classList.remove('bad-b','shake') },420);
    if(want==='y'){ s.marked=true; frame(p) }
    say(fb,(p.hint&&p.hint[n])||(want==='y'?'بل هذه السمة موجودة: انظر إلى الدائرة على الصورة. '+Q.def:'لا تظهر هذه السمة في هذا الكائن. '+Q.def),'bad'); return }
   s.trail.push(n+(v==='y'?' نعم':' لا')); s.i++;
   if(v==='y'){ s.marked=true }
   if(s.i>=p.ans.length){
    s.done=true; var t=$('.kn',$('.kth[data-k="'+p.k+'"]',el)); t.textContent=p.name; t.classList.add('done');
    var all=KSEA.every(function(x){return st[x.k].done});
    select(p.k); say(fb,all?'ممتاز! حدّدت الأنواع الستة بالمفتاح':'✓ '+(v==='y'?'السمة موجودة (الدائرة تبيّن مكانها): ':'لا توجد أي سمة من السمات الخمس: ')+'هذا '+p.name,'ok');
    if(all) unhide(el);
   }else{ select(p.k); say(fb,'صح: '+(v==='y'?'السمة موجودة':'هذه السمة غير موجودة')+'، ننتقل إلى الخطوة '+(s.i+1),'ok') }
  }
  ths.forEach(function(b){ b.addEventListener('click',function(){ select(b.getAttribute('data-k')); say(fb,'','') }) });
  select('a');
 },
 note:'<ul><li>كتاب الطالب ص١٤٨ (أسئلة نهاية الوحدة، السؤال ٤): «تبيّن الصورة ١٥-٤ ستة أنواع بحرية. استخدم مفتاح التشعيب الثنائي لتحدد كل نوع». المفتاح (٥ خطوات) كما في الكتاب، ويظهر في الجدول على اليمين مع رمز لكل سمة. الإجابة (من ملف الأسئلة ومطابقة للمفتاح): قنديل البحر العادي (هـ)، بزّاق البحر (أ)، فرس البحر (و)، ثعبان البحر موراي الأخضر (ب)، سمكة المهرج (د)، سمكة النهاش الأحمر (ج).</li><li>تعديل بعد ملاحظة المعلم (الطلاب لا يعرفون هذه الأنواع): بدل سحب الأسماء إلى الصور، يختار الطالب صورة ويجيب عن أسئلة المفتاح (نعم/لا) بالنظر إليها؛ تحت كل سؤال سطر يشرح السمة ورمز يوضّحها، والإجابة الخاطئة تُظهر السمة على الصورة بدائرة، ويظهر الاسم تحت الصورة عند نهاية الطريق. فلا يحتاج الطالب إلى معرفة الاسم مسبقاً.</li><li>من عندي: سطور شرح السمات الخمس (لوامس، قرون استشعار، وضع رأسي، جسم طويل، أشرطة)، والرموز المرسومة بالكود، والدوائر التي تبيّن السمة على كل صورة، وتنبيهات الأخطاء الشائعة (الريشة الصفراء في بزّاق البحر خياشيم، ولوامس الشقيقة في خلفية سمكة المهرج، ونتوءات فرس البحر). الكتاب لا يشرح السمات بل يكتفي بالجدول.</li><li>الصور من ويكيميديا كومنز بدل صورة الكتاب (أنواع الكائنات نفسها): قنديل البحر Luc Viatour، بزّاق البحر وفرس البحر Diego Delso، الموراي P.Lindgren، سمكة المهرج Nick Hobgood، النهاش Geeklikepi (تراخيص CC BY-SA).</li></ul>'});
