/**
 * Excel Lookup Solutions — Part 2 (Q13–Q30).
 * Dynamically imported ONLY after the user passes BOTH visible and hidden datasets.
 * Each question includes EXACTLY 2 labeled alternative methods (no score box).
 */

export const EXCEL_SOLUTIONS_PART2 = {
  'excel-lookup-13': {
    summary: 'Approximate match (TRUE) picks the largest MinQty <= 6 (slab 5) and returns 10%.',
    highlight: { gridId: 'discount', matchRow: 15, keyCol: 'G', resultCol: 'H', caption: 'Qty 6 falls into MinQty slab 5 (row 15) → 10%.' },
    alternatives: [
      {
        label: 'INDEX + MATCH (match_type = 1)',
        code: '=INDEX($H$13:$H$16,MATCH(6,$G$13:$G$16,1))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP (match_mode = -1)',
        code: '=XLOOKUP(6,$G$13:$G$16,$H$13:$H$16,0,-1)',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-14': {
    summary: 'Finds Order 108 qty = 12, then approximate-matches 12 in MinQty slabs → 15%.',
    highlight: { gridId: 'discount', matchRow: 16, keyCol: 'G', resultCol: 'H', caption: 'Order 108 qty (12) matches slab 10 (row 16) → 15%.' },
    alternatives: [
      {
        label: 'INDEX + MATCH nested',
        code: '=INDEX($H$13:$H$16,MATCH(INDEX($D$13:$D$20,MATCH(108,$A$13:$A$20,0)),$G$13:$G$16,1))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'Nested VLOOKUP',
        code: '=VLOOKUP(VLOOKUP(108,$A$13:$E$20,4,FALSE),$G$13:$H$16,2,TRUE)',
        efficiency: 'Less efficient (estimate)',
        explanation: 'Reads the full table span and breaks silently if columns or rows are inserted inside it.',
      },
    ],
  },
  'excel-lookup-15': {
    summary: 'Row MATCH finds "Delhi" (row 2 of data); column MATCH finds "Q3" (col 3) → 140.',
    highlight: { gridId: 'city', matchRow: 30, keyCol: 'A', resultCol: 'D', caption: 'Intersection of Delhi (row 30) and Q3 (col D) → 140.' },
    alternatives: [
      {
        label: '2-way INDEX + MATCH',
        code: '=INDEX($B$29:$E$31,MATCH("Delhi",$A$29:$A$31,0),MATCH("Q3",$B$28:$E$28,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'VLOOKUP + MATCH column',
        code: '=VLOOKUP("Delhi",$A$29:$E$31,MATCH("Q3",$A$28:$E$28,0),FALSE)',
        efficiency: 'Less efficient (estimate)',
        explanation: 'Reads the full table span and breaks silently if columns or rows are inserted inside it.',
      },
    ],
  },
  'excel-lookup-16': {
    summary: 'MATCH("Price",$A$1:$E$1,0) computes column index 4 dynamically → VLOOKUP returns 800.',
    highlight: { gridId: 'products', matchRow: 5, keyCol: 'A', resultCol: 'D', caption: 'P04 row 5 intersected with dynamic header "Price" (col D) → 800.' },
    alternatives: [
      {
        label: 'VLOOKUP + MATCH',
        code: '=VLOOKUP("P04",$A$2:$E$9,MATCH("Price",$A$1:$E$1,0),FALSE)',
        efficiency: 'Medium efficient',
        explanation: 'Supported in all Excel versions, but reads the full lookup span and uses a column/row number.',
      },
      {
        label: '2-way INDEX + MATCH',
        code: '=INDEX($A$2:$E$9,MATCH("P04",$A$2:$A$9,0),MATCH("Price",$A$1:$E$1,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
    ],
  },
  'excel-lookup-17': {
    summary: 'MAX finds 45000, MATCH finds position 1 in Price column, INDEX returns "Laptop".',
    highlight: { gridId: 'products', matchRow: 2, keyCol: 'D', resultCol: 'B', caption: 'Highest price 45000 in D2 → Product name in B2 ("Laptop").' },
    alternatives: [
      {
        label: 'INDEX + MATCH + MAX',
        code: '=INDEX($B$2:$B$9,MATCH(MAX($D$2:$D$9),$D$2:$D$9,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP + MAX',
        code: '=XLOOKUP(MAX($D$2:$D$9),$D$2:$D$9,$B$2:$B$9)',
        efficiency: 'More efficient',
        explanation: 'Single modern lookup function with explicit return column and clean readability.',
      },
    ],
  },
  'excel-lookup-18': {
    summary: 'MIN finds 800, MATCH finds position 4 in Price column, INDEX returns "Shirt".',
    highlight: { gridId: 'products', matchRow: 5, keyCol: 'D', resultCol: 'B', caption: 'Lowest price 800 in D5 → Product name in B5 ("Shirt").' },
    alternatives: [
      {
        label: 'INDEX + MATCH + MIN',
        code: '=INDEX($B$2:$B$9,MATCH(MIN($D$2:$D$9),$D$2:$D$9,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP + MIN',
        code: '=XLOOKUP(MIN($D$2:$D$9),$D$2:$D$9,$B$2:$B$9)',
        efficiency: 'More efficient',
        explanation: 'Single modern lookup function with explicit return column and clean readability.',
      },
    ],
  },
  'excel-lookup-19': {
    summary: 'Order 104 has Qty = 2 and ProductID = P06 (Price = 2500) → 2 × 2500 = 5000.',
    highlight: { gridId: 'orders', matchRow: 16, keyCol: 'A', resultCol: 'D', caption: 'Order 104: Qty 2 × Price of P06 (2500) = 5000.' },
    alternatives: [
      {
        label: 'VLOOKUP formula',
        code: '=VLOOKUP(104,$A$13:$E$20,4,FALSE)*VLOOKUP(VLOOKUP(104,$A$13:$E$20,3,FALSE),$A$2:$E$9,4,FALSE)',
        efficiency: 'Medium efficient',
        explanation: 'Supported in all Excel versions, but reads the full lookup span and uses a column/row number.',
      },
      {
        label: 'XLOOKUP formula',
        code: '=XLOOKUP(104,$A$13:$A$20,$D$13:$D$20)*XLOOKUP(XLOOKUP(104,$A$13:$A$20,$C$13:$C$20),$A$2:$A$9,$D$2:$D$9)',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-20': {
    summary: 'Wildcard "Sh*" matches the first product starting with "Sh" → "Shirt".',
    highlight: { gridId: 'products', matchRow: 5, keyCol: 'B', resultCol: 'B', caption: 'First name starting with "Sh" is B5 ("Shirt").' },
    alternatives: [
      {
        label: 'VLOOKUP wildcard',
        code: '=VLOOKUP("Sh*",$B$2:$E$9,1,FALSE)',
        efficiency: 'Medium efficient',
        explanation: 'Supported in all Excel versions, but reads the full lookup span and uses a column/row number.',
      },
      {
        label: 'XLOOKUP wildcard (match_mode = 2)',
        code: '=XLOOKUP("Sh*",$B$2:$B$9,$B$2:$B$9,"Not found",2)',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-21': {
    summary: 'Matches "Kiran" in Name column (H) and returns City (I) → "Delhi".',
    highlight: { gridId: 'customers', matchRow: 6, keyCol: 'H', resultCol: 'I', caption: 'Row 6: Name "Kiran" (H6) → City "Delhi" (I6).' },
    alternatives: [
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($I$2:$I$7,MATCH("Kiran",$H$2:$H$7,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("Kiran",$H$2:$H$7,$I$2:$I$7,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-22': {
    summary: 'Multiplies two TRUE/FALSE arrays to create a single 1 where CustID="C01" AND ProductID="P06" → OrderID 104.',
    highlight: { gridId: 'orders', matchRow: 16, keyCol: 'B', resultCol: 'A', caption: 'Row 16 matches both C01 and P06 → OrderID 104.' },
    alternatives: [
      {
        label: 'INDEX + MATCH array',
        code: '=INDEX($A$13:$A$20,MATCH(1,($B$13:$B$20="C01")*($C$13:$C$20="P06"),0))',
        efficiency: 'Medium efficient',
        explanation: 'Evaluates a boolean multiplication array across rows; works in all Excel versions.',
      },
      {
        label: 'XLOOKUP boolean array (Excel 365)',
        code: '=XLOOKUP(1,($B$13:$B$20="C01")*($C$13:$C$20="P06"),$A$13:$A$20,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-23': {
    summary: 'Two-condition array check finds row 6 (City="Delhi" AND Tier="Gold") → "Kiran".',
    highlight: { gridId: 'customers', matchRow: 6, keyCol: 'I', resultCol: 'H', caption: 'Row 6 matches Delhi + Gold → H6 ("Kiran").' },
    alternatives: [
      {
        label: 'INDEX + MATCH array',
        code: '=INDEX($H$2:$H$7,MATCH(1,($I$2:$I$7="Delhi")*($J$2:$J$7="Gold"),0))',
        efficiency: 'Medium efficient',
        explanation: 'Evaluates a boolean multiplication array across rows; works in all Excel versions.',
      },
      {
        label: 'XLOOKUP boolean array',
        code: '=XLOOKUP(1,($I$2:$I$7="Delhi")*($J$2:$J$7="Gold"),$H$2:$H$7,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-24': {
    summary: '1/(TRUE/FALSE) produces 1 for C01 rows and #DIV/0! elsewhere. LOOKUP(2, ...) returns the LAST match → "Apr".',
    highlight: { gridId: 'orders', matchRow: 20, keyCol: 'B', resultCol: 'E', caption: 'Last row for C01 is row 20 → Month "Apr".' },
    alternatives: [
      {
        label: 'LOOKUP(2, 1/...) trick',
        code: '=LOOKUP(2,1/($B$13:$B$20="C01"),$E$13:$E$20)',
        efficiency: 'Less efficient (estimate)',
        explanation: 'Evaluates a full division array across every row and is harder for teams to audit.',
      },
      {
        label: 'XLOOKUP reverse search',
        code: '=XLOOKUP("C01",$B$13:$B$20,$E$13:$E$20,"None",0,-1)',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-25': {
    summary: 'XLOOKUP with search_mode = -1 scans Orders from bottom to top, finding OrderID 107 for "P02" first.',
    highlight: { gridId: 'orders', matchRow: 19, keyCol: 'C', resultCol: 'A', caption: 'Bottom-up search hits row 19 (P02) → OrderID 107.' },
    alternatives: [
      {
        label: 'XLOOKUP reverse',
        code: '=XLOOKUP("P02",$C$13:$C$20,$A$13:$A$20,"None",0,-1)',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
      {
        label: 'LOOKUP(2, 1/...) fallback',
        code: '=LOOKUP(2,1/($C$13:$C$20="P02"),$A$13:$A$20)',
        efficiency: 'Less efficient (estimate)',
        explanation: 'Evaluates a full division array across every row and is harder for teams to audit.',
      },
    ],
  },
  'excel-lookup-26': {
    summary: 'MAXIFS finds max Fashion price (2500), then two-condition MATCH locates "Shoes".',
    highlight: { gridId: 'products', matchRow: 7, keyCol: 'C', resultCol: 'B', caption: 'Highest Fashion price is 2500 → row 7 ("Shoes").' },
    alternatives: [
      {
        label: 'INDEX + MATCH + MAXIFS',
        code: '=INDEX($B$2:$B$9,MATCH(1,($C$2:$C$9="Fashion")*($D$2:$D$9=MAXIFS($D$2:$D$9,$C$2:$C$9,"Fashion")),0))',
        efficiency: 'Medium efficient',
        explanation: 'Evaluates a boolean multiplication array across rows; works in all Excel versions.',
      },
      {
        label: 'XLOOKUP + MAXIFS',
        code: '=XLOOKUP(1,($C$2:$C$9="Fashion")*($D$2:$D$9=MAXIFS($D$2:$D$9,$C$2:$C$9,"Fashion")),$B$2:$B$9,"None")',
        efficiency: 'More efficient',
        explanation: 'Single modern lookup function with explicit return column and clean readability.',
      },
    ],
  },
  'excel-lookup-27': {
    summary: 'Matches Category="Electronics" AND Stock=0 → row 4 ("Earbuds").',
    highlight: { gridId: 'products', matchRow: 4, keyCol: 'E', resultCol: 'B', caption: 'Row 4: Electronics with Stock = 0 → "Earbuds".' },
    alternatives: [
      {
        label: 'INDEX + MATCH array',
        code: '=INDEX($B$2:$B$9,MATCH(1,($C$2:$C$9="Electronics")*($E$2:$E$9=0),0))',
        efficiency: 'Medium efficient',
        explanation: 'Evaluates a boolean multiplication array across rows; works in all Excel versions.',
      },
      {
        label: 'XLOOKUP boolean array',
        code: '=XLOOKUP(1,($C$2:$C$9="Electronics")*($E$2:$E$9=0),$B$2:$B$9,"None")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-28': {
    summary: 'MAX finds 180 in Q4 column ($E$29:$E$31), MATCH returns position 1 → "Mumbai".',
    highlight: { gridId: 'city', matchRow: 29, keyCol: 'E', resultCol: 'A', caption: 'Max Q4 sales = 180 (E29) → City "Mumbai" (A29).' },
    alternatives: [
      {
        label: 'INDEX + MATCH + MAX',
        code: '=INDEX($A$29:$A$31,MATCH(MAX($E$29:$E$31),$E$29:$E$31,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP + MAX',
        code: '=XLOOKUP(MAX($E$29:$E$31),$E$29:$E$31,$A$29:$A$31)',
        efficiency: 'More efficient',
        explanation: 'Single modern lookup function with explicit return column and clean readability.',
      },
    ],
  },
  'excel-lookup-29': {
    summary: 'MAX finds 130 in Pune\'s row ($B$31:$E$31), MATCH returns column 4 → "Q4".',
    highlight: { gridId: 'city', matchRow: 31, keyCol: 'E', resultCol: 'E', caption: 'Pune\'s highest value is 130 (E31) → Header "Q4" (E28).' },
    alternatives: [
      {
        label: 'INDEX + MATCH + MAX horizontal',
        code: '=INDEX($B$28:$E$28,MATCH(MAX($B$31:$E$31),$B$31:$E$31,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP + MAX horizontal',
        code: '=XLOOKUP(MAX($B$31:$E$31),$B$31:$E$31,$B$28:$E$28)',
        efficiency: 'More efficient',
        explanation: 'Single modern lookup function with explicit return column and clean readability.',
      },
    ],
  },
  'excel-lookup-30': {
    summary: 'Order 106: Qty 6 × Price of P07 (3500) × (1 − 10%/100) = 18900.',
    highlight: { gridId: 'orders', matchRow: 18, keyCol: 'A', resultCol: 'D', caption: 'Order 106 (qty 6, P07 Mixer) → 10% slab discount → 18900.' },
    alternatives: [
      {
        label: 'Fully dynamic VLOOKUP (Recommended)',
        code: '=VLOOKUP(106,$A$13:$E$20,4,FALSE)*VLOOKUP(VLOOKUP(106,$A$13:$E$20,3,FALSE),$A$2:$E$9,4,FALSE)*(1-VLOOKUP(VLOOKUP(106,$A$13:$E$20,4,FALSE),$G$13:$H$16,2,TRUE)/100)',
        efficiency: 'More efficient',
        explanation: 'Fully dynamic lookup chain stays accurate even when order qty or ProductID changes.',
      },
      {
        label: 'PDF Answer (known qty 6, P07)',
        code: '=6*VLOOKUP("P07",$A$2:$E$9,4,FALSE)*(1-VLOOKUP(6,$G$13:$H$16,2,TRUE)/100)',
        efficiency: 'Less efficient (estimate)',
        explanation: 'Hardcodes qty 6 and "P07", so it breaks silently if Order 106 changes in the sheet.',
      },
    ],
  },
};
