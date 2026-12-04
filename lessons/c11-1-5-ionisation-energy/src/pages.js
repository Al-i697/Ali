/* ---------- the page of the book next to every example, activity, exercise or question taken from the books.
   Checked against the books themselves (student book unit 1 pp37-49, activity book unit 1 pp27-33, teacher's guide pp65-72 and answers pp73-81), not copied from the notes. ---------- */
var BOOKPG={
  def:'كتاب الطالب ص37–38', eqspot:'دليل المعلم ص67', ca:'كتاب الطالب ص38', eqb:'كتاب الطالب ص38', q12:'كتاب الطالب ص40',
  fac4:'كتاب الطالب ص38–39', shield:'كتاب الطالب ص43', succ:'كتاب الطالب ص39',
  tbl14:'كتاب الطالب ص39', na:'كتاب الطالب ص40–41', na16:'كتاب الطالب ص41', ex3:'كتاب الطالب ص41', grp:'كتاب الطالب ص42',
  q13:'كتاب الطالب ص42', q14:'كتاب الطالب ص42', act16:'كتاب النشاط ص29–30',
  per:'كتاب الطالب ص42–43', perwhy:'كتاب الطالب ص42', cloze:'كتاب النشاط ص27',
  bbe:'كتاب الطالب ص44', no:'كتاب الطالب ص44', hinge:'دليل المعلم ص71', group:'كتاب الطالب ص44', act15:'كتاب النشاط ص27–28',
  q15:'كتاب الطالب ص45', q16:'كتاب الطالب ص45', q17:'كتاب الطالب ص45', q18:'كتاب الطالب ص45',
  eou4:'كتاب الطالب ص47', eou5:'كتاب الطالب ص47–48', eou7:'كتاب الطالب ص48', eou8:'كتاب الطالب ص49',
  ab3:'كتاب النشاط ص30', ab4:'كتاب النشاط ص31', ab5:'كتاب النشاط ص32', enr2:'دليل المعلم ص69'
};
/* slides whose title says exercise/question but which come from past exams (pe1-pe3) or are written for this lesson (nm1, nm2): no book page, checked by book_check.js */
var BOOKPG_OWN=['pe1','pe2','pe3','nm1','nm2'];
/* the kind of a slide when the title alone does not say it (see _core/u4/kinds.js): intro تمهيد · learn شرح · ex مثال · act نشاط · ask تدريب · exam امتحان · exit تذكرة خروج · hw الواجب */
var KINDS={def:'learn',ca:'learn',eqb:'learn',fac4:'learn',shield:'learn',succ:'learn',tbl14:'learn',na:'learn',na16:'learn',per:'learn',perwhy:'learn',bbe:'learn',no:'learn',group:'learn',
  eqspot:'ask',q12:'ask',q13:'ask',q14:'ask',grp:'act',hinge:'ask',q15:'ask',q16:'ask',q17:'ask',q18:'ask',act15:'act',act16:'act',cloze:'act',
  eou4:'exam',eou5:'exam',eou7:'exam',eou8:'exam',ab3:'exam',ab4:'exam',ab5:'exam',pe1:'exam',pe2:'exam',pe3:'exam',nm1:'exam',nm2:'exam',enr1:'ex',enr2:'ex',sim:'act',facq:'ask',tf:'intro',hook:'intro'};
var FILL={};
