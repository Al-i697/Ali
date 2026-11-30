/* ---------- lesson settings: chapters, a palette for each chapter ---------- */
/* Environmental science, grade 11, unit 4 "Classification", lesson 1 "Classification of marine organisms" (objectives 4-1 to 4-4).
   The light "ocean" look (../_core/u4/ocean.css): plain backgrounds, one palette per chapter; photographs in framed windows (src/photos.js), diagrams drawn in code (src/svgs.js). */
var LESSON={
  short:'تصنيف الكائنات الحية البحرية', brand:'الدرس ٤-١ · تصنيف الكائنات الحية البحرية', subject:'علوم بيئية', mark:'<small>11</small>ع', home:'index.html',
  chapters:['الأهداف والتمهيد','التسلسل الهرمي التصنيفي','التسمية الثنائية','مفتاح التشعيب الثنائي','الرسم البيولوجي','تدريب الاختبار','إثراء: الاستقصاء العملي (لا يدخل الاختبار)'],
  bgMap:['p_plain_a','p_plain_b','p_plain_c','p_plain_d','p_plain_a','p_plain_b','p_plain_c'],
  palCh:['emerald','navy','violet','gold','emerald','ember','navy'],
  bgId:{}, palId:{},
  /* points that appear one click at a time (slide id: selector); [data-pt] marks them in teaching order inside each slide */
  ptsLate:true,
  pts:{
    world:'[data-pt]',why:'[data-pt]',lead1:'.rcard',hier1:'[data-pt]',binom1:'[data-pt]',key1:'[data-pt]',draw1:'[data-pt]',
    draw4:'.rcard',draw5:'.rcard',q3tab:'.rcard',plac:'.rcard',exB:'.rcard',exD:'.rcard',inv1:'.rcard',inv2:'.rcard'},
  stk:{}
};
