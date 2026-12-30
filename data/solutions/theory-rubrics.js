/**
 * Semantic Theory Rubrics + 2 Alternative Wordings for ALL 55 Theory Questions:
 *   - 5 SQL theory (sql-q01 .. sql-q05)
 *   - 10 Excel Retail & Bonus (excel-retail-01..05, excel-bonus-01..05)
 *   - 40 Excel & BI (excel-bi-01 .. excel-bi-40)
 *
 * Dynamically imported ONLY when Check Answer is clicked.
 * ZERO efficiency labels on theory `otherWays`.
 */

export const THEORY_RUBRICS = {
  // ======================== 5 SQL THEORY ========================
  'sql-q01': {
    minWords: 6, minLinks: 2,
    pairs: [
      {
        anchor: ['where'],
        target: ['row', 'rows', 'record', 'records', 'individual row', 'before group', 'before grouping', 'before aggregation', 'before group by', 'raw data', 'pre group'],
        antiTarget: ['after group', 'after grouping', 'after aggregation', 'filters groups', 'filter groups', 'keeps groups', 'aggregated', 'groups'],
      },
      {
        anchor: ['having'],
        target: ['group', 'groups', 'grouped', 'after group', 'after grouping', 'after aggregation', 'after group by', 'aggregate', 'aggregates', 'summary', 'sum(', 'count(', 'avg('],
        antiTarget: ['before group', 'before grouping', 'before aggregation', 'before group by', 'individual row', 'filters rows', 'filter rows', 'raw row'],
      },
    ],
    otherWays: [
      'WHERE narrows down individual rows before GROUP BY runs, whereas HAVING narrows down grouped/aggregated results (like SUM(amount) > 500) after GROUP BY runs.',
      'Use WHERE for raw column conditions prior to aggregation, and reserve HAVING for conditions on aggregate calculations created by grouping.',
    ],
  },

  'sql-q02': {
    minWords: 8, minLinks: 2,
    pairs: [
      {
        anchor: ['left join', 'left outer join', 'left'],
        target: ['left table', 'all left', 'every left', 'left rows', 'all rows from left', 'first table', 'keeps left', 'unmatched left'],
        antiTarget: ['only right', 'all right rows', 'every right row', 'right table only'],
      },
      {
        anchor: ['right join', 'right outer join', 'right'],
        target: ['right table', 'all right', 'every right', 'right rows', 'all rows from right', 'second table', 'keeps right', 'unmatched right'],
        antiTarget: ['only left', 'all left rows', 'every left row', 'left table only'],
      },
    ],
    ideas: [
      { anyOf: ['inner join', 'inner'], fullTextOk: true },
      { anyOf: ['full join', 'full outer', 'full', 'cross join', 'cross', 'self join', 'self'], fullTextOk: true },
    ],
    otherWays: [
      'INNER keeps matching pairs, FULL OUTER keeps unmatched rows from both sides, CROSS makes every pair, and a self join links a table to itself. LEFT keeps every row from the left table, while RIGHT keeps every row from the right table (filling unmatched columns with NULL).',
      'Reversing the two tables flips a LEFT JOIN into a RIGHT JOIN. Common join types are INNER, LEFT, RIGHT, FULL OUTER, CROSS, and self joins.',
    ],
  },

  'sql-q03': {
    minWords: 8, minLinks: 2,
    pairs: [
      {
        anchor: ['primary key', 'pk'],
        target: ['unique', 'uniquely', 'cannot be null', 'not null', 'no null', 'non null', 'identifies each row', 'one per table'],
        antiTarget: ['can be null', 'allows null', 'can repeat', 'allows duplicate', 'duplicates allowed', 'refers to parent'],
      },
      {
        anchor: ['foreign key', 'fk'],
        target: ['parent', 'other table', 'another table', 'links', 'references', 'referential', 'can repeat', 'duplicate', 'can be null', 'allows null', 'multiple foreign'],
        antiTarget: ['cannot repeat', 'identifies each row', 'must be unique', 'only one per table'],
      },
    ],
    otherWays: [
      'A primary key uniquely identifies every row in its own table and never allows NULLs. A foreign key points to a primary/unique key in another table to keep data linked, and can contain duplicates or NULLs.',
      'Each table has one primary key (unique + NOT NULL), while a table can have multiple foreign keys referencing parent tables to enforce referential integrity.',
    ],
  },

  'sql-q04': {
    minWords: 8, minLinks: 2,
    pairs: [
      {
        anchor: ['count(*)', 'count *', 'count star'],
        target: ['all rows', 'every row', 'including null', 'includes null', 'even null', 'total rows', 'with null'],
        antiTarget: ['ignores null', 'excludes null', 'only non null', 'skips null', 'unique values'],
      },
      {
        anchor: ['count(column', 'count(col', 'count column', 'count of column'],
        target: ['non null', 'not null', 'ignores null', 'excludes null', 'skips null', 'without null', 'present values'],
        antiTarget: ['includes null', 'including null', 'counts null', 'all rows including null'],
      },
    ],
    ideas: [
      { anyOf: ['distinct', 'unique'], fullTextOk: true },
    ],
    otherWays: [
      'COUNT(*) counts every row in the result, including NULLs. COUNT(column) skips NULL values in that column, and COUNT(DISTINCT column) counts unique non-NULL values.',
      'On [15, 15, NULL, 40, NULL], COUNT(*) returns 5, COUNT(col) returns 3, and COUNT(DISTINCT col) returns 2.',
    ],
  },

  'sql-q05': {
    minWords: 9, minLinks: 2,
    pairs: [
      {
        anchor: ['row_number', 'row number'],
        target: ['unique', 'sequential', 'consecutive', 'distinct', 'no ties', 'different number', '1 2 3 4', 'tie breaker'],
        antiTarget: ['same rank', 'leaves gap', 'skips number'],
      },
      {
        anchor: ['rank()', 'rank '],
        target: ['gap', 'gaps', 'skip', 'skips', '1 2 2 4', 'same rank'],
        antiTarget: ['no gap', 'no gaps', 'without gap', 'unique number', '1 2 2 3'],
      },
      {
        anchor: ['dense_rank', 'dense rank'],
        target: ['no gap', 'no gaps', 'without gap', 'no skip', '1 2 2 3', 'consecutive rank'],
        antiTarget: ['leaves gap', 'leaves gaps', 'skips number', '1 2 2 4', 'skips rank'],
      },
    ],
    otherWays: [
      'For scores [90, 80, 80, 70]: ROW_NUMBER gives 1, 2, 3, 4 (unique positions); RANK gives 1, 2, 2, 4 (ties share rank with a gap); DENSE_RANK gives 1, 2, 2, 3 (ties share rank with no gap).',
      'ROW_NUMBER never repeats a number, RANK leaves gaps after ties, and DENSE_RANK keeps ranking numbers consecutive after ties.',
    ],
  },

  // ======================== 10 EXCEL RETAIL + BONUS ========================
  'excel-retail-01': {
    minWords: 6, minLinks: 2,
    pairs: [
      {
        anchor: ['sumif', 'sumifs', 'sum', 'total', 'revenue'],
        target: ['completed', 'status', 'qty', 'sale_price', 'quantity', 'price', 'line'],
      },
    ],
    ideas: [
      { anyOf: ['xlookup', 'vlookup', 'index', 'power query', 'merge', 'lookup', 'join'], fullTextOk: true },
      { anyOf: ['completed'], fullTextOk: true },
    ],
    otherWays: [
      'Calculate line_rev = qty * sale_price in order_items, bring status from orders using XLOOKUP or Power Query, then run =SUMIFS(line_rev, status, "completed").',
      'Filter orders to completed status, join or lookup those order IDs into order_items, and sum qty × sale_price.',
    ],
  },

  'excel-retail-02': {
    minWords: 5, minLinks: 1,
    formulaRegexes: [/SUMIFS\([^)]*COMPLETED[^)]*APP|SUMIFS\([^)]*APP[^)]*COMPLETED/],
    formulaPassesAlone: true,
    pairs: [
      {
        anchor: ['sumifs', 'sum', 'filter', 'revenue'],
        target: ['app', 'channel'],
      },
      {
        anchor: ['completed', 'status'],
        target: ['app', 'channel', 'sumifs', 'both', 'and'],
      },
    ],
    otherWays: [
      'Bring both status and channel from orders into order_items, then run =SUMIFS(line_rev, status_col, "completed", channel_col, "app").',
      'Use a PivotTable or SUMIFS with two criteria: status = "completed" AND channel = "app".',
    ],
  },

  'excel-retail-03': {
    minWords: 6, minLinks: 2,
    ideas: [
      { anyOf: ['category', 'categories'], fullTextOk: true },
      { anyOf: ['completed', 'cancel', 'cancelled'], fullTextOk: true },
      { anyOf: ['pivottable', 'pivot', 'sumifs', 'xlookup', 'vlookup', 'power query', 'sort', 'highest', 'max'], fullTextOk: true },
    ],
    otherWays: [
      'Lookup category from products and status from orders into order_items, then build a PivotTable filtered to status = "completed" with Category in Rows and Sum of revenue in Values (sorted descending).',
      'Use SUMIFS grouped by each unique category where status = "completed", then compare totals to find the highest (Electronics).',
    ],
  },

  'excel-retail-04': {
    minWords: 6, minLinks: 2,
    ideas: [
      { anyOf: ['unique', 'distinct count', 'data model', 'dedup', 'deduplicate', 'remove duplicates'], fullTextOk: true },
      { anyOf: ['completed', 'status'], fullTextOk: true },
      { anyOf: ['repeat', 'double count', 'more than once', 'multiple orders', 'filter', 'counta', 'pivottable', 'pivot'], fullTextOk: true },
    ],
    otherWays: [
      'In Excel 365, use =COUNTA(UNIQUE(FILTER(customer_id, status="completed"))). Without Excel 365, add the table to the PivotTable Data Model and choose Distinct Count.',
      'Simple COUNTIFS counts orders rather than unique buyers because repeat buyers appear multiple times — deduplicate customer IDs after filtering to completed orders.',
    ],
  },

  'excel-retail-05': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['aov', 'average order value', 'average'],
        target: ['distinct order', 'unique order', 'order count', 'total revenue', 'divide', 'completed order', 'order level'],
      },
    ],
    ideas: [
      { anyOf: ['multiple line', 'multiple item', 'more than one line', 'order_items', 'line item', 'line level', 'line row', 'averaging line', 'understate', 'smaller', 'too low', 'wrong'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['aov', 'average order value'], target: ['average of line', 'average line items', 'avg of line'] },
    ],
    otherWays: [
      'AOV is total completed revenue divided by the count of distinct completed orders. Averaging the line-item table divides by line count instead of order count, making AOV too low.',
      'Roll line items up to order level first (one row per completed order), then take the average of order totals.',
    ],
  },

  'excel-bonus-01': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['101', 'number', 'text', 'vlookup', 'mismatch', 'type'],
        target: ['different data type', 'different type', 'text vs number', 'number vs text', 'not equal', 'stored as text', 'mismatch'],
      },
    ],
    ideas: [
      { anyOf: ['value(', 'value ', 'text to columns', 'trim(', 'multiply by 1', '*1', '&""', 'convert', 'format'], fullTextOk: true },
    ],
    otherWays: [
      'Excel treats numeric 101 and text "101" as different data types, so VLOOKUP returns #N/A. Fix it with Text to Columns, VALUE()/TRIM()*1, or coercing the lookup key with &"" to match text.',
      'Convert the lookup column and lookup value to the same type (both numbers or both text) before running VLOOKUP.',
    ],
  },

  'excel-bonus-02': {
    minWords: 8, minLinks: 2,
    pairs: [
      {
        anchor: ['a1'],
        target: ['relative', 'both move', 'row and column move', 'moves', 'changes'],
        antiTarget: ['neither moves', 'both locked', 'fixed', 'stays locked'],
      },
      {
        anchor: ['$a$1'],
        target: ['absolute', 'lock', 'locked', 'fixed', 'neither move', 'does not move', 'stays fixed'],
        antiTarget: ['both move', 'relative'],
      },
    ],
    ideas: [
      { anyOf: ['$a1', 'column locked', 'locks column', 'lock column', 'mixed'], fullTextOk: true },
      { anyOf: ['a$1', 'row locked', 'locks row', 'lock row'], fullTextOk: true },
    ],
    otherWays: [
      'A1 is relative (both shift when copied), $A$1 is absolute (both stay fixed — use for VLOOKUP table ranges), $A1 locks only the column, and A$1 locks only the row.',
      'The dollar sign fixes whichever part follows it: $ before the letter locks the column, $ before the number locks the row, and both together lock the entire range.',
    ],
  },

  'excel-bonus-03': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['iferror'],
        target: ['all error', 'every error', 'any error', '#ref', '#value', '#div', 'hides bug', 'hide bug', 'hides real', 'mask'],
        antiTarget: ['only #n/a', 'only catches #n/a', 'only na'],
      },
      {
        anchor: ['ifna'],
        target: ['only #n/a', 'only na', 'only catches #n/a', 'not found', 'missing value', 'only missing'],
        antiTarget: ['all errors', 'every error', 'catches all', 'catches #ref'],
      },
    ],
    otherWays: [
      'IFERROR catches every error (#REF!, #VALUE!, #DIV/0!, #N/A), which can silently mask broken formulas as "Missing". IFNA catches only #N/A so real bugs stay visible.',
      'Prefer IFNA around lookups when you want to handle missing keys cleanly without swallowing syntax or reference errors.',
    ],
  },

  'excel-bonus-04': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['vlookup', '4th argument', 'fourth argument', 'omitting', 'omitted', 'default', 'forgets'],
        target: ['true', 'approximate', 'unsorted', 'wrong row', 'wrong value', 'wrong match', 'silent', 'false', '0'],
        antiTarget: ['defaults to false', 'defaults to exact', 'always exact'],
      },
    ],
    otherWays: [
      'Without the 4th argument, VLOOKUP defaults to TRUE (approximate match). On unsorted IDs, it can silently return the wrong row instead of #N/A — always pass FALSE or 0 for exact lookups.',
      'Leaving range_lookup blank enables approximate match, which requires sorted data and produces wrong matches on unsorted ID tables.',
    ],
  },

  'excel-bonus-05': {
    minWords: 6, minLinks: 2,
    ideas: [
      { anyOf: ['14%', '14.0%', '14 percent', '0.14', '14'], fullTextOk: true },
      { anyOf: ['sum(profit', 'sum of profit', 'total profit', '140', '50+90', '50 + 90'], fullTextOk: true },
      { anyOf: ['revenue', '1000', '1,000', '100+900', 'weighted', '30%'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['true margin', 'overall margin', 'correct margin', 'actual margin'], target: ['30%', '30 percent'] },
    ],
    otherWays: [
      'True overall margin is (50 + 90) ÷ (100 + 900) = 140 ÷ 1,000 = 14%, calculated in Excel with =SUM(profit_range)/SUM(revenue_range). Averaging 50% and 10% wrongly gives 30%.',
      'Always sum profit first and divide by summed revenue so larger orders carry the right weight.',
    ],
  },

  // ======================== 40 EXCEL & BI PDF ========================
  'excel-bi-01': {
    minWords: 5, minLinks: 1,
    formulaRegexes: [/UPPER\(TRIM\(SUBSTITUTE\(A2,CHAR\(160\),"?\s*"?\)\)\)/],
    formulaPassesAlone: false,
    pairs: [
      {
        anchor: ['trim', 'substitute', 'char(160)', 'char 160', 'nonbreaking', 'non breaking', 'formula', 'upper'],
        target: ['space', 'uppercase', 'upper', 'leading zero', 'text', 'collision', 'collapse', 'same key', 'duplicate'],
        satisfiedByFormula: false,
      },
    ],
    ideas: [
      { anyOf: ['value', 'leading zero', 'text', 'collision', 'collapse', 'same cleaned', 'duplicate', 'internal space'], fullTextOk: true },
      { anyOf: ['substitute', 'char(160)', 'char 160', 'nonbreaking', 'non breaking', '160'], fullTextOk: true },
    ],
    otherWays: [
      'Use =UPPER(TRIM(SUBSTITUTE(A2,CHAR(160)," "))) and keep the result as text (never VALUE, which drops leading zeros). Check if different raw codes collide into the same cleaned key or if internal spaces matter.',
      'Replace CHAR(160) with a normal space before TRIM and UPPER, then verify uniqueness because cleaning can merge two distinct raw codes.',
    ],
  },

  'excel-bi-02': {
    minWords: 5, minLinks: 1,
    formulaRegexes: [/IF\(TRIM\(A2\)="","",IFERROR\(NUMBERVALUE\(A2,",","[.]"\),"INVALID"\)\)/],
    formulaPassesAlone: true,
    pairs: [
      {
        anchor: ['numbervalue', 'locale', 'separator', 'comma', 'period'],
        target: ['decimal', 'thousand', 'blank', 'empty', 'invalid', 'error', 'iferror'],
      },
    ],
    ideas: [
      { anyOf: ['invalid', 'not zero', 'error', 'flag'], fullTextOk: true },
      { anyOf: ['blank', 'empty', '""'], fullTextOk: true },
    ],
    otherWays: [
      'Use =IF(TRIM(A2)="","",IFERROR(NUMBERVALUE(A2,",","."),"Invalid")). That handles blanks as "", invalid text as "Invalid" instead of 0, and ignores machine locale.',
      'Check TRIM(A2)="" first for empty cells, then wrap NUMBERVALUE(A2,",",".") in IFERROR to flag bad text cleanly while keeping raw input.',
    ],
  },

  'excel-bi-03': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['max', 'maximum', 'newest', 'latest', 'revision', 'tie'],
        target: ['account', 'timestamp', 'update', 'revision', 'whole record', 'row'],
      },
      {
        anchor: ['remove duplicates', 'all column', 'all-column', 'dedup'],
        target: ['different', 'version', 'revision', 'not sufficient', 'keep', 'retain', 'guarantee', 'survive', 'fails'],
      },
    ],
    otherWays: [
      'Group by account to find the max update timestamp, then the max revision among tied timestamps, and merge those winning keys back to keep full rows (A rev 3, B rev 1). All-column Remove Duplicates keeps older versions because balance/time differ.',
      'In Power Query, identify winning (account, updated, revision) keys via grouping and merge back rather than assuming sorting + Remove Duplicates preserves the right row.',
    ],
  },

  'excel-bi-04': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['locale', 'united kingdom', 'uk', 'dd/mm', 'day/month', 'power query'], fullTextOk: true },
      { anyOf: ['error', '31/02', 'invalid', 'february 31', 'feb 31', 'report'], fullTextOk: true },
      { anyOf: ['null', 'blank', 'empty', 'april 3', '03/04', 'roll'], fullTextOk: true },
    ],
    otherWays: [
      'In Power Query, use Change Type with Locale set to English (United Kingdom) so 03/04/2025 parses as April 3, 31/02/2025 is logged in an error report, and blanks stay null.',
      'Always parse with an explicit DMY locale instead of the OS default; if using DATE(), verify the rebuilt day/month/year because DATE rolls invalid dates like Feb 31 into March.',
    ],
  },

  'excel-bi-05': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/IFERROR\(AND\(\$?A2<>"",COUNTIF\(\$?F\$?2:\$?F\$?4,\$?A2\)>0,ISNUMBER\(\$?B2\),\$?B2=INT\(\$?B2\),\$?B2>=1,\$?B2<=500\),FALSE\)/],
    formulaPassesAlone: true,
    ideas: [
      { anyOf: ['countif', 'allowed', 'list', 'f2:f4', 'product code'], fullTextOk: true },
      { anyOf: ['int(', 'integer', 'whole number', 'isnumber'], fullTextOk: true },
      { anyOf: ['paste', 'import', 'bypass', 'not a security', 'ignore blank', 'stop', 'post-import', 'post import'], fullTextOk: true },
    ],
    otherWays: [
      'Apply =IFERROR(AND($A2<>"",COUNTIF($F$2:$F$4,$A2)>0,ISNUMBER($B2),$B2=INT($B2),$B2>=1,$B2<=500),FALSE) with A2 active, Stop alert, and Ignore blank unchecked. Remember pasted/imported data can bypass Data Validation.',
      'Data Validation catches manual typing mistakes, not security or copy-paste imports — always add a post-import validation check.',
    ],
  },

  'excel-bi-06': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/IF\(COUNTIF\(.*?\)=0,"MISSING",IF\(COUNTIF\(.*?\)\>1,"DUPLICATEKEY",XLOOKUP/],
    formulaPassesAlone: true,
    pairs: [
      {
        anchor: ['xlookup', 'lookup'],
        target: ['first match', 'first row', 'uniqueness', 'duplicate', 'does not prove', 'hides', 'not enough'],
      },
    ],
    ideas: [
      { anyOf: ['countif', 'count match', 'count'], fullTextOk: true },
      { anyOf: ['duplicate key', 'missing'], fullTextOk: true },
    ],
    otherWays: [
      'Check COUNTIF first: return "Missing" for 0 matches, "Duplicate key" for >1 matches, and only then run XLOOKUP. XLOOKUP alone quietly returns the first match and hides duplicates.',
      'A successful lookup does not prove key uniqueness — guard lookups with COUNTIF before returning values (C01 → Duplicate key, C02 → West, C03 → Missing).',
    ],
  },

  'excel-bi-07': {
    minWords: 5, minLinks: 1,
    formulaRegexes: [/XLOOKUP\(1,\(.*?=.*?\)\*\(.*?=.*?\),/],
    formulaPassesAlone: true,
    pairs: [
      {
        anchor: ['xlookup', 'boolean', 'multiply', 'concat', 'concatenat', 'two column', 'pair'],
        target: ['product', 'region', 'collision', '110', 'both', 'unique', 'flag'],
      },
    ],
    otherWays: [
      'Use =XLOOKUP(1,($A$2:$A$4=E2)*($B$2:$B$4=F2),$C$2:$C$4,"Missing",0). Multiplying two Boolean tests avoids key collisions caused by naive string concatenation.',
      'Combine both equality conditions into a 1/0 array for XLOOKUP (result 110), and flag duplicate pairs before looking them up.',
    ],
  },

  'excel-bi-08': {
    minWords: 5, minLinks: 1,
    formulaRegexes: [/XLOOKUP\(E2,.*?,-1\)|XLOOKUP\(.*?"NOPRIORPRICE",-1\)/],
    formulaPassesAlone: true,
    ideas: [
      { anyOf: ['-1', 'next smaller', 'latest', 'not later', 'less than or equal', 'approximate'], fullTextOk: true },
      { anyOf: ['100', 'no prior price', 'mixed', 'product', 'earlier'], fullTextOk: true },
    ],
    otherWays: [
      'Use =XLOOKUP(E2,$A$2:$A$4,$B$2:$B$4,"No prior price",-1) for exact match or next smaller date (returns 100 for Feb 15). Mixed-product tables need an extra product condition.',
      'With match_mode = -1, XLOOKUP picks the latest effective date on or before the order date and returns "No prior price" if earlier than the first record.',
    ],
  },

  'excel-bi-09': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/COUNTIF\(.*?\)=0,"LEDGERONLY",IF\(COUNTIF\(.*?\)=0,"SOURCEONLY",SUMIF/],
    formulaPassesAlone: true,
    pairs: [
      {
        anchor: ['countif', 'presence', 'unmatched', 'missing'],
        target: ['ledger only', 'source only', 'zero', 'distinguish', 'before'],
      },
      {
        anchor: ['sumif', 'aggregate', 'total'],
        target: ['order', 'reconcile', 'difference', 'line', 'first lookup', 'repeat'],
      },
    ],
    otherWays: [
      'Check COUNTIF = 0 in Source ("Ledger only") and Ledger ("Source only") before subtracting SUMIF totals. That distinguishes missing IDs from a real 0 difference, though equal totals still do not guarantee identical lines.',
      'Aggregate both sides with SUMIF (not first-match lookup) and flag unmatched IDs separately so missing orders are never masked as zero variance.',
    ],
  },

  'excel-bi-10': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/COUNTIF\(.*?\)-COUNTIF\(.*?\)/],
    formulaPassesAlone: true,
    ideas: [
      { anyOf: ['countif', 'count'], fullTextOk: true },
      { anyOf: ['current minus previous', 'subtract', 'change', 'o1=-1', 'o2=+1', 'o2=1', 'membership', 'exists', 'both extracts', 'count change', 'repeated', 'duplicate'], fullTextOk: true },
    ],
    otherWays: [
      'Use =COUNTIF($C$2:$C$5,E2)-COUNTIF($A$2:$A$5,E2) over the distinct union of IDs (O1=-1, O2=+1, O3=+1, O4=-1). Checking mere existence misses changed repeat counts.',
      'Compare occurrence counts rather than membership alone, and verify whether repeated IDs are valid line items or accidental duplicates before deleting.',
    ],
  },

  'excel-bi-11': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/SUMIFS\(.*?">="&DATE\(2025,2,1\).*?"<"&DATE\(2025,3,1\)/],
    formulaPassesAlone: true,
    pairs: [
      {
        anchor: ['<=', 'midnight', 'feb 28', 'february 28', '28th'],
        target: ['miss', 'time', 'timestamp', 'later', 'afternoon', 'evening', 'misses'],
      },
    ],
    ideas: [
      { anyOf: ['sumifs', 'half-open', 'half open', 'march 1', 'mar 1', '2025,3,1', 'next month', '<', 'exclusive', '150'], fullTextOk: true },
    ],
    otherWays: [
      'Use a half-open range inside SUMIFS: ">="&DATE(2025,2,1) and "<"&DATE(2025,3,1) (result 150). Using <= Feb 28 00:00 misses every transaction recorded later on February 28.',
      'Always compare timestamps with inclusive start and exclusive next-month start so late-day records on the last day are counted while March 1 is excluded.',
    ],
  },

  'excel-bi-12': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/SUMPRODUCT\(.*ISNUMBER.*?\).*?\/SUMPRODUCT\(.*ISNUMBER/],
    formulaPassesAlone: true,
    ideas: [
      { anyOf: ['sumproduct', 'weighted', 'same eligibility', 'same mask', 'both numerator', 'numerator and denominator'], fullTextOk: true },
      { anyOf: ['isnumber', 'missing price', 'blank price', 'exclude', '17.5', 'no valid units', 'nonpositive', '>0'], fullTextOk: true },
    ],
    otherWays: [
      'Wrap numerator and denominator in the same mask: =IFERROR(SUMPRODUCT(--ISNUMBER(A2:A5),--(B2:B5>0),A2:A5,B2:B5)/SUMPRODUCT(--ISNUMBER(A2:A5),--(B2:B5>0),B2:B5),"No valid units") → 17.5.',
      'Exclude blank-price and nonpositive-quantity rows from both revenue and units so the weighted average is not distorted.',
    ],
  },

  'excel-bi-13': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/IF\(OR\(A2="",B2=""\),"REVIEW",IF\(AND\(C2="NO",B2<F1,A2>=1000\),"HIGHOVERDUE",IF\(AND\(C2="NO",B2<F1\),"OVERDUE","OK"\)\)\)/],
    formulaPassesAlone: true,
    pairs: [
      {
        anchor: ['review', 'missing', 'blank'],
        target: ['first', 'before', 'or(', 'amount', 'due date'],
      },
      {
        anchor: ['high overdue', 'specific', '>=1000', '1000'],
        target: ['before', 'first', 'general', 'overdue'],
      },
    ],
    otherWays: [
      'Order matters: check missing amount/due date first ("Review"), then the stricter rule ("High overdue" when unpaid, B2<$F$1, A2>=1000), then general "Overdue", else "OK".',
      'Use strict < $F$1 so an order due today is not marked overdue, and put specific conditions before broader ones.',
    ],
  },

  'excel-bi-14': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/UNIQUE\(FILTER\(.*?DONE.*?""\)/],
    formulaPassesAlone: true,
    ideas: [
      { anyOf: ['filter', 'before', 'done', 'completed', 'cancelled', 'qualifying'], fullTextOk: true },
      { anyOf: ['unique', 'distinct', 'dedup', 'deduplicate'], fullTextOk: true },
      { anyOf: ['blank', 'empty', '""', 'fallback', 'zero', 'let(', 'sum(--', '2 (a and c)', 'result: 2', 'count is 2', 'equals 2'], fullTextOk: true },
    ],
    otherWays: [
      'Use =LET(ids,UNIQUE(FILTER(A2:A6,(B2:B6="Done")*(A2:A6<>""),"")),SUM(--(ids<>""))) → 2 (A and C). Filter first, then deduplicate.',
      'Checking ids<>"" avoids counting FILTER’s empty-string fallback as 1 customer when no rows qualify.',
    ],
  },

  'excel-bi-15': {
    minWords: 6, minLinks: 1,
    formulaRegexes: [/IF\(OR\(A2="",B2=""\),"MISSING",IF\(A2=0,"UNDEFINED",\(B2-A2\)\/A2\)\)/],
    formulaPassesAlone: true,
    ideas: [
      { anyOf: ['missing', 'blank', 'empty'], fullTextOk: true },
      { anyOf: ['undefined', 'zero', 'a2=0', '0-to-0', '0 to 0', 'divide by zero', 'not 0%'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['zero to zero', '0 to 0'], target: ['as 0%', 'is 0%', 'equals 0%'] },
    ],
    otherWays: [
      'Use =IF(OR(A2="",B2=""),"Missing",IF(A2=0,"Undefined",(B2-A2)/A2)). Outputs: 20%, Undefined, Undefined, Missing.',
      'Zero-to-zero has no defined percentage growth under this rule, so never silently replace it with 0%.',
    ],
  },

  'excel-bi-16': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['text', 'data type', 'string', 'whitespace', 'currency', 'separator'], fullTextOk: true },
      { anyOf: ['convert', 'number', 'staging', 'clean', 'repair', 'power query'], fullTextOk: true },
      { anyOf: ['blank', 'missing', 'unknown', 'not zero', 'keep', 'flag', '300', 'refresh'], fullTextOk: true },
    ],
    otherWays: [
      'Inspect source types/whitespace: convert valid numeric text like "200" in staging, flag invalid text like "unknown", keep genuine missing values blank (not 0), refresh, set Sum, and verify total = 300.',
      'Simply changing the PivotTable field from Count to Sum does not repair text numbers stored in the source.',
    ],
  },

  'excel-bi-17': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['data model', 'distinct count', 'dedup', 'deduplicate', 'unique'], fullTextOk: true },
      { anyOf: ['overcount', 'both regions', 'overlap', 'overlapping', 'appears in both', '1+2=3', '3 vs 2', 'not 3', 'non-additive', 'non additive', 'global total', 'cannot simply be added', 'cannot be added', 'not be summed'], fullTextOk: true },
    ],
    otherWays: [
      'Add the data to the Excel Data Model and select Distinct Count (excluding blanks), or deduplicate per region and globally separately. Buyer A appears in both regions, so 1 + 2 = 3 overcounts the true global total of 2.',
      'Distinct buyer counts cannot be summed across overlapping regions; always recompute the grand total across all rows.',
    ],
  },

  'excel-bi-18': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['aggregate', 'group', 'roll up', 'rollup', 'region-month', 'region month', 'separate fact'],
        target: ['actual', 'order', 'target', 'before', 'merge', 'join', 'grain', 'model'],
      },
    ],
    ideas: [
      { anyOf: ['600', '25%', 'repeat', 'triple', 'three times', 'inflate', 'overstate', 'multiply', 'duplicate'], fullTextOk: true },
    ],
    otherWays: [
      'Aggregate actuals to region-month first (or keep separate facts sharing dimensions). True result: Actual=150, Target=200, Variance=-50, Achievement=75%. Repeating the target on 3 orders falsely sums to 600 (25% achievement).',
      'Never attach a monthly target to order-level rows and sum it; align both metrics to the same grain first and include target-only region-months when required.',
    ],
  },

  'excel-bi-19': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['not a bug', 'not necessarily', 'depends', 'correct', 'expected', 'different metric', 'adapts', 'automatically', 'which denominator', 'intended denominator', 'business wants'], fullTextOk: true },
      { anyOf: ['denominator', '40%', '20%', '200', '400', 'global', 'unfiltered', 'selected region', 'all-region', 'all region'], fullTextOk: true },
    ],
    otherWays: [
      'It is not necessarily a bug — it depends on the intended denominator. Share within North uses 200 (A=40%, B=60%), while global share uses the unfiltered total 400 (A=20%).',
      'Confirm which filters apply to the numerator vs denominator; default % of Grand Total changes automatically when a slicer filters the table.',
    ],
  },

  'excel-bi-20': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['source range', 'fixed range', 'outside', 'a1:d101', 'a102', 'expand', 'range'], fullTextOk: true },
      { anyOf: ['excel table', 'table', 'dynamic', 'ctrl+t', 'structured table'], fullTextOk: true },
    ],
    otherWays: [
      'First check the PivotTable source range — rows A102:D120 sit outside the fixed A1:D101 range. Convert source data to an Excel Table, repoint the PivotTable, check date types/filters/slicers, and refresh in order.',
      'Refreshing alone will not pick up rows pasted below a static range; using an Excel Table makes the source auto-expand.',
    ],
  },

  'excel-bi-21': {
    minWords: 8, minLinks: 2,
    pairs: [
      {
        anchor: ['sales', 'order line', 'order-line'],
        target: ['fact', 'grain', 'line', 'product', 'customer', 'date'],
      },
    ],
    ideas: [
      { anyOf: ['dimension', 'product', 'customer', 'date', 'star schema', 'historical region', 'orphan', 'unique'], fullTextOk: true },
      { anyOf: ['distinct order', 'order_id', 'not order', 'order count', 'not distinct'], fullTextOk: true },
      { anyOf: ['countrows', 'row count', 'counting rows', 'counting fact', 'fact rows', 'counts lines'], fullTextOk: true },
    ],
    otherWays: [
      'Model Sales as an order-line fact connected to unique Product, Customer, and Date dimensions (storing historical region if needed). Remember COUNTROWS(Sales) counts order lines, not orders — use distinct order_id for order counts.',
      'Always define fact grain first, link unique dimension keys to foreign keys, and validate orphan keys and reconciliation totals.',
    ],
  },

  'excel-bi-22': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['6 row', 'six row', 'six combination', 'cartesian', 'fan-out', 'fan out', 'many-to-many', 'many to many', 'multiply', 'duplicate', '300', '200'], fullTextOk: true },
      { anyOf: ['aggregate', 'order grain', 'separate fact', 'shared order', 'before joining', 'group'], fullTextOk: true },
    ],
    otherWays: [
      'Joining 2 order lines directly to 3 payments produces 6 rows, inflating summed revenue to 300 and payments to 200 (true totals are 100 each). Aggregate each table to order grain before joining, or model separate facts sharing an Order dimension.',
      'Avoid direct fact-to-fact joins on repeated keys; either pre-aggregate to the common grain or separate the facts cleanly.',
    ],
  },

  'excel-bi-23': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['bridge', 'mapping table', 'junction', 'many-to-many', 'distinct pair', 'adviser-account'], fullTextOk: true },
      { anyOf: ['150', '250', 'full-credit', 'full credit', 'allocation', 'weight', 'split', 'double', 'distinct', 'grand total'], fullTextOk: true },
    ],
    otherWays: [
      'Create unique Adviser and Account dimensions connected via a distinct adviser-account bridge table. Under full-credit reporting, X=150 and Y=100 while the distinct grand total is 150 (not 250); for additive totals, apply allocation weights (X=100, Y=50).',
      'Never drop valid ownership rows to fix totals — use a bridge table and clarify whether totals represent full credit or weighted shares.',
    ],
  },

  'excel-bi-24': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['inactive', 'role-playing', 'role playing', 'separate date', 'userelationship', 'two date', 'date role', 'delivery date role'], fullTextOk: true },
      { anyOf: ['january', 'february', 'missing delivery', 'null', 'exclude', 'undelivered', 'o1', 'tableau', 'activating'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['one active', 'single active', 'only one'], target: ['both order', 'both date'] },
    ],
    otherWays: [
      'Use separate date roles: an active order-date relationship plus an inactive delivery-date relationship activated in the delivery measure (Power BI), or role-playing Date dimensions. Exclude missing delivery dates from delivered counts.',
      'O1 belongs to January orders and February deliveries. In Tableau, build the date roles and calculations explicitly rather than assuming Power BI relationship syntax.',
    ],
  },

  'excel-bi-25': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['key type', 'format', 'data type', 'orphan', 'unique', 'filter direction', 'measure', 'inactive', 'unrelated', 'broken relationship', 'status'], fullTextOk: true },
      { anyOf: ['ambiguous', 'not default', 'avoid', 'specific', 'unexpected total', 'instead of'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['enable', 'turn on'], target: ['bidirectional', 'both directions'] },
    ],
    otherWays: [
      'Check filter field source, relationship existence/active status, ProductID data types/formatting, uniqueness, orphan keys, filter direction, and whether the measure strips the category filter. Do not turn on bidirectional filtering everywhere because it creates ambiguous paths.',
      'Diagnose and fix the exact broken relationship or measure rather than applying blanket bidirectional filtering.',
    ],
  },

  'excel-bi-26': {
    minWords: 8, minLinks: 2,
    pairs: [
      {
        anchor: ['margin', 'profit margin', 'overall margin', 'ratio', 'aggregate'],
        target: ['sum(', 'total', '14%', 'aggregate', 'not 30%', 'not average', 'weighted', 'filter context'],
        antiTarget: ['average of row', 'avg of row', 'row level only'],
      },
      {
        anchor: ['calculated column', 'row level', 'row-level', 'line profit'],
        target: ['row', 'stored', 'refresh', 'per row', 'dimension', 'measure'],
      },
    ],
    otherWays: [
      'Calculate line profit per row, but calculate overall profit margin dynamically as SUM(profit)/SUM(revenue) = 14% (not the 30% average of row margins). In Power BI, calculated columns are stored on refresh while measures run in filter context; in Tableau, calculated fields can be row-level or aggregate.',
      'Row-level fields work for per-record attributes like line profit, whereas ratio KPIs must aggregate totals inside filter context.',
    ],
  },

  'excel-bi-27': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['denominator', 'total', 'calculate', 'power bi'],
        target: ['remove category', 'removes category', 'remove only category', 'ignore category', 'all categor', 'keep north', 'keep region', 'preserve region', 'preserv', '200', 'date'],
        antiTarget: ['remove region', 'removes region', 'remove all filter', 'ignore region', 'all regions'],
      },
    ],
    ideas: [
      { anyOf: ['40%', '80/200', '80 / 200', 'calculate', 'numerator', '100%', '20%', 'tableau', 'filter order'], fullTextOk: true },
    ],
    otherWays: [
      'Keep all filters on the numerator (80), and remove only the Category filter on the denominator while keeping Region and Date (200) → 80/200 = 40% (not 100% or 20%).',
      'In Power BI, remove only the relevant Category column filter inside CALCULATE; in Tableau, account for filter order so percent-of-total does not collapse to 100%.',
    ],
  },

  'excel-bi-28': {
    minWords: 6, minLinks: 2,
    ideas: [
      { anyOf: ['non-additive', 'non additive', 'not equal', 'should not', 'no', 'overcount', 'overlap', 'both'], fullTextOk: true },
      { anyOf: ['2', 'two', 'not 3', 'not three', 'distinct', 'recalculate', 'total context', 'attribution', 'allocate'], fullTextOk: true },
    ],
    otherWays: [
      'No — North has 2 distinct orders, South has 1, and globally there are 2 distinct orders (not 3). Distinct counts are non-additive across overlapping regions and must be recalculated at the total level.',
      'If stakeholders require regional counts to add up to the total, agree on a single attribution rule or allocation rather than silently counting lines.',
    ],
  },

  'excel-bi-29': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['march 3', 'mar 3', '03-03', '>= march 3', 'march 10', 'mar 10', '< march 10', '00:00', 'half-open', 'exclusive', 'timezone', 'kolkata'], fullTextOk: true },
      { anyOf: ['eight', '8 day', '8 date', 'today()-7', 'today() - 7', 'refresh', 'stale', 'dynamic', 'relative-date', 'relative date', 'query-time', 'exclude today'], fullTextOk: true },
    ],
    otherWays: [
      'Convert timestamps to Asia/Kolkata first, then filter >= March 3 00:00 and < March 10 00:00. Using >= TODAY()-7 AND <= TODAY() returns 8 dates instead of 7.',
      'Use a dynamic relative-date filter or query-time metric with an explicit as-of date/timezone instead of a stored flag that goes stale between refreshes.',
    ],
  },

  'excel-bi-30': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['incomplete', 'partial', 'not comparable', 'apples', 'unfair', '9 day', 'nine day', '28 day', 'month-to-date', 'mtd', 'like-for-like', 'like for like', '90 vs 81', 'matching window', 'same window'], fullTextOk: true },
      { anyOf: ['feb 1-9', 'february 1-9', 'feb 1–9', 'february 1–9', '1-9', '11.11%', '90/81', 'daily average', '10', 'same window', 'like-for-like', 'seasonality', 'weekday', '90 vs 81'], fullTextOk: true },
    ],
    otherWays: [
      'Comparing 9 days of March (90) against 28 days of February (280) mixes incomplete and full periods. Compare March 1–9 vs Feb 1–9 (90 vs 81, +11.11%) or daily averages (10 vs 10), and show the data-through date.',
      'Always match observation windows and note weekday mix/seasonality instead of extrapolating a partial month as observed sales.',
    ],
  },

  'excel-bi-31': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['decision', 'definition', 'target', 'audience', 'access', 'date scope', 'comparison', 'drill', 'freshness', 'sla'], fullTextOk: true },
      { anyOf: ['kpi', 'trend', 'actual', 'exception', 'table', 'filter', 'control', 'data-through', 'validate', 'draft', 'layout'], fullTextOk: true },
    ],
    otherWays: [
      'Clarify decisions, revenue definition, targets, audience/access, date scope, comparison period, drill level, and freshness SLA. Start with KPIs (revenue, achievement, margin), a trend, regional actual-vs-target, and a product exception table.',
      'Include clear controls, data-through timestamp, and metric definitions — then validate the draft with the manager before adding more charts.',
    ],
  },

  'excel-bi-32': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['scatter', 'scatter plot'],
        target: ['relationship', 'association', 'correlation', 'spend', 'order', 'point per week'],
      },
    ],
    ideas: [
      { anyOf: ['time-series', 'time series', 'separate', 'aligned', 'panel', 'timing', 'seasonality', 'lag'], fullTextOk: true },
      { anyOf: ['causation', 'dual axis', 'dual axes', 'misleading', 'scaling', 'correlation'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['correlation', 'scatter'], target: ['proves causation', 'causes'] },
    ],
    otherWays: [
      'Use a scatter plot (one point per week) to inspect the spend-vs-orders relationship, and separate aligned time-series panels for timing, seasonality, and lag.',
      'Avoid claiming causation from correlation, and avoid dual-axis overlapping line charts that can fake visual alignment through scaling.',
    ],
  },

  'excel-bi-33': {
    minWords: 7, minLinks: 2,
    pairs: [
      {
        anchor: ['benchmark'],
        target: ['exempt', 'ignore', 'exclude', 'unfiltered', 'global', 'all region', 'keep date', 'retain date'],
      },
    ],
    ideas: [
      { anyOf: ['hierarchy', 'drill', 'interaction', 'filter', 'whole page', 'cleared', 'no-data', 'no data', 'label', 'scope', 'test'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['every slicer', 'all slicers', 'slicer filter'], target: ['benchmark'] },
    ],
    otherWays: [
      'Use Region > City hierarchy with configured visual interactions: exempt the benchmark card from region/city/category filters while keeping date filters active, and label its global scope clearly.',
      'Distinguish visual drill-down from page-level filtering, and test selected, cleared, and no-data states.',
    ],
  },

  'excel-bi-34': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['parameter', 'selector', 'field parameter', 'switch', 'dynamic'], fullTextOk: true },
      { anyOf: ['format', 'unit', 'currency', 'percentage', 'axis', 'label', 'tooltip', 'title', 'sort', 'default', 'multi'], fullTextOk: true },
    ],
    otherWays: [
      'Use a metric selector (Power BI field parameters/dynamic format or Tableau parameter + calculated fields) that also updates axis labels, number formats, titles, tooltips, and sorting.',
      'Never format margin % as currency or average row margins; set a default selection and guard against unsupported multi-selects.',
    ],
  },

  'excel-bi-35': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['75%', '-50', 'undefined', 'unavailable', 'not 100%', 'not zero'], fullTextOk: true },
      { anyOf: ['icon', 'text', 'accessible', 'alongside color', 'color', 'label', 'clear label', 'missing label', 'variance'], fullTextOk: true },
    ],
    forbiddenClauses: [
      { anchor: ['zero target'], target: ['100%'] },
      { anchor: ['missing target'], target: ['as zero'] },
    ],
    otherWays: [
      'Region A: variance -50, achievement 75%. Region B (target=0): variance +80, % achievement undefined (not 100%). Region C (target missing): comparison unavailable, not zero target or overachievement.',
      'Show actual, target, absolute variance, and defined % metrics using text/icons alongside color for accessibility and clear missing labels.',
    ],
  },

  'excel-bi-36': {
    minWords: 8, minLinks: 2,
    ideas: [
      { anyOf: ['timezone', 'date', 'status', 'gross', 'net', 'currency', 'refund', 'cutoff', 'align', 'definition', 'trace', 'root cause', 'join expansion', 'duplicate key', 'mismatched'], fullTextOk: true },
      { anyOf: ['row count', 'distinct', 'stage', 'step', 'merge', 'duplicate', 'many-to-many', 'orphan', 'blank', 'isolate', 'day', 'region', 'reconcil', 'mismatch', 'evidence', 'do not force'], fullTextOk: true },
    ],
    otherWays: [
      'First align definitions (dates/timezone, status, gross/net, currency, refunds, refresh cutoff). Then reconcile row counts, distinct order IDs, and totals at each step and compare by day/region to find the first divergence.',
      'Retain mismatched IDs and stage totals, fix the root cause (e.g., duplicate keys or join expansion), and rerun reconciliation — never force the total to match.',
    ],
  },

  'excel-bi-37': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['log', 'logs', 'credential', 'gateway', 'network', 'permission', 'schema', 'parameter', 'path'], fullTextOk: true },
      { anyOf: ['laptop', 'on-premises', 'on premises', 'service', 'stale', 'last successful', 'communicate', 'retry', 'reconcile', 'do not hide'], fullTextOk: true },
    ],
    otherWays: [
      'Inspect service refresh logs to find the failing step, then check credentials, on-premises gateway availability/mapping, network access, parameters, permissions, and schema changes. Laptop access does not prove service access.',
      'Communicate the stale-data status and last successful refresh time rather than hiding the failure; confirm a clean retry and reconcile totals.',
    ],
  },

  'excel-bi-38': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['import', 'directquery', 'direct query', 'extract', 'live', 'cached', 'cache'], fullTextOk: true },
      { anyOf: ['refresh', 'sla', 'latency', 'capacity', 'concurrency', 'size', 'security', 'source load', 'shifts work', 'not automatically', 'test', 'benchmark'], fullTextOk: true },
    ],
    otherWays: [
      'Weigh data size, 15-min refresh SLA, source capacity, concurrency (100 users), latency, and security. Live/DirectQuery shifts load to the source and is not automatically faster or real-time because of caches and query limits.',
      'Compare Import vs DirectQuery (Power BI) or Extracts vs Live (Tableau) using representative queries and concurrency tests before deciding.',
    ],
  },

  'excel-bi-39': {
    minWords: 7, minLinks: 2,
    ideas: [
      { anyOf: ['performance analyzer', 'diagnostic', 'timing', 'query log', 'log', 'measure', 'isolate'], fullTextOk: true },
      { anyOf: ['visual', 'detail', 'table', 'grain', 'calculation', 'aggregate', 'cache', 'benchmark', 'before and after', 'optimize', 'freshness'], fullTextOk: true },
    ],
    otherWays: [
      'Capture timings with Performance Analyzer and source query logs to isolate whether the bottleneck is the query, model/calculation, or rendering. Reduce heavy visuals/detail tables and optimize the slowest measured queries or calculations first.',
      'Benchmark before and after with identical selections; do not assume switching connection modes fixes every slow report.',
    ],
  },

  'excel-bi-40': {
    minWords: 7, minLinks: 2,
    forbiddenClauses: [
      { anchor: ['hide', 'hidden'], target: ['so managers cannot'] },
    ],
    ideas: [
      { anyOf: ['rls', 'row-level', 'row level', 'security', 'mapping', 'user-to-region', 'authenticated', 'identity', 'data layer', 'model layer'], fullTextOk: true },
      { anyOf: ['viewer', 'admin', 'member', 'contributor', 'deny', 'unmapped', 'multi-region', 'multi region', 'test', 'role'], fullTextOk: true },
    ],
    otherWays: [
      'Enforce Row-Level Security (RLS) in the data/model layer using a validated user-to-region mapping and authenticated identity — slicers and hidden pages are presentation, not security.',
      'Deny unmapped users and test every identity (including multi-region and unauthorized users) using actual Viewer roles, since Power BI Admin/Member/Contributor roles bypass RLS.',
    ],
  },
};
