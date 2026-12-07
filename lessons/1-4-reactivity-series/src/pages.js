/* ---------- the kind of a slide when its id and title do not say it (see _core/u4/kinds.js): intro تمهيد · learn شرح · ex مثال · act نشاط · ask تدريب · exam امتحان · exit تذكرة خروج · hw الواجب · extra إثراء. ---------- */
var KINDS={ladder4:'ex', balance4:'ask', ladderws:'ask', chh:'ask', carbon:'ask'};
/* slides whose content is small for the stage: enlarged with CSS zoom (made by _core/tools/fill_tune.js, applied by _core/u4/fill.js) */
var FILL={};
/* slides that cannot be answered on paper (drag, click, virtual lab): left out of the printable worksheets (_core/u4/worksheet.js) */
var WSNO=[];
/* question cards (press to see the answer) and true / false rows are printed too, with the lead-in and enrichment groups */
var WSCARDS=true;
