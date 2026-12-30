/**
 * Retail Practice Pack Excel (5 extra questions from extra_questions.json)
 * + 5 New Bonus Excel Interview Questions (self-checked concept / Excel 365).
 *
 * NOTE: The 5 retail pack questions operate on 1,200+ orders and 1,943 line items,
 * and some require PivotTables or UNIQUE()+FILTER() which this browser engine
 * explicitly CANNOT run (we never fake unsupported functions).
 */

export const EXCEL_EXTRA_QUESTIONS = [
  // 5 from retail_practice_pack/extra_questions.json
  {
    id: 'excel-retail-01', topicId: 'excel-retail', sourceLabel: 'Retail Pack · E1',
    title: 'Total completed revenue', difficulty: 'Easy', kind: 'concept',
    prompt: 'Using the retail_practice_pack CSVs (orders.csv + order_items.csv), find the total revenue of completed orders. Explain the exact Excel steps you would use.',
    notes: ['Runs across 1,200 orders and 1,943 lines — practice in desktop Excel and explain your approach here.'],
    hints: ['Merge order status onto order_items using XLOOKUP or Power Query.', 'Use SUMIFS(revenue_col, status_col, "completed").'],
  },
  {
    id: 'excel-retail-02', topicId: 'excel-retail', sourceLabel: 'Retail Pack · E2',
    title: 'Completed revenue from the app channel', difficulty: 'Easy', kind: 'concept',
    prompt: 'Find the total completed revenue from the "app" channel. Write the formula pattern and Excel steps.',
    notes: ['Filter on two columns: status = "completed" AND channel = "app".'],
    hints: ['Use SUMIFS with 2 criteria pairs.', 'SUMIFS(revenue_col, status_col, "completed", channel_col, "app").'],
  },
  {
    id: 'excel-retail-03', topicId: 'excel-retail', sourceLabel: 'Retail Pack · E3',
    title: 'Which category has the highest completed revenue?', difficulty: 'Easy', kind: 'concept',
    prompt: 'Find which product category generates the highest completed revenue using Excel.',
    notes: ['Requires bringing category from products.csv and status from orders.csv onto order_items.csv.'],
    hints: ['XLOOKUP both category and status into order_items.', 'Create a PivotTable with Category in Rows, Revenue in Values, Filter status = completed.'],
  },
  {
    id: 'excel-retail-04', topicId: 'excel-retail', sourceLabel: 'Retail Pack · E4',
    title: 'Distinct customers with a completed order', difficulty: 'Medium', kind: 'concept',
    prompt: 'Count how many DISTINCT customers placed at least one completed order. Note: UNIQUE() and FILTER() cannot run in this browser engine — explain how to do it in Excel.',
    notes: ['Unsupported in browser engine: UNIQUE(), FILTER(), PivotTable Distinct Count (Data Model).'],
    hints: ['Option 1: =COUNTA(UNIQUE(FILTER(customer_col, status_col="completed"))).', 'Option 2: Insert PivotTable → Add to Data Model → Value Field Settings → Distinct Count.'],
  },
  {
    id: 'excel-retail-05', topicId: 'excel-retail', sourceLabel: 'Retail Pack · E5',
    title: 'Average order value (AOV) of completed orders', difficulty: 'Medium', kind: 'concept',
    prompt: 'Calculate the AOV of completed orders rounded to 2 decimals. Why is AVERAGE() on the line-item table wrong?',
    notes: ['Order items has multiple lines per order — dividing by line count gives a much smaller wrong number!'],
    hints: ['AOV = Total completed revenue ÷ Distinct completed order count.', 'Do NOT average the sale_price or line revenue column.'],
  },
  // 5 New Bonus Excel Interview Questions
  {
    id: 'excel-bonus-01', topicId: 'excel-retail', sourceLabel: 'Bonus · B1',
    title: 'Why does VLOOKUP return #N/A on numbers stored as text?', difficulty: 'Easy', kind: 'concept',
    prompt: 'You look up 101 in a table where OrderID is stored as text "101". VLOOKUP returns #N/A even though you can see 101. Explain why and 2 fixes.',
    notes: ['Classic interview debugging question for retail & BFSI spreadsheets.'],
    hints: ['Excel treats number 101 and text "101" as different data types.', 'Think VALUE(), Text-to-Columns, TRIM(), or multiplying by 1.'],
  },
  {
    id: 'excel-bonus-02', topicId: 'excel-retail', sourceLabel: 'Bonus · B2',
    title: 'Absolute vs Relative vs Mixed references ($A$1 vs A1)', difficulty: 'Easy', kind: 'concept',
    prompt: 'Explain the difference between A1, $A$1, $A1, and A$1 when you drag a VLOOKUP formula down a column.',
    notes: ['One of the top causes of broken Excel lookup sheets in interviews.'],
    hints: ['The $ locks either the column letter, the row number, or both.', 'Table array in VLOOKUP almost always needs $A$2:$E$9.'],
  },
  {
    id: 'excel-bonus-03', topicId: 'excel-retail', sourceLabel: 'Bonus · B3',
    title: 'IFERROR vs IFNA — which should analysts prefer?', difficulty: 'Medium', kind: 'concept',
    prompt: 'Compare IFERROR(formula, "Missing") and IFNA(formula, "Missing"). When can IFERROR hide a dangerous bug?',
    notes: ['Think about #REF!, #VALUE!, and #DIV/0! errors during reporting.'],
    hints: ['IFERROR catches every error type, even typos.', 'IFNA only catches #N/A (value not found).'],
  },
  {
    id: 'excel-bonus-04', topicId: 'excel-retail', sourceLabel: 'Bonus · B4',
    title: 'Approximate match trap in VLOOKUP', difficulty: 'Medium', kind: 'concept',
    prompt: 'A colleague writes =VLOOKUP("P02", $A$2:$E$9, 4) and forgets the 4th argument. What goes wrong?',
    notes: ['VLOOKUP defaults to TRUE (approximate match) when the 4th argument is omitted.'],
    hints: ['If the table is unsorted, approximate match can silently return a WRONG row instead of #N/A.', 'Always specify FALSE (or 0) for ID lookups.'],
  },
  {
    id: 'excel-bonus-05', topicId: 'excel-retail', sourceLabel: 'Bonus · B5',
    title: 'Weighted margin % in Excel (not average of margins)', difficulty: 'Hard', kind: 'concept',
    prompt: 'Order A has Revenue 100, Profit 50 (50% margin). Order B has Revenue 900, Profit 90 (10% margin). What is the true total margin %, and what Excel formula calculates it?',
    notes: ['Directly tested in retail & e-commerce analyst interviews.'],
    hints: ['Never average 50% and 10% (which falsely gives 30%).', 'Total Profit ÷ Total Revenue = (50 + 90) ÷ (100 + 900).'],
  },
];
