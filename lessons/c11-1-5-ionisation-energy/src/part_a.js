/* ---------- part A: chapter 0 (goals, warm-up, diagnostic) and chapter 1 (the definition and the equations) ---------- */

/* 1 goals */
slide({id:'goals',ch:0,bare:true,title:'أهداف الدرس',
 html:function(){
  var L=['يعرّف مصطلح طاقة التأيّن IE وطاقة التأيّن الأولى IE₁ ويستخدمهما.',
   'يكتب معادلات طاقات التأيّن الأولى وطاقات التأيّن المتتالية.',
   'يحدّد التدرّج في طاقة التأيّن عبر الدورة وفي المجموعة في الجدول الدوري ويشرحه.',
   'يحدّد التغيّرات في طاقات التأيّن المتتالية لعنصر ما ويشرحها.',
   'يفهم أنّ طاقات التأيّن ناتجة من التجاذب بين النواة والإلكترونات الخارجية.',
   'يشرح العوامل المؤثّرة: الشحنة النووية، نصف القطر، الحجب، وتنافر زوج الإلكترونات.',
   'يستنتج التوزيع الإلكتروني للعنصر من بيانات طاقات التأيّن المتتالية.',
   'يستنتج موقع عنصر ما في الجدول الدوري من بيانات طاقات التأيّن المتتالية.'];
  var SH=['أعرّف طاقة التأيّن وطاقة التأيّن الأولى IE₁ وأستخدمهما.','أكتب معادلات طاقات التأيّن الأولى والمتتالية.','أشرح تدرّج طاقة التأيّن عبر الدورة وفي المجموعة.','أفسّر التغيّرات في طاقات التأيّن المتتالية.','أفهم أن طاقة التأيّن ناتجة عن جذب النواة للإلكترونات.','أشرح العوامل المؤثّرة في طاقة التأيّن.','أستنتج التوزيع الإلكتروني من طاقات التأيّن المتتالية.','أستنتج موقع العنصر في الجدول الدوري من طاقات التأيّن.'];
  var spark=chart({w:300,h:200,l:46,r:10,t:10,b:30,fs:13,x0:0,x1:21,y0:0,y1:2600,xt:[[2,'2'],[10,'10'],[18,'18']],yt:[[0,'0'],[1000,'1000'],[2000,'2000']],vl:[2,10,18],grid:false,series:[{p:IE1Z.map(function(v,i){return [i+1,v]}),r:4}]});
  return `<div style="display:flex;gap:22px;flex:1;align-items:stretch">
   <div class="frm brk" style="flex:1;padding:16px 28px 14px;justify-content:center;gap:6px">
    <div style="font-size:24px;font-weight:800;color:var(--cyan)">الوحدة ١ · الموضوع ١-٥</div>
    <h1 style="margin:0;font-family:var(--font-display);font-size:58px;font-weight:800;line-height:1.1">طاقة <span style="color:var(--gold);text-shadow:0 0 26px rgba(228,188,75,.4)">التأيّن</span></h1>
    <p style="margin:0 0 2px;font-size:25px;font-weight:700;color:var(--muted)">كيمياء الصف الحادي عشر · التركيب الذرّي</p>
    <p style="font-size:22px;font-weight:700;line-height:1.3;margin:0">بنهاية الدرس، يُتوقع منك أن تكون قادراً على:</p>
    <div class="gl">${L.map(function(t,i){return '<button type="button" class="gi" data-short="'+SH[i]+'"><span class="ck">✓</span><span>'+t+'</span></button>'}).join('')}</div>
   </div>
   <div style="width:340px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px">
    <div class="panel" style="padding:12px 10px;align-items:center;gap:6px">${spark}<div class="sm" style="font-size:18px;text-align:center">طاقة التأيّن الأولى (kJ/mol) للعناصر ذات العدد الذرّي ١ إلى ٢٠</div></div>
    <div class="bigeq" dir="ltr" style="font-size:34px;color:var(--gold);text-shadow:0 0 22px rgba(228,188,75,.5)">X(g) → X<sup>+</sup>(g) + e<sup>−</sup></div>
    <div class="sm" style="font-size:21px;text-align:center">كم من الطاقة نحتاج لنزع إلكترون من الذرة؟</div>
   </div></div>`;},
 init:function(el){ $$('.gi',el).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('done')})}) },
 note:'<ul><li>الأهداف ١-١٦ إلى ١-٢٣ من دليل المعلم ص٦٥ (موضوع ١-٥: طاقة التأين)، مكتوبة بصياغة قريبة من الدليل. اضغط على هدف لتظليله وأنت تراجع في نهاية الدرس.</li><li>الدرس يغطي كتاب الطالب ص٣٧–٤٥ (الأسئلة ١٢ إلى ١٨)، وأسئلة نهاية الوحدة ٤ (أ–ج) و٥ (أ، د) و٧ (أ، ج، د) و٨، وكتاب النشاط: نشاط ١-٥ ونشاط ١-٦ وأسئلة نهاية الوحدة ٣ (ج، د) و٤ (ج) و٥ (أ–هـ، و٢).</li><li>الدليل يقترح ٤ حصص لهذا الموضوع. المنحنى الصغير: طاقة التأين الأولى للعناصر ١–٢٠، وسنبنيه خطوة خطوة في هذا الدرس.</li><li>المفاهيم الخاطئة المتوقعة (دليل المعلم ص٦٦): أن طاقة التأين الرابعة تعني نزع أربعة إلكترونات دفعة واحدة، وأن الإلكترون يُحجب بالإلكترونات في مستوى الطاقة نفسه، والخلط بين قيم طاقات التأين المتتالية والرسم البياني لطاقات التأين الأولى.</li></ul>'});

/* 2 warm-up: which electron is the easiest to remove? (teacher's guide, starter idea أ) */
slide({id:'hook',ch:0,title:'تمهيد: أي إلكترون يسهل نزعه؟',tag:'اكتشف',
 html:function(){
  return `<div style="display:flex;gap:22px;flex:1;align-items:stretch">
   <div class="col" style="width:400px;flex:none;align-items:center;justify-content:center;gap:8px"><div class="panel" style="padding:10px;align-items:center;gap:6px">${atomSVG(11,{w:330})}<div class="sm" style="font-size:20px;text-align:center">ذرة الصوديوم: ١١ بروتوناً و١١ إلكتروناً</div></div></div>
   <div class="col grow" style="gap:12px;justify-content:center">
    <div class="panel q cmpct" style="padding:10px 18px;gap:6px"><div style="font-size:23px;font-weight:800;line-height:1.35">أي الإلكترونات يسهل نزعها من الذرة التي أمامكم؟</div>
     ${optsHTML([{t:'الإلكترون الوحيد في الغلاف الخارجي'},{t:'أحد إلكترونات الغلاف الأول (الأقرب إلى النواة)'},{t:'أحد إلكترونات الغلاف الثاني'}])}<div class="fb" style="min-height:30px"></div></div>
    <div style="font-size:21px;font-weight:800;color:var(--cyan)">اضغط على البطاقة لتظهر:</div>
    ${cardsHTML([['هل قيمة الطاقة التي يتطلّبها نزع الإلكترون الخارجي أقل من الإلكترون الداخلي أم أكثر؟ وما أسباب ذلك؟','أقل: فالإلكترون الخارجي أبعد عن النواة، وتحجبه الإلكترونات الداخلية، فيكون جذب النواة له أضعف.']],'tight')}
    <div class="gbar hide" id="gb" style="font-size:21px">طاقة التأيّن مقياس لمدى قوة جذب النواة لإلكترون ما.</div></div></div>`;},
 init:function(el){
  var mc=false,cd=false; function chk(){ if(mc&&cd) unhide(el) }
  bindCards(el,function(){cd=true; chk()});
  bindMcq($('.panel.q',el),[{t:'',ok:true,why:'صح: هو الأبعد عن النواة وتحجبه الإلكترونات الداخلية، فجذب النواة له أضعف'},{t:'',why:'هذا أصعبها نزعاً: قريب جداً من النواة ولا يحجبه شيء'},{t:'',why:'جذب النواة له أقوى من الخارجي، لأنه أقرب إلى النواة'}],$('.fb',el),function(){mc=true; chk()});
 },
 note:'<ul><li>فكرة أ من «أنشطة تمهيدية» في دليل المعلم ص٦٦: يُبدأ بأسئلة مثل «أي الإلكترونات يسهل نزعها من الذرة التي أمامكم؟ هل قيمة الطاقة التي يتطلّبها نزع الإلكترون الخارجي أقل من الداخلي أم أكثر؟ وما أسباب ذلك؟». دع الطلاب يجيبون قبل أن تضغط.</li><li>الجملة الأخيرة من دليل المعلم ص٦٧: «من المهم أن يفهم الطلاب أن طاقة التأين هي مقياس لمدى قوة جذب النواة لإلكترون ما».</li></ul>'});

/* 3 diagnostic true / false (teacher's guide, idea ج, and the misconceptions listed on p.66) */
slide({id:'tf',ch:0,title:'اختبار تشخيصي: صح أم خطأ؟',tag:'تشخيص',
 html:function(){
  var rows=[
   ['يكون الإلكترون محجوبًا بشدة أكبر من قبل الإلكترونات الموجودة في مستوى الطاقة نفسه.','f','خطأ: الحجب تقوم به الإلكترونات في مستويات الطاقة الداخلية، لا الموجودة في مستوى الطاقة نفسه'],
   ['طاقة التأيّن الرابعة تتضمن نزع أربعة إلكترونات من الذرة دفعة واحدة.','f','خطأ: الإلكترونات تُنزع واحداً تلو الآخر، وكل معادلة طاقة تأيّن تعبّر عن نزع إلكترون واحد'],
   ['طاقة التأيّن مقياس لمدى قوة جذب النواة لإلكترون ما.','t','صح: كلما كان الجذب أقوى كانت الطاقة اللازمة لنزع الإلكترون أكبر'],
   ['تتم عملية نزع الإلكترونات من ذرات العنصر وهو في الحالة الصلبة.','f','خطأ: يجب أن تكون الذرات في الحالة الغازية'],
   ['كلما نزعنا إلكتروناً إضافياً من الذرة نفسها ارتفعت قيمة طاقة التأيّن.','t','صح: تزداد قيم طاقات التأيّن المتتالية لكل عنصر']];
  return `<div class="col grow" style="gap:8px;justify-content:center">
   <div style="font-size:21px;font-weight:800;color:var(--cyan)">اختر لكل عبارة: صح أم خطأ؟</div>
   ${clsHTML(rows,[['t','صح'],['f','خطأ']],24)}
   <div class="fb" style="min-height:30px"></div>
   <div class="gbar hide" id="gb" style="font-size:23px">الأفكار الأربع الأخيرة تتكرر في الدرس كله، فاحفظ مكان كل واحدة منها.</div></div>`;},
 init:function(el){ bindCls(el,$('.fb',el),function(){unhide(el)}) },
 note:'<ul><li>اختبار تشخيصي من فكرة ج في دليل المعلم ص٦٦ (اختبار «صواب / خطأ» لمراجعة ما فهمه الطلاب)، والعبارة الأولى مثاله بالنص. العبارتان ١ و٢ من المفاهيم الخاطئة المذكورة في الدليل ص٦٦.</li><li>بعد الإجابة يمكن للطلاب تقييم أنفسهم: راجع العبارات التي أخطأ فيها أكثر الطلاب وصحّح المفهوم قبل المتابعة.</li></ul>'});

/* 4 the definitions */
slide({id:'def',ch:1,title:'ما طاقة التأيّن؟',tag:'تعلّم',
 html:function(){
  var items=[['الحالة الغازية','تُنزع الإلكترونات من ذرات أو أيونات في الحالة الغازية.'],['واحداً تلو الآخر','عادةً ما يتم نزع الإلكترونات من الذرة تدريجيًا، أي واحدًا تلو الآخر.'],['ظروف معيارية (قياسية)','تُقاس قيم طاقات التأيّن عند ظروف معيارية (قياسية).'],['الوحدة kJ/mol','كيلوجول لكل مول، لأن التعريف يخص مولاً واحداً من الذرات.']];
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col" style="width:600px;flex:none;gap:12px;justify-content:center">
    ${dfcHTML({t:'طاقة التأيّن',en:'Ionisation energy',h:'الطاقة اللازمة لنزع مول واحد (أو أكثر) من الإلكترونات من مول واحد من ذرات عنصر ما في حالته الغازية لتكوين مول واحد من الأيونات الغازية الموجبة.'})}
    ${dfcHTML({t:'طاقة التأيّن الأولى',en:'First ionisation energy (IE<sub>1</sub>)',h:'الطاقة اللازمة لنزع مول واحد من الإلكترونات من مول واحد من ذرات عنصر ما في حالته الغازية لتكوين مول واحد من الأيونات الغازية التي تحمل شحنة موجبة واحدة.'})}</div>
   <div class="col grow" style="gap:12px;justify-content:center">
    <div style="font-size:21px;font-weight:800;color:var(--cyan)">اضغط على كل بطاقة لتظهر:</div>
    ${cardsHTML(items,'tight')}
    <div class="gbar hide" id="gb" style="font-size:22px" dir="ltr">X(g) → X<sup>+</sup>(g) + e<sup>−</sup> &nbsp; IE<sub>1</sub></div></div></div>`;},
 init:function(el){ bindCards(el,function(){unhide(el)}) },
 note:'<ul><li>التعريفان بنصّ كتاب الطالب ص٣٨ (مربع «مصطلحات علمية»). وبقية العبارات من الفقرة التي تسبق التعريف في ص٣٧ ومن ص٣٨.</li><li>اطلب من الطلاب قراءة التعريف جملة جملة: ما الحالة؟ كم مولاً؟ ماذا ينتج؟ وكم شحنة موجبة؟ — فهذه أجزاء المعادلة التي سنكتبها بعد قليل.</li></ul>'});

/* 5 which equation is IE1 (teacher's guide table 1-9) */
slide({id:'eqspot',ch:1,title:'أي معادلة تمثّل طاقة التأيّن الأولى؟',tag:'أجب',
 html:function(){
  var E=function(s){return '<span class="num lbl eq">'+s+'</span>'};
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col" style="width:470px;flex:none;gap:12px;justify-content:center">
    ${dfcHTML({t:'طاقة التأيّن الأولى',en:'IE<sub>1</sub>',sm:true,h:'الطاقة اللازمة لنزع مول واحد من الإلكترونات من مول واحد من ذرات عنصر ما في حالته الغازية لتكوين مول واحد من الأيونات الغازية التي تحمل شحنة موجبة واحدة.'})}
    ${hintHTML('حلّل التعريف',['ما حالة الذرات؟','هل نُضيف إلكتروناً أم ننزعه؟','كم إلكتروناً ننزع؟ وما شحنة الأيون؟'])}</div>
   <div class="col grow panel" style="gap:10px;justify-content:center;padding:14px 20px"><div style="font-size:25px;font-weight:800;line-height:1.4">أي هذه المعادلات تمثّل طاقة التأيّن الأولى للعنصر X؟</div>
    ${optsHTML([{t:E('X(s) → X<sup>+</sup>(g) + e<sup>−</sup>')},{t:E('X(g) + e<sup>−</sup> → X<sup>+</sup>(g)')},{t:E('X(g) → X<sup>+</sup>(g) + e<sup>−</sup>')},{t:E('X(g) → X<sup>2+</sup>(g) + e<sup>−</sup>')}])}<div class="fb" style="min-height:56px;font-size:21px"></div></div></div>`;},
 init:function(el){
  bindMcq($('.panel',el),[{t:'',why:'غير صحيحة: يجب أن تكون الذرات في الحالة الغازية'},{t:'',why:'غير صحيحة: تُنزع الإلكترونات من الذرة ولا تُضاف إليها'},{t:'',ok:true,why:'صحيحة: كلا الذرة والأيون في الحالة الغازية، ويتكوّن الأيون +1 ويتم نزع إلكترون واحد'},{t:'',why:'غير صحيحة: إذا تم نزع إلكترون واحد، يتكوّن الأيون +1 وليس الأيون +2'}],$('.fb',el));
 },
 note:'<ul><li>من دليل المعلم ص٦٧، «مقدمة لطاقات التأين» (الجدول ١-٩): الدليل يعطي هذه المعادلات المحتملة ويطلب من الطلاب تحديد الصحيحة وتبرير ذلك. التعليقات على الخيارات من الدليل بنصّها تقريباً. الإجابة الصحيحة: ج.</li><li>«فكرة للتقويم ١»: كلّف الطلاب بكتابة فقرة لشرح طاقة التأين الأولى تتضمن المعادلة الصحيحة.</li></ul>'});

/* 6 calcium: the book's example of three successive ionisation energies */
slide({id:'ca',ch:1,title:'مثال: طاقات التأيّن للكالسيوم',tag:'جرّب',
 html:function(){
  var rows=[[1,590],[2,1150],[3,4940]];
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col" style="width:380px;flex:none;align-items:center;justify-content:center;gap:8px"><div class="panel" style="padding:8px;align-items:center;gap:4px"><div id="atm">${atomSVG(20,{w:340})}</div><div style="font-size:30px;font-weight:800" dir="ltr" id="ion">Ca</div></div></div>
   <div class="col grow" style="gap:8px;justify-content:center">
    <div style="display:flex;align-items:center;gap:16px">${stepHTML('n','عدد الإلكترونات المنزوعة',0)}<span class="sm" id="cap" style="font-size:20px;font-weight:700;color:var(--cyan)">اضغط + لنزع الإلكترون الأول</span></div>
    <div class="frm brk" style="padding:6px 18px;gap:2px;min-height:88px;justify-content:center"><div id="eq" class="bigeq" dir="ltr" style="font-size:36px;color:var(--gold)">Ca(g)</div><div id="val" style="font-size:26px;font-weight:800" dir="ltr">&nbsp;</div></div>
    <table class="tbl" style="width:100%"><tr><th>طاقة التأيّن</th>${rows.map(function(r){return '<th>IE<sub>'+r[0]+'</sub></th>'}).join('')}</tr><tr><td>kJ/mol</td>${rows.map(function(r){return '<td class="num" data-r="'+r[0]+'">'+r[1]+'</td>'}).join('')}</tr></table>
    ${remHTML({xs:true,t:'مهم: عند كتابة معادلات طاقات التأيّن المتتالية',items:['الذرات والأيونات تكون في الحالة الغازية.','الشحنة التي يحملها الأيون عند الطرف الأيمن من المعادلة تمثّل رقم طاقة التأيّن (الأولى، الثانية، الثالثة، وهكذا).']})}</div></div>`;},
 init:function(el){
  var V=[590,1150,4940], cap=['','الإلكترون الأول: من المستوى الخارجي','الإلكترون الثاني: من المستوى نفسه والأيون صار +1','الإلكترون الثالث يُنزع من مستوى أقرب إلى النواة: قفزة كبيرة!'];
  bindStep(el,'n',0,3,function(n){
   $('#atm',el).innerHTML=atomSVG(20,{w:340,removed:n});
   $('#ion',el).innerHTML=ionF('Ca',n);
   $('#cap',el).textContent=n?cap[n]:'اضغط + لنزع الإلكترون الأول';
   $('#eq',el).innerHTML=n?ieEq('Ca',n):'Ca(g)';
   $('#val',el).innerHTML=n?'IE<sub>'+n+'</sub> = '+V[n-1]+' kJ/mol':'&nbsp;';
   $$('td[data-r]',el).forEach(function(c){c.classList.toggle('hl',+c.getAttribute('data-r')===n)});
  });
 },
 note:'<ul><li>المثال من كتاب الطالب ص٣٨: IE₁ = 590 وIE₂ = 1150 وIE₃ = 4940 kJ/mol للكالسيوم، مع المعادلات الثلاث. المربع «مهم» بنصّه من الكتاب.</li><li>اضغط (+) لنزع إلكترون بعد إلكترون وانظر كيف تتغير الشحنة والمعادلة. توزيع الكالسيوم في الرسم: ٢، ٨، ٨، ٢ (العدد الذري ٢٠).</li><li>اسأل: لماذا قفزت القيمة عند الإلكترون الثالث؟ ستعود الشرائح القادمة إلى هذه الفكرة.</li></ul>'});

/* 7 the equation builder */
slide({id:'eqb',ch:1,title:'اكتب معادلة طاقة التأيّن',tag:'جرّب',
 html:function(){
  var els=['Li','K','S','Ca','P','N','Al','F'];
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col grow" style="gap:12px;justify-content:center">
    <div style="font-size:22px;font-weight:800;color:var(--cyan)">اختر عنصراً ثم رقم طاقة التأيّن:</div>
    <div class="chipr" id="els" dir="ltr">${els.map(function(e,i){return '<button type="button" data-e="'+e+'"'+(i===0?' class="on"':'')+'>'+e+'</button>'}).join('')}</div>
    <div>${stepHTML('k','رقم طاقة التأيّن',1)}</div>
    <div class="frm brk" style="padding:18px 22px;gap:8px;justify-content:center;align-items:center"><div class="sm" id="what" style="font-size:24px;font-weight:700">طاقة التأيّن الأولى لـ Li</div><div id="eq" class="bigeq" dir="ltr" style="font-size:44px;color:var(--gold)"></div></div>
    <div class="gbar" id="rule" style="font-size:21px">الشحنة عند الطرف الأيمن من المعادلة = رقم طاقة التأيّن</div></div>
   <div class="col" style="width:430px;flex:none;gap:12px;justify-content:center">
    ${remHTML({t:'تذكّر',items:['الذرة والأيونات في الحالة الغازية (g).','تُنزع إلكترونات ولا تُضاف.','في كل معادلة يُنزع إلكترون واحد فقط.']})}
    ${warnHTML({sm:true,t:'انتبه',h:'الشحنة على اليسار أقل من اليمين بواحد: لأننا نزعنا إلكتروناً واحداً.'})}</div></div>`;},
 init:function(el){
  var cur='Li', k=1, names=['الأولى','الثانية','الثالثة','الرابعة','الخامسة'];
  function paint(){ $('#eq',el).innerHTML=ieEq(cur,k); $('#what',el).innerHTML='طاقة التأيّن '+names[k-1]+' لـ <span dir="ltr">'+cur+'</span>'; }
  $$('#els button',el).forEach(function(b){b.addEventListener('click',function(){ $$('#els button',el).forEach(function(x){x.classList.remove('on')}); b.classList.add('on'); cur=b.getAttribute('data-e'); paint() })});
  bindStep(el,'k',1,5,function(v){k=v; paint()});
  paint();
 },
 note:'<ul><li>مبني على المربع «مهم» في كتاب الطالب ص٣٨ والمعادلة العامة في دليل المعلم ص٦٩: X<sup>(n−1)+</sup>(g) → X<sup>n+</sup>(g) + e<sup>−</sup> (دعم الطلاب بهذه المعادلة حتى يعرفوا كيف يطبقونها).</li><li>جرّب الأمثلة في السؤال ١٢ التالي: Ca (الأولى)، K (الثالثة)، Li (الثانية)، S (الخامسة).</li></ul>'});

/* 8 question 12 (student book p.40), word for word */
qaSlide({id:'q12',ch:1,title:'السؤال ١٢: معادلات طاقة التأيّن',tag:'أجب',
 items:[
  {q:'<b>١٢ أ.</b> اكتب المعادلات التي تصف ما يلي:<br>١. طاقة التأيّن الأولى للكالسيوم (Ca)<br>٢. طاقة التأيّن الثالثة للبوتاسيوم (K)<br>٣. طاقة التأيّن الثانية لليثيوم (Li)<br>٤. طاقة التأيّن الخامسة للكبريت (S)',
   ans:'<div dir="ltr" style="text-align:left;line-height:1.8">١. '+ieEq('Ca',1)+'<br>٢. '+ieEq('K',3)+'<br>٣. '+ieEq('Li',2)+'<br>٤. '+ieEq('S',5)+'</div>',
   marks:['Ca(g) → Ca⁺(g) + e⁻','K²⁺(g) → K³⁺(g) + e⁻','Li⁺(g) → Li²⁺(g) + e⁻','S⁴⁺(g) → S⁵⁺(g) + e⁻']},
  {q:'<b>ب.</b> تبلغ قيم طاقتَي التأيّن الثانية والثالثة للنيتروجين (N)، على التوالي: 2860 kJ/mol و 4580 kJ/mol.<br>اشرح سبب كون قيمة طاقة التأيّن الثالثة أكبر.',
   ans:'تكون شحنة الأيون أكبر عند نزع الإلكترون الثالث مقارنةً بشحنة الأيون عند نزع الإلكترون الثاني. وبالتالي، يكون نزع الإلكترون الثالث أصعب حيث إن قوة الجذب بين الإلكترونات الخارجية والنواة تكون أكبر (تأثير الحجب أقل).',
   marks:['شحنة الأيون أكبر عند نزع الإلكترون الثالث (+2 مقابل +1)','نزع الإلكترون الثالث أصعب','قوة الجذب بين الإلكترونات الخارجية والنواة أكبر (تأثير الحجب أقل)']}],
 note:'<ul><li>السؤال ١٢ في كتاب الطالب ص٤٠ بنصّه. الإجابات من دليل المعلم ص٧٤.</li><li>في (أ) يكتب الطلاب المعادلات الأربع في دفاترهم: الحالة الغازية (g) والشحنة. وفي (ب) نقاط التصحيح مأخوذة من نموذج الإجابة. اضغط على كل نقطة غطّتها إجابتك.</li></ul>'});
