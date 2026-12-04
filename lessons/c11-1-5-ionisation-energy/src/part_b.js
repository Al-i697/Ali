/* ---------- part B: chapter 2 (the factors that affect ionisation energy) and the start of chapter 3 (successive ionisation energies) ---------- */

/* 9 the four factors (student book p.38-39) */
slide({id:'fac4',ch:2,title:'العوامل المؤثرة على طاقة التأيّن',tag:'تعلّم',
 html:function(){
  var items=[['حجم الشحنة النووية','كلما ازداد العدد الذري ازدادت الشحنة النووية الموجبة، فتزداد قوة الجذب بين النواة والإلكترونات. لذا يلزم طاقة أكبر لنزع إلكترون. وبشكل عام، تزداد طاقة التأيّن مع ازدياد عدد البروتونات.'],
   ['بُعد الإلكترونات الخارجية عن النواة','تضعف قوة جذب النواة للإلكترونات عندما تزداد المسافة بينهما. وبشكل عام، تقل طاقة التأيّن كلما كانت الإلكترونات أبعد عن النواة.'],
   ['تأثير الحجب من الإلكترونات الداخلية','الإلكترونات الداخلية تمنع الإلكترونات الخارجية من التأثر بالشحنة النووية الكلية (تحجبها). كلما زاد الحجب كانت قوة الجذب بين النواة والإلكترونات الخارجية أضعف، فتقل طاقة التأيّن.'],
   ['تنافر زوج الإلكترونات المغزلي','تتنافر الإلكترونات الموجودة في الفلك الذري نفسه بشكل أكبر من الإلكترونات المنفردة في أفلاك منفصلة. فكلما وجد هذا التنافر يسهل نزع الإلكترون، وبالتالي تقل طاقة التأيّن.']];
  return `<div class="col grow" style="gap:12px;justify-content:center">
   <div style="font-size:22px;font-weight:800;color:var(--cyan)">طاقة التأيّن تعتمد على أربعة عوامل. اضغط على كل بطاقة لتظهر:</div>
   ${cardsHTML(items,'two')}
   <div class="gbar hide" id="gb" style="font-size:22px">اثنان يرفعان طاقة التأيّن (الشحنة النووية، وقرب الإلكترون)، واثنان يخفضانها (الحجب، وتنافر الزوج).</div></div>`;},
 init:function(el){ bindCards(el,function(){unhide(el)}) },
 note:'<ul><li>العوامل الأربعة من كتاب الطالب ص٣٨–٣٩ («العوامل المؤثرة على طاقة التأيّن») وصياغة الملخص ص٤٦. الدليل ص٦٨ يقترح أن يتناقش الطلاب في مجموعات: ما العوامل التي تؤدي إلى ازدياد قيمة طاقة التأيّن أو نقصانها، وأن يشرحوا السبب.</li><li>الجملة الأخيرة هي تلخيص لأثر كل عامل، لا نصّ الكتاب.</li></ul>'});

/* 10 a qualitative simulation of the pull on the outer electron */
slide({id:'sim',ch:2,title:'جرّب: ما الذي يقوّي جذب النواة؟',tag:'جرّب',
 html:function(){
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col grow" style="gap:8px;justify-content:center"><div class="panel" style="padding:10px;align-items:center"><div id="sv"></div></div>
    <div class="sm" style="font-size:19px;text-align:center;color:var(--muted)">محاكاة نوعية لتوضيح الفكرة، وليست قيماً حقيقية</div></div>
   <div class="col" style="width:470px;flex:none;gap:12px;justify-content:center">
    ${stepHTML('z','الشحنة النووية (عدد البروتونات)',3)}
    ${stepHTML('s','عدد الإلكترونات الداخلية الحاجبة',2)}
    ${stepHTML('l','بعد الإلكترون الخارجي (رقم مستوى الطاقة)',2)}
    <div class="panel" style="padding:12px 18px;gap:8px"><div style="font-size:21px;font-weight:800">قوة جذب النواة للإلكترون الخارجي</div><div class="gauge"><i id="g" style="width:30%"></i></div><div id="msg" style="font-size:22px;font-weight:800;line-height:1.4"></div></div></div></div>`;},
 init:function(el){
  var Z=3,S=2,L=2;
  function paint(){
   var cx=60,cy=130,ex=150+(L-1)*58, pull=Math.max(.3,Z-S)/(L*L), pct=Math.min(100,Math.round(pull/12*100)), sw=1.5+pull*1.4, s='', i;
   for(i=0;i<S;i++){var a=(-90+i*360/Math.max(S,1))*Math.PI/180; s+='<circle cx="'+(cx+46*Math.cos(a)).toFixed(1)+'" cy="'+(cy+46*Math.sin(a)).toFixed(1)+'" r="6.5" fill="#1f6fd6" stroke="#fff" stroke-width="1.5"/>'}
   s='<circle cx="'+cx+'" cy="'+cy+'" r="46" fill="none" stroke="rgba(var(--t2),.45)" stroke-width="2" stroke-dasharray="4 5"/><circle cx="'+cx+'" cy="'+cy+'" r="24" fill="#d6453a" stroke="rgba(255,255,255,.7)" stroke-width="2"/><text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" font-family="Cairo,sans-serif">+'+Z+'</text>'+s+
    '<line x1="'+(ex-12)+'" y1="'+cy+'" x2="'+(cx+30)+'" y2="'+cy+'" stroke="var(--gold)" stroke-width="'+sw.toFixed(1)+'" stroke-linecap="round" marker-end="url(#ar)"/><circle cx="'+ex+'" cy="'+cy+'" r="9" fill="#e4a11b" stroke="#fff" stroke-width="2"/>';
   $('#sv',el).innerHTML='<svg viewBox="0 0 400 260" width="560" aria-hidden="true" style="direction:ltr;overflow:visible"><defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--gold)"/></marker></defs>'+s+'</svg>';
   $('#g',el).style.width=Math.max(4,pct)+'%';
   $('#msg',el).textContent=pull>3?'الجذب كبير، فيلزم طاقة كبيرة لنزع الإلكترون (طاقة التأيّن كبيرة)':(pull>1?'الجذب متوسط':'الجذب ضعيف، فيسهل نزع الإلكترون (طاقة التأيّن صغيرة)');
  }
  bindStep(el,'z',1,12,function(v){Z=v; paint()}); bindStep(el,'s',0,10,function(v){S=v; paint()}); bindStep(el,'l',1,4,function(v){L=v; paint()});
  paint();
 },
 note:'<ul><li>الفكرة من كتاب الطالب ص٣٨–٣٩: تزداد قوة الجذب مع ازدياد الشحنة النووية، وتضعف مع ازدياد بُعد الإلكترون وازدياد حجب الإلكترونات الداخلية. المحاكاة نوعية: لا تعطي قيماً حقيقية لطاقة التأيّن.</li><li>اطلب من الطلاب أن يتوقعوا قبل الضغط: ماذا يحدث للجذب إذا زادت الشحنة النووية وبقي الباقي؟ وإذا زاد عدد الإلكترونات الحاجبة؟ وإذا ابتعد الإلكترون؟</li></ul>'});

/* 11 shielding: helium and lithium (figure 1-18 and the text of p.43) */
slide({id:'shield',ch:2,title:'الحجب: الهيليوم والليثيوم',tag:'تعلّم',
 html:function(){
  return `<div class="col grow" style="gap:10px;justify-content:center">
   <div style="font-size:22px;font-weight:800;color:var(--cyan)">يوجد انخفاض سريع في IE<sub>1</sub> بين العنصر الأخير في دورة ما والعنصر الأول في الدورة التي تليها. اضغط على كل بطاقة:</div>
   <div style="display:flex;gap:20px;align-items:stretch">
    <div class="col grow" style="gap:8px"><div class="panel" style="align-items:center;padding:8px;gap:2px">${atomSVG(2,{w:210})}<div style="font-size:24px;font-weight:800">هيليوم He <span class="num" style="color:var(--gold)">IE<sub>1</sub> = 2370</span></div></div>
     ${cardsHTML([['هذا الإلكترون قريب من النواة','ولا يوجد تأثير حجب عليه من قبل إلكترونات داخلية، لذا يمتلك طاقة تأيّن أولى مرتفعة نسبيًّا.']])}</div>
    <div class="col grow" style="gap:8px"><div class="panel" style="align-items:center;padding:8px;gap:2px">${atomSVG(3,{w:210})}<div style="font-size:24px;font-weight:800">ليثيوم Li <span class="num" style="color:var(--gold)">IE<sub>1</sub> = 519</span></div></div>
     ${cardsHTML([['ازدادت المسافة بين الإلكترون الخارجي والنواة','وهو محجوب عنها بواسطة إلكترونات المستوى الداخلي، لذا يمتلك طاقة تأيّن أولى أقل نسبيًّا.']])}</div></div>
   <div class="gbar hide" id="gb" style="font-size:22px">الإلكترون الثالث في الليثيوم في مستوى الطاقة الثاني: أبعد وأكثر حجباً، فيسهل نزعه من الفلك 2s.</div></div>`;},
 init:function(el){ bindCards(el,function(){unhide(el)}) },
 note:'<ul><li>الشكل ١-١٨ وفقرة «انخفاض سريع في قيمة طاقة التأيّن الأولى» في كتاب الطالب ص٤٣ (النقطة ٢). القيمتان 2370 و519 kJ/mol من الجدول ١-٤.</li><li>كرّر الفكرة نفسها عند الانتقال من النيون إلى الصوديوم في نشاط ١-٥ (السؤال ٣ أ).</li></ul>'});

/* 12 which factor? (practice) */
(function(){
  var F=['الشحنة النووية','بُعد الإلكترون عن النواة','الحجب بالإلكترونات الداخلية','تنافر زوج الإلكترونات المغزلي'];
  function mk(q,right,whys){return {q:q,opts:F.map(function(f,i){return i===right?{t:f,ok:true,why:whys[i]}:{t:f,why:whys[i]}})}}
  var items=[
   mk('ازدياد طاقة التأيّن الأولى عبر الدورة من اليسار إلى اليمين يعود أساساً إلى ازدياد:',0,['ازدياد عدد البروتونات يزيد جذب النواة للإلكترونات','في الدورة نفسها تبقى مستويات الطاقة نفسها فلا يتغير البعد كثيراً','الحجب شبه ثابت عبر الدورة لأن عدد الإلكترونات الداخلية لا يتغير','هذا العامل يفسّر استثناءات صغيرة فقط']),
   mk('طاقة التأيّن الأولى للأكسجين أقل من النيتروجين، رغم أن شحنة نواته أكبر، بسبب:',3,['شحنة نواة الأكسجين أكبر، وهذا يرفع طاقة التأيّن لا يخفضها','الإلكترونان في المستوى الرئيسي نفسه فلا يختلف البعد كثيراً','الحجب بالإلكترونات الداخلية هو نفسه تقريباً للعنصرين','الإلكترون الإضافي في الفلك 2p يقترن بإلكترون منفرد فيتنافران، فيسهل نزع أحدهما']),
   mk('الإلكترون الذي في مستوى الطاقة الرئيسي الثالث أسهل نزعاً من الذي في المستوى الثاني لأنه:',1,['الشحنة النووية واحدة للإلكترونين في الذرة نفسها','هو الأبعد عن النواة، فتضعف قوة جذب النواة له','الحجب يفسّر جزءاً من الفرق، لكن السبب المباشر هو المسافة','لا علاقة لتنافر الزوج بمستوى الطاقة الرئيسي']),
   mk('الإلكترونات في المستويات الداخلية تمنع الإلكترونات الخارجية من التأثر بالشحنة النووية الكلية، وهذا هو:',2,['الشحنة النووية هي عدد البروتونات في النواة','البعد هو المسافة بين الإلكترون والنواة','هذا هو معنى الحجب: الإلكترونات الداخلية تحجب النواة عن الإلكترونات الخارجية','تنافر الزوج يحدث داخل الفلك الواحد بين إلكترونين']),
  ];
  ticketSlide({id:'facq',ch:2,cls:'tightq',title:'تدريب: ما العامل المسؤول؟',tag:'تدريب',items:items,
   note:'<ul><li>تدريب على ربط كل ظاهرة بالعامل المناسب من العوامل الأربعة (كتاب الطالب ص٣٨–٣٩). الإجابات: الشحنة النووية، تنافر زوج الإلكترونات المغزلي، بُعد الإلكترون عن النواة، الحجب بالإلكترونات الداخلية.</li></ul>'});
})();

/* 13 successive ionisation energies: the idea (student book p.38-39) */
slide({id:'succ',ch:3,title:'طاقات التأيّن المتتالية',tag:'تعلّم',
 html:function(){
  var items=[['لماذا تزداد القيم؟','محصلة الشحنة الموجبة على الأيون تصبح أكبر مع نزع كل إلكترون. فتكون هناك قوى جذب أكبر بين البروتونات في النواة والإلكترونات المتبقية، فنحتاج إلى مزيد من الطاقة للتغلب عليها.'],
   ['ماذا يعني الفرق الكبير بين قيمتين؟','تشير التغيّرات الكبيرة في طاقات التأيّن إلى أنه تم نزع الإلكترون من مستوى طاقة رئيسي أقرب إلى النواة.'],
   ['مثال: النيتروجين (N)','بالنسبة إلى طاقة التأيّن الخامسة، الإلكترون الذي تم نزعه كان في مستوى الطاقة الرئيسي الثاني. أما بالنسبة إلى طاقة التأيّن السادسة، فقد تم نزع الإلكترون من مستوى الطاقة الرئيسي الأول.']];
  return `<div style="display:flex;gap:20px;flex:1;align-items:stretch">
   <div class="col" style="width:520px;flex:none;gap:12px;justify-content:center">
    ${dfcHTML({t:'طاقات التأيّن المتتالية',en:'Successive ionisation energies',h:'الطاقات اللازمة لنزع الإلكترون الواحد تلو الآخر من كل ذرة في مول واحد من ذرات عنصر ما في حالته الغازية.'})}
    ${lawHTML({sm:true,t:'تسلسل طاقات التأيّن',eq:'IE<sub>1</sub> &lt; IE<sub>2</sub> &lt; IE<sub>3</sub> &lt; …',h:'تزداد قيم طاقات التأيّن المتتالية لكل عنصر.'})}</div>
   <div class="col grow" style="gap:12px;justify-content:center">
    <div style="font-size:21px;font-weight:800;color:var(--cyan)">اضغط على كل بطاقة لتظهر:</div>
    ${cardsHTML(items,'tight')}
    <div class="gbar hide" id="gb" style="font-size:22px">الإلكترونات تُنزع واحداً تلو الآخر، فيُتابع الاستمرار في النزع إلى أن تبقى النواة فقط.</div></div></div>`;},
 init:function(el){ bindCards(el,function(){unhide(el)}) },
 note:'<ul><li>التعريف والتفسير من كتاب الطالب ص٣٨–٣٩ بنصّهما تقريباً. «ويمكننا الاستمرار في نزع الإلكترونات من الذرة إلى أن تبقى النواة فقط» (ص٣٨).</li><li>المفهوم الخاطئ المتوقع (دليل المعلم ص٦٦): أن طاقة التأيّن الرابعة تعني نزع أربعة إلكترونات دفعة واحدة، وهذا غير صحيح: في كل معادلة يُنزع إلكترون واحد.</li></ul>'});

/* 14 table 1-4: successive ionisation energies of the first 11 elements */
slide({id:'tbl14',ch:3,title:'الجدول ١-٤: طاقات التأيّن المتتالية',tag:'اكتشف',
 html:function(){
  var rows=SYM.slice(0,11).map(function(e){
    var v=IET[e];
    return '<tr class="pick" data-e="'+e+'"><td style="font-weight:800" dir="ltr">'+e+'</td>'+[0,1,2,3,4,5,6,7,8,9,10].map(function(i){return '<td class="num" data-i="'+i+'">'+(v[i]!=null?v[i]:'')+'</td>'}).join('')+'</tr>';}).join('');
  return `<div class="col grow" style="gap:8px;justify-content:center">
   <div style="display:flex;align-items:center;gap:16px"><span style="font-size:21px;font-weight:800;color:var(--cyan)">قيم طاقات التأيّن المتتالية لكل عنصر (kJ/mol). اضغط على صف عنصر:</span><button type="button" class="btn sm" id="jb">أظهر القفزات الكبيرة</button></div>
   <table class="tbl tbl14" style="width:100%;font-size:16px"><tr><th>رمز العنصر</th>${[1,2,3,4,5,6,7,8,9,10,11].map(function(i){return '<th>IE<sub>'+i+'</sub></th>'}).join('')}</tr>${rows}</table>
   <div class="gbar" id="info" style="font-size:21px;min-height:62px">اختر عنصراً لترى أين تقع القفزة الكبيرة في قيم طاقات التأيّن وماذا تعني.</div></div>`;},
 init:function(el){
  var GRP={1:'1',2:'2',3:'13',4:'14',5:'15',6:'16',7:'17',8:'18'};
  function jumps(e){var v=IET[e],out=[],i; for(i=1;i<v.length;i++) if(v[i]/v[i-1]>=4) out.push(i); return out}   /* the jump is between IE(i) and IE(i+1): after i electrons */
  var on=false;
  function mark(){ $$('td[data-i]',el).forEach(function(c){c.classList.remove('hl')}); if(on) $$('tr.pick',el).forEach(function(r){ jumps(r.getAttribute('data-e')).forEach(function(i){ var c=$('td[data-i="'+i+'"]',r); if(c) c.classList.add('hl') }) }) }
  $('#jb',el).addEventListener('click',function(){on=!on; this.textContent=on?'أخفِ القفزات':'أظهر القفزات الكبيرة'; mark()});
  $$('tr.pick',el).forEach(function(r){r.addEventListener('click',function(){
   $$('tr.pick td',el).forEach(function(c){c.classList.remove('sel')}); $$('td',r).forEach(function(c){c.classList.add('sel')});
   var e=r.getAttribute('data-e'), j=jumps(e), v=IET[e], t=ANAME[e]+' ('+e+'): ';
   if(!j.length) t+=(v.length===1?'إلكترون واحد فقط، فلا توجد قفزة.':'إلكترونان فقط في المستوى الأول، فلا توجد قفزة بين قيمتيه.');
   else{
    var a=j[0]; t+='أول قفزة كبيرة بعد نزع '+a+' من الإلكترونات (IE<sub>'+a+'</sub> = '+v[a-1]+' ← IE<sub>'+(a+1)+'</sub> = '+v[a]+')، أي '+a+' في المستوى الخارجي'+(GRP[a]?' والعنصر في المجموعة '+GRP[a]:'')+'.';
    if(j.length>1) t+=' وقفزة ثانية بعد '+j[1]+' إلكترونات: نزع الإلكترونين الأخيرين من المستوى الأول.';
   }
   $('#info',el).innerHTML=t;
  })});
 },
 note:'<ul><li>الجدول ١-٤ في كتاب الطالب ص٣٩: قيم طاقات التأيّن المتتالية بوحدة kJ/mol للعناصر الأحد عشر الأولى (القيم بنصّها).</li><li>قاعدة الاستنتاج المستخدمة في النص: القفزة الكبيرة بين IE<sub>n</sub> وIE<sub>n+1</sub> تعني أن عدد الإلكترونات في المستوى الخارجي هو n. وبدلاً من الجدول يمكنك استخدام «أظهر القفزات» ليرى الطلاب النمط بأنفسهم. في البورون مثلاً: 3660 ← 25000 بعد ثلاثة إلكترونات (المجموعة 13).</li><li>الدليل ص٦٨ يقترح استخدام هذا الجدول لتحليل البيانات والتوصل إلى الاستنتاج العلمي لها.</li></ul>'});
