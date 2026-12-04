/* ---------- part C: chapter 3 (successive ionisation energies, continued): sodium, example 3, finding the group, questions 13 and 14, activity 1-6 ---------- */

/* 15 sodium: the atom and the logarithmic graph (figures 1-15 and 1-16) */
slide({id:'na',ch:3,title:'الصوديوم: نزع الإلكترونات واحداً تلو الآخر',tag:'جرّب',
 html:function(){
  var pts=IET.Na.map(function(v,i){return [i+1,lg(v)]});
  var g=chart({w:600,h:320,l:62,r:18,t:12,b:56,x0:0,x1:12,y0:0,y1:6,xt:numTicks(0,12,1),yt:numTicks(0,6,1),xl:'عدد الإلكترونات التي تم نزعها',yl:'log₁₀ (طاقة التأيّن)',series:[{p:pts,r:6}]});
  return `<div style="display:flex;gap:18px;flex:1;align-items:stretch">
   <div class="col" style="width:330px;flex:none;align-items:center;justify-content:center;gap:6px"><div class="panel" style="padding:6px;align-items:center;gap:2px"><div id="atm">${atomSVG(11,{w:300})}</div><div style="font-size:28px;font-weight:800" dir="ltr" id="ion">Na</div></div></div>
   <div class="col grow" style="gap:8px;justify-content:center">
    <div style="display:flex;align-items:center;gap:14px">${stepHTML('n','عدد الإلكترونات المنزوعة',0)}<span class="sm" id="cap" style="font-size:20px;font-weight:700;color:var(--cyan)">اضغط + لنزع الإلكترون الأول</span></div>
    <div class="panel" style="padding:8px 10px;align-items:center" id="gr">${g}</div>
    <div class="frm brk" style="padding:8px 16px;gap:4px;justify-content:center"><div id="eq" class="bigeq" dir="ltr" style="font-size:28px;color:var(--gold)">Na(g)</div><div id="val" style="font-size:22px;font-weight:800" dir="ltr">&nbsp;</div></div></div></div>`;},
 init:function(el){
  function shell(n){return n===1?'من المستوى الخارجي (الثالث)':(n<=9?'من المستوى الثاني (ثمانية إلكترونات)':'من المستوى الأول (الأقرب إلى النواة)')}
  bindStep(el,'n',0,11,function(n){
   $('#atm',el).innerHTML=atomSVG(11,{w:300,removed:n});
   $('#ion',el).innerHTML=ionF('Na',n);
   $$('#gr .pt',el).forEach(function(c,i){ c.style.opacity=i<n?1:.15; c.setAttribute('r',i===n-1?10:6); c.setAttribute('stroke',i===n-1?'var(--cyan)':'#fff') });
   $$('#gr .ln',el).forEach(function(l){l.style.opacity=n===11?.8:.25});
   $('#cap',el).textContent=n?('الإلكترون '+ar(n)+' '+shell(n)):'اضغط + لنزع الإلكترون الأول';
   $('#eq',el).innerHTML=n?ieEq('Na',n):'Na(g)';
   $('#val',el).innerHTML=n?'IE<sub>'+n+'</sub> = '+IET.Na[n-1]+' kJ/mol &nbsp; (log<sub>10</sub> = '+lg(IET.Na[n-1])+')':'&nbsp;';
  });
 },
 note:'<ul><li>الشكل ١-١٥ (الرسم البياني لقيم log₁₀ لطاقات التأيّن المتتالية للصوديوم) وقيم الجدول ١-٤ في كتاب الطالب ص٤٠–٤١. المقياس اللوغاريتمي العشري «ليس مقياساً خطياً وهذا المقياس ليس له وحدة قياس» (ص٤٠)، وهدفه تسهيل التعامل مع مدى كبير من القيم.</li><li>الإلكترونات تُنزع في الرسم من المستوى الخارجي أولاً. لاحظ القفزة بعد الإلكترون الأول، ثم الارتفاع التدريجي من الثاني إلى التاسع، ثم القفزة بعد التاسع.</li><li>دليل المعلم ص٦٨: اشرح للطلاب لماذا نستخدم log₁₀ بدلاً من IE: الرسم المباشر يغطي نطاقاً واسعاً جداً من القيم.</li></ul>'});

/* 16 deducing the arrangement of the electrons in sodium (figure 1-16) */
slide({id:'na16',ch:3,title:'استنتاج ترتيب الإلكترونات في الصوديوم',tag:'تعلّم',
 html:function(){
  var items=[['إلكترون واحد في هذا المستوى','إزالته أكثر سهولةً (IE<sub>1</sub>).'],['ثمانية إلكترونات في هذا المستوى','إزالتها أقل سهولة (IE<sub>2</sub>–IE<sub>9</sub>).'],['إلكترونان في هذا المستوى','من الصعب جدًّا إزالتهما (IE<sub>10</sub>–IE<sub>11</sub>).']];
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col" style="width:400px;flex:none;align-items:center;justify-content:center"><div class="panel" style="padding:8px;align-items:center;gap:2px"><div id="atm">${atomSVG(11,{w:340})}</div><div class="sm" style="font-size:20px;text-align:center">اضغط على بطاقة لتُظلَّل مستواها في الذرة</div></div></div>
   <div class="col grow" style="gap:12px;justify-content:center">
    <div style="font-size:21px;font-weight:800;color:var(--cyan)">ماذا تقول قيم طاقات التأيّن عن ترتيب إلكترونات الصوديوم؟</div>
    ${cardsHTML(items)}
    <div class="gbar hide" id="gb" style="font-size:23px" dir="auto">التوزيع الإلكتروني للصوديوم: ٢، ٨، ١ &nbsp;←&nbsp; المجموعة 1</div></div></div>`;},
 init:function(el){
  bindCards(el,function(){unhide(el)});
  var shellOf=[2,1,0];
  $$('.rcard',el).forEach(function(b,i){b.addEventListener('click',function(){ $('#atm',el).innerHTML=atomSVG(11,{w:340,hl:shellOf[i]}) })});
 },
 note:'<ul><li>الشكل ١-١٦ «استنتاج ترتيب الإلكترونات في ذرة الصوديوم من قيم طاقات التأيّن المتتالية» في كتاب الطالب ص٤١، وتعليقاته بنصّها. الشرح: من الإلكترون الثاني إلى التاسع لا تغيّر كبير، أي أن الثمانية في مستوى الطاقة نفسه؛ وعند نزع الإلكترونين العاشر والحادي عشر تكون القفزة لأنهما قريبان جداً من النواة ولا توجد إلكترونات داخلية تحجبهما.</li></ul>'});

/* 17 example 3 (student book p.41), word for word */
slide({id:'ex3',ch:3,title:'مثال ٣: إلى أي مجموعة ينتمي العنصر X؟',tag:'مثال',
 html:function(){
  var V=[1000,2260,3390,4540,7010,8500,27100,31670,36580,43140];
  var steps=[['الخطوة ١','ملاحظة الفرق الكبير في قيم طاقات التأيّن. يحدث هذا الفرق بين نزع الإلكترونَين السادس والسابع.'],
   ['الخطوة ٢','من بين العددَين السابقَين (6 و 7) خذ العدد الأقل (وهذا يمثل عدد الإلكترونات التي يمكن إزالتها بسهولة نسبيًّا). هذا العدد هو عدد الإلكترونات الموجودة في مستوى الطاقة الرئيسي الخارجي للعنصر X. وفي هذه الحالة العدد هو 6.'],
   ['الخطوة ٣','من خلال علاقة عدد إلكترونات مستوى الطاقة الخارجي برقم المجموعة. عليه يكون العنصر X في المجموعة 16 (VI) من الجدول الدوري.']];
  return `<div class="col grow" style="gap:7px;justify-content:center">
   <div class="frm brk" style="padding:8px 18px;gap:4px"><div style="font-size:21px;font-weight:800;line-height:1.35"><b style="color:var(--gold)">مثال ٣.</b> من خلال قيم طاقات التأيّن المتتالية (IE)، للعنصر X الموضحة في الجدول أدناه. إلى أيّة مجموعة في الجدول الدوري ينتمي هذا العنصر؟</div></div>
   <table class="tbl" style="width:100%;font-size:17px"><tr><th style="width:230px">عدد الإلكترونات التي تم نزعها</th>${V.map(function(_,i){return '<th>'+(i+1)+'</th>'}).join('')}</tr><tr><td>طاقة التأيّن (kJ/mol)</td>${V.map(function(v,i){return '<td class="num" data-c="'+(i+1)+'">'+v+'</td>'}).join('')}</tr></table>
   <div style="font-size:21px;font-weight:800;color:var(--cyan)">الحل: اضغط على كل خطوة لتظهر:</div>
   ${cardsHTML(steps,'tight')}
   <div class="gbar hide" id="gb" style="font-size:20px">العنصر X في المجموعة 16 (VI).</div></div>`;},
 init:function(el){
  bindCards(el,function(){unhide(el)});
  $$('.rcard',el).forEach(function(b,i){b.addEventListener('click',function(){
   $$('td[data-c]',el).forEach(function(c){var n=+c.getAttribute('data-c'); c.classList.toggle('hl',i===0?(n===6||n===7):(n===6))});
  })});
 },
 note:'<ul><li>المثال ٣ في كتاب الطالب ص٤١ بنصّه (الحل بخطواته الثلاث). القيم العشر بنصّها.</li><li>بعد الخطوة ١ يُظلَّل العمودان 6 و7، وبعد الخطوة ٢ العمود 6 (عدد الإلكترونات في المستوى الخارجي).</li><li>العلاقة المستخدمة في الخطوة ٣: 6 إلكترونات خارجية ← المجموعة 16 (VI).</li></ul>'});

/* 18 find the group (practice from table 1-4) */
(function(){
  function row(e,n){return '<span class="num" dir="ltr" style="font-weight:800">'+IET[e].slice(0,n).join(' ، ')+'</span>'}
  function mk(e,n,g,k,extra){return {type:'num',q:'طاقات التأيّن المتتالية (kJ/mol) للعنصر X: '+row(e,n)+'<br>ما رقم المجموعة التي ينتمي إليها العنصر X في الجدول الدوري؟',unit:'',ans:g,tol:.01,why:'القفزة الكبيرة بعد نزع '+k+' من الإلكترونات، أي '+k+' إلكترونات في المستوى الخارجي: المجموعة '+g,hint:extra||'ابحث عن أكبر قفزة بين قيمتين متتاليتين'}}
  var items=[mk('Be',4,2,2),mk('B',5,13,3),mk('C',6,14,4),mk('N',7,15,5),mk('O',8,16,6),mk('F',9,17,7,'عدد الإلكترونات الخارجية 7: المجموعة 17 (VII)')];
  ticketSlide({id:'grp',ch:3,title:'نشاط: اعثر على مجموعة العنصر',tag:'نشاط',items:items,
   note:'<ul><li>تطبيق مباشر على «يمكن باستخدام قيم طاقات التأيّن المتتالية: معرفة عدد الإلكترونات في مستوى الطاقة الرئيسي الخارجي لعنصر ما، ومن ثم استنتاج المجموعة التي ينتمي إليها العنصر» (كتاب الطالب ص٤٢). القيم من الجدول ١-٤ (الصف المقابل لـ Be وB وC وN وO وF). القاعدة: القفزة بعد n إلكترونات تعني n إلكتروناً في المستوى الخارجي (المجموعة 1 و2، ثم 10+n للعناصر 3 إلى 8).</li><li>الإجابات: 2، 13، 14، 15، 16، 17.</li></ul>'});
})();

/* 19 question 13 (student book p.42), word for word */
(function(){
  var B=IET.B, ord=['الأول','الثاني','الثالث','الرابع','الخامس'];
  var tb='<table class="tbl" style="font-size:18px"><tr><th>عدد الإلكترونات التي تم نزعها</th>'+ord.map(function(o){return '<th>'+o+'</th>'}).join('')+'</tr><tr><td>طاقة التأيّن (kJ/mol)</td>'+B.map(function(v){return '<td class="num">'+v+'</td>'}).join('')+'</tr></table>';
  var tAl='<table class="tbl" style="font-size:15px"><tr><th>عدد الإلكترونات التي تم نزعها</th>'+ALIE.map(function(_,i){return '<th>'+(i+1)+'</th>'}).join('')+'</tr><tr><td>طاقة التأيّن (kJ/mol)</td>'+ALIE.map(function(v){return '<td class="num">'+v+'</td>'}).join('')+'</tr><tr><td>log<sub>10</sub> (طاقة التأيّن)</td>'+ALIE.map(function(v){return '<td class="num">'+lg(v).toFixed(2)+'</td>'}).join('')+'</tr></table>';
  var p=ALIE.map(function(v,i){return [i+1,lg(v)]});
  var gAl=chart({w:600,h:250,l:54,r:14,t:10,b:50,fs:14,x0:0,x1:14,y0:0,y1:6,xt:numTicks(0,14,1),yt:numTicks(0,6,1),xl:'عدد الإلكترونات التي تم نزعها',yl:'log₁₀ (طاقة التأيّن)',
    series:[{p:p,r:2,c:'rgba(var(--t2),.8)',sw:1.6},{p:p.slice(0,3),line:false,c:'#1f6fd6',r:6},{p:p.slice(3,11),line:false,c:'#e4a11b',r:6},{p:p.slice(11),line:false,c:'#d6453a',r:6}]});
  qaSlide({id:'q13',ch:3,title:'السؤال ١٣: طاقات التأيّن المتتالية',tag:'أجب',
   items:[
    {q:'<b>١٣ أ.</b> يوضّح الجدول أدناه قيم طاقات التأيّن المتتالية للبورون (B).<br>١. لماذا يوجد فرق كبير بين قيمتَي طاقتَي التأيّن الثالثة والرابعة؟<br>٢. اشرح كيف تؤكد هذه القيم بأن التوزيع الإلكتروني للبورون هو: (3، 2).',fig:tb,wide:true,
     ans:'١. يشير التغير الكبير بين طاقات التأيّن الثالثة والرابعة إلى أن الإلكترونات الثلاثة الأولى يكون نزعها أسهل نسبيًّا لأنها بعيدة عن النواة، وتقوم الإلكترونات الداخلية بحجبها عن الشحنة النووية الكاملة. ويكون نزع الإلكترون الرابع أصعب بكثير لأنه أقرب إلى النواة حيث يقلّ الحَجبُ أو ينعدم.<br>٢. القيم الواردة في الجدول تدل على أن طاقات التأيّن الأولى والثانية والثالثة متقاربة بطاقات التأيّن الرابعة والخامسة، وهذا يدل على أن الإلكترونات الثلاثة الأولى هي في مستوى الطاقة الخارجي الثاني نفسه، بينما الإلكترونان الرابع والخامس يوجدان في مستوى الطاقة الأول.',
     marks:['الإلكترونات الثلاثة الأولى أسهل نزعاً: بعيدة عن النواة وتحجبها الإلكترونات الداخلية','الإلكترون الرابع أصعب بكثير: أقرب إلى النواة والحجب أقل أو ينعدم','القيم الثلاث الأولى متقاربة: الإلكترونات الثلاثة في مستوى الطاقة نفسه (الخارجي)','الإلكترونان الرابع والخامس في مستوى الطاقة الأول: التوزيع (3، 2)']},
    {q:'<b>ب.</b> استخدم بيانات الجدول المقابل والتي تمثل عنصر الألومنيوم (13 = Z) (Al)، لإنشاء تمثيل بياني لقيم اللوغاريتم العشري لطاقات التأيّن المتتالية (log<sub>10</sub>)، المحور الصادي) مقابل عدد الإلكترونات التي تم نزعها (المحور السيني).',fig:tAl,wide:true,
     ans:'<div style="display:flex;gap:16px;align-items:center"><div style="flex:none">'+gAl+'</div><div style="font-size:19px;line-height:1.6">التمثيل البياني التوضيحي: يتدرّج وفقاً للتوزيع الإلكتروني لذرة الألومنيوم: <span class="sw" style="background:#1f6fd6"></span>3 إلكترونات في المستوى الخارجي، <span class="sw" style="background:#e4a11b"></span>8 إلكترونات في المستوى الثاني، <span class="sw" style="background:#d6453a"></span>إلكترونان في المستوى الأول.</div></div>',
     marks:['المحور السيني: عدد الإلكترونات المنزوعة، والمحور الصادي: log₁₀ لطاقة التأيّن','النقاط الثلاث عشرة مرسومة بدقة وموصولة','قفزة بعد الإلكترون الثالث (3 ثم 8 إلكترونات)','قفزة بعد الإلكترون الحادي عشر (آخر إلكترونين)']}],
   note:'<ul><li>السؤال ١٣ في كتاب الطالب ص٤٢ بنصّه. الإجابات من دليل المعلم ص٧٤: (أ ١) و(أ ٢) و(ب) التمثيل البياني. القيم والجدول بنصّها (قيم log₁₀ من الكتاب).</li><li>الرسم في نموذج الإجابة مرسوم هنا بالقيم نفسها، وملوّن لتظهر المستويات: ٣ + ٨ + ٢.</li><li>دليل المعلم ص٦٩: يمكن للطلاب رسم الرسم بـ Excel (التمرين الإثرائي في آخر الدرس).</li></ul>'});
})();

/* 20 question 14 (student book p.42), word for word */
(function(){
  var c=IET.C;
  var be=IET.Be.map(function(v,i){return [i+1,lg(v)]});
  var gBe=chart({w:520,h:240,l:54,r:14,t:10,b:50,fs:14,x0:0,x1:5,y0:2,y1:5,xt:numTicks(0,5,1),yt:numTicks(2,5,1),xl:'عدد الإلكترونات التي تم نزعها',yl:'log₁₀ (طاقة التأيّن)',series:[{p:be,r:6}]});
  qaSlide({id:'q14',ch:3,title:'السؤال ١٤: طاقات التأيّن الست الأولى',tag:'أجب',
   items:[
    {q:'<b>١٤ أ.</b> فيما يلي قيم طاقات التأيُّن الستّ الأولى لعنصر ما: 1090، و 2350، و 4610، و 6220، و 37800، و 47300، kJ/mol.<br>إلى أية مجموعة في الجدول الدوري ينتمي هذا العنصر؟ اشرح إجابتك.',
     ans:'المجموعة 14 (IV). لا يوجد فرق كبير في طاقات التأيّن عند نزع الإلكترونات الأربعة الأولى، بينما تحدث قفزة كبيرة عند نزع الإلكترون الخامس؛ وهذا يدل على أن الإلكترونات الأربعة الأولى توجد في مستوى الطاقة نفسه (مستوى الطاقة الرئيسي الأخير/الخارجي) في حين أن الإلكترونين الخامس والسادس يوجدان في مستوى الطاقة التالي نفسه (الأقرب إلى النواة).',
     marks:['المجموعة 14 (IV)','لا فرق كبيراً بين الإلكترونات الأربعة الأولى، وقفزة كبيرة عند الخامس','الإلكترونات الأربعة الأولى في مستوى الطاقة الخارجي نفسه','الإلكترونان الخامس والسادس في المستوى التالي الأقرب إلى النواة']},
    {q:'<b>ب.</b> ارسم تمثيلاً بيانيًا يُظهر قيم log<sub>10</sub> لطاقات التأين الأربع الأولى المتتالية، لعنصر من المجموعة (II).',
     ans:'<div style="display:flex;gap:16px;align-items:center"><div style="flex:none">'+gBe+'</div><div style="font-size:19px;line-height:1.6">مثال: البريليوم Be (المجموعة 2): نقطتان منخفضتان متقاربتان، ثم قفزة كبيرة عند النقطة الثالثة، والنقطتان الثالثة والرابعة متقاربتان.</div></div>',
     marks:['المحور السيني: عدد الإلكترونات المنزوعة (1 إلى 4)، والمحور الصادي: log₁₀','النقطتان الأولى والثانية منخفضتان ومتقاربتان','قفزة كبيرة عند النقطة الثالثة','النقطتان الثالثة والرابعة مرتفعتان ومتقاربتان']}],
   note:'<ul><li>السؤال ١٤ في كتاب الطالب ص٤٢ بنصّه (القيم كما طُبعت: 4610 في الكتاب، وهي 4620 في الجدول ١-٤؛ والاستنتاج لا يتغير). الإجابات من دليل المعلم ص٧٤. الجواب (أ): المجموعة 14.</li><li>في (ب) الرسم المرسوم هو لبريليوم (القيم من الجدول ١-٤): 900، 1760، 14850، 21000؛ يقبل أي رسم يبين القفزة بعد الإلكترون الثاني.</li></ul>'});
})();

/* 21 activity 1-6 (activity book pp.29-30), word for word */
(function(){
  var p=IET.Na.map(function(v,i){return [i+1,lg(v)]});
  var g=chart({w:520,h:270,l:54,r:14,t:10,b:52,fs:14,x0:0,x1:11,y0:2,y1:5.5,xt:numTicks(0,11,1),yt:numTicks(2,5,1),xl:'عدد الإلكترونات المنزوعة',yl:'(طاقة التأيّن) log₁₀',series:[{p:p,r:4.5}]});
  qaSlide({id:'act16',ch:3,title:'نشاط ١-٦: طاقة التأيّن المتتالية',tag:'نشاط',
   items:[
    {q:'يوضّح الرسم البياني أدناه طاقات التأيّن المتتالية للصوديوم (Na) مقابل عدد الإلكترونات المنزوعة.<br>١. كيف يوضّح هذا الرسم البياني أن ذرّة الصوديوم تمتلك:<br><b>أ.</b> إلكترونًا واحدًا يمكن نزعه بسهولة.<br><b>ب.</b> إلكترونَين اثنين في مستوى طاقة الكمّ الرئيسي الأول.<br><b>ج.</b> ثمانية إلكترونات في مستوى طاقة الكمّ الرئيسي الثاني.',fig:g,
     ans:'أ. حدثت قفزة مفاجئة في طاقة التأيّن عند نزع الإلكترون الثاني (لأنه يوجد في مستوى طاقة أقرب إلى النواة).<br>ب. يلزم الإلكترونان 10 و 11 طاقة أكثر بكثير من الإلكترونات الأخرى لنزعهما (لأنهما الأقرب إلى النواة).<br>ج. يظهر تغيّر تدريجي مع نزع الإلكترون من الثاني إلى التاسع / لا توجد قفزات مفاجئة في طاقة التأيّن عند نزع هذه الإلكترونات المتتالية.',
     marks:['أ: قفزة مفاجئة بعد الإلكترون الأول (الثاني في مستوى أقرب إلى النواة)','ب: الإلكترونان 10 و11 يحتاجان طاقة أكثر بكثير (الأقرب إلى النواة)','ج: تغيّر تدريجي من الإلكترون الثاني إلى التاسع بلا قفزات']},
    {q:'٢. تمثّل المعادلة أدناه طاقة التأيّن الأولى للصوديوم (Na).<br><div dir="ltr" style="text-align:center;margin:4px 0">'+ieEq('Na',1)+'</div>اكتب المعادلة لكلا المعطيَين الآتيَين:<br><b>أ.</b> طاقة التأيّن الرابعة للكالسيوم (Ca).<br><b>ب.</b> طاقة التأيّن الثانية للفوسفور (P).',
     ans:'<div dir="ltr" style="text-align:left;line-height:1.8">أ. '+ieEq('Ca',4)+'<br>ب. '+ieEq('P',2)+'</div>',
     marks:['Ca³⁺(g) → Ca⁴⁺(g) + e⁻','P⁺(g) → P²⁺(g) + e⁻']}],
   note:'<ul><li>نشاط ١-٦ في كتاب النشاط ص٢٩–٣٠ بنصّه (الشكل ١-٤: اللوغاريتم العشري لطاقات التأيّن المتتالية للصوديوم). الإجابات من دليل المعلم ص٧٩: (١) أ، ب، ج؛ (٢) Ca³⁺(g) → Ca⁴⁺(g) + e⁻ وP⁺(g) → P²⁺(g) + e⁻.</li><li>المربعان «مهم» في الكتاب: مقياس log₁₀ يساعد على جعل القيم مناسبة للرسم فقط وليس له وحدة قياس؛ والمعادلات: الشحنة الموجودة على الأيون تمثّل رقم طاقة التأيّن، والأيونات المتكوّنة موجبة وفي الحالة الغازية.</li></ul>'});
})();
