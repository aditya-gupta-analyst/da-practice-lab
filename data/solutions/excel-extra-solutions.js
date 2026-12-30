/**
 * Solutions for the 5 Retail Excel Pack questions + 5 Bonus Excel questions.
 * Dynamically imported ONLY after submitting your answer.
 */
export const EXCEL_EXTRA_SOLUTIONS = {
  'excel-retail-01': {
    modelAnswer: 'Exact answer on retail_practice_pack: 23,071,970.00 (₹2.31 Cr). Steps: (1) In order_items, add line_rev = qty * sale_price. (2) Bring order status using XLOOKUP(order_id, orders!A:A, orders!E:E). (3) Use =SUMIFS(line_rev_col, status_col, "completed").',
    selfCheck: ['I multiplied qty * sale_price at line level.', 'I brought status from orders.csv by order_id.', 'I summed only where status = "completed".'],
  },
  'excel-retail-02': {
    modelAnswer: 'Exact answer on retail_practice_pack: 15,940,420.00. Steps: Bring both status and channel onto order_items, then run =SUMIFS(line_rev_col, status_col, "completed", channel_col, "app").',
    selfCheck: ['I joined channel from orders.csv.', 'I filtered BOTH status="completed" and channel="app".'],
  },
  'excel-retail-03': {
    modelAnswer: 'Exact answer: Electronics (19,158,500.00), followed by Home (2,356,810.00) and Fashion (1,556,660.00). Bring category from products.csv and status from orders.csv, then PivotTable Rows=category, Values=Sum(line_rev), Filter status="completed".',
    selfCheck: ['I named Electronics as top category.', 'I filtered out cancelled orders before ranking.'],
  },
  'excel-retail-04': {
    modelAnswer: 'Exact answer: 190 distinct customers (out of 200 total customers). Method A (Excel 365): =COUNTA(UNIQUE(FILTER(customer_id, status="completed"))). Method B (PivotTable): tick "Add this data to the Data Model" → Value Field Settings → Distinct Count. Note: UNIQUE/FILTER cannot run in this browser engine.',
    selfCheck: ['I explained why simple COUNTIFS double-counts repeat buyers.', 'I gave either UNIQUE+FILTER or PivotTable Data Model Distinct Count.'],
  },
  'excel-retail-05': {
    modelAnswer: 'Exact answer: 20,692.35 (23,071,970 ÷ 1,115 distinct completed orders). Averaging line-item revenue divides by 1,798 lines instead of 1,115 orders, severely understating AOV!',
    selfCheck: ['I divided total completed revenue by distinct completed ORDERS (1,115).', 'I explained why averaging order_items rows is wrong.'],
  },
  'excel-bonus-01': {
    modelAnswer: 'Excel treats numeric 101 and text "101" as unequal, causing #N/A. Fixes: (1) Convert text column with Data → Text to Columns → Finish, or =VALUE(A2) / =TRIM(A2)*1. (2) In the lookup formula, wrap the key as =VLOOKUP(A2&"", ...) if table keys are text, or =VALUE(A2) if table keys are numbers.',
    selfCheck: ['I explained number vs text mismatch.', 'I gave 2 concrete fixes (Text to Columns / VALUE / &"").'],
  },
  'excel-bonus-02': {
    modelAnswer: 'A1 = relative (both move when dragged). $A$1 = absolute (neither moves — always use this for VLOOKUP table range like $A$2:$E$9). $A1 = column locked, row moves. A$1 = row locked, column moves (useful in 2-way matrix formulas).',
    selfCheck: ['I explained all 4 forms clearly.', 'I noted why VLOOKUP table_array needs $.'],
  },
  'excel-bonus-03': {
    modelAnswer: 'IFERROR catches ALL errors (#N/A, #REF!, #VALUE!, #DIV/0!, #NAME?). If someone deletes a column and creates #REF!, IFERROR silently prints "Missing" and hides the bug. IFNA only catches #N/A (not found), so real bugs still surface.',
    selfCheck: ['I clearly contrasted IFERROR vs IFNA.', 'I mentioned at least one bug (#REF!/#VALUE!/#DIV/0!) that IFERROR hides.'],
  },
  'excel-bonus-04': {
    modelAnswer: 'Omitting the 4th argument makes VLOOKUP default to TRUE (approximate match). On unsorted IDs, Excel uses binary search and silently returns a completely wrong row instead of #N/A. Always pass FALSE (or 0) for exact lookups.',
    selfCheck: ['I said default is TRUE (approximate match).', 'I explained why unsorted data returns a silent wrong value.'],
  },
  'excel-bonus-05': {
    modelAnswer: 'True weighted margin % = (50 + 90) ÷ (100 + 900) = 140 ÷ 1,000 = 14.0%. Averaging 50% and 10% wrongly gives 30% because it treats the tiny ₹100 order equally with the ₹900 order. Excel formula: =SUM(profit_range)/SUM(revenue_range).',
    selfCheck: ['I got 14% (not 30%).', 'I wrote SUM(profit)/SUM(revenue).'],
  },
};
