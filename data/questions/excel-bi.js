/**
 * Excel & BI Interview Questions (Q01–Q40 from excel-and-bi-40-interview-questions-and-answers.pdf).
 * Part A — Excel: Q01–Q20 (4 topics × 5 questions)
 * Part B — BI:    Q21–Q40 (4 topics × 5 questions)
 * IMPORTANT: ZERO solutions in this file. Solutions live in ../solutions/excel-bi-solutions.js.
 */

export const EXCEL_BI_TOPICS = [
  {
    id: 'excel-bi-clean',
    title: 'Excel: Cleaning & Validation',
    description: 'Q01–Q05: Clean keys, locale numbers, duplicate snapshots, DD/MM dates, Data Validation.',
    order: 3,
    comingSoon: false,
  },
  {
    id: 'excel-bi-match',
    title: 'Excel: Matching & Reconciling',
    description: 'Q06–Q10: Duplicate lookup keys, two-column match, effective-date pricing, reconciliation.',
    order: 4,
    comingSoon: false,
  },
  {
    id: 'excel-bi-cond',
    title: 'Excel: Conditional Calculations',
    description: 'Q11–Q15: Timestamp month sums, weighted average, exception tiers, distinct buyers, zero growth.',
    order: 5,
    comingSoon: false,
  },
  {
    id: 'excel-bi-summary',
    title: 'Excel: Summarizing & Comparing',
    description: 'Q16–Q20: Pivot Count vs Sum, distinct buyers, mismatched grains, slicers, refresh issues.',
    order: 6,
    comingSoon: false,
  },
  {
    id: 'bi-models',
    title: 'BI: Data Models & Relationships',
    description: 'Q21–Q25: Grain, fact-to-fact fan-out, bridge tables, role-playing dates, broken filters.',
    order: 7,
    comingSoon: false,
  },
  {
    id: 'bi-kpis',
    title: 'BI: KPIs & Filter Context',
    description: 'Q26–Q30: Row vs aggregate metrics, share denominators, distinct orders, 7-day & MTD windows.',
    order: 8,
    comingSoon: false,
  },
  {
    id: 'bi-dashboards',
    title: 'BI: Designing Dashboards',
    description: 'Q31–Q35: Scoping requests, chart choice, drill paths, metric switchers, target variance.',
    order: 9,
    comingSoon: false,
  },
  {
    id: 'bi-trouble',
    title: 'BI: Troubleshooting & Security',
    description: 'Q36–Q40: Reconciling totals, refresh failures, Import vs Live, slow reports, RLS.',
    order: 10,
    comingSoon: false,
  },
];

export const EXCEL_BI_QUESTIONS = [
  // ---------- Section 1. Cleaning & Validating Data (Q01–Q05) ----------
  {
    id: 'excel-bi-01', topicId: 'excel-bi-clean', sourceLabel: 'Excel & BI PDF · Q01',
    title: 'Clean a key without damaging identifiers', difficulty: 'Easy', kind: 'concept',
    prompt: 'Write a formula to normalize the account code in A2: remove nonbreaking spaces and outer/repeated ordinary spaces, then uppercase it. Preserve leading zeros. What additional check would you make before using the cleaned column as a lookup key?',
    notes: [
      'Example input: A2 contains text " 00ab" + CHAR(160) + " ". Expected cleaned code: 00AB.',
      'Not runnable in this browser formula engine: SUBSTITUTE() and CHAR() are desktop Excel functions.',
    ],
    hints: [
      'Replace nonbreaking spaces (CHAR 160) with normal spaces BEFORE trimming.',
      'Combine UPPER, TRIM, and SUBSTITUTE — do NOT wrap with VALUE().',
    ],
  },
  {
    id: 'excel-bi-02', topicId: 'excel-bi-clean', sourceLabel: 'Excel & BI PDF · Q02',
    title: 'Convert amounts while distinguishing blanks and errors', difficulty: 'Medium', kind: 'concept',
    prompt: 'Write a formula in B2 and fill down to convert European-formatted amounts to numbers. Blank input should return an empty string; invalid text should return "Invalid", not zero. Inputs use comma decimals and period thousands separators.',
    notes: [
      'Example inputs: A2: "1.250,50"; A3: "0"; A4: empty cell; A5: "bad".',
      'Not runnable in this browser formula engine: NUMBERVALUE() is a desktop Excel function.',
    ],
    hints: [
      'Handle empty/whitespace-only cells first so they return "" instead of converting or failing.',
      'Use NUMBERVALUE(text, decimal_sep, group_sep) inside IFERROR(..., "Invalid").',
    ],
  },
  {
    id: 'excel-bi-03', topicId: 'excel-bi-clean', sourceLabel: 'Excel & BI PDF · Q03',
    title: 'Resolve duplicate snapshots using a business key', difficulty: 'Medium', kind: 'concept',
    prompt: 'An extract has repeated account IDs with different update times. Explain how to retain the newest record per account, using the highest revision number to break timestamp ties. Why is selecting Remove Duplicates on all columns not sufficient?',
    notes: [
      'Example rows (account, updated, revision, balance): (A, 2025-02-01 09:00, 1, 100), (A, 2025-02-02 09:00, 2, 120), (A, 2025-02-02 09:00, 3, 125), (B, 2025-02-01 09:00, 1, 80).',
      'Concept / Power Query workflow (cannot run Power Query in browser).',
    ],
    hints: [
      'Define the target grain first: one latest snapshot per account ID.',
      'Think max(updated) per account, then max(revision) among tied rows, then merge back to source.',
    ],
  },
  {
    id: 'excel-bi-04', topicId: 'excel-bi-clean', sourceLabel: 'Excel & BI PDF · Q04',
    title: 'Parse ambiguous dates explicitly', difficulty: 'Medium', kind: 'concept',
    prompt: 'Source dates are DD/MM/YYYY text. Explain a safe conversion and validation process when the computer uses a US locale. How should 03/04/2025 and 31/02/2025 be handled?',
    notes: [
      'Raw values: 03/04/2025, 31/02/2025, blank.',
      'Concept / Power Query locale workflow (cannot run Power Query in browser).',
    ],
    hints: [
      'Never rely on the laptop default locale when parsing DD/MM/YYYY text.',
      'Use Change Type with Locale (e.g., English United Kingdom) and keep conversion errors in a report.',
    ],
  },
  {
    id: 'excel-bi-05', topicId: 'excel-bi-clean', sourceLabel: 'Excel & BI PDF · Q05',
    title: 'Validate a reference code and quantity', difficulty: 'Hard', kind: 'concept',
    prompt: 'Write a custom Data Validation formula for A2:B100. A must contain an allowed product code and B must be an integer from 1 to 500. Allowed codes occupy F2:F4. Treat missing fields as invalid. What limitation remains?',
    notes: [
      'Example: F2:F4 = P01, P02, P03. Test rows: (P01, 2), (P04, 2), (P02, 2.5), (P03, blank).',
      'Not runnable in this browser formula engine: Data Validation rules and INT() require desktop Excel.',
    ],
    hints: [
      'Lock column letters ($A2, $B2) and the full allowed list ($F$2:$F$4) with A2 active.',
      'Check nonblank, COUNTIF > 0, ISNUMBER, B = INT(B), B >= 1, B <= 500 inside IFERROR(..., FALSE).',
    ],
  },

  // ---------- Section 2. Matching & Reconciling Records (Q06–Q10) ----------
  {
    id: 'excel-bi-06', topicId: 'excel-bi-match', sourceLabel: 'Excel & BI PDF · Q06',
    title: 'Detect ambiguous lookup matches', difficulty: 'Medium', kind: 'concept',
    prompt: 'Write a formula to return a customer region only if the lookup ID appears exactly once. Return "Missing" for zero matches and "Duplicate key" for multiple matches. Why is a successful XLOOKUP alone not enough?',
    notes: [
      'Example: A2:A4 IDs: C01, C01, C02. B2:B4 regions: North, South, West. Lookup ID in E2: C01.',
      'Write both the formula and the short reason why XLOOKUP alone hides duplicates.',
    ],
    hints: [
      'Count how many times E2 appears in the ID column before looking up the region.',
      'Nested IF with COUNTIF = 0 ("Missing"), COUNTIF > 1 ("Duplicate key"), else XLOOKUP.',
    ],
  },
  {
    id: 'excel-bi-07', topicId: 'excel-bi-match', sourceLabel: 'Excel & BI PDF · Q07',
    title: 'Match on two columns', difficulty: 'Medium', kind: 'concept',
    prompt: 'Write a formula to return the price for a product and region combination. Product alone is not unique. Each product-region pair is unique. Lookup product is E2 and lookup region is F2.',
    notes: [
      'Example A2:C4 (Product, Region, Price): (P01, North, 100), (P01, South, 110), (P02, North, 80). E2=P01, F2=South.',
      'Also mention what to watch out for if concatenating columns or if pairs are not unique.',
    ],
    hints: [
      'Create a 1/0 Boolean array by multiplying two equality checks.',
      'Use XLOOKUP(1, (col1=val1)*(col2=val2), return_col, "Missing", 0).',
    ],
  },
  {
    id: 'excel-bi-08', topicId: 'excel-bi-match', sourceLabel: 'Excel & BI PDF · Q08',
    title: 'Find a price effective on the order date', difficulty: 'Medium', kind: 'concept',
    prompt: 'A single product has a dated price history. Write a formula to return the price effective on an order date, using the latest effective date not later than that date. Return "No prior price" for orders before the first record.',
    notes: [
      'Example: A2:A4 dates = 2025-01-01, 2025-02-01, 2025-03-01. B2:B4 prices = 90, 100, 120. E2 = 2025-02-15.',
      'Dates are unique. Mention what changes if the history contains multiple products.',
    ],
    hints: [
      'You want an exact match or the next smaller date.',
      'XLOOKUP match_mode = -1 handles exact match or next smaller item.',
    ],
  },
  {
    id: 'excel-bi-09', topicId: 'excel-bi-match', sourceLabel: 'Excel & BI PDF · Q09',
    title: 'Reconcile amounts without hiding unmatched orders', difficulty: 'Hard', kind: 'concept',
    prompt: 'Write formulas to compare source and ledger totals per order ID in E2. IDs may repeat in either extract. Distinguish an unmatched ID from a genuine zero difference. Assume numeric amounts and nonblank IDs.',
    notes: [
      'Example Source A2:B4 (ID, Amount): (O1, 40), (O1, 60), (O2, 80).',
      'Example Ledger H2:I4 (ID, Amount): (O1, 100), (O3, 70), (O3, 10). Test E2 = O1, O2, and O3.',
    ],
    hints: [
      'A simple SUMIF minus SUMIF returns 0 when both are missing or misleads when one side is missing.',
      'Check COUNTIF = 0 in Source ("Ledger only") and Ledger ("Source only") before subtracting SUMIFs.',
    ],
  },
  {
    id: 'excel-bi-10', topicId: 'excel-bi-match', sourceLabel: 'Excel & BI PDF · Q10',
    title: 'Compare occurrence counts across extracts', difficulty: 'Easy', kind: 'concept',
    prompt: 'Write a formula to show the change in occurrence count for the ID in E2, current minus previous. Explain why checking whether an ID exists in both extracts misses some differences.',
    notes: [
      'Example Previous A2:A5: O1, O1, O2, O4. Current C2:C5: O1, O2, O2, O3.',
      'Evaluate for O1, O2, O3, and O4.',
    ],
    hints: [
      'Subtract the previous count from the current count.',
      'Use COUNTIF on the current range minus COUNTIF on the previous range over a distinct union of IDs.',
    ],
  },

  // ---------- Section 3. Conditional Calculations & Business Metrics (Q11–Q15) ----------
  {
    id: 'excel-bi-11', topicId: 'excel-bi-cond', sourceLabel: 'Excel & BI PDF · Q11',
    title: 'Sum a month including timestamps', difficulty: 'Medium', kind: 'concept',
    prompt: 'Write a formula to sum completed North-region revenue for February 2025. Dates include times. Explain why using <= February 28 at midnight can miss valid records.',
    notes: [
      'Example A2:D5 (Timestamp, Region, Status, Revenue): (2025-02-01 00:00, North, Done, 100), (2025-02-28 18:00, North, Done, 50), (2025-03-01 00:00, North, Done, 200), (2025-02-15 10:00, North, Cancelled, 90).',
      'Not runnable in this browser formula engine: DATE() and Excel datetime serials require desktop Excel.',
    ],
    hints: [
      'Use a half-open date window: inclusive start, exclusive next-month start.',
      'SUMIFS with ">="&DATE(2025,2,1) and "<"&DATE(2025,3,1).',
    ],
  },
  {
    id: 'excel-bi-12', topicId: 'excel-bi-cond', sourceLabel: 'Excel & BI PDF · Q12',
    title: 'Calculate a weighted average', difficulty: 'Hard', kind: 'concept',
    prompt: 'Write a formula to calculate average selling price weighted by units. Exclude rows with a missing price or nonpositive quantity. Return "No valid units" if no rows qualify. Price cells contain numbers or are genuinely empty; quantities are numeric.',
    notes: [
      'Example: A2:A5 prices = 10, 20, blank, 50. B2:B5 units = 1, 3, 8, 0.',
      'Not runnable in this browser formula engine: SUMPRODUCT() is a desktop Excel function.',
    ],
    hints: [
      'Apply the exact same eligibility mask in BOTH numerator and denominator.',
      'Use SUMPRODUCT(--ISNUMBER(prices), --(units>0), prices, units) divided by eligible units, wrapped in IFERROR.',
    ],
  },
  {
    id: 'excel-bi-13', topicId: 'excel-bi-cond', sourceLabel: 'Excel & BI PDF · Q13',
    title: 'Classify exceptions using ordered conditions', difficulty: 'Medium', kind: 'concept',
    prompt: 'Write a formula in D2 to classify an order: "Review" if amount or due date is missing; otherwise "High overdue" if unpaid, overdue and amount is at least 1000; otherwise "Overdue" if unpaid and overdue; otherwise "OK". As-of date is F1.',
    notes: [
      'Columns: A=Amount, B=DueDate, C=Paid (Yes/No). F1=2025-03-10.',
      'Test row: A2=1200, B2=2025-03-09, C2=No.',
    ],
    hints: [
      'Put the missing-data check FIRST, and the stricter rule (High overdue) BEFORE the general rule (Overdue).',
      'Nested IF with OR(A2="",B2="") then AND(C2="No", B2<$F$1, A2>=1000) then AND(C2="No", B2<$F$1).',
    ],
  },
  {
    id: 'excel-bi-14', topicId: 'excel-bi-cond', sourceLabel: 'Excel & BI PDF · Q14',
    title: 'Count distinct qualifying buyers', difficulty: 'Hard', kind: 'concept',
    prompt: 'Write a formula to count distinct nonblank customers with completed purchases. Repeated completed orders should count once; cancelled purchases should not count. Assume Microsoft 365 or another Excel version supporting FILTER and UNIQUE.',
    notes: [
      'Example: A2:A6 Customer = A, A, B, C, blank. B2:B6 Status = Done, Done, Cancelled, Done, Done.',
      'Not runnable in this browser formula engine: LET(), UNIQUE(), and FILTER() require Excel 365.',
    ],
    hints: [
      'Filter to qualifying rows BEFORE deduplicating, and guard against empty-result fallback.',
      'Use LET + UNIQUE(FILTER(..., "")) then SUM(--(ids<>"")).',
    ],
  },
  {
    id: 'excel-bi-15', topicId: 'excel-bi-cond', sourceLabel: 'Excel & BI PDF · Q15',
    title: 'Growth when the previous value is zero', difficulty: 'Easy', kind: 'concept',
    prompt: 'Write a formula for revenue growth from previous period A2 to current period B2. Missing inputs should return "Missing"; a zero previous value should return "Undefined". Both values, when present, are nonnegative numbers. Explain the zero-to-zero case.',
    notes: [
      'Test pairs (Previous, Current): (100, 120), (0, 50), (0, 0), (blank, 20).',
      'Include your explanation of (0, 0) in your answer.',
    ],
    hints: [
      'Check missing inputs first, then check previous = 0, then compute growth.',
      'IF(OR(A2="",B2=""), "Missing", IF(A2=0, "Undefined", (B2-A2)/A2)).',
    ],
  },

  // ---------- Section 4. Summarizing & Comparing Data (Q16–Q20) ----------
  {
    id: 'excel-bi-16', topicId: 'excel-bi-summary', sourceLabel: 'Excel & BI PDF · Q16',
    title: 'A PivotTable shows Count instead of Sum', difficulty: 'Easy', kind: 'concept',
    prompt: 'A revenue PivotTable shows Count of Revenue and an unexpectedly low total after switching to Sum. Explain how you would diagnose and repair it without converting genuine missing values to zero.',
    notes: [
      'Example input: numeric 100, text "200", blank, and text "unknown". Valid known revenue should total 300.',
      'Concept / PivotTable workflow (cannot run PivotTables in browser).',
    ],
    hints: [
      'Switching to Sum alone does not fix numeric text values stored in the source.',
      'Clean valid numeric text in staging, flag invalid text, keep genuine blanks missing, refresh, and reconcile to 300.',
    ],
  },
  {
    id: 'excel-bi-17', topicId: 'excel-bi-summary', sourceLabel: 'Excel & BI PDF · Q17',
    title: 'Distinct buyers in a PivotTable', difficulty: 'Medium', kind: 'concept',
    prompt: 'A PivotTable counts four customer rows, but you need distinct buyers by region and an overall distinct total. Explain how to configure it and why adding regional buyer counts can be wrong.',
    notes: [
      'Example rows (Region, Buyer): (North, A), (North, A), (South, A), (South, B). North distinct=1, South distinct=2, overall distinct=2.',
      'Concept / PivotTable Data Model workflow (cannot run PivotTables in browser).',
    ],
    hints: [
      'A buyer can purchase in more than one region — distinct counts do not simply add up.',
      'Add data to the Data Model and select Distinct Count (excluding blanks), or deduplicate at each level separately.',
    ],
  },
  {
    id: 'excel-bi-18', topicId: 'excel-bi-summary', sourceLabel: 'Excel & BI PDF · Q18',
    title: 'Actual and target are stored at different grains', difficulty: 'Medium', kind: 'concept',
    prompt: 'Explain how to compare monthly actual revenue with a monthly regional target when actuals are order-level and targets are one row per region-month. What happens if the target is attached to every order and summed?',
    notes: [
      'Example: North-February orders = 40, 60, 50. North-February target = 200.',
      'Include the wrong total caused by repeating targets.',
    ],
    hints: [
      'Never join a higher-grain table (region-month target) onto a lower-grain table (orders) and then sum the target.',
      'Aggregate actuals to region-month first, or keep separate fact tables sharing dimensions.',
    ],
  },
  {
    id: 'excel-bi-19', topicId: 'excel-bi-summary', sourceLabel: 'Excel & BI PDF · Q19',
    title: 'Contribution percentage under a slicer', difficulty: 'Medium', kind: 'concept',
    prompt: 'A PivotTable shows category revenue as percentage of grand total. When a region slicer changes, percentages change. Is this necessarily a bug? Explain how you would define and validate the denominator.',
    notes: [
      'Example: Overall A=100, B=300. In North, A=80, B=120.',
      'Compare share within selected region vs share of all-region revenue.',
    ],
    hints: [
      'Ask what business question the percentage answers: share within North vs share of total company revenue.',
      'Show both calculations: 80/200 = 40% (filtered denominator) vs 80/400 = 20% (unfiltered global denominator).',
    ],
  },
  {
    id: 'excel-bi-20', topicId: 'excel-bi-summary', sourceLabel: 'Excel & BI PDF · Q20',
    title: 'New rows are missing after refresh', difficulty: 'Easy', kind: 'concept',
    prompt: 'A report is refreshed after new March rows are added, but March does not appear. Give a diagnostic sequence and a sustainable fix. Why is refreshing alone not enough?',
    notes: [
      'Example: Pivot source is a fixed range A1:D101. New rows were pasted into A102:D120.',
      'Concept / PivotTable maintenance workflow.',
    ],
    hints: [
      'Check whether the new rows fall inside the PivotTable source range.',
      'Convert the source to an Excel Table, then check date types, filters/slicers, and refresh order.',
    ],
  },

  // ---------- Section 5. Combining Data & Understanding Relationships (Q21–Q25) ----------
  {
    id: 'excel-bi-21', topicId: 'bi-models', sourceLabel: 'Excel & BI PDF · Q21',
    title: 'Choose the grain before building a model', difficulty: 'Medium', kind: 'concept',
    prompt: 'Design a model for sales by product, customer, region and month. One sales row is an order line. Identify the fact and dimensions, their keys, and an important limitation of counting fact rows.',
    notes: [
      'Sales columns: order_id, line_id, order_date, product_id, customer_id, quantity, line_revenue.',
      'Product and Customer each have a unique ID; customer includes region.',
    ],
    hints: [
      'Identify the star schema: one fact table at order-line grain plus dimension tables.',
      'Explain COUNTROWS(Sales) vs distinct order_id, plus historical region vs current region.',
    ],
  },
  {
    id: 'excel-bi-22', topicId: 'bi-models', sourceLabel: 'Excel & BI PDF · Q22',
    title: 'Joining two facts inflates revenue', difficulty: 'Hard', kind: 'concept',
    prompt: 'Explain the output and a correct modeling approach when order lines are joined directly to payment events on order_id. Both tables have multiple rows per order.',
    notes: [
      'Example: Order O1 lines = revenue 40 and 60. Payment events for O1 = 30, 30, 40. Direct equality join returns six rows.',
      'Calculate both the inflated totals and the true totals.',
    ],
    hints: [
      'Many-to-many join creates a Cartesian multiplication within each order_id (2 × 3 = 6 rows).',
      'Aggregate each table to order grain before joining, OR use separate facts with a shared unique Order dimension.',
    ],
  },
  {
    id: 'excel-bi-23', topicId: 'bi-models', sourceLabel: 'Excel & BI PDF · Q23',
    title: 'Handle shared ownership without double-counting', difficulty: 'Hard', kind: 'concept',
    prompt: 'An account can belong to multiple advisers. How would you model adviser-to-account ownership, and what must you clarify about adviser totals and the grand total?',
    notes: [
      'Example: Account A balance=100, owned by advisers X and Y. Account B balance=50, owned by X.',
      'Address both full-credit reporting and allocation weights.',
    ],
    hints: [
      'Use a bridge table holding distinct adviser-account pairs between unique Adviser and Account dimensions.',
      'Clarify whether grand total is distinct accounts (150) or weighted/allocated shares (X=100, Y=50).',
    ],
  },
  {
    id: 'excel-bi-24', topicId: 'bi-models', sourceLabel: 'Excel & BI PDF · Q24',
    title: 'Compare order date and delivery date', difficulty: 'Medium', kind: 'concept',
    prompt: 'A dashboard needs monthly orders by order date and monthly deliveries by delivery date. Explain how you would avoid accidentally counting deliveries against order month.',
    notes: [
      'Example: O1 ordered January 30, delivered February 2. O2 ordered February 3, not yet delivered.',
      'Compare how this works in Power BI vs Tableau.',
    ],
    hints: [
      'An order has two different date roles: order date and delivery date.',
      'Mention active + inactive relationship (Power BI) or separate role-playing Date dimensions, and excluding NULL delivery dates.',
    ],
  },
  {
    id: 'excel-bi-25', topicId: 'bi-models', sourceLabel: 'Excel & BI PDF · Q25',
    title: 'A dimension filter does not affect sales', difficulty: 'Medium', kind: 'concept',
    prompt: 'A category filter changes the product list but not total sales. Give a diagnostic sequence rather than turning on bidirectional filtering everywhere.',
    notes: [
      'Example: Products contains ProductID and Category. Sales contains ProductID and Revenue. ProductID formats may differ between sources.',
      'Explain why broad bidirectional filtering is risky.',
    ],
    hints: [
      'Verify the relationship, key data types/formatting, uniqueness, orphan keys, and filter direction step by step.',
      'Also inspect whether the measure itself removes the category filter.',
    ],
  },

  // ---------- Section 6. Calculating KPIs & Understanding Filters (Q26–Q30) ----------
  {
    id: 'excel-bi-26', topicId: 'bi-kpis', sourceLabel: 'Excel & BI PDF · Q26',
    title: 'Row-level calculations versus dynamic metrics', difficulty: 'Easy', kind: 'concept',
    prompt: 'Explain when to use a row-level calculated field and when to use an aggregate metric. Use line profit and overall profit margin as examples. How does the terminology differ between Power BI and Tableau?',
    notes: [
      'Example rows (Revenue, Cost): (100, 50), (900, 810). Total profit=140, total revenue=1000.',
      'Show why averaging row margins fails.',
    ],
    hints: [
      'Line profit works per row, while ratio KPIs must aggregate numerator and denominator first.',
      'Contrast Power BI (calculated column vs measure) with Tableau (calculated field can be row-level or aggregate, dimension or measure).',
    ],
  },
  {
    id: 'excel-bi-27', topicId: 'bi-kpis', sourceLabel: 'Excel & BI PDF · Q27',
    title: 'Make the denominator follow the right filters', difficulty: 'Hard', kind: 'concept',
    prompt: 'Define category revenue share within the selected region. Region and date filters should remain; the category denominator should include every category, even if the user selects only one category. Explain the calculation and test case.',
    notes: [
      'Example: North: A=80, B=120. South: A=20, B=180. Select North and category A.',
      'Explain expected output vs the two common wrong outputs (100% and 20%).',
    ],
    hints: [
      'Numerator keeps all filters (80); denominator removes ONLY the category filter while preserving region and date (200).',
      'Mention CALCULATE removing Category filter (Power BI) vs order-of-operations care in Tableau.',
    ],
  },
  {
    id: 'excel-bi-28', topicId: 'bi-kpis', sourceLabel: 'Excel & BI PDF · Q28',
    title: 'Count unique orders, not lines', difficulty: 'Medium', kind: 'concept',
    prompt: 'Explain the correct total and regional order counts when an order contains lines assigned to more than one fulfillment region. Should the total equal the sum of regional counts?',
    notes: [
      'Example lines: O1/North, O1/South, O2/North. IDs are nonblank.',
      'Compare North count, South count, and global total.',
    ],
    hints: [
      'Order O1 appears in both North and South, so distinct counts are non-additive across overlapping regions.',
      'Recalculate distinct count at total context (2, not 3); agree an attribution rule only if additive counts are required.',
    ],
  },
  {
    id: 'excel-bi-29', topicId: 'bi-kpis', sourceLabel: 'Excel & BI PDF · Q29',
    title: 'Calculate a seven-day KPI with precise boundaries', difficulty: 'Medium', kind: 'concept',
    prompt: 'Define the last seven completed calendar days of sales as of March 10, 2025. Today must be excluded. Explain the timestamp boundary and how you would make the metric update reliably.',
    notes: [
      'Business timezone: Asia/Kolkata. Intended dates: March 3 through March 9, inclusive.',
      'Explain why >= TODAY()-7 AND <= TODAY() is wrong.',
    ],
    hints: [
      'Use a half-open timestamp window converted to the business timezone first.',
      'Filter >= March 3 00:00 and < March 10 00:00, and evaluate dynamically rather than relying on a stale calculated flag.',
    ],
  },
  {
    id: 'excel-bi-30', topicId: 'bi-kpis', sourceLabel: 'Excel & BI PDF · Q30',
    title: 'Compare periods without mixing incomplete data', difficulty: 'Easy', kind: 'concept',
    prompt: 'On March 10, a KPI compares March revenue of 90 with February revenue of 280 and reports a large decline. Explain why this may be misleading and propose a defensible comparison. Assume both months are fully captured up to their stated cutoffs.',
    notes: [
      'Example: March contains only March 1–9 (total 90). Full February has 28 days (total 280). February 1–9 total = 81.',
      'Calculate both the like-for-like growth % and the daily averages.',
    ],
    hints: [
      'Never compare a partial month (9 days) directly to a full month (28 days).',
      'Compare March 1–9 vs Feb 1–9 (90 vs 81) or daily averages (10 vs 10), and show the data-through date.',
    ],
  },

  // ---------- Section 7. Designing Interactive Dashboards (Q31–Q35) ----------
  {
    id: 'excel-bi-31', topicId: 'bi-dashboards', sourceLabel: 'Excel & BI PDF · Q31',
    title: 'Turn a vague dashboard request into a plan', difficulty: 'Easy', kind: 'concept',
    prompt: 'A manager asks for a sales dashboard to "track performance". What would you clarify, and what initial layout would you propose without displaying every available chart?',
    notes: [
      'Audience: regional sales managers. Decisions may include identifying underperforming regions and products. Data refresh is daily.',
    ],
    hints: [
      'Clarify decisions, metric definitions, targets, access, date/comparison scope, drill level, and refresh SLA before building.',
      'Propose a focused layout: KPI strip, trend, regional actual-vs-target, product exception table, controls, and data-through date.',
    ],
  },
  {
    id: 'excel-bi-32', topicId: 'bi-dashboards', sourceLabel: 'Excel & BI PDF · Q32',
    title: 'Choose between trend and relationship charts', difficulty: 'Easy', kind: 'concept',
    prompt: 'You have weekly marketing spend and orders for 20 weeks. Which visuals would you use to investigate a relationship and to show timing? What conclusion should you avoid?',
    notes: [
      'One row per week with WeekStart, Spend, Orders. Spend and orders use different units.',
    ],
    hints: [
      'Use separate charts for relationship vs timing instead of squeezing two units onto one dual-axis line chart.',
      'Scatter plot for association; aligned time-series panels for timing/lag; never claim causation from correlation.',
    ],
  },
  {
    id: 'excel-bi-33', topicId: 'bi-dashboards', sourceLabel: 'Excel & BI PDF · Q33',
    title: 'Design filters and drill paths consistently', difficulty: 'Medium', kind: 'concept',
    prompt: 'Users need Region > City navigation and a product-category filter. A selection should update all relevant sales visuals, while a benchmark card intentionally stays global. Explain configuration and testing.',
    notes: [
      'Example: Select North, then Pune, then Home category. Benchmark definition: all regions and categories for the selected date period.',
    ],
    hints: [
      'Distinguish drilling inside one visual from filtering the entire page, and keep date filters active on the benchmark.',
      'Configure visual interactions, test selected/cleared/no-data states, and label the benchmark scope clearly.',
    ],
  },
  {
    id: 'excel-bi-34', topicId: 'bi-dashboards', sourceLabel: 'Excel & BI PDF · Q34',
    title: 'Switch between metrics with different units', difficulty: 'Medium', kind: 'concept',
    prompt: 'A user wants one chart that switches between revenue, order count and margin percentage. Explain how you would implement it and prevent a technically correct but misleading display.',
    notes: [
      'Revenue is currency, orders are counts, margin is a percentage calculated from aggregate totals.',
    ],
    hints: [
      'A metric selector must update formatting, labels, tooltips, and sorting — not just the number.',
      'Mention Power BI field parameters / dynamic formatting or Tableau parameters + calculated fields, plus default/multi-select handling.',
    ],
  },
  {
    id: 'excel-bi-35', topicId: 'bi-dashboards', sourceLabel: 'Excel & BI PDF · Q35',
    title: 'Display target variance without hiding failures', difficulty: 'Medium', kind: 'concept',
    prompt: 'Design a regional target-achievement view with these values. Explain how to show missing targets, zero targets and negative variance, including accessible formatting.',
    notes: [
      'Example: Region A actual=150, target=200. Region B actual=80, target=0. Region C actual=70, target=missing.',
    ],
    hints: [
      'Never turn a zero target into 100% achievement or treat a missing target as zero.',
      'Show actual, target, variance, and defined % achievement with text/icons alongside color.',
    ],
  },

  // ---------- Section 8. Troubleshooting & Maintaining Reports (Q36–Q40) ----------
  {
    id: 'excel-bi-36', topicId: 'bi-trouble', sourceLabel: 'Excel & BI PDF · Q36',
    title: 'Reconcile a dashboard total with the source', difficulty: 'Medium', kind: 'concept',
    prompt: 'The source reports 1200 revenue, but the dashboard shows 1350. Outline a step-by-step investigation and the evidence you would retain before changing a formula.',
    notes: [
      'Both totals are claimed to represent completed February orders. The dashboard combines orders, product attributes, and refunds.',
    ],
    hints: [
      'Align definitions and filters first (dates, timezone, status, gross/net, currency, refunds, refresh cutoff).',
      'Reconcile row counts, distinct order IDs, and totals stage by stage, isolating the first divergence by day/region.',
    ],
  },
  {
    id: 'excel-bi-37', topicId: 'bi-trouble', sourceLabel: 'Excel & BI PDF · Q37',
    title: 'Scheduled refresh fails but desktop refresh works', difficulty: 'Medium', kind: 'concept',
    prompt: 'A published report stops refreshing while the same source refreshes successfully on the analyst\'s laptop. Give a diagnostic sequence and a safe communication plan.',
    notes: [
      'Source is an on-premises database. The service still shows yesterday\'s successful refresh time.',
    ],
    hints: [
      'Laptop access does not prove the cloud BI service can reach the on-premises database.',
      'Check refresh logs, credentials, gateway availability/mapping, network access, schema changes — and communicate stale status clearly.',
    ],
  },
  {
    id: 'excel-bi-38', topicId: 'bi-trouble', sourceLabel: 'Excel & BI PDF · Q38',
    title: 'Choose a connection mode from requirements', difficulty: 'Medium', kind: 'concept',
    prompt: 'A dashboard has millions of rows, needs updates every 15 minutes and serves 100 users. How would you decide between cached/imported data and a live/query-based connection? Is live automatically faster or real-time?',
    notes: [
      'Source database has limited spare query capacity. Users need responsive region/category filtering. Tool may be Power BI or Tableau.',
    ],
    hints: [
      'Weigh data size, refresh SLA, source capacity, concurrency, latency target, and security.',
      'Compare Import vs DirectQuery (Power BI) and Extract vs Live (Tableau); test representative load before deciding.',
    ],
  },
  {
    id: 'excel-bi-39', topicId: 'bi-trouble', sourceLabel: 'Excel & BI PDF · Q39',
    title: 'Find the bottleneck in a slow report', difficulty: 'Hard', kind: 'concept',
    prompt: 'A report takes 20 seconds to respond to a region filter. How would you isolate whether the issue is the source query, model/calculation or visual rendering? What would you optimize first?',
    notes: [
      'One page has 18 visuals; two detailed tables return thousands of rows. Some calculations iterate over the full fact table.',
    ],
    hints: [
      'Measure first — do not guess or blindly switch connection modes.',
      'Use Performance Analyzer / query logs, cut unnecessary visuals/detail tables, fix slow calculations/queries, and benchmark before/after.',
    ],
  },
  {
    id: 'excel-bi-40', topicId: 'bi-trouble', sourceLabel: 'Excel & BI PDF · Q40',
    title: 'Secure regional data beyond a slicer', difficulty: 'Hard', kind: 'concept',
    prompt: 'Regional managers must only access permitted regions. Explain why a region slicer is not sufficient and how you would implement and validate access controls. Some managers are authorized for more than one region.',
    notes: [
      'Access mapping: alice@example.com -> North, West; bob@example.com -> South.',
    ],
    hints: [
      'Hidden pages and slicers are presentation controls, NOT real security.',
      'Enforce Row-Level Security (RLS) in the data/model layer with a user-to-region table, deny unmapped users, and test with actual Viewer roles.',
    ],
  },
];
