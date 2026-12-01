/* ---------- lesson settings: chapters, a palette for each chapter ---------- */
/* Environmental science, grade 11, unit 4 "Classification", lesson 2 "The main groups of marine organisms" (objectives 4-5 to 4-23).
   The light "ocean" look (../_core/u4/ocean.css): plain backgrounds, one palette per chapter; photographs and book pictures in framed windows (src/photos.js), diagrams drawn in code (src/svgs.js). */
var LESSON={
  short:'المجموعات الرئيسية للكائنات الحية البحرية', brand:'الدرس ٤-٢ · المجموعات الرئيسية', subject:'علوم بيئية', mark:'<small>11</small>ع', home:'index.html',
  chapters:['الأهداف والتمهيد','العوالق','شوكيات الجلد','القشريات','الأسماك العظمية','الأسماك الغضروفية','الطحالب الكبيرة','النباتات البحرية','نشاط 4-2: التطبيق','تدريب الاختبار','إثراء: دراستا الحالة والمشروع (لا يدخل الاختبار)'],
  bgMap:['p_plain_a','p_plain_b','p_plain_c','p_plain_d','p_plain_a','p_plain_b','p_plain_c','p_plain_d','p_plain_a','p_plain_b','p_plain_c'],
  palCh:['emerald','navy','gold','ember','navy','violet','emerald','gold','navy','ember','violet'],
  bgId:{}, palId:{},
  /* points that appear one click at a time (slide id: selector); [data-pt] marks them in teaching order inside each slide */
  ptsLate:true,
  pts:{world2:'[data-pt]',eight:'.rcard',plk1:'[data-pt]',plk2:'[data-pt]',plk3:'[data-pt]',zoo1:'[data-pt]',zoo2:'[data-pt]',ech1:'[data-pt]',ech2:'[data-pt]',ech4:'[data-pt]',ech5:'[data-pt]',cru1:'[data-pt]',cru2:'[data-pt]',cru3:'.rcard',cru4:'[data-pt]',bon1:'[data-pt]',bon2:'[data-pt]',bon3:'.rcard',bon4:'[data-pt]',bon5:'[data-pt]',bon6:'[data-pt]',bon7:'[data-pt]',car1:'[data-pt]',car2:'[data-pt]',car3:'[data-pt]',car4:'[data-pt]',mac1:'[data-pt]',mac2:'.rcard',mac3:'[data-pt]',mac4:'.rcard',pla1:'[data-pt]',pla2:'[data-pt]',pla3:'[data-pt]',pla4:'[data-pt]',pla5:'[data-pt]',cmp1:'[data-pt]',cmp2:'[data-pt]',act1:'.rcard',act2:'.rcard',act3:'.rcard',act4:'.rcard',act5:'.rcard',act6:'.rcard',exB:'.rcard',exC:'.rcard',exD:'.rcard',exE:'.rcard',exE2:'.rcard',exF:'.rcard',exG:'.rcard',exH:'.rcard',exH2:'.rcard',exI:'.rcard',exJ:'.rcard',exK:'.rcard',cs1a:'[data-pt]',cs1b:'.rcard',cs2a:'[data-pt]',cs2b:'.rcard',proj:'.rcard'},
  stk:{}
};
