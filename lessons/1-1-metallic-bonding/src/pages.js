/* ---------- the kind of a slide when its id and title do not say it (see _core/u4/kinds.js): intro تمهيد · learn شرح · ex مثال · act نشاط · ask تدريب · exam امتحان · exit تذكرة خروج · hw الواجب · extra إثراء.
   The enrichment slides are the ones the README of this lesson marks as supplementary (they can be skipped without losing an objective). ---------- */
var KINDS={myth:'ask', why:'ask', dens:'extra', formula:'extra'};
/* slides whose content is small for the stage: enlarged with CSS zoom (made by _core/tools/fill_tune.js, applied by _core/u4/fill.js) */
var FILL={};
/* slides that cannot be answered on paper (drag, click, virtual lab): left out of the printable worksheets (_core/u4/worksheet.js) */
var WSNO=['samples'];
/* question cards (press to see the answer) and true / false rows are printed too, with the lead-in and enrichment groups (see _core/u4/worksheet.js) */
var WSCARDS=true;
