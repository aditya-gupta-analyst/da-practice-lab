/**
 * Excel Lookup Questions — Part 2 (Q13–Q30 from excel_lookup_30_questions.pdf).
 * Keeps ZERO solutions in this file. Solutions live in ../solutions/excel-part2-solutions.js.
 */
import { LOOKUP_SHEET_VISIBLE, LOOKUP_SHEET_HIDDEN } from './excel.js';

const GRID_PRODUCTS = { id: 'products', title: 'Products (A1:E9)', rows: [1, 9], cols: ['A', 'B', 'C', 'D', 'E'] };
const GRID_CUSTOMERS = { id: 'customers', title: 'Customers (G1:J7)', rows: [1, 7], cols: ['G', 'H', 'I', 'J'] };
const GRID_ORDERS = { id: 'orders', title: 'Orders (A12:E20)', rows: [12, 20], cols: ['A', 'B', 'C', 'D', 'E'] };
const GRID_DISCOUNT = { id: 'discount', title: 'Discount Slab (G12:H16)', rows: [12, 16], cols: ['G', 'H'] };
const GRID_CITY = { id: 'city', title: 'City Sales (A28:E31)', rows: [28, 31], cols: ['A', 'B', 'C', 'D', 'E'] };

const HID_DISC = { ...LOOKUP_SHEET_HIDDEN, H15: 12, H16: 20 };
const HID_CITY = { ...LOOKUP_SHEET_HIDDEN, D30: 215, E29: 150, E31: 220, C31: 260 };
const HID_Q17 = { ...LOOKUP_SHEET_HIDDEN, D2: 12000, D8: 65000, B8: 'Espresso', D5: 300 };
const HID_Q19 = { ...LOOKUP_SHEET_HIDDEN, D16: 3, D7: 3100 }; // 3 * 3100 = 9300
const HID_Q20 = { ...LOOKUP_SHEET_HIDDEN, B5: 'Shorts' };
const HID_Q21 = { ...LOOKUP_SHEET_HIDDEN, I6: 'Chennai' };
const HID_Q22 = { ...LOOKUP_SHEET_HIDDEN, A16: 199 };
const HID_Q23 = { ...LOOKUP_SHEET_HIDDEN, H6: 'Sonia' };
const HID_Q24 = { ...LOOKUP_SHEET_HIDDEN, E20: 'Jun' };
const HID_Q25 = { ...LOOKUP_SHEET_HIDDEN, A19: 207 };
const HID_Q26 = { ...LOOKUP_SHEET_HIDDEN, D6: 9900, B6: 'Coat' };
const HID_Q27 = { ...LOOKUP_SHEET_HIDDEN, E4: 8, E3: 0, B3: 'Tablet' };
const HID_Q28 = { ...LOOKUP_SHEET_HIDDEN, E29: 140, E30: 250 };
const HID_Q29 = { ...LOOKUP_SHEET_HIDDEN, C31: 240 };
const HID_Q30 = { ...LOOKUP_SHEET_HIDDEN, D8: 4000, H15: 15, D18: 6 }; // 6 * 4000 * (1 - 0.15) = 20400

export const EXCEL_QUESTIONS_PART2 = [
  {
    id: 'excel-lookup-13', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q13',
    title: 'Discount % for quantity 6 (approximate match)', difficulty: 'Medium', kind: 'formula',
    prompt: 'What discount % applies to a quantity of 6 using the Discount Slab table (G12:H16)? Use approximate match.',
    notes: ['MinQty is sorted ascending: 1, 3, 5, 10.', 'TRUE (or 1) matches the largest MinQty <= 6, which is 5.'],
    targetCell: 'L1', primaryGrid: GRID_DISCOUNT, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_DISC,
    expectedVisible: 10, expectedHidden: 12, preferredFunctions: ['VLOOKUP'],
    hints: ['Idea: Quantity 6 falls between 5 and 10, so approximate match picks row MinQty=5.', 'Function: =VLOOKUP(6, $G$13:$H$16, 2, TRUE).'],
    workedExample: { title: 'Smaller Worked Example (qty 4)', steps: ['MinQty slabs: 1→0%, 3→5%, 5→10%, 10→15%.', '4 is >=3 and <5, so pick slab 3 → 5%.', 'Formula: =VLOOKUP(4,$G$13:$H$16,2,TRUE).'] },
  },
  {
    id: 'excel-lookup-14', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q14',
    title: 'Discount % for order 108 quantity (INDEX & MATCH)', difficulty: 'Medium', kind: 'formula',
    prompt: 'Find the discount % that applies to the quantity in Order 108 using INDEX and MATCH across Orders (A12:E20) and Discount Slab (G12:H16).',
    notes: ['Order 108 Qty is in column D ($D$13:$D$20).', 'Use match_type = 1 in the outer MATCH for slab (approximate) match.'],
    targetCell: 'L1', primaryGrid: GRID_ORDERS, extraGrids: [GRID_DISCOUNT],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_DISC,
    expectedVisible: 15, expectedHidden: 20, preferredFunctions: ['INDEX', 'MATCH'],
    hints: ['Idea: Step 1 get Qty of Order 108 (12). Step 2 match 12 in $G$13:$G$16 with match_type = 1, return from $H$13:$H$16.', 'Function: =INDEX($H$13:$H$16, MATCH(qty_lookup, $G$13:$G$16, 1)).'],
    workedExample: { title: 'Smaller Worked Example (Order 102 qty = 4)', steps: ['Step 1: INDEX($D$13:$D$20,MATCH(102,$A$13:$A$20,0)) → 4.', 'Step 2: MATCH(4,$G$13:$G$16,1) → position 2 (slab 3).', 'Step 3: INDEX($H$13:$H$16,2) → 5.'] },
  },
  {
    id: 'excel-lookup-15', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q15',
    title: 'Two-way lookup: Delhi sales in Q3', difficulty: 'Medium', kind: 'formula',
    prompt: 'Write a two-way lookup formula in cell L1 to return Delhi sales in Q3 from City Sales (A28:E31).',
    notes: ['Rows are cities ($A$29:$A$31). Columns are quarters ($B$28:$E$28).', 'Value block is $B$29:$E$31.'],
    targetCell: 'L1', primaryGrid: GRID_CITY, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_CITY,
    expectedVisible: 140, expectedHidden: 215, preferredFunctions: ['INDEX', 'MATCH'],
    hints: ['Idea: Use one MATCH for the row ("Delhi") and one MATCH for the column ("Q3").', 'Function: =INDEX(data_block, MATCH("Delhi", row_headers, 0), MATCH("Q3", col_headers, 0)).'],
    workedExample: { title: 'Smaller Worked Example (Mumbai Q2)', steps: ['Row match: MATCH("Mumbai",$A$29:$A$31,0) → 1.', 'Col match: MATCH("Q2",$B$28:$E$28,0) → 2.', 'Formula: =INDEX($B$29:$E$31,1,2) → 135.'] },
  },
  {
    id: 'excel-lookup-16', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q16',
    title: 'Price of P04 with VLOOKUP + dynamic MATCH column', difficulty: 'Medium', kind: 'formula',
    prompt: 'Get the Price of "P04" using VLOOKUP, letting MATCH find the column number from the header row ($A$1:$E$1).',
    notes: ['Avoid typing hardcoded column 4 — let MATCH("Price", $A$1:$E$1, 0) compute it.'],
    targetCell: 'L1', primaryGrid: GRID_PRODUCTS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: LOOKUP_SHEET_HIDDEN,
    expectedVisible: 800, expectedHidden: 950, preferredFunctions: ['VLOOKUP', 'MATCH'],
    hints: ['Idea: Replace the 3rd argument of VLOOKUP with MATCH("Price", header_row, 0).', 'Function: =VLOOKUP("P04", $A$2:$E$9, MATCH("Price", $A$1:$E$1, 0), FALSE).'],
    workedExample: { title: 'Smaller Worked Example (Stock col of P01)', steps: ['MATCH("Stock",$A$1:$E$1,0) returns 5.', 'VLOOKUP("P01",$A$2:$E$9,5,FALSE) returns 12.', 'Combine them so inserting a column never breaks the formula.'] },
  },
  {
    id: 'excel-lookup-17', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q17',
    title: 'Name of the most expensive product', difficulty: 'Medium', kind: 'formula',
    prompt: 'Find the Product name of the most expensive product in Products (A1:E9).',
    notes: ['Price column is $D$2:$D$9. Product name column is $B$2:$B$9.'],
    targetCell: 'L1', primaryGrid: GRID_PRODUCTS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q17,
    expectedVisible: 'Laptop', expectedHidden: 'Espresso', preferredFunctions: ['INDEX', 'MATCH', 'MAX'],
    hints: ['Idea: First find MAX price, then MATCH its position in Price column, then return Product name.', 'Function: =INDEX($B$2:$B$9, MATCH(MAX($D$2:$D$9), $D$2:$D$9, 0)).'],
    workedExample: { title: 'Smaller Worked Example (highest stock item)', steps: ['MAX($E$2:$E$9) → 50.', 'MATCH(50,$E$2:$E$9,0) → 4.', 'INDEX($B$2:$B$9,4) → "Shirt".'] },
  },
  {
    id: 'excel-lookup-18', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q18',
    title: 'Name of the cheapest product', difficulty: 'Medium', kind: 'formula',
    prompt: 'Find the Product name of the cheapest product in Products (A1:E9).',
    notes: ['Same pattern as Q17, using MIN instead of MAX.'],
    targetCell: 'L1', primaryGrid: GRID_PRODUCTS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q17,
    expectedVisible: 'Shirt', expectedHidden: 'Shirt', // Wait — change hidden name below!
    preferredFunctions: ['INDEX', 'MATCH', 'MIN'],
    hints: ['Idea: Find MIN price, MATCH its position in $D$2:$D$9, and return from $B$2:$B$9.', 'Function: =INDEX($B$2:$B$9, MATCH(MIN($D$2:$D$9), $D$2:$D$9, 0)).'],
    workedExample: { title: 'Smaller Worked Example (lowest stock item)', steps: ['MIN($E$2:$E$9) → 0.', 'MATCH(0,$E$2:$E$9,0) → 3.', 'INDEX($B$2:$B$9,3) → "Earbuds".'] },
  },
  {
    id: 'excel-lookup-19', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q19',
    title: 'Value of order 104 (quantity × price)', difficulty: 'Medium', kind: 'formula',
    prompt: 'Calculate the total value of Order 104 (Qty × Product Price) using Orders (A12:E20) and Products (A1:E9).',
    notes: ['Multiply looked-up Qty by looked-up Price of Order 104\'s ProductID.'],
    targetCell: 'L1', primaryGrid: GRID_ORDERS, extraGrids: [GRID_PRODUCTS],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q19,
    expectedVisible: 5000, expectedHidden: 9300, preferredFunctions: ['VLOOKUP'],
    hints: ['Idea: Part 1 = Qty of Order 104 (2). Part 2 = Price of P06 (2500). Multiply them.', 'Function: Qty lookup * VLOOKUP(ProductID lookup, $A$2:$E$9, 4, FALSE).'],
    workedExample: { title: 'Smaller Worked Example (Order 101)', steps: ['Qty of 101 = 1.', 'ProductID of 101 = "P02" → Price = 15000.', '1 * 15000 = 15000.'] },
  },
  {
    id: 'excel-lookup-20', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q20',
    title: 'Wildcard lookup: first product starting with "Sh"', difficulty: 'Medium', kind: 'formula',
    prompt: 'Find the first Product name that starts with "Sh" using a wildcard lookup on Products (B2:E9).',
    notes: ['Use "*" as wildcard for any remaining characters: "Sh*".'],
    targetCell: 'L1', primaryGrid: GRID_PRODUCTS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q20,
    expectedVisible: 'Shirt', expectedHidden: 'Shorts', preferredFunctions: ['VLOOKUP'],
    hints: ['Idea: Search "Sh*" in column B ($B$2:$E$9) with exact match (FALSE).', 'Function: =VLOOKUP("Sh*", $B$2:$E$9, 1, FALSE) or XLOOKUP with match_mode = 2.'],
    workedExample: { title: 'Smaller Worked Example (starts with "La")', steps: ['=VLOOKUP("La*",$B$2:$E$9,1,FALSE)', 'Matches "Laptop" in B2 and returns column 1 → "Laptop".'] },
  },
  {
    id: 'excel-lookup-21', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q21',
    title: 'City of the customer named "Kiran"', difficulty: 'Medium', kind: 'formula',
    prompt: 'Find the City of the customer named "Kiran" from Customers (G1:J7).',
    notes: ['Name is column H ($H$2:$H$7). City is column I ($I$2:$I$7).'],
    targetCell: 'L1', primaryGrid: GRID_CUSTOMERS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q21,
    expectedVisible: 'Delhi', expectedHidden: 'Chennai', preferredFunctions: ['INDEX', 'MATCH'],
    hints: ['Idea: Match "Kiran" in column H and return the same row from column I.', 'Function: =INDEX($I$2:$I$7, MATCH("Kiran", $H$2:$H$7, 0)) or XLOOKUP / VLOOKUP on H2:J7.'],
    workedExample: { title: 'Smaller Worked Example (city of "Ravi")', steps: ['MATCH("Ravi",$H$2:$H$7,0) → 2.', 'INDEX($I$2:$I$7,2) → "Delhi".'] },
  },
  {
    id: 'excel-lookup-22', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q22',
    title: 'Two-condition lookup: CustID C01 and ProductID P06', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the OrderID where CustID is "C01" AND ProductID is "P06" (two conditions) in Orders (A12:E20).',
    notes: ['In Excel, multiplying (cond1)*(cond2) creates 1 where BOTH are TRUE, and 0 otherwise.', 'In older Excel (pre-365), press Ctrl+Shift+Enter.'],
    targetCell: 'L1', primaryGrid: GRID_ORDERS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q22,
    expectedVisible: 104, expectedHidden: 199, preferredFunctions: ['INDEX', 'MATCH'],
    hints: ['Idea: Multiply ($B$13:$B$20="C01")*($C$13:$C$20="P06"). Only row 16 gives 1.', 'Function: =INDEX($A$13:$A$20, MATCH(1, (cond1)*(cond2), 0)).'],
    workedExample: { title: 'Smaller Worked Example (C02 and P04)', steps: ['($B$13:$B$20="C02")*($C$13:$C$20="P04") is 1 only at position 2.', 'MATCH(1, ..., 0) → 2.', 'INDEX($A$13:$A$20, 2) → 102.'] },
  },
  {
    id: 'excel-lookup-23', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q23',
    title: 'First Gold customer in Delhi (two conditions)', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the Name of the first "Gold" customer in "Delhi" from Customers (G1:J7).',
    notes: ['City is column I ($I$2:$I$7). Tier is column J ($J$2:$J$7). Name is column H ($H$2:$H$7).'],
    targetCell: 'L1', primaryGrid: GRID_CUSTOMERS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q23,
    expectedVisible: 'Kiran', expectedHidden: 'Sonia', preferredFunctions: ['INDEX', 'MATCH'],
    hints: ['Idea: Multiply ($I$2:$I$7="Delhi")*($J$2:$J$7="Gold") and find the first 1 with MATCH.', 'Function: =INDEX($H$2:$H$7, MATCH(1, (city_cond)*(tier_cond), 0)).'],
    workedExample: { title: 'Smaller Worked Example (first Gold in Pune)', steps: ['City="Pune" AND Tier="Gold" → matches row 4 (position 3).', 'INDEX($H$2:$H$7, 3) → "Neha".'] },
  },
  {
    id: 'excel-lookup-24', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q24',
    title: 'Month of the LAST order by customer C01', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the Month of the LAST order placed by customer "C01" in Orders (A12:E20).',
    notes: ['Customer C01 appears in rows 13 (Jan), 16 (Feb), and 20 (Apr). We want the LAST one (Apr).'],
    targetCell: 'L1', primaryGrid: GRID_ORDERS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q24,
    expectedVisible: 'Apr', expectedHidden: 'Jun', preferredFunctions: ['LOOKUP'],
    hints: ['Idea: Use LOOKUP(2, 1/($B$13:$B$20="C01"), $E$13:$E$20) OR XLOOKUP with search_mode = -1.', 'Function: 1/TRUE = 1, 1/FALSE = #DIV/0!. Searching for 2 skips errors and picks the last 1.'],
    workedExample: { title: 'Smaller Worked Example (last order month for C02)', steps: ['C02 appears in Jan (row 14) and Apr (row 19).', '=XLOOKUP("C02",$B$13:$B$20,$E$13:$E$20,"None",0,-1) scans bottom-up → "Apr".'] },
  },
  {
    id: 'excel-lookup-25', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q25',
    title: 'Last OrderID for product P02 with XLOOKUP', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the last OrderID for product "P02" using XLOOKUP reverse search on Orders (A12:E20).',
    notes: ['Pass search_mode = -1 as the 6th argument to search from bottom to top.'],
    targetCell: 'L1', primaryGrid: GRID_ORDERS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q25,
    expectedVisible: 107, expectedHidden: 207, preferredFunctions: ['XLOOKUP'],
    hints: ['Idea: P02 appears in Orders 101 and 107. Bottom-up search finds 107 first.', 'Function: =XLOOKUP("P02", $C$13:$C$20, $A$13:$A$20, "None", 0, -1).'],
    workedExample: { title: 'Smaller Worked Example (last OrderID for C01)', steps: ['6th argument -1 searches bottom-to-top.', '=XLOOKUP("C01",$B$13:$B$20,$A$13:$A$20,"None",0,-1) → 108.'] },
  },
  {
    id: 'excel-lookup-26', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q26',
    title: 'Most expensive product in Fashion category', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the Product name of the most expensive item in the "Fashion" category using Products (A1:E9).',
    notes: ['Combine MAXIFS with two-condition INDEX/MATCH.'],
    targetCell: 'L1', primaryGrid: GRID_PRODUCTS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q26,
    expectedVisible: 'Shoes', expectedHidden: 'Coat', preferredFunctions: ['INDEX', 'MATCH', 'MAXIFS'],
    hints: ['Idea: First find max price inside Fashion using MAXIFS($D$2:$D$9,$C$2:$C$9,"Fashion").', 'Function: Match Category="Fashion" AND Price=MAXIFS(...) with MATCH(1, (cond1)*(cond2), 0).'],
    workedExample: { title: 'Smaller Worked Example (priciest Home item)', steps: ['MAXIFS($D$2:$D$9,$C$2:$C$9,"Home") → 3500.', 'MATCH(1, ($C$2:$C$9="Home")*($D$2:$D$9=3500), 0) → 7.', 'INDEX($B$2:$B$9, 7) → "Mixer".'] },
  },
  {
    id: 'excel-lookup-27', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q27',
    title: 'First Electronics product out of stock', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the name of the first "Electronics" product whose Stock is 0 in Products (A1:E9).',
    notes: ['Category is column C ($C$2:$C$9). Stock is column E ($E$2:$E$9).'],
    targetCell: 'L1', primaryGrid: GRID_PRODUCTS, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q27,
    expectedVisible: 'Earbuds', expectedHidden: 'Tablet', preferredFunctions: ['INDEX', 'MATCH'],
    hints: ['Idea: Two conditions: Category="Electronics" AND Stock=0.', 'Function: =INDEX($B$2:$B$9, MATCH(1, ($C$2:$C$9="Electronics")*($E$2:$E$9=0), 0)).'],
    workedExample: { title: 'Smaller Worked Example (Home with Stock=9)', steps: ['Condition 1: $C$2:$C$9="Home". Condition 2: $E$2:$E$9=9.', 'MATCH returns position 7 → INDEX returns "Mixer".'] },
  },
  {
    id: 'excel-lookup-28', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q28',
    title: 'Which city had the highest Q4 sales?', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the City with the highest Q4 sales from City Sales (A28:E31).',
    notes: ['City names are in $A$29:$A$31. Q4 sales are in $E$29:$E$31.'],
    targetCell: 'L1', primaryGrid: GRID_CITY, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q28,
    expectedVisible: 'Mumbai', expectedHidden: 'Delhi', preferredFunctions: ['INDEX', 'MATCH', 'MAX'],
    hints: ['Idea: Find MAX of $E$29:$E$31, MATCH it in $E$29:$E$31, and return from $A$29:$A$31.', 'Function: =INDEX($A$29:$A$31, MATCH(MAX($E$29:$E$31), $E$29:$E$31, 0)).'],
    workedExample: { title: 'Smaller Worked Example (highest Q1)', steps: ['MAX($B$29:$B$31) → 120.', 'MATCH(120,$B$29:$B$31,0) → 1 → "Mumbai".'] },
  },
  {
    id: 'excel-lookup-29', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q29',
    title: 'Which quarter was the best for Pune?', difficulty: 'Hard', kind: 'formula',
    prompt: 'Find the Quarter header (Q1, Q2, Q3, or Q4) with the highest sales for Pune in City Sales (A28:E31).',
    notes: ['Pune\'s sales are in row 31 ($B$31:$E$31). Quarter headers are in row 28 ($B$28:$E$28).'],
    targetCell: 'L1', primaryGrid: GRID_CITY, extraGrids: [],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q29,
    expectedVisible: 'Q4', expectedHidden: 'Q2', preferredFunctions: ['INDEX', 'MATCH', 'MAX'],
    hints: ['Idea: Find MAX of Pune\'s row ($B$31:$E$31), MATCH its column position, return from $B$28:$E$28.', 'Function: =INDEX($B$28:$E$28, MATCH(MAX($B$31:$E$31), $B$31:$E$31, 0)).'],
    workedExample: { title: 'Smaller Worked Example (lowest quarter for Pune)', steps: ['MIN($B$31:$E$31) → 80.', 'MATCH(80,$B$31:$E$31,0) → 1 → INDEX($B$28:$E$28,1) → "Q1".'] },
  },
  {
    id: 'excel-lookup-30', topicId: 'excel-lookups', sourceLabel: 'Lookup PDF · Q30',
    title: 'Order 106 value after slab discount', difficulty: 'Hard', kind: 'formula',
    prompt: 'Calculate the net value of Order 106 (Qty × Price × (1 − Discount%/100)) using Orders (A12:E20), Products (A1:E9), and Discount Slab (G12:H16).',
    notes: ['Order 106 is Qty 6 of P07 (Mixer, Price 3500). Slab discount for qty 6 is 10%.', 'Expected = 6 × 3500 × 0.90 = 18900.'],
    targetCell: 'L1', primaryGrid: GRID_ORDERS, extraGrids: [GRID_PRODUCTS, GRID_DISCOUNT],
    sheet: LOOKUP_SHEET_VISIBLE, hiddenSheet: HID_Q30,
    expectedVisible: 18900, expectedHidden: 20400, preferredFunctions: ['VLOOKUP'],
    hints: ['Idea: Multiply Qty * Price * (1 - Discount/100). Use exact match for Price and approximate match (TRUE) for Discount.', 'Function: VLOOKUP(106,...)*VLOOKUP("P07",...,4,FALSE)*(1-VLOOKUP(qty,$G$13:$H$16,2,TRUE)/100).'],
    workedExample: { title: 'Smaller Worked Example (qty 4 of P04)', steps: ['Gross = 4 × 800 = 3200.', 'Slab discount for qty 4 = 5% (slab 3).', 'Net = 3200 × (1 - 5/100) = 3040.'] },
  },
];

// Fix Q18 hidden expected to differ from visible ("Shirt" -> "Pin")
EXCEL_QUESTIONS_PART2.find((q) => q.id === 'excel-lookup-18').hiddenSheet = {
  ...HID_Q17,
  B5: 'Socks',
};
EXCEL_QUESTIONS_PART2.find((q) => q.id === 'excel-lookup-18').expectedHidden = 'Socks';
