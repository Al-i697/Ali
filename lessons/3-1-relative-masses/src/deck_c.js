/* ---------- deck C: exercise 3-1 (a), the concept map (deck slides 14 and 15) ---------- */
slide({id:'ex31a',ch:4,title:'تمرين ٣-١ (أ): العلاقات النسبية للذرات',tag:'أكمل الفراغات',
 html:function(){
  /* the four boxes printed in the activity book (p36): the blanks are numbers or words, filled here with a box or a list */
  function sel(id,opts){return '<select class="bsel" data-n="'+id+'" aria-label="املأ الفراغ"><option value="">........</option>'+opts.map(function(o){return '<option value="'+o+'">'+o+'</option>'}).join('')+'</select>'}
  var EL=['الهيدروجين','الهيليوم','الليثيوم','الكربون','النيتروجين'], WD=['النسبية','المطلقة','الفعلية'];
  var boxes=[['C','يُستخدَم نظير الكربون '+ninHTML('b1','','sm')+' كمقياس للكتلة الذرّية '+sel('b2',WD)+'.'],
             ['C,He','تُساوي كتلة ذرّة واحدة من الكربون '+ninHTML('b3','','sm')+' أضعاف كتلة ذرّة واحدة من '+sel('b4',EL)+'.'],
             ['He,H','تُساوي كتلة ذرّة واحدة من '+sel('b5',EL)+' '+ninHTML('b6','','sm')+' أضعاف كتلة ذرّة واحدة من الهيدروجين.'],
             ['N,Li','تُساوي كتلة ذرّة واحدة من '+sel('b7',EL)+' ضِعفَي كتلة ذرّة واحدة من '+sel('b8',EL)+'.']];
  return '<div class="col grow" style="gap:10px;justify-content:flex-start"><div class="panel" style="padding:8px 18px"><p class="lead" style="margin:0;font-size:22px"><b style="color:var(--cyan)">أ.</b> املأ الفراغات في المُخطّط الآتي:</p></div><div class="frm brk" style="padding:12px 14px"><svg id="nl" viewBox="0 0 1160 112" style="width:100%;height:auto" aria-label="خط أعداد من ١ إلى ١٤"></svg></div>'+
   '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">'+
   boxes.map(function(b,i){return '<div class="frm brk sent" data-e="'+b[0]+'" style="padding:12px 16px;gap:8px;background:rgba(var(--t2),.08)"><div style="font-size:22px;line-height:1.9">'+b[1]+'</div><div class="fb" style="min-height:24px;font-size:19px"></div></div>'}).join('')+'</div></div>';
 },
 init:function(el){
  var E=[['H',1],['He',4],['Li',7],['C',12],['N',14]], hl={};
  function line(){
    var s='<line x1="14" y1="74" x2="1148" y2="74" stroke="#f4fbf8" stroke-opacity=".8" stroke-width="2.4"/><path d="M14 74l12 -7M14 74l12 7M1148 74l-12 -7M1148 74l-12 7" stroke="#f4fbf8" stroke-opacity=".8" stroke-width="2.4" fill="none"/>';
    for(var n=1;n<=14;n++){var x=40+(n-1)*83; s+='<path d="M'+x+' 68V80" stroke="#f4fbf8" stroke-opacity=".8" stroke-width="2"/><text x="'+x+'" y="104" text-anchor="middle" direction="ltr" font-family="Cairo" font-weight="700" font-size="21" fill="#a9cdc2">'+n+'</text>'}
    E.forEach(function(e){var x=40+(e[1]-1)*83; s+=cubeBox(x-22,14,44,e[0],hl[e[0]]); s+='<path d="M'+x+' 62V'+(hl[e[0]]?58:60)+'" stroke="'+(hl[e[0]]?GD:CY)+'" stroke-width="3"/>'});
    $('#nl',el).innerHTML=s;
  }
  line();
  /* the right word or number for each blank; a box is done when all its blanks are right */
  var KEY={b1:12,b2:'النسبية',b3:3,b4:'الهيليوم',b5:'الهيليوم',b6:4,b7:'النيتروجين',b8:'الليثيوم'};
  $$('.sent',el).forEach(function(s){
    var fb=$('.fb',s), left=0;
    function got(){ left--; if(!left){ say(fb,'✓','ok'); s.getAttribute('data-e').split(',').forEach(function(e){hl[e]=true}); line() } }
    $$('.nin',s).forEach(function(n){ left++; bindNum(n,KEY[n.getAttribute('data-n')],0.01,function(ok){ if(ok) got(); else say(fb,'✗ فكّر في الأرقام على خط الأعداد','bad') }) });
    $$('select.bsel',s).forEach(function(sl){ left++; sl.addEventListener('change',function(){
      if(!sl.value) return;
      if(sl.value===KEY[sl.getAttribute('data-n')]){ sl.disabled=true; sl.classList.add('ok'); got() } else { sl.classList.add('bad'); later(function(){sl.classList.remove('bad'); sl.value=''},500); say(fb,'✗ راجع الشكل وفكّر في كتل الذرات','bad') }
    }) });
  });
 },
 note:'<ul><li>عرضك (شريحتا ١٤ و١٥) وكتاب النشاط ص٣٦: الإجابات ١٢، ٣، ٤، ٢.</li><li>الأرقام على خط الأعداد = Ar (H=١، He=٤، Li=٧، C=١٢، N=١٤).</li></ul>'});
