/**
 * Pure-JS Excel formula engine for browser practice (zero dependencies).
 * Supports real cell references, ranges, arithmetic, comparisons, wildcards,
 * exact/approximate lookups, XLOOKUP (forward & reverse), INDEX/MATCH,
 * IF/IFERROR/IFNA, aggregations, and element-wise array expressions inside MATCH/LOOKUP.
 *
 * Explicitly reports UNSUPPORTED functions instead of faking them.
 */

export const SUPPORTED_FUNCTIONS = [
  'VLOOKUP', 'HLOOKUP', 'XLOOKUP', 'INDEX', 'MATCH', 'LOOKUP',
  'IF', 'IFERROR', 'IFNA', 'AND', 'OR', 'NOT',
  'SUM', 'SUMIF', 'SUMIFS', 'AVERAGE', 'COUNT', 'COUNTA', 'COUNTIF', 'COUNTIFS',
  'MAX', 'MIN', 'MAXIFS', 'MINIFS', 'ROUND', 'ABS',
  'ISNA', 'ISERROR', 'ISBLANK', 'ISNUMBER',
  'LEFT', 'RIGHT', 'MID', 'LEN', 'TRIM', 'LOWER', 'UPPER', 'CONCAT', 'CONCATENATE',
];

export const UNSUPPORTED_FUNCTIONS = [
  'UNIQUE', 'FILTER', 'SORT', 'SORTBY', 'TEXTSPLIT', 'TEXTJOIN',
  'LET', 'LAMBDA', 'XLOOKUP (binary search modes 2 / -2)',
  'XMATCH', 'OFFSET', 'INDIRECT', 'CHOOSE', 'TRANSPOSE',
  'SUMPRODUCT (use array syntax inside MATCH/LOOKUP instead)',
  'PivotTables', 'Power Query', 'DAX measures', 'Slicers',
];

const ERROR_VALUES = new Set(['#N/A', '#VALUE!', '#REF!', '#DIV/0!', '#NAME?', '#NUM!', '#UNSUPPORTED!']);

export function isExcelError(v) {
  return typeof v === 'string' && ERROR_VALUES.has(v);
}

// Convert column letters (e.g. "A", "AA") to 1-based index
export function colToNum(col) {
  let n = 0;
  const s = col.toUpperCase();
  for (let i = 0; i < s.length; i++) {
    n = n * 26 + (s.charCodeAt(i) - 64);
  }
  return n;
}

export function numToCol(n) {
  let s = '';
  let x = n;
  while (x > 0) {
    const r = (x - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    x = Math.floor((x - 1) / 26);
  }
  return s;
}

function parseCellRef(ref) {
  const m = /^\$?([A-Za-z]+)\$?(\d+)$/.exec(ref.trim());
  if (!m) return null;
  return { col: colToNum(m[1]), row: parseInt(m[2], 10) };
}

function getCellValue(sheet, row, col) {
  const key = `${numToCol(col)}${row}`;
  if (sheet && Object.prototype.hasOwnProperty.call(sheet, key)) {
    const v = sheet[key];
    return v === undefined ? null : v;
  }
  return null;
}

function getRange2D(sheet, startRef, endRef) {
  const a = parseCellRef(startRef);
  const b = parseCellRef(endRef);
  if (!a || !b) return '#REF!';
  const r1 = Math.min(a.row, b.row);
  const r2 = Math.max(a.row, b.row);
  const c1 = Math.min(a.col, b.col);
  const c2 = Math.max(a.col, b.col);
  const rows = [];
  for (let r = r1; r <= r2; r++) {
    const row = [];
    for (let c = c1; c <= c2; c++) {
      row.push(getCellValue(sheet, r, c));
    }
    rows.push(row);
  }
  return rows;
}

function is2D(v) {
  return Array.isArray(v) && v.length > 0 && Array.isArray(v[0]);
}

function toNumber(v) {
  if (isExcelError(v)) return v;
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (v === null || v === '') return 0;
  const s = String(v).trim();
  if (s === '') return 0;
  const n = Number(s);
  if (Number.isNaN(n)) return '#VALUE!';
  return n;
}

function toBool(v) {
  if (isExcelError(v)) return v;
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  if (v === null || v === '') return false;
  const s = String(v).trim().toUpperCase();
  if (s === 'TRUE') return true;
  if (s === 'FALSE') return false;
  return '#VALUE!';
}

function flatten(vals) {
  const out = [];
  for (const v of vals) {
    if (Array.isArray(v)) {
      for (const item of flatten(v)) out.push(item);
    } else {
      out.push(v);
    }
  }
  return out;
}

function wildcardToRegex(pattern) {
  let rx = '^';
  let i = 0;
  while (i < pattern.length) {
    const ch = pattern[i];
    if (ch === '~' && i + 1 < pattern.length) {
      rx += pattern[i + 1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      i += 2;
    } else if (ch === '*') {
      rx += '.*';
      i++;
    } else if (ch === '?') {
      rx += '.';
      i++;
    } else {
      rx += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      i++;
    }
  }
  rx += '$';
  return new RegExp(rx, 'i');
}

function valuesEqual(a, b, allowWildcard = false) {
  if (a === null || a === undefined) a = '';
  if (b === null || b === undefined) b = '';
  if (typeof a === 'number' && typeof b === 'number') return a === b;
  if (typeof a === 'string' && typeof b === 'string') {
    if (allowWildcard && (a.includes('*') || a.includes('?') || a.includes('~'))) {
      return wildcardToRegex(a).test(b);
    }
    return a.toLowerCase() === b.toLowerCase();
  }
  if (typeof a === 'boolean' && typeof b === 'boolean') return a === b;
  // Excel numeric string comparison differs from strict type: exact match keeps numbers & text distinct unless both numeric strings
  return false;
}

function compareValues(a, b) {
  // Returns -1, 0, 1 (case-insensitive for strings, Excel order: numbers < text < booleans)
  if (a === null || a === undefined) a = '';
  if (b === null || b === undefined) b = '';
  const typeRank = (v) => (typeof v === 'number' ? 1 : typeof v === 'string' ? 2 : 3);
  const ra = typeRank(a);
  const rb = typeRank(b);
  if (ra !== rb) return ra - rb;
  if (typeof a === 'number') return a < b ? -1 : a > b ? 1 : 0;
  if (typeof a === 'string') {
    const la = a.toLowerCase();
    const lb = b.toLowerCase();
    return la < lb ? -1 : la > lb ? 1 : 0;
  }
  return (a ? 1 : 0) - (b ? 1 : 0);
}

function parseCriteria(criteria) {
  if (typeof criteria === 'number' || typeof criteria === 'boolean') {
    return { op: '=', value: criteria };
  }
  const s = String(criteria ?? '');
  const ops = ['<=', '>=', '<>', '<', '>', '='];
  for (const op of ops) {
    if (s.startsWith(op)) {
      const rest = s.slice(op.length);
      const num = rest !== '' && !Number.isNaN(Number(rest)) ? Number(rest) : rest;
      return { op, value: num };
    }
  }
  return { op: '=', value: s };
}

function matchesCriteria(cell, criteria) {
  const c = parseCriteria(criteria);
  const v = cell === null || cell === undefined ? '' : cell;
  if (c.op === '=') return valuesEqual(c.value, v, true);
  if (c.op === '<>') return !valuesEqual(c.value, v, true);
  if (typeof v === 'string' && v === '' && typeof c.value === 'number') return false;
  const cmp = compareValues(v, c.value);
  if (c.op === '<') return cmp < 0;
  if (c.op === '<=') return cmp <= 0;
  if (c.op === '>') return cmp > 0;
  if (c.op === '>=') return cmp >= 0;
  return false;
}

// Element-wise binary op supporting scalars and 2D arrays
function binaryOp(left, right, fn) {
  if (isExcelError(left)) return left;
  if (isExcelError(right)) return right;
  const lArr = is2D(left);
  const rArr = is2D(right);
  if (!lArr && !rArr) return fn(left, right);
  const rows = lArr ? left.length : right.length;
  const cols = lArr ? left[0].length : right[0].length;
  if (lArr && rArr && (left.length !== right.length || left[0].length !== right[0].length)) {
    return '#VALUE!';
  }
  const out = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const lv = lArr ? left[r][c] : left;
      const rv = rArr ? right[r][c] : right;
      if (isExcelError(lv)) row.push(lv);
      else if (isExcelError(rv)) row.push(rv);
      else row.push(fn(lv, rv));
    }
    out.push(row);
  }
  return out;
}

// Tokenizer for Excel formulas
function tokenize(input) {
  const tokens = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    // String literal "..." (with "" escape)
    if (ch === '"') {
      let s = '';
      i++;
      while (i < input.length) {
        if (input[i] === '"' && input[i + 1] === '"') {
          s += '"';
          i += 2;
        } else if (input[i] === '"') {
          i++;
          break;
        } else {
          s += input[i++];
        }
      }
      tokens.push({ type: 'STRING', value: s });
      continue;
    }
    // Number
    if (/\d/.test(ch) || (ch === '.' && /\d/.test(input[i + 1] || ''))) {
      let numStr = '';
      while (i < input.length && /[\d.]/.test(input[i])) numStr += input[i++];
      if (i < input.length && (input[i] === 'e' || input[i] === 'E')) {
        numStr += input[i++];
        if (input[i] === '+' || input[i] === '-') numStr += input[i++];
        while (i < input.length && /\d/.test(input[i])) numStr += input[i++];
      }
      tokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
      continue;
    }
    // Two-char comparison operators
    const two = input.slice(i, i + 2);
    if (two === '<=' || two === '>=' || two === '<>') {
      tokens.push({ type: 'OP', value: two });
      i += 2;
      continue;
    }
    // Single-char operators & punctuation
    if ('+-*/^&=<>,():%'.includes(ch)) {
      if (ch === ',') tokens.push({ type: 'COMMA', value: ch });
      else if (ch === '(') tokens.push({ type: 'LPAREN', value: ch });
      else if (ch === ')') tokens.push({ type: 'RPAREN', value: ch });
      else if (ch === ':') tokens.push({ type: 'COLON', value: ch });
      else tokens.push({ type: 'OP', value: ch });
      i++;
      continue;
    }
    // Identifier, function name, boolean, or cell ref (supports $)
    if (/[$A-Za-z_]/.test(ch)) {
      let ident = '';
      while (i < input.length && /[$A-Za-z0-9_.]/.test(input[i])) ident += input[i++];
      const upper = ident.toUpperCase();
      if (upper === 'TRUE') tokens.push({ type: 'BOOL', value: true });
      else if (upper === 'FALSE') tokens.push({ type: 'BOOL', value: false });
      else tokens.push({ type: 'IDENT', value: ident });
      continue;
    }
    throw new Error(`Unexpected character "${ch}" at position ${i + 1}`);
  }
  return tokens;
}

/**
 * Evaluate a formula against a cell map (e.g. { A1: 'ProductID', D3: 15000, ... }).
 * Returns { value, error, unsupportedFn, usedRefs, isFormula, trace }
 */
export function evaluateFormula(rawInput, sheet, options = {}) {
  const input = String(rawInput ?? '').trim();
  const usedRefs = new Set();

  if (!input) {
    return { value: null, error: 'Please type a formula starting with = (for example: =VLOOKUP(...)).', unsupportedFn: null, usedRefs, isFormula: false };
  }

  if (!input.startsWith('=')) {
    const num = !Number.isNaN(Number(input)) && input !== '' ? Number(input) : input;
    return { value: num, error: null, unsupportedFn: null, usedRefs, isFormula: false };
  }

  const expr = input.slice(1).trim();
  if (!expr) {
    return { value: '#VALUE!', error: 'Your formula is empty after "=".', unsupportedFn: null, usedRefs, isFormula: true };
  }

  let tokens;
  try {
    tokens = tokenize(expr);
  } catch (e) {
    return { value: '#VALUE!', error: `Syntax error: ${e.message}`, unsupportedFn: null, usedRefs, isFormula: true };
  }

  let pos = 0;
  let unsupportedFn = null;
  let lastLookupTrace = null;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseExpression() { return parseComparison(); }

  function parseComparison() {
    let left = parseConcat();
    while (peek() && peek().type === 'OP' && ['=', '<>', '<', '<=', '>', '>='].includes(peek().value)) {
      const op = consume().value;
      const right = parseConcat();
      left = binaryOp(left, right, (a, b) => {
        if (op === '=') return valuesEqual(a, b, false);
        if (op === '<>') return !valuesEqual(a, b, false);
        const c = compareValues(a, b);
        if (op === '<') return c < 0;
        if (op === '<=') return c <= 0;
        if (op === '>') return c > 0;
        if (op === '>=') return c >= 0;
        return false;
      });
    }
    return left;
  }

  function parseConcat() {
    let left = parseAddSub();
    while (peek() && peek().type === 'OP' && peek().value === '&') {
      consume();
      const right = parseAddSub();
      left = binaryOp(left, right, (a, b) => `${a ?? ''}${b ?? ''}`);
    }
    return left;
  }

  function parseAddSub() {
    let left = parseMulDiv();
    while (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseMulDiv();
      left = binaryOp(left, right, (a, b) => {
        const na = toNumber(a); const nb = toNumber(b);
        if (isExcelError(na)) return na;
        if (isExcelError(nb)) return nb;
        return op === '+' ? na + nb : na - nb;
      });
    }
    return left;
  }

  function parseMulDiv() {
    let left = parsePower();
    while (peek() && peek().type === 'OP' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parsePower();
      left = binaryOp(left, right, (a, b) => {
        const na = toNumber(a); const nb = toNumber(b);
        if (isExcelError(na)) return na;
        if (isExcelError(nb)) return nb;
        if (op === '/') return nb === 0 ? '#DIV/0!' : na / nb;
        return na * nb;
      });
    }
    return left;
  }

  function parsePower() {
    let left = parseUnary();
    while (peek() && peek().type === 'OP' && peek().value === '^') {
      consume();
      const right = parseUnary();
      left = binaryOp(left, right, (a, b) => {
        const na = toNumber(a); const nb = toNumber(b);
        if (isExcelError(na)) return na;
        if (isExcelError(nb)) return nb;
        return Math.pow(na, nb);
      });
    }
    return left;
  }

  function parseUnary() {
    if (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const val = parseUnary();
      return binaryOp(0, val, (_, v) => {
        const n = toNumber(v);
        if (isExcelError(n)) return n;
        return op === '-' ? -n : n;
      });
    }
    return parsePercent();
  }

  function parsePercent() {
    let val = parsePrimary();
    while (peek() && peek().type === 'OP' && peek().value === '%') {
      consume();
      val = binaryOp(val, 100, (a, b) => {
        const n = toNumber(a);
        return isExcelError(n) ? n : n / b;
      });
    }
    return val;
  }

  function parseRangeMeta(startIdent, endIdent) {
    const a = parseCellRef(startIdent);
    const b = parseCellRef(endIdent);
    if (!a || !b) return null;
    return {
      r1: Math.min(a.row, b.row),
      r2: Math.max(a.row, b.row),
      c1: Math.min(a.col, b.col),
      c2: Math.max(a.col, b.col),
    };
  }

  function parsePrimary() {
    const t = peek();
    if (!t) throw new Error('Unexpected end of formula.');

    if (t.type === 'NUMBER') { consume(); return t.value; }
    if (t.type === 'STRING') { consume(); return t.value; }
    if (t.type === 'BOOL') { consume(); return t.value; }

    if (t.type === 'LPAREN') {
      consume();
      const val = parseExpression();
      if (!peek() || peek().type !== 'RPAREN') throw new Error('Missing closing parenthesis ")".');
      consume();
      return val;
    }

    if (t.type === 'IDENT') {
      const name = consume().value;
      // Function call
      if (peek() && peek().type === 'LPAREN') {
        consume();
        const fnUpper = name.toUpperCase();
        // Lazy args for IF, IFERROR, IFNA so unused branches do not trigger errors
        if (fnUpper === 'IF' || fnUpper === 'IFERROR' || fnUpper === 'IFNA') {
          const argNodes = [];
          if (!(peek() && peek().type === 'RPAREN')) {
            while (true) {
              const start = pos;
              let depth = 0;
              while (pos < tokens.length) {
                const tk = tokens[pos];
                if (tk.type === 'LPAREN') depth++;
                else if (tk.type === 'RPAREN') {
                  if (depth === 0) break;
                  depth--;
                } else if (tk.type === 'COMMA' && depth === 0) {
                  break;
                }
                pos++;
              }
              argNodes.push({ start, end: pos });
              if (peek() && peek().type === 'COMMA') consume();
              else break;
            }
          }
          if (!peek() || peek().type !== 'RPAREN') throw new Error(`Missing ")" in ${fnUpper}(...).`);
          const afterPos = pos + 1;
          const evalSlice = (node) => {
            const savedPos = pos;
            const savedTokens = tokens;
            tokens = savedTokens.slice(node.start, node.end);
            pos = 0;
            const res = tokens.length === 0 ? null : parseExpression();
            tokens = savedTokens;
            pos = savedPos;
            return res;
          };
          if (fnUpper === 'IF') {
            if (argNodes.length < 2) return '#VALUE!';
            const cond = evalSlice(argNodes[0]);
            if (isExcelError(cond)) { pos = afterPos; return cond; }
            const b = toBool(cond);
            if (isExcelError(b)) { pos = afterPos; return b; }
            const out = b ? evalSlice(argNodes[1]) : (argNodes[2] ? evalSlice(argNodes[2]) : false);
            pos = afterPos;
            return out;
          }
          if (fnUpper === 'IFERROR') {
            const first = argNodes[0] ? evalSlice(argNodes[0]) : '#VALUE!';
            const out = isExcelError(first) ? (argNodes[1] ? evalSlice(argNodes[1]) : '') : first;
            pos = afterPos;
            return out;
          }
          if (fnUpper === 'IFNA') {
            const first = argNodes[0] ? evalSlice(argNodes[0]) : '#N/A';
            const out = first === '#N/A' ? (argNodes[1] ? evalSlice(argNodes[1]) : '') : first;
            pos = afterPos;
            return out;
          }
        }

        const args = [];
        const argMetas = [];
        if (!(peek() && peek().type === 'RPAREN')) {
          while (true) {
            if (peek() && peek().type === 'COMMA') {
              args.push(undefined);
              argMetas.push(null);
            } else {
              const sPos = pos;
              const val = parseExpression();
              // Track single-range metadata for visual highlighting
              let meta = null;
              if (pos - sPos === 3 && tokens[sPos].type === 'IDENT' && tokens[sPos + 1].type === 'COLON' && tokens[sPos + 2].type === 'IDENT') {
                meta = parseRangeMeta(tokens[sPos].value, tokens[sPos + 2].value);
              } else if (pos - sPos === 1 && tokens[sPos].type === 'IDENT') {
                const ref = parseCellRef(tokens[sPos].value);
                if (ref) meta = { r1: ref.row, r2: ref.row, c1: ref.col, c2: ref.col };
              }
              args.push(val);
              argMetas.push(meta);
            }
            if (peek() && peek().type === 'COMMA') consume();
            else break;
          }
        }
        if (!peek() || peek().type !== 'RPAREN') throw new Error(`Missing ")" in ${fnUpper}(...).`);
        consume();
        return callFunction(fnUpper, args, argMetas);
      }

      // Range ref A1:B5
      if (peek() && peek().type === 'COLON') {
        consume();
        const endTok = consume();
        if (!endTok || endTok.type !== 'IDENT') throw new Error('Invalid range reference after ":".');
        const meta = parseRangeMeta(name, endTok.value);
        if (!meta) throw new Error(`Invalid range reference ${name}:${endTok.value}`);
        for (let r = meta.r1; r <= meta.r2; r++) {
          for (let c = meta.c1; c <= meta.c2; c++) {
            usedRefs.add(`${numToCol(c)}${r}`);
          }
        }
        return getRange2D(sheet, name, endTok.value);
      }

      // Single cell ref A1
      const ref = parseCellRef(name);
      if (ref) {
        usedRefs.add(`${numToCol(ref.col)}${ref.row}`);
        return getCellValue(sheet, ref.row, ref.col);
      }

      throw new Error(`Unknown name "${name}". Did you forget quotes around text?`);
    }

    throw new Error(`Unexpected token "${t.value}".`);
  }

  function callFunction(fn, args, metas) {
    // Check explicit unsupported list first
    if (!SUPPORTED_FUNCTIONS.includes(fn)) {
      unsupportedFn = fn;
      return '#UNSUPPORTED!';
    }

    switch (fn) {
      case 'VLOOKUP': {
        const [lookupVal, tableArr, colIdxRaw, rangeLookupRaw] = args;
        if (isExcelError(lookupVal)) return lookupVal;
        if (!is2D(tableArr)) return '#VALUE!';
        const colIdx = toNumber(colIdxRaw);
        if (isExcelError(colIdx) || colIdx < 1 || colIdx > tableArr[0].length) return '#REF!';
        const approxBool = rangeLookupRaw === undefined ? true : toBool(rangeLookupRaw);
        if (isExcelError(approxBool)) return approxBool;
        const approx = Boolean(approxBool);
        const tMeta = metas[1];
        if (!approx) {
          for (let r = 0; r < tableArr.length; r++) {
            if (valuesEqual(lookupVal, tableArr[r][0], true)) {
              const val = tableArr[r][Math.floor(colIdx) - 1];
              if (tMeta) {
                lastLookupTrace = {
                  kind: 'vlookup',
                  matchRow: tMeta.r1 + r,
                  keyCol: tMeta.c1,
                  resultCol: tMeta.c1 + Math.floor(colIdx) - 1,
                };
              }
              return val;
            }
          }
          return '#N/A';
        }
        // Approximate match (ascending sorted first column)
        let bestIdx = -1;
        for (let r = 0; r < tableArr.length; r++) {
          if (tableArr[r][0] === null || tableArr[r][0] === '') continue;
          if (compareValues(tableArr[r][0], lookupVal) <= 0) bestIdx = r;
          else break;
        }
        if (bestIdx === -1) return '#N/A';
        if (tMeta) {
          lastLookupTrace = {
            kind: 'vlookup',
            matchRow: tMeta.r1 + bestIdx,
            keyCol: tMeta.c1,
            resultCol: tMeta.c1 + Math.floor(colIdx) - 1,
          };
        }
        return tableArr[bestIdx][Math.floor(colIdx) - 1];
      }

      case 'HLOOKUP': {
        const [lookupVal, tableArr, rowIdxRaw, rangeLookupRaw] = args;
        if (isExcelError(lookupVal)) return lookupVal;
        if (!is2D(tableArr)) return '#VALUE!';
        const rowIdx = toNumber(rowIdxRaw);
        if (isExcelError(rowIdx) || rowIdx < 1 || rowIdx > tableArr.length) return '#REF!';
        const approxBool = rangeLookupRaw === undefined ? true : toBool(rangeLookupRaw);
        if (isExcelError(approxBool)) return approxBool;
        const approx = Boolean(approxBool);
        if (!approx) {
          for (let c = 0; c < tableArr[0].length; c++) {
            if (valuesEqual(lookupVal, tableArr[0][c], true)) {
              return tableArr[Math.floor(rowIdx) - 1][c];
            }
          }
          return '#N/A';
        }
        let bestIdx = -1;
        for (let c = 0; c < tableArr[0].length; c++) {
          if (tableArr[0][c] === null || tableArr[0][c] === '') continue;
          if (compareValues(tableArr[0][c], lookupVal) <= 0) bestIdx = c;
          else break;
        }
        return bestIdx === -1 ? '#N/A' : tableArr[Math.floor(rowIdx) - 1][bestIdx];
      }

      case 'XLOOKUP': {
        const [lookupVal, lookupArr, returnArr, ifNotFound, matchModeRaw, searchModeRaw] = args;
        if (isExcelError(lookupVal)) return lookupVal;
        if (!is2D(lookupArr) || !is2D(returnArr)) return '#VALUE!';
        const matchMode = matchModeRaw === undefined ? 0 : toNumber(matchModeRaw);
        const searchMode = searchModeRaw === undefined ? 1 : toNumber(searchModeRaw);
        if (searchMode === 2 || searchMode === -2) {
          unsupportedFn = 'XLOOKUP binary search mode (2 / -2)';
          return '#UNSUPPORTED!';
        }
        const lFlat = flatten(lookupArr);
        const isRowReturn = returnArr.length === 1 && returnArr[0].length === lFlat.length;
        const isColReturn = returnArr[0].length === 1 && returnArr.length === lFlat.length;
        const rLen = isRowReturn ? returnArr[0].length : returnArr.length;
        if (lFlat.length !== rLen) return '#VALUE!';

        const allowWild = matchMode === 2;
        const indices = searchMode === -1
          ? Array.from({ length: lFlat.length }, (_, k) => lFlat.length - 1 - k)
          : Array.from({ length: lFlat.length }, (_, k) => k);

        let found = -1;
        if (matchMode === 0 || matchMode === 2) {
          for (const idx of indices) {
            if (valuesEqual(lookupVal, lFlat[idx], allowWild)) { found = idx; break; }
          }
        } else if (matchMode === -1) {
          let bestVal = null;
          for (const idx of indices) {
            if (valuesEqual(lookupVal, lFlat[idx], false)) { found = idx; break; }
            if (compareValues(lFlat[idx], lookupVal) < 0 && (found === -1 || compareValues(lFlat[idx], bestVal) > 0)) {
              found = idx; bestVal = lFlat[idx];
            }
          }
        } else if (matchMode === 1) {
          let bestVal = null;
          for (const idx of indices) {
            if (valuesEqual(lookupVal, lFlat[idx], false)) { found = idx; break; }
            if (compareValues(lFlat[idx], lookupVal) > 0 && (found === -1 || compareValues(lFlat[idx], bestVal) < 0)) {
              found = idx; bestVal = lFlat[idx];
            }
          }
        }
        if (found === -1) return ifNotFound !== undefined ? ifNotFound : '#N/A';
        if (metas[1] && metas[2]) {
          lastLookupTrace = {
            kind: 'xlookup',
            matchRow: metas[1].r1 + found,
            keyCol: metas[1].c1,
            resultCol: metas[2].c1,
          };
        }
        return isRowReturn ? returnArr[0][found] : (isColReturn ? returnArr[found][0] : returnArr[found][0]);
      }

      case 'INDEX': {
        const [arr, rowNumRaw, colNumRaw] = args;
        if (isExcelError(arr)) return arr;
        if (!is2D(arr)) return '#VALUE!';
        const rowNum = rowNumRaw === undefined ? 0 : toNumber(rowNumRaw);
        const colNum = colNumRaw === undefined ? (arr.length === 1 ? rowNum : 1) : toNumber(colNumRaw);
        if (isExcelError(rowNum) || isExcelError(colNum)) return '#VALUE!';
        const aMeta = metas[0];
        if (arr.length === 1 && colNumRaw === undefined) {
          const ci = Math.floor(rowNum) - 1;
          if (ci < 0 || ci >= arr[0].length) return '#REF!';
          if (aMeta) lastLookupTrace = { kind: 'index', matchRow: aMeta.r1, resultCol: aMeta.c1 + ci };
          return arr[0][ci];
        }
        const ri = Math.floor(rowNum) - 1;
        const ci = Math.floor(colNum) - 1;
        if (rowNum === 0) return arr.map((r) => [r[ci]]);
        if (colNum === 0) return [arr[ri]];
        if (ri < 0 || ri >= arr.length || ci < 0 || ci >= arr[0].length) return '#REF!';
        if (aMeta) {
          lastLookupTrace = {
            ...(lastLookupTrace || {}),
            kind: 'index_match',
            matchRow: aMeta.r1 + ri,
            resultCol: aMeta.c1 + ci,
          };
        }
        return arr[ri][ci];
      }

      case 'MATCH': {
        const [lookupVal, lookupArr, matchTypeRaw] = args;
        if (isExcelError(lookupVal)) return lookupVal;
        if (!is2D(lookupArr)) return '#VALUE!';
        if (lookupArr.length > 1 && lookupArr[0].length > 1) return '#N/A';
        const flat = flatten(lookupArr);
        const matchType = matchTypeRaw === undefined ? 1 : toNumber(matchTypeRaw);
        const lMeta = metas[1];
        if (matchType === 0) {
          for (let i = 0; i < flat.length; i++) {
            if (valuesEqual(lookupVal, flat[i], true)) {
              if (lMeta && lMeta.c1 === lMeta.c2) {
                lastLookupTrace = { kind: 'match', matchRow: lMeta.r1 + i, keyCol: lMeta.c1 };
              }
              return i + 1;
            }
          }
          return '#N/A';
        }
        if (matchType === 1) {
          let best = -1;
          for (let i = 0; i < flat.length; i++) {
            if (flat[i] === null || flat[i] === '') continue;
            if (compareValues(flat[i], lookupVal) <= 0) best = i;
            else break;
          }
          return best === -1 ? '#N/A' : best + 1;
        }
        if (matchType === -1) {
          let best = -1;
          for (let i = 0; i < flat.length; i++) {
            if (flat[i] === null || flat[i] === '') continue;
            if (compareValues(flat[i], lookupVal) >= 0) best = i;
            else break;
          }
          return best === -1 ? '#N/A' : best + 1;
        }
        return '#N/A';
      }

      case 'LOOKUP': {
        const [lookupVal, lookupVec, resultVec] = args;
        if (!is2D(lookupVec)) return '#VALUE!';
        const lFlat = flatten(lookupVec);
        const rFlat = resultVec && is2D(resultVec) ? flatten(resultVec) : lFlat;
        let best = -1;
        for (let i = 0; i < lFlat.length; i++) {
          const item = lFlat[i];
          if (isExcelError(item) || item === null || item === '') continue;
          if (compareValues(item, lookupVal) <= 0) best = i;
        }
        return best === -1 ? '#N/A' : rFlat[best];
      }

      case 'SUM': {
        let total = 0;
        for (const v of flatten(args)) {
          if (isExcelError(v)) return v;
          if (typeof v === 'number') total += v;
        }
        return total;
      }

      case 'AVERAGE': {
        let total = 0; let count = 0;
        for (const v of flatten(args)) {
          if (isExcelError(v)) return v;
          if (typeof v === 'number') { total += v; count++; }
        }
        return count === 0 ? '#DIV/0!' : total / count;
      }

      case 'COUNT': {
        let count = 0;
        for (const v of flatten(args)) if (typeof v === 'number') count++;
        return count;
      }

      case 'COUNTA': {
        let count = 0;
        for (const v of flatten(args)) if (v !== null && v !== '') count++;
        return count;
      }

      case 'MAX': {
        const nums = flatten(args).filter((v) => typeof v === 'number');
        return nums.length === 0 ? 0 : Math.max(...nums);
      }

      case 'MIN': {
        const nums = flatten(args).filter((v) => typeof v === 'number');
        return nums.length === 0 ? 0 : Math.min(...nums);
      }

      case 'MAXIFS': {
        const [maxRange, ...rest] = args;
        if (!is2D(maxRange)) return '#VALUE!';
        const vals = flatten(maxRange);
        let best = null;
        for (let i = 0; i < vals.length; i++) {
          let ok = true;
          for (let j = 0; j < rest.length; j += 2) {
            const cFlat = flatten(rest[j]);
            if (!matchesCriteria(cFlat[i], rest[j + 1])) { ok = false; break; }
          }
          if (ok && typeof vals[i] === 'number' && (best === null || vals[i] > best)) best = vals[i];
        }
        return best === null ? 0 : best;
      }

      case 'MINIFS': {
        const [minRange, ...rest] = args;
        if (!is2D(minRange)) return '#VALUE!';
        const vals = flatten(minRange);
        let best = null;
        for (let i = 0; i < vals.length; i++) {
          let ok = true;
          for (let j = 0; j < rest.length; j += 2) {
            const cFlat = flatten(rest[j]);
            if (!matchesCriteria(cFlat[i], rest[j + 1])) { ok = false; break; }
          }
          if (ok && typeof vals[i] === 'number' && (best === null || vals[i] < best)) best = vals[i];
        }
        return best === null ? 0 : best;
      }

      case 'SUMIF': {
        const [range, criteria, sumRange] = args;
        const rFlat = flatten(range);
        const sFlat = sumRange ? flatten(sumRange) : rFlat;
        let total = 0;
        for (let i = 0; i < rFlat.length; i++) {
          if (matchesCriteria(rFlat[i], criteria) && typeof sFlat[i] === 'number') total += sFlat[i];
        }
        return total;
      }

      case 'SUMIFS': {
        const [sumRange, ...rest] = args;
        const sFlat = flatten(sumRange);
        let total = 0;
        for (let i = 0; i < sFlat.length; i++) {
          let ok = true;
          for (let j = 0; j < rest.length; j += 2) {
            const cFlat = flatten(rest[j]);
            if (!matchesCriteria(cFlat[i], rest[j + 1])) { ok = false; break; }
          }
          if (ok && typeof sFlat[i] === 'number') total += sFlat[i];
        }
        return total;
      }

      case 'COUNTIF': {
        const [range, criteria] = args;
        let count = 0;
        for (const v of flatten(range)) if (matchesCriteria(v, criteria)) count++;
        return count;
      }

      case 'COUNTIFS': {
        const firstFlat = flatten(args[0]);
        let count = 0;
        for (let i = 0; i < firstFlat.length; i++) {
          let ok = true;
          for (let j = 0; j < args.length; j += 2) {
            const cFlat = flatten(args[j]);
            if (!matchesCriteria(cFlat[i], args[j + 1])) { ok = false; break; }
          }
          if (ok) count++;
        }
        return count;
      }

      case 'ROUND': {
        const n = toNumber(args[0]); const d = toNumber(args[1] ?? 0);
        if (isExcelError(n) || isExcelError(d)) return '#VALUE!';
        const f = Math.pow(10, d);
        return Math.round(n * f) / f;
      }
      case 'ABS': {
        const n = toNumber(args[0]);
        return isExcelError(n) ? n : Math.abs(n);
      }
      case 'AND': return flatten(args).every((v) => toBool(v) === true);
      case 'OR': return flatten(args).some((v) => toBool(v) === true);
      case 'NOT': return !toBool(args[0]);
      case 'ISNA': return args[0] === '#N/A';
      case 'ISERROR': return isExcelError(args[0]);
      case 'ISBLANK': return args[0] === null || args[0] === '';
      case 'ISNUMBER': return typeof args[0] === 'number';
      case 'LEFT': return String(args[0] ?? '').slice(0, toNumber(args[1] ?? 1));
      case 'RIGHT': {
        const s = String(args[0] ?? ''); const k = toNumber(args[1] ?? 1);
        return k <= 0 ? '' : s.slice(-k);
      }
      case 'MID': {
        const s = String(args[0] ?? '');
        const start = toNumber(args[1]) - 1;
        const count = toNumber(args[2]);
        return s.slice(start, start + count);
      }
      case 'LEN': return String(args[0] ?? '').length;
      case 'TRIM': return String(args[0] ?? '').trim().replace(/\s+/g, ' ');
      case 'LOWER': return String(args[0] ?? '').toLowerCase();
      case 'UPPER': return String(args[0] ?? '').toUpperCase();
      case 'CONCAT':
      case 'CONCATENATE':
        return flatten(args).map((v) => (v === null ? '' : String(v))).join('');
      default:
        unsupportedFn = fn;
        return '#UNSUPPORTED!';
    }
  }

  try {
    const val = parseExpression();
    if (pos < tokens.length) {
      return { value: '#VALUE!', error: `Unexpected extra text starting at "${tokens[pos].value}".`, unsupportedFn: null, usedRefs, isFormula: true };
    }
    if (unsupportedFn) {
      return {
        value: '#UNSUPPORTED!',
        error: `This browser formula engine cannot run ${unsupportedFn}(). We do not fake unsupported functions. Check the supported list below the grid.`,
        unsupportedFn,
        usedRefs,
        isFormula: true,
      };
    }
    if (isExcelError(val)) {
      return { value: val, error: `Excel returned error ${val}.`, unsupportedFn: null, usedRefs, isFormula: true, trace: lastLookupTrace };
    }
    return { value: val, error: null, unsupportedFn: null, usedRefs, isFormula: true, trace: lastLookupTrace };
  } catch (e) {
    return { value: '#VALUE!', error: `Formula error: ${e.message}`, unsupportedFn: null, usedRefs, isFormula: true };
  }
}

export function compareExcelValues(actual, expected) {
  if (typeof expected === 'number') {
    if (typeof actual !== 'number') return false;
    return Math.abs(actual - expected) < 1e-6;
  }
  if (typeof expected === 'string') {
    return String(actual ?? '').trim().toLowerCase() === expected.trim().toLowerCase();
  }
  return actual === expected;
}
