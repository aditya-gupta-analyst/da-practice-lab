/**
 * Case Studies — ALL 3 new case studies with verified datasets:
 *  1. BFSI: Rising Loan Defaults
 *  2. BFSI: Credit Card Spend & Suspicious Transactions
 *  3. Retail / E-commerce: Sales Grow from Discounts but Profit Falls (REAL retail_practice_pack CSV numbers!)
 *
 * Model approaches & self-check lists live in ../solutions/case-solutions.js.
 */

export const CASE_TOPICS = [
  {
    id: 'case-bfsi',
    title: 'BFSI Business Cases',
    description: 'Loan defaults and credit card suspicious-transaction detection.',
    order: 1,
    comingSoon: false,
  },
  {
    id: 'case-retail',
    title: 'Retail & E-commerce Cases',
    description: 'Discounts vs profit collapse (built from real retail_practice_pack CSVs).',
    order: 2,
    comingSoon: false,
  },
];

export const CASE_STUDIES = [
  {
    id: 'case-bfsi-01',
    topicId: 'case-bfsi',
    sourceLabel: 'New Case · BFSI 1',
    title: 'Rising Loan Defaults: Which Group and Why?',
    difficulty: 'Medium',
    context:
      'You are a Data Analyst at a retail bank. Overall loan default rate rose from 3.53% in Oct 2026 (83 defaults / 2,350 loans) to 5.17% in Nov 2026 (139 defaults / 2,690 loans). Management asks: which customer group is driving the rise, and what should we do next?',
    datasetTitle: 'Loan Disbursals & Defaults Summary (Oct–Nov 2026)',
    columns: ['Product', 'Income Type', 'Credit Score', 'Channel', 'Month', 'Loans', 'Defaults', 'Default %', 'Avg Loan (INR)', 'Avg DPD'],
    rows: [
      ['Personal Loan', 'Salaried',      '750+',    'Branch',      'Oct 2026', 600,  9, '1.50%', '3,20,000', 14],
      ['Personal Loan', 'Salaried',      '650-749', 'Digital App', 'Oct 2026', 500, 20, '4.00%', '2,40,000', 28],
      ['Personal Loan', 'Self-Employed', '650-749', 'Digital App', 'Oct 2026', 400, 24, '6.00%', '1,80,000', 35],
      ['Personal Loan', 'Self-Employed', '<650',    'Digital App', 'Oct 2026', 250, 25, '10.00%','1,20,000', 52],
      ['Personal Loan', 'Salaried',      '750+',    'Branch',      'Nov 2026', 620, 10, '1.61%', '3,15,000', 15],
      ['Personal Loan', 'Salaried',      '650-749', 'Digital App', 'Nov 2026', 550, 24, '4.36%', '2,35,000', 31],
      ['Personal Loan', 'Self-Employed', '650-749', 'Digital App', 'Nov 2026', 480, 36, '7.50%', '1,75,000', 42],
      ['Personal Loan', 'Self-Employed', '<650',    'Digital App', 'Nov 2026', 420, 63, '15.00%','1,15,000', 68],
      ['Home Loan',     'Salaried',      '750+',    'Branch',      'Oct 2026', 400,  2, '0.50%', '35,00,000', 6],
      ['Home Loan',     'Salaried',      '750+',    'Branch',      'Nov 2026', 410,  2, '0.49%', '35,20,000', 6],
      ['Home Loan',     'Self-Employed', '650-749', 'DSA Agent',   'Oct 2026', 200,  3, '1.50%', '28,00,000', 11],
      ['Home Loan',     'Self-Employed', '650-749', 'DSA Agent',   'Nov 2026', 210,  4, '1.90%', '27,80,000', 13],
    ],
    steps: [
      'Which single segment caused the biggest jump in defaults from Oct to Nov? Give exact counts and % change.',
      'Compare Digital App against Branch and DSA Agent overall. What pattern stands out?',
      'Name 2 possible reasons why defaults jumped here (and what extra data you need to prove the cause).',
      'Give 2 practical, measurable recommendations for the bank.',
    ],
    hints: [
      'Idea: Do not only look at Default %. Also check Loans (volume). A risky segment growing fast in volume hurts twice.',
      'Check: Subtract Oct defaults from Nov defaults for each row. Total increase = 139 − 83 = +56 defaults.',
    ],
  },
  {
    id: 'case-bfsi-02',
    topicId: 'case-bfsi',
    sourceLabel: 'New Case · BFSI 2',
    title: 'Credit Card Spend & Suspicious Transactions',
    difficulty: 'Medium',
    context:
      'The fraud desk flagged unusual credit card activity over one week. Review the sample transaction log below. Decide which transactions look genuinely suspicious, which look like normal high-value spend (false positives), and propose simple SQL/rule thresholds to catch fraud without blocking real customers.',
    datasetTitle: 'Card Transaction Log (Sample)',
    columns: ['Txn ID', 'Card', 'Time (IST)', 'Amount (INR)', 'Category', 'Merchant City', 'Home City', 'Channel', 'Avg Monthly Txn', 'OTP Verified'],
    rows: [
      ['T101', 'CC-01', '14:10',  2400,  'Grocery',     'Mumbai',  'Mumbai', 'POS',       2200, 'N/A'],
      ['T102', 'CC-01', '14:14', 48500,  'Electronics', 'Dubai',   'Mumbai', 'Online',    2200, 'No'],
      ['T103', 'CC-01', '14:16', 49000,  'Electronics', 'Dubai',   'Mumbai', 'Online',    2200, 'No'],
      ['T104', 'CC-02', '02:35',  1900,  'Digital Sub', 'US-Web',  'Delhi',  'Online',    4500, 'No'],
      ['T105', 'CC-02', '02:36',  1900,  'Digital Sub', 'US-Web',  'Delhi',  'Online',    4500, 'No'],
      ['T106', 'CC-02', '02:36', 92000,  'Wire/Wallet', 'US-Web',  'Delhi',  'Online',    4500, 'No'],
      ['T107', 'CC-03', '11:20', 85000,  'Travel',      'Pune',    'Pune',   'Online',   42000, 'Yes'],
      ['T108', 'CC-04', '19:45',  3200,  'Dining',      'Bengaluru','Bengaluru','POS',   3500, 'N/A'],
      ['T109', 'CC-05', '03:12',  5000,  'ATM/Cash',    'Unknown', 'Kolkata','Cardless',  2800, 'No'],
      ['T110', 'CC-05', '03:14', 10000,  'ATM/Cash',    'Unknown', 'Kolkata','Cardless',  2800, 'No'],
    ],
    steps: [
      'List the suspicious transaction IDs and explain at least 2 red flags for each card.',
      'Explain why T107 (INR 85,000 Travel) is likely a FALSE POSITIVE even though the amount is huge.',
      'Write 3 simple, clear fraud rules (combining time, location, velocity, or amount vs average).',
      'What trade-off must you balance when setting fraud alert rules?',
    ],
    hints: [
      'Idea: Look at "impossible travel" (Mumbai POS at 14:10 → Dubai Online at 14:14), velocity (3 txns in 2 minutes), and amount ÷ avg txn.',
      'Check: Look closely at T107 — Home City = Merchant City, OTP = Yes, and 85,000 is only ~2× the card\'s normal spend.',
    ],
  },
  {
    id: 'case-retail-01',
    topicId: 'case-retail',
    sourceLabel: 'New Case · Retail 1',
    title: 'Discounts Grow, But Profit Collapses',
    difficulty: 'Medium',
    context:
      'Built directly from your real retail_practice_pack CSV data (1,115 completed orders). From September onward, the business increased average discounts from ~6% to ~15% to push sales. Management wants to know whether discounts are helping or hurting, and what discount policy to set.',
    datasetTitle: 'Monthly Performance (Real retail_practice_pack CSV Data)',
    columns: ['Month', 'Orders', 'Units', 'Avg Disc %', 'Revenue (INR)', 'Profit (INR)', 'Margin %'],
    rows: [
      ['2026-01', 106, 332, '6.7%',  '25,14,380', '2,69,280', '10.71%'],
      ['2026-02',  97, 330, '5.4%',  '20,76,420', '2,83,420', '13.65%'],
      ['2026-03', 107, 373, '5.8%',  '24,73,950', '3,32,750', '13.45%'],
      ['2026-04', 111, 359, '6.1%',  '26,23,960', '2,40,560', '9.17%'],
      ['2026-05',  97, 288, '7.1%',  '19,17,190', '2,23,790', '11.67%'],
      ['2026-06', 113, 365, '6.5%',  '26,75,970', '2,31,370', '8.65%'],
      ['2026-07', 105, 354, '5.6%',  '19,82,310', '2,63,810', '13.31%'],
      ['2026-08',  98, 314, '6.2%',  '21,06,840', '2,25,140', '10.69%'],
      ['2026-09',  99, 333, '15.4%', '15,09,260', '49,660',   '3.29%'],
      ['2026-10',  85, 263, '13.2%', '11,77,910', '77,710',   '6.60%'],
      ['2026-11',  97, 302, '15.8%', '20,13,780', '56,780',   '2.82%'],
    ],
    steps: [
      'Compare Jan–Aug vs Sep–Nov on average monthly units, revenue, profit, and margin %.',
      'Explain why heavy discounts HURT profit even when unit volume stayed roughly flat (~339/mo vs ~299/mo).',
      'Which product category is most dangerous to discount deeply (hint: check unit_cost vs list_price in products.csv: Laptop costs 40,000 & sells for 45,000!)?',
      'Recommend a clear discount cap and 2 metrics to monitor next quarter.',
    ],
    hints: [
      'Idea: Laptop list margin is only 11.1% (5,000 / 45,000). A 20% or 30% discount sells every Laptop at a massive LOSS!',
      'Check: Fashion items have 40–50% margin, so 20–30% discounts stay profitable there. Overall 20% discount margin = -4.18%, 30% = -17.48%.',
    ],
  },
];
