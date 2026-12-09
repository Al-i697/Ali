/* ---------- Printable practical sheets for activity 4-1 (the bromine-water test for unsaturation), teacher's request, December 2026.
   Not slides: they are listed by u4/worksheet.js (the «النشاط العملي» group of «أوراق الطلاب للطباعة») through  var WSEXTRA  and printed as A4 pages, student's copy and teacher's copy (answers in green).
   Built with the shared helpers of u4/pracsheet.js (PRAC.kit). Two sheets:
     prac41a  ورقة التنفيذ: everything is written for the student (about the activity, apparatus, safety, steps); the student labels the apparatus, records his own observations and answers the book's questions.
     prac41b  الاختبار العملي: like a practical exam. The student writes the apparatus, the safety precautions and the steps himself; the observations are given and he answers the book's questions from them.
   Wording: the activity text, the materials, the safety points, the steps and the questions are the student book's own (unit 4, p89); the answers are the teacher's guide's (p82-83).
   The book does not say which liquid is sample A, B, C or D: the exam sheet takes the order of the book's list of materials (A cyclohexane, B cyclohexene, C hexane, D hexene) - an assumption of this sheet, written on it.
   The given observations of the exam sheet are the textbook outcome (alkanes leave the colour, alkenes remove it), not measurements.
   Styles: _core/u4/pracsheet.css. ---------- */
var WSEXTRA=(function(){
  var K=PRAC.kit({unit:'4',unitName:'مدخل إلى الكيمياء العضوية',lesson:'4-2',lessonName:'الألكينات وتفاعلات الإضافة'});
  var L=K.L, INK=PRAC.INK, GL=PRAC.GL, ST=PRAC.ST, key=K.key;
  var T0='النشاط العملي '+L('4-1'), TT='اختبار تحديد الهيدروكربونات غير المُشبَعة', T1=T0+': '+TT;

  /* ---- the printed text of the book (student book p89) ---- */
  var INTRO='يقارن هذا النشاط تفاعُل عدة ألكانات وألكينات سائلة مع ماء البروم. ويتمّ إثبات اختبار تحديد الهيدروكربونات غير المُشبَعة (اختبار اللاتشبُّع للهيدروكربونات).';
  var APP=['أنابيب اختبار وحامل أنابيب اختبار','سدادات مطاطية تناسب أنابيب الاختبار','هكسان حلقي','هكسين حلقي','هكسان','هكسين','محلول ماء البروم ('+L('0.002 mol/L')+')'];
  var SAFE=['ضع النظّارة الواقية لحماية عينَيك.','ارتدِ معطف المُختبر.','البسِ القفّازَين الواقيَين عند الضرورة، أثناء إجراء هذه التجربة.','اغسل يدَيك جيدًا عند انتهاء التجربة.','الهيدروكربونات قابلة للاشتعال، تجنَّب اللهب المكشوف.','ماء البروم مادة ضارّة ومُهيِّجة. لذا، تجنّب ملامسته للجلد ولا تتنشّق البخار. وإذا انسكب منه على يدَيك، اغسلهما على الفور.','الهكسان الحلقي، الهكسين الحلقي، الهكسان، الهكسين، كلّها مواد سريعة الاشتعال.'];
  var STEPS=['أنشئ جدول بيانات مناسبًا لتسجِّل فيه ملاحظاتك بدقّة.',
    'ضع عنوانًا لكل عيّنة من عيّنات الهيدروكربونات السائلة الأربع على النحو الآتي: '+L('A، B، C، D')+'.',
    'ضع حوالي '+L('4 mL')+' من ماء البروم في أنبوبة اختبار، وأضف إليه '+L('1 mL')+' من أحد الهيدروكربونات السائلة. أغلق أنبوبة الاختبار بسدادة مطاطية، ورجّها بلطف لمدة دقيقة تقريبًا. لاحظ أي تغيير يحدث وسجّل ملاحظاتك في جدولك.'];
  var Q1='استخلص النتائج من جدول بياناتك واشرح الاختلافات التي لاحظتها في النشاط الكيميائي.';
  var Q2='حدِّد السلسلتَين المُتجانِستَين المختلفتَين اللتَين ينتمي إليهما كلا الهكسان والهكسين.';
  var Q3='يحتوي كل من الهكسان والهكسين على ستّ ذرّات من الكربون. توقَّع الصيغة الجُزيئية لكلا الهيدروكربونين.';
  var Q4='بالنسبة لتفاعُل الهكسين مع البروم:', Q4A='اكتب المعادلة اللفظية.', Q4B='اكتب المعادلة الرمزية الموزونة، مستخدمًا الصيَغ الجُزيئية.', Q4C='ارسم الصيغة البنائية للمادة الناتجة.';

  /* ---- the teacher's guide's answers (p82-83) ---- */
  var A1='الهكسان والهكسان الحلقي لا يغيّران لون ماء البروم؛ ممّا يعني أنهما من الهيدروكربونات المُشبَعة؛ بينما يغيّر الهكسين والهكسين الحلقي لون ماء البروم ممّا يعني أنهما من الهيدروكربونات غير المُشبَعة. يحتوي كلّ من الهكسين والهكسين الحلقي على رابطة ثنائية تسمح بإضافة ذرّات البروم إلى تركيبهما البنائي، في حين أن الهكسان والهكسان الحلقي يمتلكان فقط روابط أحادية، وبالتالي لا يمكنهما إضافة أي ذرّات أخرى إلى تركيبهما البنائي.';
  var A2='ينتمي الهكسان إلى عائلة الألكانات، والهكسين إلى عائلة الألكينات.';
  var A4A='هكسين + بروم ← '+L('1،2')+'-ثنائي برومو هكسان';
  var A4B=L('C<sub>6</sub>H<sub>12</sub> + Br<sub>2</sub> → C<sub>6</sub>H<sub>12</sub>Br<sub>2</sub>');
  var ORDER='A هكسان حلقي، B هكسين حلقي، C هكسان، D هكسين';

  /* ---- drawings ---- */
  /* one stoppered test tube with bromine water and the liquid hydrocarbon on top, in a rack; tags 1-4 (numbers, because A-D are the samples) */
  var TUBE='<svg viewBox="0 0 300 330" width="100%" style="max-height:60mm" aria-hidden="true"><defs><clipPath id="p41c"><path d="M122 62V250a28 28 0 0 0 56 0V62Z"/></clipPath></defs>'+
    '<rect x="40" y="300" width="220" height="12" rx="4" fill="'+ST+'"/><rect x="48" y="176" width="12" height="126" rx="3" fill="'+ST+'"/><rect x="240" y="176" width="12" height="126" rx="3" fill="'+ST+'"/><rect x="48" y="170" width="204" height="12" rx="3" fill="'+ST+'"/>'+
    '<g clip-path="url(#p41c)"><rect x="118" y="132" width="64" height="170" fill="#E8751A"/><rect x="118" y="100" width="64" height="32" fill="#f6e9a6"/><rect x="118" y="62" width="64" height="38" fill="'+GL+'"/></g>'+
    '<path d="M120 60V250a30 30 0 0 0 60 0V60" fill="none" stroke="'+INK+'" stroke-width="3.2" stroke-linecap="round"/>'+
    '<path d="M112 42H188L182 70H118Z" fill="#8a5a3a" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>'+
    PRAC.tag('1',48,120,63,120,119,120)+PRAC.tag('2',252,44,237,46,190,52)+PRAC.tag('3',252,226,237,226,176,226)+PRAC.tag('4',252,116,237,116,178,116)+'</svg>';
  var TUBEN=['أنبوبة اختبار','سدادة مطاطية','ماء البروم','الهيدروكربون السائل (طبقة فوق ماء البروم)'];
  /* the four tubes after shaking: A and C keep the orange colour, B and D are colourless (given on the exam sheet) */
  function rack(){
    var xs=[56,160,264,368], cols=['#E8751A','#f3f8fb','#E8751A','#f3f8fb'], nmz=['A','B','C','D'], h='<svg viewBox="0 0 424 196" width="100%" style="max-height:34mm" aria-hidden="true">';
    xs.forEach(function(x,i){
      h+='<defs><clipPath id="r41'+i+'"><path d="M'+(x-22)+' 34V132a22 22 0 0 0 44 0V34Z"/></clipPath></defs>'+
        '<g clip-path="url(#r41'+i+')"><rect x="'+(x-24)+'" y="78" width="48" height="90" fill="'+cols[i]+'"/><rect x="'+(x-24)+'" y="58" width="48" height="20" fill="#f6e9a6"/></g>'+
        '<path d="M'+(x-24)+' 32V132a24 24 0 0 0 48 0V32" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>'+
        '<path d="M'+(x-28)+' 16H'+(x+28)+'L'+(x+24)+' 38H'+(x-24)+'Z" fill="#8a5a3a" stroke="'+INK+'" stroke-width="2.6" stroke-linejoin="round"/>'+
        '<text x="'+x+'" y="188" text-anchor="middle" font-size="22" font-weight="800" fill="'+INK+'">'+nmz[i]+'</text>';
    });
    return h+'</svg>';
  }
  /* the answer to question 4(c): the structural formulae of hexene + bromine -> 1,2-dibromohexane (as in the teacher's guide p83) */
  function struct(){
    var S=38, Y=62, o='';
    function C(x,y){ return '<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="16" font-weight="700" fill="'+INK+'">C</text>' }
    function A(x,y,t){ return '<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="15" font-weight="700" fill="'+INK+'">'+t+'</text>' }
    function bd(x1,y1,x2,y2){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+INK+'" stroke-width="1.8"/>' }
    function mol(x0,topX,dbl){
      var s='', i, x;
      for(i=0;i<6;i++){ x=x0+i*S; s+=C(x,Y);
        if(i<5){ if(i===4&&dbl){ s+=bd(x+11,Y-2.6,x+S-11,Y-2.6)+bd(x+11,Y+2.6,x+S-11,Y+2.6) } else s+=bd(x+11,Y,x+S-11,Y) }
        var t=topX[i]; if(t){ s+=bd(x,Y-11,x,Y-26)+A(x,Y-34,t) }
        s+=bd(x,Y+11,x,Y+26)+A(x,Y+36,'H'); }
      s+=bd(x0-11,Y,x0-23,Y)+A(x0-31,Y,'H')+bd(x0+5*S+11,Y,x0+5*S+23,Y)+A(x0+5*S+31,Y,'H');
      return s;
    }
    o+=mol(40,['H','H','H','H',0,0],true);
    o+='<text x="288" y="'+(Y+6)+'" text-anchor="middle" font-size="22" font-weight="800" fill="'+INK+'">+</text>'+A(322,Y,'Br')+bd(335,Y,357,Y)+A(370,Y,'Br');
    o+='<line x1="396" y1="'+Y+'" x2="452" y2="'+Y+'" stroke="'+INK+'" stroke-width="2.4"/><path d="M452 '+(Y-6)+'L464 '+Y+'L452 '+(Y+6)+'Z" fill="'+INK+'"/>';
    o+=mol(520,['H','H','H','H','Br','Br'],false);
    return '<svg viewBox="0 0 775 118" aria-hidden="true">'+o+'</svg>';
  }

  /* ===== A: the performing sheet ===== */
  function sheetA(T){
    var p1=K.head(T,T0,TT)+K.fields()+
      K.h2('عن النشاط')+K.aim(INTRO)+
      K.two(K.h2('المواد والأدوات والأجهزة')+K.ul('pr-ap',APP),K.fig(TUBE,'أنبوبة الاختبار بعد إضافة الهيدروكربون')+K.nm(T,['1','2','3','4'],TUBEN),58)+
      K.h2('احتياطات الأمن والسلامة')+K.ul('pr-sf',SAFE)+
      K.h2('الطريقة')+K.ol(STEPS);
    var names=['هكسان حلقي','هكسين حلقي','هكسان','هكسين'], res=['لم يتغيّر (برتقالي–بني)','زال اللون (عديم اللون)','لم يتغيّر (برتقالي–بني)','زال اللون (عديم اللون)'], cls=['مشبع','غير مشبع','مشبع','غير مشبع'];
    var p2=K.head(T,'الملاحظات والأسئلة',T1)+
      K.h2('جدول البيانات')+
      K.tbl(T,['العيّنة','الهيدروكربون','لون ماء البروم قبل إضافة العيّنة','لون ماء البروم بعد الرجّ','التصنيف (مشبع / غير مشبع)'],
        ['A','B','C','D'].map(function(c,i){ return [c,{k:names[i]},{k:'برتقالي–بني'},{k:res[i]},{k:cls[i]}] }),'tx')+
      K.note(T,'الجدول يملؤه الطالب بما يلاحظه. الأجوبة المكتوبة تفترض ترتيب العيّنات كما في قائمة المواد في الكتاب ('+ORDER+')؛ وإن رتّبتها بغير ذلك فبدّل الحروف.')+
      K.h2('الأسئلة')+
      K.q(1,Q1)+K.lines(T,[A1],4)+
      K.q(2,Q2)+K.lines(T,[A2],2)+
      K.q(3,Q3)+K.row('<span>الهكسان:</span>',K.inl(T,L('C<sub>6</sub>H<sub>14</sub>')),'<span>والهكسين:</span>',K.inl(T,L('C<sub>6</sub>H<sub>12</sub>')))+
      K.q(4,Q4)+
      K.sub('<b>أ.</b> '+Q4A)+K.lines(T,[A4A],1)+
      K.sub('<b>ب.</b> '+Q4B)+K.lines(T,[A4B],1)+
      K.sub('<b>ج.</b> '+Q4C)+'<div class="pr-struct">'+(T?'<div class="pr-key">'+struct()+'</div>':'')+'</div>';
    return K.pg(p1)+K.pg(p2);
  }

  /* ===== B: the practical exam ===== */
  function sheetB(T){
    var p1=K.head(T,T0+' (اختبار عملي)',TT)+K.fields()+
      K.h2('عن النشاط')+K.aim(INTRO)+
      K.two(K.h2('اكتب المواد والأدوات والأجهزة')+K.lines(T,APP,8),K.fig(TUBE,'سمِّ الأجزاء: '+L('1')+' – '+L('4'))+K.nm(T,['1','2','3','4'],TUBEN),58)+
      K.h2('اكتب احتياطات الأمن والسلامة')+K.lines(T,SAFE,7)+
      K.h2('اكتب خطوات تنفيذ التجربة')+K.lines(T,STEPS,6);
    var names=['هكسان حلقي','هكسين حلقي','هكسان','هكسين'], res=['برتقالي–بني (لم يتغيّر)','عديم اللون','برتقالي–بني (لم يتغيّر)','عديم اللون'];
    var p2=K.head(T,'النتائج والتحليل',T1)+
      K.h2('نتائج الاستقصاء (معطاة)')+
      K.given('أُضيف '+L('1 mL')+' من كلٍّ من الهيدروكربونات السائلة الأربعة ('+L('A، B، C، D')+') إلى '+L('4 mL')+' من ماء البروم ('+L('0.002 mol/L')+') لونه برتقالي–بني، وأُغلقت الأنبوبة بسدادة مطاطية ورُجّت بلطف لمدة دقيقة تقريبًا. هذه هي الأنابيب الأربعة بعد الرجّ، وهذه ملاحظاتها:')+
      K.two(K.tbl(T,['العيّنة','الهيدروكربون','لون ماء البروم بعد الرجّ'],['A','B','C','D'].map(function(c,i){ return [c,names[i],res[i]] }),'tx')+
        '<div class="pr-note">ترتيب العيّنات ('+L('A–D')+') في هذه الورقة حسب قائمة المواد في الكتاب.</div>',K.fig(rack()),78)+
      K.h2('الأسئلة')+
      K.q(1,Q1)+K.lines(T,[A1],3)+
      K.q(2,Q2)+K.lines(T,[A2],2)+
      K.q(3,Q3)+K.row('<span>الهكسان:</span>',K.inl(T,L('C<sub>6</sub>H<sub>14</sub>')),'<span>والهكسين:</span>',K.inl(T,L('C<sub>6</sub>H<sub>12</sub>')))+
      K.q(4,Q4)+
      K.sub('<b>أ.</b> '+Q4A)+K.lines(T,[A4A],1)+
      K.sub('<b>ب.</b> '+Q4B)+K.lines(T,[A4B],1)+
      K.sub('<b>ج.</b> '+Q4C)+'<div class="pr-struct">'+(T?'<div class="pr-key">'+struct()+'</div>':'')+'</div>';
    return K.pg(p1)+K.pg(p2);
  }
  return [
    {id:'prac41a', title:'النشاط العملي ٤-١: ورقة التنفيذ (التجربة والنتائج)', s:sheetA(false), t:sheetA(true)},
    {id:'prac41b', title:'النشاط العملي ٤-١: اختبار عملي (الأدوات والخطوات يكتبها الطالب، والنتائج معطاة)', s:sheetB(false), t:sheetB(true)}
  ];
})();
