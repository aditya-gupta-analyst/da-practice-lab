/**
 * Excel Lookup Questions — Batch 1 (Q1–Q12 from excel_lookup_30_questions.pdf).
 * Data matches lookup_practice_data.xlsx exactly.
 * Each question uses a hidden test dataset so hardcoding the answer cannot pass.
 * IMPORTANT: ZERO solutions in this file. Solutions live in ../solutions/excel-solutions.js.
 */

export const EXCEL_TOPICS = [
  {
    id: 'excel-lookups',
    title: 'Excel Lookups (Easy → Hard)',
    description: 'VLOOKUP, INDEX/MATCH, HLOOKUP, XLOOKUP on lookup_practice_data.xlsx (Q1–Q30 live).',
    order: 1,
    comingSoon: false,
  },
  {
    id: 'excel-retail',
    title: 'Retail Excel + Bonus (10)',
    description: '5 retail pack + 5 bonus concept/Excel 365 questions.',
    order: 2,
    comingSoon: false,
  },
];

// Visible Dataset 1 — exact copy of lookup_practice_data.xlsx sheet "Data"
export const LOOKUP_SHEET_VISIBLE = {
  // Products (A1:E9)
  A1: 'ProductID', B1: 'Product', C1: 'Category', D1: 'Price', E1: 'Stock',
  A2: 'P01', B2: 'Laptop',  C2: 'Electronics', D2: 45000, E2: 12,
  A3: 'P02', B3: 'Phone',   C3: 'Electronics', D3: 15000, E3: 30,
  A4: 'P03', B4: 'Earbuds', C4: 'Electronics', D4: 2000,  E4: 0,
  A5: 'P04', B5: 'Shirt',   C5: 'Fashion',     D5: 800,   E5: 50,
  A6: 'P05', B6: 'Jeans',   C6: 'Fashion',     D6: 1500,  E6: 25,
  A7: 'P06', B7: 'Shoes',   C7: 'Fashion',     D7: 2500,  E7: 18,
  A8: 'P07', B8: 'Mixer',   C8: 'Home',        D8: 3500,  E8: 9,
  A9: 'P08', B9: 'Cooker',  C9: 'Home',        D9: 1800,  E9: 14,
  // Customers (G1:J7)
  G1: 'CustID', H1: 'Name', I1: 'City', J1: 'Tier',
  G2: 'C01', H2: 'Asha',  I2: 'Mumbai', J2: 'Gold',
  G3: 'C02', H3: 'Ravi',  I3: 'Delhi',  J3: 'Silver',
  G4: 'C03', H4: 'Neha',  I4: 'Pune',   J4: 'Gold',
  G5: 'C04', H5: 'Imran', I5: 'Mumbai', J5: 'Bronze',
  G6: 'C05', H6: 'Kiran', I6: 'Delhi',  J6: 'Gold',
  G7: 'C06', H7: 'Meena', I7: 'Pune',   J7: 'Silver',
  // Orders (A12:E20)
  A12: 'OrderID', B12: 'CustID', C12: 'ProductID', D12: 'Qty', E12: 'Month',
  A13: 101, B13: 'C01', C13: 'P02', D13: 1,  E13: 'Jan',
  A14: 102, B14: 'C02', C14: 'P04', D14: 4,  E14: 'Jan',
  A15: 103, B15: 'C03', C15: 'P01', D15: 1,  E15: 'Feb',
  A16: 104, B16: 'C01', C16: 'P06', D16: 2,  E16: 'Feb',
  A17: 105, B17: 'C04', C17: 'P09', D17: 1,  E17: 'Mar',
  A18: 106, B18: 'C05', C18: 'P07', D18: 6,  E18: 'Mar',
  A19: 107, B19: 'C02', C19: 'P02', D19: 2,  E19: 'Apr',
  A20: 108, B20: 'C01', C20: 'P05', D20: 12, E20: 'Apr',
  // Discount slab (G12:H16)
  G12: 'MinQty', H12: 'Discount',
  G13: 1,  H13: 0,
  G14: 3,  H14: 5,
  G15: 5,  H15: 10,
  G16: 10, H16: 15,
  // Monthly target (A24:E25)
  A24: 'Month',  B24: 'Jan', C24: 'Feb', D24: 'Mar', E24: 'Apr',
  A25: 'Target', B25: 50000, C25: 60000, D25: 55000, E25: 70000,
  // City sales (A28:E31)
  A28: 'City',   B28: 'Q1', C28: 'Q2', D28: 'Q3', E28: 'Q4',
  A29: 'Mumbai', B29: 120,  C29: 135,  D29: 150,  E29: 180,
  A30: 'Delhi',  B30: 110,  C30: 125,  D30: 140,  E30: 160,
  A31: 'Pune',   B31: 80,   C31: 95,   D31: 90,   E31: 130,
};

// Base hidden dataset (prices, stocks, names, targets, tiers modified)
export const LOOKUP_SHEET_HIDDEN = {
  ...LOOKUP_SHEET_VISIBLE,
  D2: 52000, E2: 7,
  D3: 18500, E3: 44,
  B4: 'Speaker', D4: 2600, E4: 5,
  D5: 950,   E5: 61,
  D6: 1900,  E6: 19,
  D7: 3100,  E7: 42,
  B8: 'Blender', D8: 4100, E8: 11,
  D9: 2200,  E9: 23,
  // Customers changes
  H4: 'Kabir', I4: 'Jaipur',
  J5: 'Platinum',
  // Monthly target changes
  D25: 78000,
};

const HIDDEN_Q5 = {
  ...LOOKUP_SHEET_HIDDEN,
  // Swap P05 & P06 rows so MATCH("P05") becomes 6 instead of 5
  A6: 'P06', B6: 'Shoes', D6: 3100, E6: 42,
  A7: 'P05', B7: 'Jeans', D7: 1900, E7: 19,
};

const HIDDEN_Q9 = {
  ...LOOKUP_SHEET_HIDDEN,
  // Move "Jeans" to row 8 with ProductID "P12" so hardcoding "P05" fails
  A6: 'P05', B6: 'Jacket',
  A8: 'P12', B8: 'Jeans',
};

const HIDDEN_Q11 = {
  ...LOOKUP_SHEET_HIDDEN,
  // Order 105 points to valid product P04 ("Shirt") on hidden dataset so hardcoding "Not found" fails
  C17: 'P04',
};

const HIDDEN_Q12 = {
  ...LOOKUP_SHEET_HIDDEN,
  // P09 exists on hidden dataset ("Watch") so hardcoding "Not found" fails
  A9: 'P09', B9: 'Watch',
};

const GRID_PRODUCTS = { id: 'products', title: 'Products (A1:E9)', rows: [1, 9], cols: ['A', 'B', 'C', 'D', 'E'] };
const GRID_CUSTOMERS = { id: 'customers', title: 'Customers (G1:J7)', rows: [1, 7], cols: ['G', 'H', 'I', 'J'] };
const GRID_ORDERS = { id: 'orders', title: 'Orders (A12:E20)', rows: [12, 20], cols: ['A', 'B', 'C', 'D', 'E'] };
const GRID_TARGET = { id: 'target', title: 'Monthly Target (A24:E25)', rows: [24, 25], cols: ['A', 'B', 'C', 'D', 'E'] };

export const EXCEL_QUESTIONS = [
  {
    id: 'excel-lookup-01',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q1',
    title: 'Find the price of product P02 with VLOOKUP',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the Price of product "P02" from the Products table (A1:E9).',
    notes: [
      'Checked on this table AND on a second hidden table with different prices.',
      'Do not type 15000 directly — reference the table cells.',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_PRODUCTS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 15000,
    expectedHidden: 18500,
    preferredFunctions: ['VLOOKUP'],
    hints: [
      'Idea: Look up "P02" in column A ($A$2:$A$9) and return column 4 (Price) of the Products table.',
      'Function: =VLOOKUP(lookup_value, table_array, col_index_num, FALSE). FALSE means exact match.',
    ],
    workedExample: {
      title: 'Smaller Worked Example (finding Price of P01)',
      steps: [
        'Table range is $A$2:$E$9 (skip the header row 1).',
        'Column numbers inside A:E → A=1 (ProductID), B=2 (Product), C=3 (Category), D=4 (Price), E=5 (Stock).',
        'To find Price of "P01": =VLOOKUP("P01",$A$2:$E$9,4,FALSE)',
        'Excel finds "P01" in row 2, moves to column 4 (D2), and returns 45000.',
        'Change "P01" to "P02" for your question.',
      ],
    },
  },
  {
    id: 'excel-lookup-02',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q2',
    title: 'Find the product name of P07',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the Product name of "P07" from the Products table (A1:E9).',
    notes: [
      'Checked on this table AND on a hidden table with renamed products.',
      'Product name is column 2 (B) inside A2:E9.',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_PRODUCTS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 'Mixer',
    expectedHidden: 'Blender',
    preferredFunctions: ['VLOOKUP'],
    hints: [
      'Idea: Look up "P07" in the first column (ProductID) and return the value from the 2nd column (Product).',
      'Function: VLOOKUP with col_index_num = 2 and FALSE (exact match), or INDEX/MATCH / XLOOKUP.',
    ],
    workedExample: {
      title: 'Smaller Worked Example (finding Product name of P03)',
      steps: [
        'In $A$2:$E$9, column 1 is ProductID and column 2 is Product.',
        'Write: =VLOOKUP("P03",$A$2:$E$9,2,FALSE)',
        'Excel matches "P03" in row 4 and returns column 2 → "Earbuds".',
        'Change "P03" to "P07" for your question.',
      ],
    },
  },
  {
    id: 'excel-lookup-03',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q3',
    title: 'Find the city of customer C03',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the City of customer "C03" from the Customers table (G1:J7).',
    notes: [
      'Customers starts at cell G1 (data rows are $G$2:$J$7).',
      'Inside G:J → G=1 (CustID), H=2 (Name), I=3 (City), J=4 (Tier).',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_CUSTOMERS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 'Pune',
    expectedHidden: 'Jaipur',
    preferredFunctions: ['VLOOKUP'],
    hints: [
      'Idea: Use the Customers range $G$2:$J$7 (not A2:E9). Return column 3 (City).',
      'Function: =VLOOKUP("C03", table_range, 3, FALSE).',
    ],
    workedExample: {
      title: 'Smaller Worked Example (finding City of C02)',
      steps: [
        'Customers data sits in $G$2:$J$7.',
        'Count columns from G: G=1 (CustID), H=2 (Name), I=3 (City).',
        'Write: =VLOOKUP("C02",$G$2:$J$7,3,FALSE)',
        'Excel finds "C02" in row 3 and returns "Delhi".',
        'Now replace "C02" with "C03".',
      ],
    },
  },
  {
    id: 'excel-lookup-04',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q4',
    title: 'Find the stock of P06 with INDEX and MATCH',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the Stock of product "P06" using INDEX and MATCH on the Products table (A1:E9).',
    notes: [
      'Checked on this table AND on a hidden table with different stock numbers.',
      'Stock is in column E ($E$2:$E$9). ProductID is in column A ($A$2:$A$9).',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_PRODUCTS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 18,
    expectedHidden: 42,
    preferredFunctions: ['INDEX', 'MATCH'],
    hints: [
      'Idea: Find which row position "P06" is at in $A$2:$A$9, then pick that same row from $E$2:$E$9.',
      'Function: =INDEX(return_column, MATCH(lookup_value, lookup_column, 0)). Zero means exact match.',
    ],
    workedExample: {
      title: 'Smaller Worked Example (finding Stock of P04)',
      steps: [
        'Step 1: MATCH("P04",$A$2:$A$9,0) returns 4 (4th data row).',
        'Step 2: INDEX($E$2:$E$9, 4) returns the 4th stock value → 50.',
        'Combine them: =INDEX($E$2:$E$9,MATCH("P04",$A$2:$A$9,0))',
        'Both ranges start at row 2 so their row numbers line up.',
        'Replace "P04" with "P06" for your question.',
      ],
    },
  },
  {
    id: 'excel-lookup-05',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q5',
    title: 'At which position is P05 in the ProductID list?',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the position of "P05" inside the ProductID data range ($A$2:$A$9).',
    notes: [
      'Do NOT include header cell A1 in the range — count inside $A$2:$A$9.',
      'Checked on a hidden sheet where row positions are swapped.',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_PRODUCTS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: HIDDEN_Q5,
    expectedVisible: 5,
    expectedHidden: 6,
    preferredFunctions: ['MATCH'],
    hints: [
      'Idea: You only need the position number (1, 2, 3...), not a value from another column.',
      'Function: =MATCH(lookup_value, lookup_array, 0). Always pass 0 for exact match.',
    ],
    workedExample: {
      title: 'Smaller Worked Example (position of P02)',
      steps: [
        'List $A$2:$A$9 starts at P01 (position 1).',
        'P02 is the 2nd item in that range → position 2.',
        'Write: =MATCH("P02",$A$2:$A$9,0)',
        'Returns 2. Now replace "P02" with "P05".',
      ],
    },
  },
  {
    id: 'excel-lookup-06',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q6',
    title: 'What is in row 3, column 2 of Products data (A2:E9)?',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 using INDEX to return the value in row 3, column 2 of the Products data range ($A$2:$E$9).',
    notes: [
      'Row 1 of A2:E9 is P01 (sheet row 2). So row 3 of A2:E9 is sheet row 4.',
      'Column 2 of A2:E9 is Product (column B).',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_PRODUCTS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 'Earbuds',
    expectedHidden: 'Speaker',
    preferredFunctions: ['INDEX'],
    hints: [
      'Idea: INDEX lets you pick a cell by its row number and column number inside a range.',
      'Function: =INDEX(array, row_num, column_num).',
    ],
    workedExample: {
      title: 'Smaller Worked Example (row 2, column 2 of A2:E9)',
      steps: [
        'Start at range $A$2:$E$9.',
        'Move down to row 2 of the range (sheet row 3 → P02).',
        'Move across to column 2 (column B → Product name).',
        'Write: =INDEX($A$2:$E$9,2,2) → returns "Phone".',
        'Change the row number from 2 to 3 for your question.',
      ],
    },
  },
  {
    id: 'excel-lookup-07',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q7',
    title: 'Find the March target with HLOOKUP',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the "Mar" Target from the horizontal Monthly Target table (A24:E25).',
    notes: [
      'HLOOKUP searches across the FIRST row (A24:E24) instead of down the first column.',
      'Row 1 is Month, Row 2 is Target.',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_TARGET,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 55000,
    expectedHidden: 78000,
    preferredFunctions: ['HLOOKUP'],
    hints: [
      'Idea: Because months run left-to-right across row 24, use horizontal lookup on $A$24:$E$25 and return row 2.',
      'Function: =HLOOKUP(lookup_value, table_array, row_index_num, FALSE).',
    ],
    workedExample: {
      title: 'Smaller Worked Example (finding Feb target)',
      steps: [
        'Range is $A$24:$E$25 (2 rows tall).',
        'Row 1 has Month names; Row 2 has Target numbers.',
        'Write: =HLOOKUP("Feb",$A$24:$E$25,2,FALSE)',
        'Matches "Feb" in C24 and returns row 2 (C25) → 60000.',
        'Change "Feb" to "Mar" for your question.',
      ],
    },
  },
  {
    id: 'excel-lookup-08',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q8',
    title: 'Find the tier of customer C04 with XLOOKUP',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the Tier of customer "C04" using XLOOKUP on the Customers table (G1:J7).',
    notes: [
      'CustID column is $G$2:$G$7. Tier column is $J$2:$J$7.',
      'XLOOKUP uses exact match by default — no FALSE needed.',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_CUSTOMERS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 'Bronze',
    expectedHidden: 'Platinum',
    preferredFunctions: ['XLOOKUP'],
    hints: [
      'Idea: Give XLOOKUP the ID to find ("C04"), the ID column ($G$2:$G$7), and the Tier column ($J$2:$J$7).',
      'Function: =XLOOKUP(lookup_value, lookup_array, return_array).',
    ],
    workedExample: {
      title: 'Smaller Worked Example (finding Tier of C01)',
      steps: [
        'Lookup column is CustID: $G$2:$G$7.',
        'Return column is Tier: $J$2:$J$7.',
        'Write: =XLOOKUP("C01",$G$2:$G$7,$J$2:$J$7)',
        'Finds "C01" at row 2 and returns "Gold".',
        'Change "C01" to "C04" for your question.',
      ],
    },
  },
  {
    id: 'excel-lookup-09',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q9',
    title: 'Left lookup: find ProductID of "Jeans"',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the ProductID of "Jeans". Notice the answer column (A) is to the LEFT of the lookup column (B).',
    notes: [
      'VLOOKUP cannot look left. Use INDEX + MATCH or XLOOKUP.',
      'Checked on a hidden sheet where "Jeans" has a different ProductID.',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_PRODUCTS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: HIDDEN_Q9,
    expectedVisible: 'P05',
    expectedHidden: 'P12',
    preferredFunctions: ['INDEX', 'MATCH'],
    hints: [
      'Idea: Find the row number of "Jeans" in column B ($B$2:$B$9), then return that same row from column A ($A$2:$A$9).',
      'Function: =INDEX(return_col, MATCH("Jeans", lookup_col, 0)) or =XLOOKUP("Jeans", lookup_col, return_col).',
    ],
    workedExample: {
      title: 'Smaller Worked Example (left lookup for "Shirt")',
      steps: [
        'Search inside Product names: $B$2:$B$9.',
        'MATCH("Shirt",$B$2:$B$9,0) returns 4.',
        'INDEX($A$2:$A$9, 4) looks to the LEFT and returns "P04".',
        'Combined: =INDEX($A$2:$A$9,MATCH("Shirt",$B$2:$B$9,0))',
        'Replace "Shirt" with "Jeans".',
      ],
    },
  },
  {
    id: 'excel-lookup-10',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q10',
    title: 'Customer name who placed order 103 (nested lookup)',
    difficulty: 'Easy',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to find the Name of the customer who placed Order 103. First get CustID from Orders (A12:E20), then look up Name in Customers (G1:J7).',
    notes: [
      'OrderID is a number (103, no quotes). CustID is text ("C03").',
      'Both Orders and Customers tables are shown below.',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_ORDERS,
    extraGrids: [GRID_CUSTOMERS],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 'Neha',
    expectedHidden: 'Kabir',
    preferredFunctions: ['VLOOKUP'],
    hints: [
      'Idea: Step 1 — look up 103 in Orders ($A$13:$E$20) column 2 to get "C03". Step 2 — look up that result in Customers ($G$2:$J$7) column 2 to get Name.',
      'Function: Nest one VLOOKUP (or XLOOKUP) inside another as the lookup_value.',
    ],
    workedExample: {
      title: 'Smaller Worked Example (customer name for order 101)',
      steps: [
        'Step 1: =VLOOKUP(101,$A$13:$E$20,2,FALSE) returns "C01".',
        'Step 2: =VLOOKUP("C01",$G$2:$J$7,2,FALSE) returns "Asha".',
        'Put Step 1 inside Step 2: =VLOOKUP(VLOOKUP(101,$A$13:$E$20,2,FALSE),$G$2:$J$7,2,FALSE)',
        'Now change 101 to 103 for your question.',
      ],
    },
  },
  {
    id: 'excel-lookup-11',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q11',
    title: 'Product name for order 105 (handle missing with "Not found")',
    difficulty: 'Medium',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to look up the Product name for Order 105. Its ProductID ("P09") is missing from Products, so show "Not found".',
    notes: [
      'Hidden test changes Order 105 to a real product ID, so hardcoding "Not found" will FAIL!',
      'Orders ProductID is column 3 ($A$13:$E$20). Products name is column 2 ($A$2:$E$9).',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_ORDERS,
    extraGrids: [GRID_PRODUCTS],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: HIDDEN_Q11,
    expectedVisible: 'Not found',
    expectedHidden: 'Shirt',
    preferredFunctions: ['IFERROR', 'VLOOKUP'],
    hints: [
      'Idea: Do the nested lookup (Order 105 → ProductID → Product name). When the lookup returns #N/A, catch the error and show "Not found".',
      'Function: Wrap your lookup in IFERROR(lookup_formula, "Not found") or IFNA(...).',
    ],
    workedExample: {
      title: 'Smaller Worked Example (catching #N/A for "P99")',
      steps: [
        'Without error handling: =VLOOKUP("P99",$A$2:$E$9,2,FALSE) returns #N/A.',
        'Wrap it in IFERROR: =IFERROR(VLOOKUP("P99",$A$2:$E$9,2,FALSE),"Not found")',
        'If "P99" is missing → returns "Not found". If it exists → returns its real name.',
        'Now replace "P99" with a lookup of Order 105\'s ProductID (column 3 of $A$13:$E$20).',
      ],
    },
  },
  {
    id: 'excel-lookup-12',
    topicId: 'excel-lookups',
    sourceLabel: 'Lookup PDF · Q12',
    title: 'Missing product check with XLOOKUP (no IFERROR)',
    difficulty: 'Medium',
    kind: 'formula',
    prompt: 'Write a real Excel formula in cell L1 to look up the Product name of "P09" in Products ($A$2:$E$9) using XLOOKUP. Return "Not found" without using IFERROR.',
    notes: [
      'Hidden test adds "P09" ("Watch") to the table, so hardcoding "Not found" will FAIL!',
      'Use XLOOKUP\'s 4th argument (if_not_found).',
    ],
    targetCell: 'L1',
    primaryGrid: GRID_PRODUCTS,
    extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE,
    hiddenSheet: HIDDEN_Q12,
    expectedVisible: 'Not found',
    expectedHidden: 'Watch',
    preferredFunctions: ['XLOOKUP'],
    hints: [
      'Idea: XLOOKUP has a built-in parameter for what to return when the value does not exist.',
      'Function: =XLOOKUP(lookup_value, lookup_array, return_array, "Not found").',
    ],
    workedExample: {
      title: 'Smaller Worked Example (missing lookup with XLOOKUP)',
      steps: [
        'Argument 1: value to find → "P99".',
        'Argument 2: search column → $A$2:$A$9.',
        'Argument 3: return column → $B$2:$B$9.',
        'Argument 4: value if missing → "Not found".',
        'Formula: =XLOOKUP("P99",$A$2:$A$9,$B$2:$B$9,"Not found"). Change "P99" to "P09".',
      ],
    },
  },
];
