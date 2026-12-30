/**
 * Excel Lookup Solutions — Batch 1 (Q1–Q12).
 * Kept strictly separate from question data.
 * Dynamically imported ONLY after the user passes BOTH visible and hidden datasets.
 */

export const EXCEL_SOLUTIONS = {
  'excel-lookup-01': {
    summary: 'Matches "P02" in column A ($A$2:$A$9) and returns column 4 (Price) → 15000 on visible data (18500 on hidden test data).',
    highlight: {
      gridId: 'products',
      matchRow: 3,
      keyCol: 'A',
      resultCol: 'D',
      caption: 'Matched row 3 (P02) in column A, returned column D (Price = 15000).',
    },
    alternatives: [
      {
        label: 'VLOOKUP (PDF answer)',
        code: '=VLOOKUP("P02",$A$2:$E$9,4,FALSE)',
        score: { total: 88, readability: 26, performance: 34, safety: 28 },
        explanation:
          'Simple and supported in all Excel versions. Breaks silently if a new column is inserted before Price (index 4 is hardcoded).',
      },
      {
        label: 'INDEX + MATCH (Safer when columns move)',
        code: '=INDEX($D$2:$D$9,MATCH("P02",$A$2:$A$9,0))',
        score: { total: 95, readability: 26, performance: 39, safety: 30 },
        explanation:
          'Reads only 2 columns instead of 5 and stays safe if columns are inserted. Slightly longer to read for beginners.',
      },
      {
        label: 'XLOOKUP (Excel 2021 / Microsoft 365)',
        code: '=XLOOKUP("P02",$A$2:$A$9,$D$2:$D$9,"Not found")',
        score: { total: 97, readability: 30, performance: 37, safety: 30 },
        explanation:
          'Cleanest syntax, exact match by default, built-in missing-key handling, and safe when columns move.',
      },
    ],
  },

  'excel-lookup-02': {
    summary: 'Matches "P07" in ProductID ($A$2:$A$9) and returns column 2 (Product) → "Mixer".',
    highlight: {
      gridId: 'products',
      matchRow: 8,
      keyCol: 'A',
      resultCol: 'B',
      caption: 'Matched row 8 (P07) in column A, returned column B (Product = Mixer).',
    },
    alternatives: [
      {
        label: 'VLOOKUP (PDF answer)',
        code: '=VLOOKUP("P07",$A$2:$E$9,2,FALSE)',
        score: { total: 88, readability: 26, performance: 34, safety: 28 },
        explanation:
          'Works everywhere and easy to read. Still relies on column 2 staying the Product name.',
      },
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($B$2:$B$9,MATCH("P07",$A$2:$A$9,0))',
        score: { total: 95, readability: 26, performance: 39, safety: 30 },
        explanation:
          'Uses only the 2 needed columns and survives column inserts safely. Exact match via 0.',
      },
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("P07",$A$2:$A$9,$B$2:$B$9,"Not found")',
        score: { total: 97, readability: 30, performance: 37, safety: 30 },
        explanation:
          'Shortest modern form with exact match default and clean not-found text. Needs Excel 2021/365.',
      },
    ],
  },

  'excel-lookup-03': {
    summary: 'Matches "C03" in Customers CustID ($G$2:$G$7) and returns column 3 (City) → "Pune".',
    highlight: {
      gridId: 'customers',
      matchRow: 4,
      keyCol: 'G',
      resultCol: 'I',
      caption: 'Matched row 4 (C03) in column G, returned column I (City = Pune).',
    },
    alternatives: [
      {
        label: 'VLOOKUP (PDF answer)',
        code: '=VLOOKUP("C03",$G$2:$J$7,3,FALSE)',
        score: { total: 88, readability: 26, performance: 34, safety: 28 },
        explanation:
          'Clear and works in all versions. Column index 3 must be updated if someone inserts a column between G and I.',
      },
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($I$2:$I$7,MATCH("C03",$G$2:$G$7,0))',
        score: { total: 95, readability: 26, performance: 39, safety: 30 },
        explanation:
          'Directly references G and I only, so column changes never break it. Slightly more typing.',
      },
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("C03",$G$2:$G$7,$I$2:$I$7,"Not found")',
        score: { total: 97, readability: 30, performance: 37, safety: 30 },
        explanation:
          'Easiest to read and handles missing customer IDs cleanly. Requires Excel 2021/365.',
      },
    ],
  },

  'excel-lookup-04': {
    summary: 'MATCH finds "P06" at position 6 inside $A$2:$A$9, then INDEX returns position 6 inside $E$2:$E$9 → 18.',
    highlight: {
      gridId: 'products',
      matchRow: 7,
      keyCol: 'A',
      resultCol: 'E',
      caption: 'MATCH found "P06" in row 7 (position 6 in A2:A9), INDEX returned column E (Stock = 18).',
    },
    alternatives: [
      {
        label: 'INDEX + MATCH (PDF answer)',
        code: '=INDEX($E$2:$E$9,MATCH("P06",$A$2:$A$9,0))',
        score: { total: 95, readability: 26, performance: 39, safety: 30 },
        explanation:
          'Best classic Excel choice: works in every version, looks left or right, and survives inserted columns.',
      },
      {
        label: 'XLOOKUP',
        code: '=XLOOKUP("P06",$A$2:$A$9,$E$2:$E$9,"Not found")',
        score: { total: 97, readability: 30, performance: 37, safety: 30 },
        explanation:
          'Modern one-function replacement with exact match by default and clean missing-value handling.',
      },
      {
        label: 'VLOOKUP',
        code: '=VLOOKUP("P06",$A$2:$E$9,5,FALSE)',
        score: { total: 85, readability: 26, performance: 33, safety: 26 },
        explanation:
          'Short and familiar, but depends on Stock staying at column 5 inside A:E.',
      },
    ],
  },

  'excel-lookup-05': {
    summary: 'MATCH scans $A$2:$A$9 for an exact match of "P05" and returns its 1-based position → 5.',
    highlight: {
      gridId: 'products',
      matchRow: 6,
      keyCol: 'A',
      resultCol: 'A',
      caption: '"P05" sits at row 6 on the sheet, which is position 5 inside A2:A9.',
    },
    alternatives: [
      {
        label: 'MATCH (PDF answer)',
        code: '=MATCH("P05",$A$2:$A$9,0)',
        score: { total: 98, readability: 30, performance: 38, safety: 30 },
        explanation:
          'Purpose-built, ultra-fast, works in every Excel version. Always include 0 for exact match.',
      },
    ],
  },

  'excel-lookup-06': {
    summary: 'Row 3 of $A$2:$E$9 is sheet row 4 (P03). Column 2 is column B (Product) → "Earbuds".',
    highlight: {
      gridId: 'products',
      matchRow: 4,
      keyCol: 'A',
      resultCol: 'B',
      caption: 'Row 3, column 2 of A2:E9 points directly to cell B4 ("Earbuds").',
    },
    alternatives: [
      {
        label: 'INDEX (PDF answer)',
        code: '=INDEX($A$2:$E$9,3,2)',
        score: { total: 96, readability: 28, performance: 40, safety: 28 },
        explanation:
          'Direct O(1) cell pick with zero searching. Be careful: returns wrong cell if rows/columns are inserted.',
      },
      {
        label: 'INDEX on single column',
        code: '=INDEX($B$2:$B$9,3)',
        score: { total: 94, readability: 28, performance: 40, safety: 26 },
        explanation:
          'Slightly simpler when you already know the target column is B. Still relies on fixed row position 3.',
      },
    ],
  },

  'excel-lookup-07': {
    summary: 'HLOOKUP matches "Mar" across row 24 ($A$24:$E$24) and returns row 2 (Target) → 55000.',
    highlight: {
      gridId: 'target',
      matchRow: 25,
      keyCol: 'D',
      resultCol: 'D',
      caption: 'Matched "Mar" in D24, returned row 2 of A24:E25 → D25 (55000).',
    },
    alternatives: [
      {
        label: 'HLOOKUP (PDF answer)',
        code: '=HLOOKUP("Mar",$A$24:$E$25,2,FALSE)',
        score: { total: 88, readability: 26, performance: 34, safety: 28 },
        explanation:
          'Classic horizontal lookup supported everywhere. Breaks if an extra row is inserted between Month and Target.',
      },
      {
        label: 'INDEX + MATCH (Horizontal)',
        code: '=INDEX($B$25:$E$25,MATCH("Mar",$B$24:$E$24,0))',
        score: { total: 95, readability: 26, performance: 39, safety: 30 },
        explanation:
          'Safe even if rows move around between Month and Target. Works in all Excel versions.',
      },
      {
        label: 'XLOOKUP (Horizontal)',
        code: '=XLOOKUP("Mar",$B$24:$E$24,$B$25:$E$25,"Not found")',
        score: { total: 97, readability: 30, performance: 37, safety: 30 },
        explanation:
          'Cleanest horizontal lookup syntax with built-in exact match and missing-month handling.',
      },
    ],
  },

  'excel-lookup-08': {
    summary: 'XLOOKUP searches CustID ($G$2:$G$7) for "C04" and returns the matching Tier ($J$2:$J$7) → "Bronze".',
    highlight: {
      gridId: 'customers',
      matchRow: 5,
      keyCol: 'G',
      resultCol: 'J',
      caption: 'Matched row 5 (C04) in column G, returned column J (Tier = Bronze).',
    },
    alternatives: [
      {
        label: 'XLOOKUP (PDF answer)',
        code: '=XLOOKUP("C04",$G$2:$G$7,$J$2:$J$7)',
        score: { total: 96, readability: 30, performance: 37, safety: 29 },
        explanation:
          'Clean, exact match by default, and safe when columns move. Add a 4th argument for missing IDs in production.',
      },
      {
        label: 'INDEX + MATCH',
        code: '=INDEX($J$2:$J$7,MATCH("C04",$G$2:$G$7,0))',
        score: { total: 95, readability: 26, performance: 39, safety: 30 },
        explanation:
          'Best choice if your colleague uses older Excel (pre-2021). Same column-insert safety.',
      },
      {
        label: 'VLOOKUP',
        code: '=VLOOKUP("C04",$G$2:$J$7,4,FALSE)',
        score: { total: 86, readability: 26, performance: 34, safety: 26 },
        explanation:
          'Short and familiar, but hardcoded column 4 breaks silently if a column is inserted in G:J.',
      },
    ],
  },

  'excel-lookup-09': {
    summary: 'VLOOKUP cannot look to the left. MATCH finds "Jeans" in column B (position 5), then INDEX returns position 5 from column A → "P05".',
    highlight: {
      gridId: 'products',
      matchRow: 6,
      keyCol: 'B',
      resultCol: 'A',
      caption: 'Matched "Jeans" in B6 (position 5), looked LEFT to A6 ("P05").',
    },
    alternatives: [
      {
        label: 'INDEX + MATCH (PDF answer)',
        code: '=INDEX($A$2:$A$9,MATCH("Jeans",$B$2:$B$9,0))',
        score: { total: 96, readability: 27, performance: 39, safety: 30 },
        explanation:
          'Standard left-lookup solution across every Excel version. Fast and safe when columns move.',
      },
      {
        label: 'XLOOKUP (Works left or right)',
        code: '=XLOOKUP("Jeans",$B$2:$B$9,$A$2:$A$9,"Not found")',
        score: { total: 98, readability: 30, performance: 38, safety: 30 },
        explanation:
          'No left/right restriction, easiest to read, and handles missing product names directly.',
      },
    ],
  },

  'excel-lookup-10': {
    summary: 'Inner lookup finds Order 103 → "C03". Outer lookup finds "C03" in Customers → "Neha".',
    highlight: {
      gridId: 'customers',
      matchRow: 4,
      keyCol: 'G',
      resultCol: 'H',
      caption: 'Order 103 mapped to C03, then matched row 4 in Customers → H4 ("Neha").',
    },
    alternatives: [
      {
        label: 'Nested VLOOKUP (PDF answer)',
        code: '=VLOOKUP(VLOOKUP(103,$A$13:$E$20,2,FALSE),$G$2:$J$7,2,FALSE)',
        score: { total: 84, readability: 22, performance: 34, safety: 28 },
        explanation:
          'Works in every Excel version. Nested VLOOKUPs get harder to read and rely on two hardcoded column numbers.',
      },
      {
        label: 'Nested XLOOKUP',
        code: '=XLOOKUP(XLOOKUP(103,$A$13:$A$20,$B$13:$B$20),$G$2:$G$7,$H$2:$H$7,"Not found")',
        score: { total: 95, readability: 28, performance: 37, safety: 30 },
        explanation:
          'Much easier to audit because both lookup and return columns are named explicitly, and missing keys are safe.',
      },
      {
        label: 'Nested INDEX + MATCH',
        code: '=INDEX($H$2:$H$7,MATCH(INDEX($B$13:$B$20,MATCH(103,$A$13:$A$20,0)),$G$2:$G$7,0))',
        score: { total: 90, readability: 21, performance: 39, safety: 30 },
        explanation:
          'Classic safe choice across all Excel versions, surviving column inserts in both tables.',
      },
    ],
  },

  'excel-lookup-11': {
    summary: 'Order 105 has ProductID "P09", which does not exist in Products. IFERROR turns the #N/A error into "Not found".',
    highlight: {
      gridId: 'orders',
      matchRow: 17,
      keyCol: 'A',
      resultCol: 'C',
      caption: 'Order 105 (row 17) has ProductID "P09" — missing in Products → "Not found".',
    },
    alternatives: [
      {
        label: 'IFERROR + Nested VLOOKUP (PDF answer)',
        code: '=IFERROR(VLOOKUP(VLOOKUP(105,$A$13:$E$20,3,FALSE),$A$2:$E$9,2,FALSE),"Not found")',
        score: { total: 82, readability: 23, performance: 34, safety: 25 },
        explanation:
          'Works everywhere, but IFERROR hides ALL errors (even #REF! typos), not just missing IDs.',
      },
      {
        label: 'IFNA + Nested VLOOKUP (Safer error catch)',
        code: '=IFNA(VLOOKUP(VLOOKUP(105,$A$13:$E$20,3,FALSE),$A$2:$E$9,2,FALSE),"Not found")',
        score: { total: 90, readability: 25, performance: 35, safety: 30 },
        explanation:
          'Only catches #N/A (missing item), so real formula bugs like #REF! or #VALUE! still alert you.',
      },
      {
        label: 'XLOOKUP with if_not_found',
        code: '=XLOOKUP(XLOOKUP(105,$A$13:$A$20,$C$13:$C$20,""),$A$2:$A$9,$B$2:$B$9,"Not found")',
        score: { total: 96, readability: 29, performance: 37, safety: 30 },
        explanation:
          'No wrapper function needed, safe against column moves, and only substitutes when an ID is truly missing.',
      },
    ],
  },

  'excel-lookup-12': {
    summary: 'XLOOKUP\'s 4th argument ("Not found") replaces IFERROR cleanly and only triggers when "P09" is missing.',
    highlight: {
      gridId: 'products',
      matchRow: 1,
      keyCol: 'A',
      resultCol: 'B',
      caption: 'Searched A2:A9 for "P09" — not found on visible table (returns "Watch" on hidden test).',
    },
    alternatives: [
      {
        label: 'XLOOKUP with built-in if_not_found (PDF answer)',
        code: '=XLOOKUP("P09",$A$2:$A$9,$B$2:$B$9,"Not found")',
        score: { total: 98, readability: 30, performance: 38, safety: 30 },
        explanation:
          'Cleanest modern solution: handles missing keys explicitly without hiding real formula bugs like #REF!.',
      },
      {
        label: 'IFNA + INDEX/MATCH (Legacy Excel fallback)',
        code: '=IFNA(INDEX($B$2:$B$9,MATCH("P09",$A$2:$A$9,0)),"Not found")',
        score: { total: 93, readability: 25, performance: 38, safety: 30 },
        explanation:
          'Best fallback for Excel 2019 and older: catches #N/A only and survives column inserts.',
      },
    ],
  },
};
