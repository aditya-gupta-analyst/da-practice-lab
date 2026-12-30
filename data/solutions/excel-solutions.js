/**
 * Excel Lookup Solutions — Batch 1 (Q1–Q12).
 * Dynamically imported ONLY after the user passes BOTH visible and hidden datasets.
 * Each question includes EXACTLY 2 labeled alternative methods (no score box).
 */

export const EXCEL_SOLUTIONS = {
  'excel-lookup-01': {
    summary: 'Matches "P02" in column A ($A$2:$A$9) and returns column 4 (Price) → 15000 on visible data (18500 on hidden test data).',
    highlight: { gridId: 'products',
      matchRow: 3,
      keyCol: 'A',
      resultCol: 'D',
      caption: 'Matched row 3 (P02) in column A, returned column D (Price = 15000).', },
    alternatives: [
      {
        label: 'INDEX + MATCH (Safer when columns move)',
        code: '=INDEX($D$2:$D$9,MATCH("P02",$A$2:$A$9,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP (Excel 2021 / Microsoft 365)',
        code: '=XLOOKUP("P02",$A$2:$A$9,$D$2:$D$9,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-02': {
    summary: 'Matches "P07" in ProductID ($A$2:$A$9) and returns column 2 (Product) → "Mixer".',
    highlight: { gridId: 'products',
      matchRow: 8,
      keyCol: 'A',
      resultCol: 'B',
      caption: 'Matched row 8 (P07) in column A, returned column B (Product = Mixer).', },
    alternatives: [
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($B$2:$B$9,MATCH("P07",$A$2:$A$9,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("P07",$A$2:$A$9,$B$2:$B$9,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-03': {
    summary: 'Matches "C03" in Customers CustID ($G$2:$G$7) and returns column 3 (City) → "Pune".',
    highlight: { gridId: 'customers',
      matchRow: 4,
      keyCol: 'G',
      resultCol: 'I',
      caption: 'Matched row 4 (C03) in column G, returned column I (City = Pune).', },
    alternatives: [
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($I$2:$I$7,MATCH("C03",$G$2:$G$7,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("C03",$G$2:$G$7,$I$2:$I$7,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-04': {
    summary: 'MATCH finds "P06" at position 6 inside $A$2:$A$9, then INDEX returns position 6 inside $E$2:$E$9 → 18.',
    highlight: { gridId: 'products',
      matchRow: 7,
      keyCol: 'A',
      resultCol: 'E',
      caption: 'MATCH found "P06" in row 7 (position 6 in A2:A9), INDEX returned column E (Stock = 18).', },
    alternatives: [
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($E$2:$E$9,MATCH("P06",$A$2:$A$9,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("P06",$A$2:$A$9,$E$2:$E$9,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-05': {
    summary: 'MATCH scans $A$2:$A$9 for an exact match of "P05" and returns its 1-based position → 5.',
    highlight: { gridId: 'products',
      matchRow: 6,
      keyCol: 'A',
      resultCol: 'A',
      caption: '"P05" sits at row 6 on the sheet, which is position 5 inside A2:A9.', },
    alternatives: [
      {
        label: 'MATCH',
        code: '=MATCH("P05",$A$2:$A$9,0)',
        efficiency: 'More efficient',
        explanation: 'Purpose-built exact lookup in every Excel version with minimal memory overhead.',
      },
      {
        label: 'XMATCH (Excel 2021 / Microsoft 365)',
        code: '=XMATCH("P05",$A$2:$A$9,0)',
        efficiency: 'Medium efficient',
        explanation: 'Modern Excel 2021/365 replacement with optional search/match modes; similar speed to MATCH.',
      },
    ],
  },
  'excel-lookup-06': {
    summary: 'Row 3 of $A$2:$E$9 is sheet row 4 (P03). Column 2 is column B (Product) → "Earbuds".',
    highlight: { gridId: 'products',
      matchRow: 4,
      keyCol: 'A',
      resultCol: 'B',
      caption: 'Row 3, column 2 of A2:E9 points directly to cell B4 ("Earbuds").', },
    alternatives: [
      {
        label: 'INDEX',
        code: '=INDEX($A$2:$E$9,3,2)',
        efficiency: 'Medium efficient',
        explanation: 'Direct O(1) cell pick across A2:E9; slightly wider range reference than a single column.',
      },
      {
        label: 'INDEX on single column',
        code: '=INDEX($B$2:$B$9,3)',
        efficiency: 'More efficient',
        explanation: 'References only the single return column B with direct O(1) cell access.',
      },
    ],
  },
  'excel-lookup-07': {
    summary: 'HLOOKUP matches "Mar" across row 24 ($A$24:$E$24) and returns row 2 (Target) → 55000.',
    highlight: { gridId: 'target',
      matchRow: 25,
      keyCol: 'D',
      resultCol: 'D',
      caption: 'Matched "Mar" in D24, returned row 2 of A24:E25 → D25 (55000).', },
    alternatives: [
      {
        label: 'INDEX + MATCH (Horizontal)',
        code: '=INDEX($B$25:$E$25,MATCH("Mar",$B$24:$E$24,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP (Horizontal)',
        code: '=XLOOKUP("Mar",$B$24:$E$24,$B$25:$E$25,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-08': {
    summary: 'XLOOKUP searches CustID ($G$2:$G$7) for "C04" and returns the matching Tier ($J$2:$J$7) → "Bronze".',
    highlight: { gridId: 'customers',
      matchRow: 5,
      keyCol: 'G',
      resultCol: 'J',
      caption: 'Matched row 5 (C04) in column G, returned column J (Tier = Bronze).', },
    alternatives: [
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("C04",$G$2:$G$7,$J$2:$J$7)',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($J$2:$J$7,MATCH("C04",$G$2:$G$7,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
    ],
  },
  'excel-lookup-09': {
    summary: 'VLOOKUP cannot look to the left. MATCH finds "Jeans" in column B (position 5), then INDEX returns position 5 from column A → "P05".',
    highlight: { gridId: 'products',
      matchRow: 6,
      keyCol: 'B',
      resultCol: 'A',
      caption: 'Matched "Jeans" in B6 (position 5), looked LEFT to A6 ("P05").', },
    alternatives: [
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($A$2:$A$9,MATCH("Jeans",$B$2:$B$9,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
      {
        label: 'XLOOKUP (Works left or right)',
        code: '=XLOOKUP("Jeans",$B$2:$B$9,$A$2:$A$9,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-10': {
    summary: 'Inner lookup finds Order 103 → "C03". Outer lookup finds "C03" in Customers → "Neha".',
    highlight: { gridId: 'customers',
      matchRow: 4,
      keyCol: 'G',
      resultCol: 'H',
      caption: 'Order 103 mapped to C03, then matched row 4 in Customers → H4 ("Neha").', },
    alternatives: [
      {
        label: 'Nested XLOOKUP',
        code: '=XLOOKUP(XLOOKUP(103,$A$13:$A$20,$B$13:$B$20),$G$2:$G$7,$H$2:$H$7,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
      {
        label: 'Nested INDEX + MATCH',
        code: '=INDEX($H$2:$H$7,MATCH(INDEX($B$13:$B$20,MATCH(103,$A$13:$A$20,0)),$G$2:$G$7,0))',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
    ],
  },
  'excel-lookup-11': {
    summary: 'Order 105 has ProductID "P09", which does not exist in Products. IFERROR turns the #N/A error into "Not found".',
    highlight: { gridId: 'orders',
      matchRow: 17,
      keyCol: 'A',
      resultCol: 'C',
      caption: 'Order 105 (row 17) has ProductID "P09" — missing in Products → "Not found".', },
    alternatives: [
      {
        label: 'IFNA + Nested VLOOKUP (Safer error catch)',
        code: '=IFNA(VLOOKUP(VLOOKUP(105,$A$13:$E$20,3,FALSE),$A$2:$E$9,2,FALSE),"Not found")',
        efficiency: 'Medium efficient',
        explanation: 'Supported in all Excel versions, but reads the full lookup span and uses a column/row number.',
      },
      {
        label: 'XLOOKUP with if_not_found',
        code: '=XLOOKUP(XLOOKUP(105,$A$13:$A$20,$C$13:$C$20,""),$A$2:$A$9,$B$2:$B$9,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
    ],
  },
  'excel-lookup-12': {
    summary: 'XLOOKUP\'s 4th argument ("Not found") replaces IFERROR cleanly and only triggers when "P09" is missing.',
    highlight: { gridId: 'products',
      matchRow: 1,
      keyCol: 'A',
      resultCol: 'B',
      caption: 'Searched A2:A9 for "P09" — not found on visible table (returns "Watch" on hidden test).', },
    alternatives: [
      {
        label: 'XLOOKUP with built-in if_not_found',
        code: '=XLOOKUP("P09",$A$2:$A$9,$B$2:$B$9,"Not found")',
        efficiency: 'More efficient',
        explanation: 'Scans only the lookup and return columns with built-in exact match and missing-key handling.',
      },
      {
        label: 'IFNA + INDEX/MATCH (Legacy Excel fallback)',
        code: '=IFNA(INDEX($B$2:$B$9,MATCH("P09",$A$2:$A$9,0)),"Not found")',
        efficiency: 'More efficient',
        explanation: 'Reads only the 2 needed columns instead of the full table and survives column inserts.',
      },
    ],
  },
};
