/* ---------- chapter 6: enrichment (outside the exam), then start ---------- */
/* 43 enrichment: draw and compare (teacher's guide p.69, enrichment and challenge) */
slide({id:'enr1',ch:6,title:'إثراء: قارن عنصراً بالصوديوم',tag:'إثراء',
 html:function(){
  var els=['Li','Be','B','C','N','O','F','Ne'];
  return `<div style="display:flex;gap:18px;flex:1;align-items:stretch">
   <div class="col grow" style="gap:8px;justify-content:center"><div class="panel" style="padding:8px 10px;align-items:center" id="gr"></div>
    <div class="sm" style="font-size:19px;color:var(--muted);text-align:center"><span class="sw" style="background:var(--gold)"></span>العنصر الذي اخترته &nbsp; <span class="sw" style="background:#2a9d8f"></span>الصوديوم (للمقارنة)</div></div>
   <div class="col" style="width:380px;flex:none;gap:12px;justify-content:center">
    <div style="font-size:21px;font-weight:800;color:var(--cyan)">اختر عنصراً من الجدول ١-٤:</div>
    <div class="chipr" id="els" dir="ltr">${els.map(function(e,i){return '<button type="button" data-e="'+e+'"'+(i===0?' class="on"':'')+'>'+e+'</button>'}).join('')}</div>
    <div class="frm brk" style="padding:12px 16px;gap:6px;min-height:150px;justify-content:center" id="inf"></div></div></div>`;},
 init:function(el){
  var GRP={1:'1',2:'2',3:'13',4:'14',5:'15',6:'16',7:'17',8:'18'};
  function paint(e){
   var v=IET[e], j=0, i; for(i=1;i<v.length;i++) if(v[i]/v[i-1]>=4){j=i; break}
   $('#gr',el).innerHTML=chart({w:600,h:310,l:62,r:18,t:12,b:56,x0:0,x1:12,y0:2,y1:6,xt:numTicks(0,12,1),yt:numTicks(2,6,1),xl:'عدد الإلكترونات التي تم نزعها',yl:'log₁₀ (طاقة التأيّن)',
    series:[{p:IET.Na.map(function(x,k){return [k+1,lg(x)]}),r:4,c:'#2a9d8f',dash:true},{p:v.map(function(x,k){return [k+1,lg(x)]}),r:6,c:'var(--gold)'}]});
   $('#inf',el).innerHTML='<div style="font-size:23px;font-weight:800">'+ANAME[e]+' ('+e+')</div>'+(j?'<div style="font-size:20px;font-weight:700;line-height:1.5">القفزة الكبيرة بعد الإلكترون '+ar(j)+': '+ar(j)+' إلكترونات في المستوى الخارجي، والعنصر في المجموعة '+ar(GRP[j])+'.</div>':'<div style="font-size:20px;font-weight:700;line-height:1.5">لا توجد قفزة كبيرة بين الإلكترونات المتاحة.</div>')+'<div class="sm" style="font-size:18px;color:var(--muted)">اشرح: لماذا تقع القفزة هنا بالتحديد؟</div>';
  }
  $$('#els button',el).forEach(function(b){b.addEventListener('click',function(){ $$('#els button',el).forEach(function(x){x.classList.remove('on')}); b.classList.add('on'); paint(b.getAttribute('data-e')) })});
  paint('Li');
 },
 note:'<ul><li>من «التوسع والتحدي» في دليل المعلم ص٦٩: «في حال كان Microsoft Excel متاحًا، أعطِ الطلبة قائمة تتضمن طاقات التأيّن لعناصر إضافية، كلفهم إنجاز تمثيلات بيانية خاصة بهم باستخدام راسم Excel ... وإذا لم يتوافر ذلك، يمكنهم إتمام ما تقترح عليهم رسمه من أمثلة، ثم مقارنتها بالرسوم الخاصة بهم». هذه الشريحة بديلة جاهزة لذلك.</li><li>القيم من الجدول ١-٤. هذا إثراء خارج الامتحان.</li></ul>'});

/* 44 enrichment: lithium and sodium (teacher's guide p.69) */
qaSlide({id:'enr2',ch:6,title:'إثراء: الليثيوم والصوديوم',tag:'إثراء',
 items:[
  {q:'اشرح دور معرفة قيم طاقة التأيّن لليثيوم والصوديوم في تفسير النشاط الكيميائي النسبي لكل منهما.',
   fig:'<table class="tbl" style="font-size:21px"><tr><th>العنصر</th><th>IE<sub>1</sub> (kJ/mol)</th></tr><tr><td>الليثيوم (Li)</td><td class="num">519</td></tr><tr><td>الصوديوم (Na)</td><td class="num">494</td></tr></table>',
   ans:'طاقة التأيّن الأولى للصوديوم (494) أقل منها لليثيوم (519)، فنزع إلكترونه الخارجي أسهل (بُعد أكبر وحجب أكبر)، لذا يفقد الصوديوم إلكتروناً بسهولة أكبر ويكون أنشط كيميائياً من الليثيوم في تكوين الأيون +1.',
   marks:['IE₁ للصوديوم (494) أقل من IE₁ لليثيوم (519)','نزع الإلكترون الخارجي من الصوديوم أسهل (بُعد أكبر وحجب أكبر)','فالصوديوم أنشط كيميائياً في فقد الإلكترون وتكوين الأيون +1']}],
 note:'<ul><li>من «التوسع والتحدي» في دليل المعلم ص٦٩: «وجّه الطلبة أن يشرحوا دور معرفة قيم طاقة التأين لليثيوم والصوديوم في تفسير النشاط الكيميائي النسبي لكل منهما». القيمتان من الجدول ١-٥. نموذج الإجابة هنا كتبتُه من قيم الجدول وقاعدة التدرج في المجموعة (ص٤٤).</li><li>هذا إثراء خارج الامتحان.</li></ul>'});

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
