/* ---------- the page of the book next to every activity, question or case study taken from the books (teacher's request, November 2026).
   Checked against the PDFs: student book unit 4 (pp. 118-154): p. 119 objectives, p. 120-121 "before you start", science in context and discussion questions, p. 121-122 the taxonomic hierarchy,
   binomial nomenclature, the dichotomous key (table 4-1, figures 1-4 and 2-4), p. 123-124 the skill of biological drawing and questions 1-2, p. 143 question 3, p. 145 summary, p. 147-148 end-of-unit questions 1 and 4, p. 153 self-assessment;
   activity book (pp. 138-161): p. 138 objectives, p. 140-145 activity 4-1, p. 154-156 practical investigation 4-1, p. 157-158 end-of-unit question 1.
   Shown by u4/bookpg.js as a badge above the slide's title. Our own explanation slides, games and the exit ticket carry none. ---------- */
var BOOKPG={
  world:'كتاب الطالب ص120', lead1:'كتاب الطالب ص120–121', why:'كتاب الطالب ص120', hier1:'كتاب الطالب ص121', hier2:'كتاب الطالب ص124', binom1:'كتاب الطالب ص121–122', key1:'كتاب الطالب ص122', keyshark:'كتاب الطالب ص122',
  keysea:'كتاب الطالب ص148', draw1:'كتاب الطالب ص123–124', draw3:'كتاب الطالب ص123', draw4:'كتاب الطالب ص124', draw5:'كتاب الطالب ص124', q3tab:'كتاب الطالب ص143', plac:'كتاب النشاط ص145',
  inv1:'كتاب النشاط ص154', inv2:'كتاب النشاط ص155–156'
};
/* slides whose title says exercise/question but which come from past exams or the teacher's own deck (no page): checked by book_check.js */
var BOOKPG_OWN=['exA','exB','exC','exD'];
/* the kind of a slide when the title alone does not say it (see _core/u4/kinds.js): intro تمهيد · learn شرح · ex مثال · act نشاط · ask تدريب · exam امتحان · exit تذكرة خروج · hw الواجب · extra إثراء */
var KINDS={world:'intro',lead1:'intro',why:'learn',rankord:'act',hier2:'act',binom2:'act',keyshark:'act',keysea:'act',draw2:'act',draw3:'act',draw4:'ask',draw5:'act',q3tab:'ask',plac:'ask',
  exA:'exam',exB:'exam',exC:'exam',exD:'exam',
  /* the practical investigation is outside the exam (teacher's request) and comes last: kind إثراء */
  inv1:'extra',inv2:'extra'};
/* the printable worksheets (u4/worksheet.js): the question cards and the true/false rows print too, with the lead-in questions and the enrichment as groups of their own */
var WSCARDS=true;
/* slides that can only be answered on screen (a walker, drag and drop) stay out of the worksheets */
var WSNO=['world','keysea','keyshark'];
