/**
 * Solutions for Excel & BI Interview Questions (Q01–Q40).
 * Dynamically imported ONLY after submitting your answer.
 * Exact content aligned with excel-and-bi-40-interview-questions-and-answers.pdf.
 */
export const EXCEL_BI_SOLUTIONS = {
  // ---------- Section 1. Cleaning & Validating Data (Q01–Q05) ----------
  'excel-bi-01': {
    formula: '=UPPER(TRIM(SUBSTITUTE(A2,CHAR(160)," ")))',
    modelAnswer: 'Replace CHAR(160) with a normal space, then TRIM and uppercase. Keep the field as text; VALUE would damage numeric identifiers with leading zeros. Check whether different raw codes collapse to the same cleaned key. TRIM also collapses repeated internal spaces, so confirm that is valid for these codes.',
    selfCheck: [
      'I replaced CHAR(160) with a normal space before calling TRIM().',
      'I kept the identifier as text (did NOT use VALUE()).',
      'I checked for key collisions and repeated internal spaces.',
    ],
  },
  'excel-bi-02': {
    formula: '=IF(TRIM(A2)="","",IFERROR(NUMBERVALUE(A2,",","."),"Invalid"))',
    modelAnswer: 'NUMBERVALUE uses explicit separators instead of relying on the computer locale. Expected outputs: 1250.5, 0, empty string, Invalid. Preserve the raw input and use a separate quality flag if the output will feed numeric aggregation.',
    selfCheck: [
      'I returned "" for empty/whitespace-only inputs first.',
      'I used NUMBERVALUE(A2,",",".") with explicit decimal and thousands separators.',
      'I returned "Invalid" (not 0) on bad text and mentioned keeping raw input + quality flag.',
    ],
  },
  'excel-bi-03': {
    modelAnswer: 'The record grain is one account snapshot. Select the maximum update time per account, then maximum revision among those tied rows; retain the corresponding whole record. Keep A revision 3 and B revision 1. In Power Query, group to identify winning keys and merge them back to the source. All-column deduplication retains different versions. Do not assume a sort followed by Power Query Remove Duplicates guarantees which record survives.',
    selfCheck: [
      'I kept A revision 3 and B revision 1 (whole records).',
      'I used max update time per account, then max revision to break ties.',
      'I explained why all-column Remove Duplicates fails (different versions remain) and noted sort + Remove Duplicates caveat.',
    ],
  },
  'excel-bi-04': {
    modelAnswer: 'In Power Query, change type using a locale that interprets day/month/year, such as English (United Kingdom). April 3 is valid; February 31 should be reported as a conversion error, and blank should remain null. Keep an error report rather than replacing errors with a plausible date. If using DATE with extracted parts, validate the reconstructed day/month/year because DATE can roll invalid dates into another month.',
    selfCheck: [
      'I specified an explicit DMY locale (e.g., English United Kingdom).',
      'I handled 03/04/2025 as April 3, 31/02/2025 as an error report, and blank as null.',
      'I mentioned DATE() can silently roll invalid dates into another month.',
    ],
  },
  'excel-bi-05': {
    formula: '=IFERROR(AND($A2<>"",COUNTIF($F$2:$F$4,$A2)>0,ISNUMBER($B2),$B2=INT($B2),$B2>=1,$B2<=500),FALSE)',
    modelAnswer: 'Select A2:B100 with A2 active and use the custom rule above, with a Stop alert and Ignore blank cleared. The first row passes; the others fail. Count validation is case-insensitive. Data Validation is not a security control, and pasted/imported data can bypass normal entry checks; add a post-import quality check.',
    selfCheck: [
      'I locked $A2, $B2, and $F$2:$F$4 with A2 active and cleared Ignore blank.',
      'I checked nonblank, allowed list, integer (ISNUMBER + =INT), and range 1..500.',
      'I noted pasted/imported data bypasses Data Validation so a post-import check is needed.',
    ],
  },

  // ---------- Section 2. Matching & Reconciling Records (Q06–Q10) ----------
  'excel-bi-06': {
    formula: '=IF(COUNTIF($A$2:$A$4,E2)=0,"Missing",\n  IF(COUNTIF($A$2:$A$4,E2)>1,"Duplicate key",\n  XLOOKUP(E2,$A$2:$A$4,$B$2:$B$4,"Missing",0)))',
    modelAnswer: 'Count matches before returning a value. XLOOKUP normally returns the first match, so success does not prove uniqueness. C01 returns Duplicate key; C02 returns West; C03 returns Missing. Keys here are literal IDs with no wildcard characters.',
    selfCheck: [
      'I checked COUNTIF = 0 ("Missing") and COUNTIF > 1 ("Duplicate key") before XLOOKUP.',
      'I explained that XLOOKUP returns the first match so success does not prove uniqueness.',
      'I confirmed C01 → Duplicate key, C02 → West, C03 → Missing.',
    ],
  },
  'excel-bi-07': {
    formula: '=XLOOKUP(1,($A$2:$A$4=E2)*($B$2:$B$4=F2),$C$2:$C$4,"Missing",0)',
    modelAnswer: 'Use a Boolean match across both columns. Only the requested product-region pair gives 1. Expected result: 110. If pairs are not unique, flag them before looking up. Concatenating without an unambiguous encoding can create collisions.',
    selfCheck: [
      'I multiplied ($A$2:$A$4=E2)*($B$2:$B$4=F2) and matched 1.',
      'I got expected result 110 with exact match mode 0 and "Missing" fallback.',
      'I noted concatenating without an unambiguous separator/encoding can collide.',
    ],
  },
  'excel-bi-08': {
    formula: '=XLOOKUP(E2,$A$2:$A$4,$B$2:$B$4,"No prior price",-1)',
    modelAnswer: 'Use exact match or next smaller effective date. Expected price: 100. Check that history belongs to the requested product before using this formula; a mixed-product history needs an additional product condition. A date earlier than January 1 has no prior price.',
    selfCheck: [
      'I used XLOOKUP match_mode = -1 (exact or next smaller) and "No prior price" fallback.',
      'I got expected price 100 for 2025-02-15.',
      'I noted mixed-product history needs an extra product filter.',
    ],
  },
  'excel-bi-09': {
    formula: '=IF(COUNTIF($A$2:$A$4,E2)=0,"Ledger only",\n  IF(COUNTIF($H$2:$H$4,E2)=0,"Source only",\n  SUMIF($A$2:$A$4,E2,$B$2:$B$4)-SUMIF($H$2:$H$4,E2,$I$2:$I$4)))',
    modelAnswer: 'Count presence in each extract, then compare aggregated amounts, not first lookup values. O1 reconciles at zero difference; O2 is Source only; O3 is Ledger only. This compares totals only: equal totals do not prove identical line-level records.',
    selfCheck: [
      'I separated "Ledger only" and "Source only" using COUNTIF before subtracting.',
      'I aggregated totals with SUMIF instead of looking up only the first row.',
      'I noted equal totals do not prove identical line-level records.',
    ],
  },
  'excel-bi-10': {
    formula: '=COUNTIF($C$2:$C$5,E2)-COUNTIF($A$2:$A$5,E2)',
    modelAnswer: 'Use a complete distinct union of IDs as the comparison list, then calculate count changes. Outputs: O1=-1, O2=+1, O3=+1, O4=-1. Membership alone misses the changed counts for O1 and O2. Establish whether repeated IDs are expected lines or accidental duplicates before removing anything.',
    selfCheck: [
      'I used current COUNTIF minus previous COUNTIF.',
      'I got O1=-1, O2=+1, O3=+1, O4=-1 over the distinct union of IDs.',
      'I explained why existence/membership checks miss count changes for O1 and O2.',
    ],
  },

  // ---------- Section 3. Conditional Calculations & Business Metrics (Q11–Q15) ----------
  'excel-bi-11': {
    formula: '=SUMIFS(D2:D5,B2:B5,"North",C2:C5,"Done",\n  A2:A5,">="&DATE(2025,2,1),A2:A5,"<"&DATE(2025,3,1))',
    modelAnswer: 'Use an inclusive month start and exclusive next-month start. Expected total: 150. The half-open interval includes every time on February 28 and excludes March 1.',
    selfCheck: [
      'I used ">="&DATE(2025,2,1) and "<"&DATE(2025,3,1) (half-open interval).',
      'I got expected total 150 (100 + 50, excluding March 1 and Cancelled).',
      'I explained why <= Feb 28 00:00 misses records later on Feb 28.',
    ],
  },
  'excel-bi-12': {
    formula: '=IFERROR(SUMPRODUCT(--ISNUMBER(A2:A5),--(B2:B5>0),A2:A5,B2:B5)\n  /SUMPRODUCT(--ISNUMBER(A2:A5),--(B2:B5>0),B2:B5),"No valid units")',
    modelAnswer: 'Use the same eligibility mask in numerator and denominator. Expected value: (10*1+20*3)/4=17.5. The row with missing price contributes neither units nor revenue. An unweighted mean of prices gives a different metric.',
    selfCheck: [
      'I used the same mask (--ISNUMBER(price), --(qty>0)) in both numerator and denominator.',
      'I got expected value 17.5 and handled no qualifying rows with "No valid units".',
      'I excluded the blank-price row from units as well as revenue.',
    ],
  },
  'excel-bi-13': {
    formula: '=IF(OR(A2="",B2=""),"Review",\n  IF(AND(C2="No",B2<$F$1,A2>=1000),"High overdue",\n  IF(AND(C2="No",B2<$F$1),"Overdue","OK")))',
    modelAnswer: 'Check missing fields first and the more specific high-overdue rule before the general overdue rule. Expected classification: High overdue. An order due on the as-of date is not yet overdue.',
    selfCheck: [
      'I checked missing Amount or DueDate first ("Review").',
      'I placed "High overdue" (>=1000) before general "Overdue".',
      'I used strict < $F$1 so an order due today is NOT overdue.',
    ],
  },
  'excel-bi-14': {
    formula: '=LET(ids,UNIQUE(FILTER(A2:A6,(B2:B6="Done")*(A2:A6<>""),"")),\n  SUM(--(ids<>"")))',
    modelAnswer: 'Filter first, then deduplicate. Expected result: 2 (A and C). FILTER with an empty-string fallback and a nonblank count gives zero when no rows qualify, rather than counting the fallback as one customer.',
    selfCheck: [
      'I filtered for Status="Done" and nonblank Customer BEFORE calling UNIQUE().',
      'I got expected count 2 (A and C).',
      'I handled the zero-qualifying-rows case safely instead of counting "" as 1.',
    ],
  },
  'excel-bi-15': {
    formula: '=IF(OR(A2="",B2=""),"Missing",IF(A2=0,"Undefined",(B2-A2)/A2))',
    modelAnswer: 'Growth is (current-previous)/previous. Expected outputs: 20%, Undefined, Undefined, Missing. Zero-to-zero has no defined percentage growth under this rule; do not silently label it 0%. Format numeric results as percentages.',
    selfCheck: [
      'I handled missing inputs first ("Missing") and previous = 0 next ("Undefined").',
      'I got 20%, Undefined, Undefined, Missing.',
      'I explained that 0-to-0 is undefined under this rule, not 0%.',
    ],
  },

  // ---------- Section 4. Summarizing & Comparing Data (Q16–Q20) ----------
  'excel-bi-16': {
    modelAnswer: 'Inspect source types and whitespace/currency separators. Convert valid numeric text to numbers in a staging step and flag invalid text. Keep unknown values missing and report their count. Refresh the PivotTable and select Sum in Value Field Settings. Verify the known-value total 300 and the quality counts; merely choosing Sum does not repair text inputs.',
    selfCheck: [
      'I checked source data types/whitespace/separators and converted "200" in staging.',
      'I kept blanks and "unknown" missing (did NOT replace with 0) and flagged/counted them.',
      'I refreshed the PivotTable, set Sum, and reconciled total = 300.',
    ],
  },
  'excel-bi-17': {
    modelAnswer: 'Where Excel supports it, add the data to the Data Model and use Distinct Count for Buyer, excluding blank IDs. Alternatively, calculate deduplicated region-buyer counts and a separate globally deduplicated count. A appears in both regions, so 1+2=3 overcounts the global total of 2. Availability of the Data Model workflow depends on the Excel platform/version.',
    selfCheck: [
      'I used Data Model → Distinct Count (excluding blanks) or separate deduplicated counts.',
      'I explained why 1 + 2 = 3 overcounts the global total of 2 (buyer A is in both regions).',
      'I noted Data Model availability depends on Excel version/platform.',
    ],
  },
  'excel-bi-18': {
    modelAnswer: 'Aggregate actuals to region-month before merging with the target, or use separate facts with shared dimensions in a model. Actual=150, target=200, variance=-50 and achievement=75%. Repeating and summing target across three orders produces 600 and a false 25% achievement. Also include target-only region-months when the reporting scope requires them.',
    selfCheck: [
      'I aggregated actuals to region-month first (or used separate facts with shared dimensions).',
      'I calculated Actual=150, Target=200, Variance=-50, Achievement=75%.',
      'I identified the wrong repeated target sum (600 → false 25%) and target-only months.',
    ],
  },
  'excel-bi-19': {
    modelAnswer: 'For share within North, denominator=200, so A=40% and B=60%. That change is correct. A share of global all-category revenue would be 80/400=20%, a different metric needing an explicitly unfiltered denominator. Confirm which filters should affect numerator and denominator; ordinary Show Values As % of Grand Total is not a universal fixed-global-denominator solution.',
    selfCheck: [
      'I said it is NOT necessarily a bug — it depends on the metric definition.',
      'I contrasted share within North (80/200 = 40%) vs global share (80/400 = 20%).',
      'I noted % of Grand Total does not lock a fixed global denominator under slicers.',
    ],
  },
  'excel-bi-20': {
    modelAnswer: 'Check the source range first: the new rows are outside it. Convert source data to an Excel Table and point the PivotTable to that table; confirm the added rows are inside the expanded table and refresh. Then check date types, grouping, report filters and slicers. Validate source and Pivot totals for March. For external data, refresh the query and PivotTable in the correct order.',
    selfCheck: [
      'I checked the source range first (A1:D101 missed A102:D120).',
      'I converted the source to an Excel Table so future rows expand automatically.',
      'I checked date types, filters/slicers, refresh order, and reconciled March totals.',
    ],
  },

  // ---------- Section 5. Combining Data & Understanding Relationships (Q21–Q25) ----------
  'excel-bi-21': {
    modelAnswer: 'Use Sales as the order-line fact, with Product, Customer and a complete Date dimension. Relate unique dimension keys to the corresponding fact foreign keys. Store the required historical region explicitly if current customer region is not the intended definition. COUNTROWS(Sales) counts lines, not orders; distinct order_id counts orders. Validate uniqueness, orphan keys and reconciliation totals.',
    selfCheck: [
      'I named Sales as the order-line fact and Product, Customer, Date as dimensions.',
      'I distinguished COUNTROWS(Sales) (lines) vs distinct order_id (orders).',
      'I noted historical region handling and key/orphan/reconciliation checks.',
    ],
  },
  'excel-bi-22': {
    modelAnswer: 'Two lines times three payments produces six combinations. Summed line revenue becomes 300 and summed payments becomes 200, although each true total is 100. Aggregate each table to order grain before joining for an order summary, or model separate facts with a shared unique Order dimension and carefully defined filters. A relationship is not permission to sum duplicated joined values.',
    selfCheck: [
      'I calculated the 6 joined rows: revenue inflated to 300, payments to 200 (true totals = 100 each).',
      'I proposed aggregating to order grain before joining OR separate facts with a shared Order dimension.',
    ],
  },
  'excel-bi-23': {
    modelAnswer: 'Use unique Adviser and Account tables with a bridge containing distinct adviser-account pairs; configure and test filter propagation for the selected tool. Full-credit reporting gives X=150 and Y=100, but the distinct-account grand total is 150, not 250. If totals must be additive, define allocation weights, such as splitting A equally: X=100, Y=50. Do not arbitrarily remove valid ownership records.',
    selfCheck: [
      'I used unique Adviser and Account tables with a distinct adviser-account bridge table.',
      'I contrasted full-credit (X=150, Y=100, total=150) vs weighted allocation (X=100, Y=50).',
      'I said NOT to arbitrarily delete valid ownership rows.',
    ],
  },
  'excel-bi-24': {
    modelAnswer: 'Define separate date roles. In Power BI, use an active order-date relationship and an inactive delivery-date relationship activated by the delivery measure, or separate role-playing Date dimensions. In Tableau, design the date roles and calculations explicitly; do not assume Power BI relationship activation syntax applies. O1 belongs to January orders and February deliveries. Exclude missing delivery dates from delivered counts. Test filters against known orders.',
    selfCheck: [
      'I used separate date roles (active/inactive relationships in Power BI or role-playing Date tables).',
      'I placed O1 in January orders and February deliveries, and excluded NULL delivery dates.',
      'I noted Tableau does not use Power BI relationship-activation syntax.',
    ],
  },
  'excel-bi-25': {
    modelAnswer: 'Check the filter field source, relationship existence/status, key types and formatting, dimension uniqueness, orphan fact keys and filter direction. Then inspect whether the metric removes the category filter or uses an unrelated table. Fix the specific relationship or calculation and retest. Broad bidirectional filtering can introduce ambiguous paths or unexpected totals; it is not a default repair.',
    selfCheck: [
      'I listed key diagnostics: source field, relationship status, key types/formatting, uniqueness, orphans, filter direction.',
      'I checked whether the measure removes the category filter.',
      'I warned against enabling bidirectional filtering everywhere.',
    ],
  },

  // ---------- Section 6. Calculating KPIs & Understanding Filters (Q26–Q30) ----------
  'excel-bi-26': {
    modelAnswer: 'Line profit can be calculated per row. Overall profit margin is SUM(profit)/SUM(revenue)=14%, not the 30% average of row margins. In an Import Power BI model, a calculated column is stored and recalculated on refresh; a measure is evaluated in filter context. In Tableau, a calculated field may be a dimension or measure and may contain row-level or aggregate logic. Calculated field and measure are not opposing categories.',
    selfCheck: [
      'I got 14% overall margin (140/1000), not 30% average of row margins.',
      'I accurately distinguished Power BI calculated column (stored on refresh) vs measure (filter context).',
      'I accurately explained Tableau calculated fields (can be row-level or aggregate, dimension or measure).',
    ],
  },
  'excel-bi-27': {
    modelAnswer: 'Numerator respects all selections: 80. Denominator removes only the category filter while preserving North and the date scope: 200. Share=40%, not 100% and not 20%. In Power BI, a measure can remove the relevant Category column filter in CALCULATE; remove all applicable category fields only if that is the requirement. Tableau needs a deliberately designed calculation/filter order; an ordinary percent-of-total table calculation after filtering to A can return 100%.',
    selfCheck: [
      'I got 80/200 = 40% (and contrasted the wrong 100% and 20%).',
      'I kept region and date filters while removing only the category filter in the denominator.',
      'I noted Power BI CALCULATE filter removal vs Tableau filter order of operations.',
    ],
  },
  'excel-bi-28': {
    modelAnswer: 'North has two distinct orders; South has one. Globally there are two distinct orders, not three. Distinct counts are non-additive across overlapping regions. Recalculate the total at total context. If the business needs additive regional order counts, agree a single attribution rule or allocate orders; do not silently change the definition to line count.',
    selfCheck: [
      'I gave North=2, South=1, Global=2 (NOT 3).',
      'I explained distinct counts are non-additive across overlapping regions.',
      'I recommended recalculating at total context or agreeing an attribution rule.',
    ],
  },
  'excel-bi-29': {
    modelAnswer: 'Filter local timestamps >= March 3 00:00 and < March 10 00:00, or the equivalent Date keys. Convert timestamps to the agreed business timezone before deriving dates. Using >= TODAY()-7 and <= TODAY() on dates includes eight dates. A stored calculated flag only changes when recalculated/refreshed; use an appropriate relative-date filter or query-time metric, and define how the as-of date/timezone is supplied.',
    selfCheck: [
      'I used >= March 3 00:00 and < March 10 00:00 in Asia/Kolkata timezone.',
      'I explained why >= TODAY()-7 AND <= TODAY() covers 8 dates.',
      'I noted a stored calculated flag goes stale between refreshes.',
    ],
  },
  'excel-bi-30': {
    modelAnswer: 'March-to-date is not comparable with full February. Compare March 1-9 with February 1-9: 90/81-1=11.11% growth, or compare daily averages with clearly stated windows. Full-February daily average=10 and March observed daily average=10. Show data-through date and coverage. Account for weekday mix/seasonality before attributing a change; do not extrapolate March as if it were observed revenue.',
    selfCheck: [
      'I explained MTD (9 days) vs full month (28 days) is apples-to-oranges.',
      'I calculated 90/81 - 1 = 11.11% growth AND daily averages (10 vs 10).',
      'I included data-through date and weekday mix/seasonality caveat.',
    ],
  },

  // ---------- Section 7. Designing Interactive Dashboards (Q31–Q35) ----------
  'excel-bi-31': {
    modelAnswer: 'Clarify decisions, revenue definition, targets, audience access, date scope, comparison period, required drill level and freshness SLA. Start with revenue, target achievement and margin KPIs; add a trend, regional actual-versus-target comparison and product exception table. Include date/region/category controls, data-through time and metric definitions. Validate the draft with a manager before expanding it.',
    selfCheck: [
      'I clarified decisions, definitions, targets, access, scope, drill level, and SLA.',
      'I proposed a focused layout (KPIs, trend, actual vs target, exception table, controls, data-through time).',
      'I included validating the draft with the manager before adding more charts.',
    ],
  },
  'excel-bi-32': {
    modelAnswer: 'Use a scatter plot of spend against orders to inspect association, with one point per week. Use separate aligned time-series panels to inspect timing, seasonality and potential lag. Label units and investigate unusual weeks. Avoid claiming causation from correlation. Dual axes can manufacture an apparent visual match through scaling, so do not use overlapping lines as evidence of correlation.',
    selfCheck: [
      'I chose a scatter plot (1 point/week) for relationship and separate aligned time-series panels for timing.',
      'I warned against claiming causation from correlation.',
      'I warned against misleading dual-axis overlapping line charts.',
    ],
  },
  'excel-bi-33': {
    modelAnswer: 'Use appropriate hierarchies, selection controls and relationships; configure interactions so the selected scope reaches intended visuals. Explicitly exempt the benchmark from region/city/category filters while retaining date filters. Distinguish drilling to lower detail from filtering the whole page. Test selected, cleared and no-data states; show filter context and label the benchmark scope to avoid misleading comparisons.',
    selfCheck: [
      'I exempted the benchmark card from region/city/category filters while keeping date filters.',
      'I distinguished drill-down from page-level filtering.',
      'I tested selected, cleared, and no-data states and labeled the benchmark scope.',
    ],
  },
  'excel-bi-34': {
    modelAnswer: 'Use a metric selector with explicitly defined calculations and dynamic titles/formatting. Power BI can use field parameters or a selector-driven measure with suitable dynamic formatting; Tableau can use a parameter and calculated fields with deliberate format handling. Update axis labels, number formats, tooltip definitions and sorting. Do not format margin as currency or average row margins. Set a defined default and handle unsupported multiple selections.',
    selfCheck: [
      'I updated units/number formats, axis labels, tooltips, titles, and sorting dynamically.',
      'I mentioned Power BI field parameters/dynamic format or Tableau parameter + calculated fields.',
      'I handled default and multi-selection edge cases and avoided averaging row margins.',
    ],
  },
  'excel-bi-35': {
    modelAnswer: 'A: variance=-50, achievement=75%. B: variance=+80, percentage achievement undefined. C: target comparison unavailable, not a zero target. Use bars or a table with actual, target, absolute variance and defined percentage metrics. Include text/icons alongside color, consistent units and clear missing labels. Do not show B as 100% or C as overachievement.',
    selfCheck: [
      'I gave A (-50, 75%), B (+80, undefined %), C (comparison unavailable).',
      'I avoided showing B as 100% or C as overachievement.',
      'I included accessible formatting (text/icons alongside color).',
    ],
  },

  // ---------- Section 8. Troubleshooting & Maintaining Reports (Q36–Q40) ----------
  'excel-bi-36': {
    modelAnswer: 'Align dates/timezone, completion status, gross/net definition, currency, refunds and refresh cutoff. Reconcile row counts, distinct order IDs and totals at each transformation/merge. Check duplicate dimension keys, many-to-many expansion, excluded rows, blank keys and measure filter removal. Compare by day or region to isolate the first divergence. Retain sample mismatched IDs and stage totals. Repair the cause, then rerun reconciliation; do not force the displayed total to match.',
    selfCheck: [
      'I aligned scope/definitions first (dates, timezone, status, gross/net, refunds, cutoff).',
      'I reconciled row counts, distinct order IDs, and totals at each step and isolated by day/region.',
      'I retained mismatched IDs and stage totals and fixed the root cause rather than forcing the total.',
    ],
  },
  'excel-bi-37': {
    modelAnswer: 'Read service refresh logs and identify the failing source/step. Check service credentials, gateway availability and mapping, network/source access, parameter paths, permissions and recent schema changes. Laptop access does not prove the service has access. Confirm a successful retry and reconcile totals. Display or communicate stale data status and the last successful data-through time; do not merely hide the failure or repeatedly retry without diagnosis.',
    selfCheck: [
      'I checked refresh logs, credentials, gateway, network/permissions, parameters, and schema changes.',
      'I noted laptop access does not prove service access.',
      'I communicated stale data status and last successful refresh time to stakeholders.',
    ],
  },
  'excel-bi-38': {
    modelAnswer: 'Measure data size, permitted refresh frequency, latency target, source capacity, concurrency, security and query performance. Cached/imported or extracted data can improve interaction speed but needs a refresh strategy meeting the SLA. Query-based access shifts work to the source and may increase latency/load; freshness also depends on caches and source updates. In Power BI compare Import and DirectQuery; in Tableau compare extracts and live connections. These are analogous choices, not identical feature sets. Test representative queries and users before deciding.',
    selfCheck: [
      'I evaluated size, refresh SLA, source capacity, concurrency, latency, and security.',
      'I explained live is NOT automatically faster or real-time (shifts load to source + caches).',
      'I compared Import/DirectQuery (Power BI) and Extract/Live (Tableau) and proposed testing.',
    ],
  },
  'excel-bi-39': {
    modelAnswer: 'Capture timings using the tool performance diagnostics, such as Power BI Performance Analyzer, and source query logs. Test visuals individually and inspect expensive queries/calculations. Reduce unnecessary detail/visuals, use an appropriate grain and model, and optimize the measured slow calculation or source query. Consider aggregates or cached data only after checking freshness requirements. Benchmark before and after using the same selections. Do not assume changing connection mode solves every bottleneck.',
    selfCheck: [
      'I used diagnostics (e.g., Performance Analyzer, source query logs) to isolate the slow layer.',
      'I cut unnecessary visuals/large detail tables and optimized measured slow queries/calculations.',
      'I benchmarked before and after with identical selections.',
    ],
  },
  'excel-bi-40': {
    modelAnswer: 'Enforce row-level access in the governed data/model layer using a validated user-to-region mapping and the authenticated identity. A hidden page or slicer is presentation, not security. Configure relationships/policies so permitted regions reach the facts, deny unmapped users under the chosen policy, and test each identity including multi-region and unauthorized cases. In Power BI, test RLS with actual service roles: workspace Admin/Member/Contributor roles are not restricted like Viewers. Tableau needs its own supported row-level-security design and permission checks; DAX rules do not transfer directly.',
    selfCheck: [
      'I explained slicers/hidden pages are presentation, not security.',
      'I designed model/data-layer RLS with a user-to-region mapping, multi-region support, and default deny.',
      'I tested with actual Viewer roles (noting Admin/Member/Contributor bypass RLS in Power BI).',
    ],
  },
};
