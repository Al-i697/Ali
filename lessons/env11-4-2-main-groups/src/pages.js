/* ---------- the page of the book next to every activity, question or case study taken from the books (teacher's request, November 2026).
   Checked against the PDFs: student book unit 4 (pp. 118-154): pp. 125-143 section 4-2 (pp. 125 the groups, 126 case study 4-1, 127-128 plankton, 129-131 echinoderms, 131-132 crustaceans, 132-135 bony fish, 135-136 cartilaginous fish, 137-139 macroalgae,
   139-140 case study 4-2, 140-143 marine plants, 143 questions 3 and 4, 144 the project), 145-146 summary, 147-149 end-of-unit questions 2 to 9, 153-154 self-assessment;
   activity book (pp. 138-161): pp. 138-139 objectives, 146-153 activity 4-2, 157-160 end-of-unit questions 1 to 3. Shown by u4/bookpg.js as a badge above the slide's title. ---------- */
var BOOKPG={
  goalsA:'كتاب النشاط ص138–139', goalsB:'كتاب النشاط ص138–139', world2:'كتاب الطالب ص125', eight:'كتاب الطالب ص125',
  plk1:'كتاب الطالب ص127', plk2:'كتاب الطالب ص127', plk3:'كتاب الطالب ص127–128', zoo1:'كتاب الطالب ص128', zoo2:'كتاب الطالب ص128–129',
  ech1:'كتاب الطالب ص129', ech2:'كتاب الطالب ص129–130', ech3:'كتاب الطالب ص147', ech4:'كتاب الطالب ص130', ech5:'كتاب الطالب ص131',
  cru1:'كتاب الطالب ص131', cru2:'كتاب الطالب ص132', cru3:'كتاب الطالب ص132', cru4:'كتاب الطالب ص132',
  bon1:'كتاب الطالب ص132', bon2:'كتاب الطالب ص132–133', bon3:'كتاب الطالب ص133–134', bon4:'كتاب الطالب ص133–134', bon5:'كتاب الطالب ص134', bon6:'كتاب الطالب ص134', bon7:'كتاب الطالب ص134–135',
  car1:'كتاب الطالب ص135–136', car2:'كتاب الطالب ص135–136', car3:'كتاب الطالب ص136', car4:'كتاب الطالب ص136',
  mac1:'كتاب الطالب ص137', mac2:'كتاب الطالب ص137', mac3:'كتاب الطالب ص137', mac4:'كتاب الطالب ص138–139',
  pla1:'كتاب الطالب ص140', pla2:'كتاب الطالب ص141–142', pla3:'كتاب الطالب ص142–143', pla4:'كتاب الطالب ص142–143', pla5:'كتاب الطالب ص143',
  cmp1:'كتاب النشاط ص146', cmp2:'كتاب النشاط ص146–147', act1:'كتاب النشاط ص147', act2:'كتاب النشاط ص148', act3:'كتاب النشاط ص149', act4:'كتاب النشاط ص149–150', act5:'كتاب النشاط ص150–151', act6:'كتاب النشاط ص152–153',
  exD:'كتاب الطالب ص143', exE2:'كتاب الطالب ص147', exG:'كتاب الطالب ص148–149', exH:'كتاب الطالب ص148', exH2:'كتاب الطالب ص149', exI:'كتاب الطالب ص143', exJ:'كتاب النشاط ص157–158', exK:'كتاب النشاط ص159–160',
  cs1a:'كتاب الطالب ص126', cs1b:'كتاب الطالب ص126', cs2a:'كتاب الطالب ص139–140', cs2b:'كتاب الطالب ص140', proj:'كتاب الطالب ص144'
};
/* slides whose title says exercise/question but which come from past exams or our own checks (no page): checked by book_check.js */
var BOOKPG_OWN=['exA','exB','exC','exE','exF','plkTF','cruChk','bonChk','carChk','macChk','plaChk'];
/* the kind of a slide when the title alone does not say it (see _core/u4/kinds.js): intro تمهيد · learn شرح · ex مثال · act نشاط · ask تدريب · exam امتحان · exit تذكرة خروج · hw الواجب · extra إثراء */
var KINDS={goalsA:'intro',goalsB:'intro',world2:'intro',eight:'learn',
  plkTF:'ask',ech3:'ask',cruChk:'ask',bonChk:'ask',carChk:'ask',macChk:'ask',plaChk:'ask',
  cru3:'learn',bon3:'learn',mac2:'learn',mac4:'learn',car1:'learn',
  cmp1:'act',cmp2:'act',act1:'act',act2:'act',act3:'act',act4:'act',act5:'act',act6:'act',
  exA:'exam',exB:'exam',exC:'exam',exD:'exam',exE:'exam',exE2:'exam',exF:'exam',exG:'exam',exH:'exam',exH2:'exam',exI:'exam',exJ:'exam',exK:'exam',
  /* the case studies and the project are outside the exam (teacher's request) and come last: kind إثراء */
  cs1a:'extra',cs1b:'extra',cs2a:'extra',cs2b:'extra',proj:'extra'};
/* the printable worksheets (u4/worksheet.js): the question cards and the true/false rows print too, with the lead-in questions and the enrichment as groups of their own */
var WSCARDS=true;
/* slides that can only be answered on screen stay out of the worksheets */
var WSNO=['goals','goalsA','goalsB'];
