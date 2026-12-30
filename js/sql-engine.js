/**
 * PostgreSQL in the browser using PGlite (WASM).
 * Resets sample tables before EVERY run so previous edits can never corrupt data.
 */

const PGLITE_CDN = 'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js';

let PGliteClass = null;

async function loadPGlite() {
  if (PGliteClass) return PGliteClass;
  const mod = await import(PGLITE_CDN);
  PGliteClass = mod.PGlite;
  return PGliteClass;
}

function normalizeCell(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === 'bigint') return Number(v);
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return Number.isFinite(v) ? v : String(v);
  const s = String(v);
  // Keep numeric strings normalized for fair numeric comparison
  if (/^-?\d+(\.\d+)?$/.test(s.trim())) {
    const n = Number(s.trim());
    if (Number.isFinite(n)) return n;
  }
  return s;
}

function canonicalRow(rowValues) {
  return JSON.stringify(
    rowValues.map((v) => {
      if (v === null) return { t: 'null' };
      if (typeof v === 'number') return { t: 'num', v: Math.round(v * 1e6) / 1e6 };
      if (typeof v === 'boolean') return { t: 'bool', v };
      return { t: 'str', v: String(v) };
    })
  );
}

/**
 * Compare two result tables (columns + rows).
 * Checks row values (not SQL text). Checks row order ONLY when checkOrder is true.
 */
export function compareResultTables(actual, expected, checkOrder = false) {
  if (actual.rows.length !== expected.rows.length) {
    return {
      match: false,
      reason: `Row count mismatch: your query returned ${actual.rows.length} row(s), expected ${expected.rows.length} row(s).`,
    };
  }
  const actualCols = actual.fields.length;
  const expectedCols = expected.fields.length;
  if (actualCols !== expectedCols) {
    return {
      match: false,
      reason: `Column count mismatch: your query returned ${actualCols} column(s), expected ${expectedCols} column(s).`,
    };
  }

  const aRows = actual.rows.map((r) => r.map(normalizeCell));
  const eRows = expected.rows.map((r) => r.map(normalizeCell));

  if (checkOrder) {
    for (let i = 0; i < eRows.length; i++) {
      if (canonicalRow(aRows[i]) !== canonicalRow(eRows[i])) {
        return {
          match: false,
          reason: `Row ${i + 1} does not match expected output (row order is checked for this question).`,
        };
      }
    }
    return { match: true, reason: null };
  }

  // Multiset comparison (duplicate rows MUST have the exact same count!)
  const counts = new Map();
  for (const r of eRows) {
    const key = canonicalRow(r);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  for (const r of aRows) {
    const key = canonicalRow(r);
    const c = counts.get(key) || 0;
    if (c === 0) {
      return {
        match: false,
        reason: 'Your output rows do not match the expected rows (check duplicates, NULLs, and filters).',
      };
    }
    counts.set(key, c - 1);
  }
  return { match: true, reason: null };
}

/**
 * Execute user SQL against a fresh in-memory PGlite instance initialized with setupSql.
 * Compares against precomputed expectedResult so no solution SQL exists in question files.
 */
export async function runAndGradeSql(setupSql, userSql, expectedResult, checkOrder = false) {
  const PGlite = await loadPGlite();

  // Fresh database instance resets ALL sample data before every run
  const userDb = new PGlite();
  try {
    await userDb.exec(setupSql);
    const trimmed = String(userSql || '').trim().replace(/;+\s*$/, '');
    if (!trimmed) {
      return { ok: false, error: 'Please write a SQL query before clicking Run.', actual: null, expected: expectedResult };
    }
    const res = await userDb.query(trimmed, [], { rowMode: 'array' });
    const actual = {
      fields: res.fields.map((f) => f.name),
      rows: res.rows.map((r) => r.map((v) => (typeof v === 'bigint' ? Number(v) : v instanceof Date ? v.toISOString().slice(0, 10) : v))),
    };

    const cmp = compareResultTables(actual, expectedResult, checkOrder);
    return { ok: cmp.match, error: cmp.reason, actual, expected: expectedResult };
  } catch (err) {
    return {
      ok: false,
      error: `PostgreSQL error: ${err.message || String(err)}`,
      actual: null,
      expected: expectedResult,
    };
  } finally {
    await userDb.close();
  }
}

export async function preloadSqlEngine() {
  try {
    await loadPGlite();
    return true;
  } catch {
    return false;
  }
}
