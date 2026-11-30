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

/* 12 use a key on six marine animals (student book end-of-unit question 4, p. 148, photo 15-4) */
slide({id:'keysea',ch:3,title:'مفتاح التشعيب: ستة أنواع بحرية',tag:'اسحب',
 html:function(){
  var P=[['a','nudi'],['b','moray'],['c','snapper'],['d','clown'],['e','jelly'],['f','seahorse']], LET={a:'أ',b:'ب',c:'ج',d:'د',e:'هـ',f:'و'};
  var cells=P.map(function(p){ return '<div class="kph"><div class="kimg" style="background-image:url('+PHOTO[p[1]]+')"></div><b class="kl">'+LET[p[0]]+'</b><div class="mslot slot" data-k="'+p[0]+'" style="min-height:40px;justify-content:center"><span class="ph">؟</span></div></div>' }).join('');
  var K=[['كائن حي له لوامس','قنديل البحر العادي','اذهب إلى الرقم 2'],['كائن حي له قرون استشعار','بزّاق البحر','اذهب إلى الرقم 3'],['كائن حي يسبح بوضع رأسي وله زعنفة ظهرية بارزة','فرس البحر','اذهب إلى الرقم 4'],['كائن حي جسمه طويل','ثعبان البحر موراي الأخضر','اذهب إلى الرقم 5'],['كائن حي له أشرطة','سمكة المهرج','سمكة النهاش الأحمر']];
  var tb='<table class="ktab"><thead><tr><th></th><th>نعم</th><th>لا</th></tr></thead><tbody>'+K.map(function(r,i){ return '<tr><th><b class="num">'+(i+1)+'</b> '+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>' }).join('')+'</tbody></table>';
  return '<div style="display:flex;gap:18px;flex:1;align-items:stretch"><div class="col" style="width:470px;flex:none;gap:8px;justify-content:center"><div class="panel" style="padding:8px 12px;font-size:17px;line-height:1.4">استخدم المفتاح لتحدد كل نوع من الأنواع البحرية الستة، ثم اسحب الاسم المناسب إلى صورته.</div>'+tb+'</div>'+
   '<div class="col grow" style="gap:8px;justify-content:center"><div class="kgrid">'+cells+'</div><div id="tray" class="tray"></div><div class="fb" style="min-height:24px;text-align:center"></div>'+
   '<div class="gbar hide" id="gb" style="font-size:18px">قنديل البحر (هـ) · بزّاق البحر (أ) · فرس البحر (و) · ثعبان موراي (ب) · سمكة المهرج (د) · سمكة النهاش الأحمر (ج)</div></div></div>';
 },
 init:function(el){
  bindMatch(el,[['c','سمكة النهاش الأحمر'],['e','قنديل البحر العادي'],['b','ثعبان البحر موراي الأخضر'],['f','فرس البحر'],['a','بزّاق البحر'],['d','سمكة المهرج']],{more:'صح! كمّل',done:'ممتاز! حدّدت الأنواع الستة بالمفتاح',bad:'اتبع المفتاح من الخطوة 1: ما السمة التي تظهر في هذه الصورة؟'});
 },
 note:'<ul><li>كتاب الطالب ص١٤٨ (أسئلة نهاية الوحدة، السؤال ٤): «تبيّن الصورة ١٥-٤ ستة أنواع بحرية. استخدم مفتاح التشعيب الثنائي لتحدد كل نوع». المفتاح (٥ خطوات) كما في الكتاب. الإجابة (من ملف الأسئلة ومطابقة للمفتاح): قنديل البحر العادي (هـ)، بزّاق البحر (أ)، فرس البحر (و)، ثعبان البحر موراي الأخضر (ب)، سمكة المهرج (د)، سمكة النهاش الأحمر (ج).</li><li>الصور من ويكيميديا كومنز بدل صورة الكتاب (أنواع الكائنات نفسها): قنديل البحر Luc Viatour، بزّاق البحر وفرس البحر Diego Delso، الموراي P.Lindgren، سمكة المهرج Nick Hobgood، النهاش Geeklikepi (تراخيص CC BY-SA).</li></ul>'});
