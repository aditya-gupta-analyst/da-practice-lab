/**
 * Semantic Theory Answer Grader (pure JS, zero dependencies).
 *
 * Checks:
 *  1. Rejects empty, too-short, random, and keywords-only answers.
 *  2. Normalizes text + allows simple spelling mistakes via bounded edit distance.
 *  3. Splits answers into clauses so meaning pairs (e.g. WHERE -> rows/before grouping,
 *     HAVING -> groups/after grouping) MUST be linked inside the same clause.
 *  4. Rejects swapped answers (anchor linked to its antiTarget without negation).
 *  5. Supports formula-structure checks for Excel concept questions that ask for a formula.
 *
 * IMPORTANT: Never leaks the model answer on failure.
 */

const NEGATION_WORDS = new Set([
  'not', 'no', 'never', 'cannot', 'cant', 'dont', 'doesnt', 'didnt', 'wont',
  'isnt', 'arent', 'wasnt', 'werent', 'without', 'avoid', 'avoids', 'avoiding',
  'instead', 'rather', 'unlike', 'neither', 'nor', 'shouldnt',
  'mustnt', 'wrong', 'false', 'incorrect', 'bad',
]);

// Technical identifiers that MUST match literally (never fuzzy-match vlookup <-> xlookup, etc.)
const NO_FUZZY_TERMS = new Set([
  'xlookup', 'vlookup', 'hlookup', 'lookup', 'xmatch', 'match', 'index',
  'iferror', 'ifna', 'sumif', 'sumifs', 'countif', 'countifs', 'maxifs', 'minifs',
  'countrows', 'numbervalue', 'isnumber', 'calculate', 'userelationship',
  'where', 'having', 'inner', 'outer', 'left', 'right', 'full', 'cross', 'self',
  'rank', 'dense_rank', 'row_number', 'distinct', 'unique', 'null', 'nulls',
  'blank', 'blanks', 'zero', 'true', 'false', 'north', 'south', 'east', 'west',
  'slicer', 'slicers', 'viewer', 'admin', 'member', 'contributor',
]);

// Words that indicate real sentence/clause structure (not just a bare keyword list)
const LINK_WORDS = new Set([
  'is', 'are', 'was', 'were', 'be', 'being', 'been', 'has', 'have', 'had',
  'do', 'does', 'did', 'can', 'cannot', 'cant', 'should', 'must', 'will', 'would', 'may', 'might',
  'filter', 'filters', 'filtered', 'filtering',
  'keep', 'keeps', 'keeping', 'kept',
  'return', 'returns', 'returned', 'returning',
  'remove', 'removes', 'removed', 'removing',
  'drop', 'drops', 'dropped', 'exclude', 'excludes', 'excluded', 'excluding',
  'include', 'includes', 'included', 'including',
  'count', 'counts', 'counted', 'counting',
  'sum', 'sums', 'summed', 'summing', 'add', 'adds', 'added', 'adding',
  'calculate', 'calculates', 'calculated', 'compute', 'computes', 'divide', 'divides', 'divided', 'multiply', 'multiplies',
  'use', 'uses', 'used', 'using', 'apply', 'applies', 'applied', 'applying',
  'check', 'checks', 'checked', 'checking', 'verify', 'verifies', 'validate', 'validates', 'test', 'tests',
  'match', 'matches', 'matched', 'matching', 'join', 'joins', 'joined', 'joining', 'link', 'links', 'linked', 'linking',
  'connect', 'connects', 'connected', 'map', 'maps', 'relate', 'relates', 'merge', 'merges',
  'group', 'groups', 'grouped', 'grouping', 'aggregate', 'aggregates', 'aggregated',
  'assign', 'assigns', 'assigned', 'give', 'gives', 'given', 'show', 'shows', 'shown',
  'run', 'runs', 'running', 'execute', 'executes', 'happen', 'happens', 'occur', 'occurs', 'work', 'works',
  'before', 'after', 'during', 'until', 'since', 'while', 'when', 'where', 'if', 'unless', 'because', 'so', 'then', 'than',
  'only', 'all', 'every', 'each', 'both', 'from', 'into', 'onto', 'with', 'without', 'by', 'for', 'to', 'in', 'on', 'at', 'of', 'as', 'per', 'over', 'between', 'across', 'against',
  'allow', 'allows', 'prevent', 'prevents', 'stop', 'stops', 'break', 'breaks', 'cause', 'causes', 'create', 'creates',
  'replace', 'replaces', 'convert', 'converts', 'parse', 'parses', 'clean', 'cleans', 'trim', 'trims', 'strip', 'strips',
  'split', 'splits', 'separate', 'separates', 'combine', 'combines', 'compare', 'compares', 'reconcile', 'reconciles',
  'identify', 'identifies', 'find', 'finds', 'lookup', 'looks', 'pick', 'picks', 'select', 'selects', 'choose', 'chooses',
  'flag', 'flags', 'catch', 'catches', 'hide', 'hides', 'miss', 'misses', 'ignore', 'ignores', 'skip', 'skips',
  'preserve', 'preserves', 'protect', 'protects', 'enforce', 'enforces', 'restrict', 'restricts', 'deny', 'denies',
  'mean', 'means', 'represent', 'represents', 'depend', 'depends', 'differ', 'differs', 'stay', 'stays', 'remain', 'remains',
  'need', 'needs', 'require', 'requires', 'want', 'should', 'fix', 'fixes', 'repair', 'repairs', 'refresh', 'refreshes',
  'update', 'updates', 'change', 'changes', 'expand', 'expands', 'adjust', 'adjusts', 'shift', 'shifts', 'move', 'moves',
  'inflate', 'inflates', 'overcount', 'overcounts', 'double', 'doubles', 'duplicate', 'duplicates', 'multiply',
  'read', 'reads', 'measure', 'measures', 'store', 'stores', 'stored', 'evaluate', 'evaluates', 'evaluated',
  'not', 'no', 'never', 'cannot', 'dont', 'doesnt', 'instead', 'rather', 'vs', 'versus', 'than',
  'higher', 'lower', 'greater', 'less', 'more', 'fewer', 'older', 'newer', 'latest', 'first', 'last', 'max', 'min',
  'leave', 'leaves', 'left', 'hold', 'holds', 'contain', 'contains', 'belong', 'belongs', 'refer', 'refers', 'references',
  'handle', 'handles', 'treat', 'treats', 'label', 'labels', 'mark', 'marks', 'format', 'formats', 'display', 'displays',
  'clarify', 'clarifies', 'define', 'defines', 'confirm', 'confirms', 'align', 'aligns', 'isolate', 'isolates', 'investigate', 'inspect', 'inspects', 'audit', 'audits',
  'avoid', 'avoids', 'warn', 'warns', 'risk', 'risks', 'limit', 'limits', 'track', 'tracks', 'monitor', 'monitors',
  'make', 'makes', 'set', 'sets', 'put', 'puts', 'take', 'takes', 'get', 'gets', 'turn', 'turns', 'pass', 'passes', 'fail', 'fails',
  'cannot', 'unable', 'wrong', 'false', 'true', 'same', 'different', 'unique', 'distinct', 'equal', 'equals', 'valid', 'invalid',
]);

// Core subject anchors used for comma-clause splitting
const COMMON_SPLIT_SUBJECTS = new Set([
  'where', 'having', 'inner', 'left', 'right', 'full', 'cross', 'self',
  'primary', 'foreign', 'pk', 'fk', 'rank', 'dense_rank', 'row_number',
  'count', 'iferror', 'ifna', 'vlookup', 'xlookup', 'index', 'sumif', 'sumifs',
  'power', 'tableau', 'dax', 'import', 'directquery', 'extract', 'live',
  'north', 'south', 'global', 'overall', 'total', 'actual', 'target', 'numerator', 'denominator',
  'rls', 'slicer', 'calculated', 'measure', 'a', 'b', 'c', 'o1', 'o2', 'o3', 'o4', 'c01', 'c02', 'c03',
  'a1', '$a$1', '$a1', 'a$1', 'line', 'margin', 'blank', 'blanks', 'null', 'nulls', 'zero', 'invalid',
  'march', 'february', 'feb', 'mar', 'region', 'category', 'sales', 'order', 'delivery', 'it', 'they',
]);

function normalizeRaw(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, ' - ')
    .replace(/→|->|=>/g, ' -> ')
    .replace(/\u00a0/g, ' ')
    .replace(/'s\b/g, '')
    .replace(/n't\b/g, 'nt')
    .replace(/([a-z])-([a-z])/g, '$1 $2')
    .replace(/([a-z]{4,})\/([a-z]{4,})/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function tokenizeClause(str) {
  const raw = str
    .replace(/[^\w\s*$%<>=!+/.-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.]+|[.]+$/g, ''))
    .filter(Boolean);
  return raw;
}

function wordMatches(tok, target) {
  if (tok === target) return true;
  if (NO_FUZZY_TERMS.has(target)) {
    // Allow simple plural 's' only (e.g. null -> nulls, rank -> ranks) except distinct lookup names
    if (target.length >= 4 && !target.includes('lookup') && (tok === target + 's' || tok + 's' === target)) {
      return true;
    }
    return false;
  }
  // Exact match required for short tokens, numbers, or operator/code tokens
  if (/[^a-z]/.test(target) || target.length < 4 || /^\d/.test(target)) {
    // Allow trailing punctuation differences or plural 's' for 4+ alpha
    if (/^[a-z]{4,}$/.test(target) && (tok === target + 's' || tok + 's' === target)) return true;
    return false;
  }
  // Simple plural / verb endings
  if (tok === target + 's' || tok + 's' === target) return true;
  if (tok === target + 'ed' || tok === target + 'ing' || tok === target + 'd') return true;
  if (target.endsWith('e') && (tok === target.slice(0, -1) + 'ing' || tok === target + 'd')) return true;
  if (tok.endsWith('ies') && tok.slice(0, -3) + 'y' === target) return true;
  if (target.endsWith('ies') && target.slice(0, -3) + 'y' === tok) return true;
  // Bounded typo tolerance
  const maxDist = target.length >= 9 ? 2 : target.length >= 5 ? 1 : 0;
  if (maxDist > 0 && /^[a-z]+$/.test(tok)) {
    return levenshtein(tok, target) <= maxDist;
  }
  return false;
}

/**
 * Check whether a pattern (phrase string or regex-like descriptor) appears in clause tokens.
 * Returns index of match start (or -1 if not found).
 */
function findTerm(clauseText, tokens, term) {
  if (term instanceof RegExp) {
    const m = term.exec(clauseText);
    if (!m) return -1;
    // approximate token index
    const prefix = clauseText.slice(0, m.index).trim();
    return prefix ? prefix.split(/\s+/).length : 0;
  }
  const cleanTerm = normalizeRaw(term);
  if (!cleanTerm) return -1;
  // Special SQL/symbol exact substring check (e.g., count(*), $a$1, >=, 14%, 0-to-0)
  if (/[*$%()=<>:]/.test(cleanTerm)) {
    const idx = clauseText.indexOf(cleanTerm);
    if (idx !== -1) {
      const prefix = clauseText.slice(0, idx).trim();
      return prefix ? tokenizeClause(prefix).length : 0;
    }
    // Also check stripped spaces inside parens: count (*) -> count(*)
    const compactText = clauseText.replace(/\s*\(\s*/g, '(').replace(/\s*\)\s*/g, ')').replace(/\s*=\s*/g, '=');
    const compactTerm = cleanTerm.replace(/\s*\(\s*/g, '(').replace(/\s*\)\s*/g, ')').replace(/\s*=\s*/g, '=');
    const cidx = compactText.indexOf(compactTerm);
    if (cidx !== -1) {
      const prefix = compactText.slice(0, cidx).trim();
      return prefix ? tokenizeClause(prefix).length : 0;
    }
    return -1;
  }
  const parts = tokenizeClause(cleanTerm);
  if (!parts.length) return -1;
  if (parts.length === 1) {
    for (let i = 0; i < tokens.length; i++) {
      // Never let standalone 'rank' match inside 'dense rank' or plural noun 'ranks'
      if (parts[0] === 'rank' && (tokens[i] === 'ranks' || (i > 0 && tokens[i - 1] === 'dense'))) continue;
      if (wordMatches(tokens[i], parts[0])) return i;
    }
    return -1;
  }
  // Multi-word phrase: match words consecutively (allowing up to 1 filler word like 'the'/'a'/'of'/'in'/'to'/'on'/'by')
  const FILLER = new Set(['the', 'a', 'an', 'of', 'in', 'on', 'to', 'by', 'for', 'or', 'and', 'with', 'all', 'its']);
  for (let i = 0; i < tokens.length; i++) {
    if (!wordMatches(tokens[i], parts[0])) continue;
    let ti = i + 1;
    let ok = true;
    for (let pi = 1; pi < parts.length; pi++) {
      let matched = false;
      let skipped = 0;
      while (ti < tokens.length && skipped <= 1) {
        if (wordMatches(tokens[ti], parts[pi])) {
          ti++;
          matched = true;
          break;
        }
        if (FILLER.has(tokens[ti])) {
          ti++;
          skipped++;
        } else {
          break;
        }
      }
      if (!matched) { ok = false; break; }
    }
    if (ok) return i;
  }
  return -1;
}

function findAnyTerm(clauseText, tokens, list) {
  for (const term of list) {
    const idx = findTerm(clauseText, tokens, term);
    if (idx !== -1) return { term, idx };
  }
  return null;
}

function isNegatedNear(tokens, termIdx) {
  if (termIdx < 0) return false;
  const start = Math.max(0, termIdx - 5);
  for (let i = start; i < termIdx; i++) {
    if (NEGATION_WORDS.has(tokens[i])) return true;
  }
  // Also catch "is NOT ..." right after short nouns: e.g., "slicer is not security"
  return false;
}

/**
 * Split answer into meaningful clauses so paired terms must belong together
 * and swapped statements are caught cleanly.
 */
function splitClauses(normalizedText) {
  // First split on sentence boundaries & explicit contrast words
  let chunks = normalizedText
    .replace(/\b(instead of|rather than|unlike)\b/g, ' | instead ')
    .replace(/\b(whereas|while|however|although|but|on the other hand|conversely)\b/g, ' | ')
    .replace(/\b(and)\s+(?=(?:where|having|inner|left|right|full|cross|self|primary|foreign|pk|fk|rank|dense_rank|row_number|count|iferror|ifna|vlookup|xlookup|index|sumif|sumifs|power|tableau|dax|import|directquery|extract|live|north|south|global|overall|total|actual|target|numerator|denominator|rls|slicer|calculated|measure|a|b|c|o1|o2|o3|o4|c01|c02|c03|a1|\$a\$1|\$a1|a\$1|it|they|line|margin|blank|null|zero|invalid)\b)/g, ' | ')
    .replace(/[;\n!?]+/g, ' | ')
    .replace(/\.(?!\d)/g, ' | ')
    .replace(/,\s*(?=(?:where|having|inner|left|right|full|cross|self|primary|foreign|pk|fk|rank|dense_rank|row_number|count|iferror|ifna|vlookup|xlookup|index|sumif|sumifs|power|tableau|dax|import|directquery|extract|live|north|south|global|overall|total|actual|target|numerator|denominator|rls|slicer|calculated|measure|a|b|c|o1|o2|o3|o4|c01|c02|c03|a1|\$a\$1|\$a1|a\$1|it|they|line|margin|blank|null|zero|invalid)\b)/g, ' | ')
    .split('|')
    .map((c) => c.trim())
    .filter(Boolean);

  // If no chunks, fallback
  return chunks.map((text) => ({ text, tokens: tokenizeClause(text) }));
}

function countLinkWords(tokens) {
  let c = 0;
  for (const t of tokens) {
    if (LINK_WORDS.has(t)) c++;
  }
  return c;
}

function hasClauseLink(tokens, anchorIdx, targetIdx) {
  // Check there's at least 1 linking verb/preposition between or near anchor and target
  const lo = Math.min(anchorIdx, targetIdx);
  const hi = Math.max(anchorIdx, targetIdx);
  for (let i = Math.max(0, lo - 2); i <= Math.min(tokens.length - 1, hi + 2); i++) {
    if (LINK_WORDS.has(tokens[i])) return true;
  }
  // Also accept explicit key=value or colon/dash syntax inside a real explanation
  return false;
}

function normalizeFormulaStr(s) {
  return String(s || '')
    .toUpperCase()
    .replace(/\s+/g, '')
    .replace(/\$/g, '')
    .replace(/;+/g, ',')
    .replace(/['"]/g, '"');
}

/**
 * Grade a theory answer against a rubric.
 * Returns { ok: boolean }.
 */
export function gradeTheoryAnswer(userText, rubric) {
  if (!rubric) return { ok: false };
  const raw = String(userText || '').trim();
  if (raw.length < (rubric.minChars || 12)) return { ok: false };

  const norm = normalizeRaw(raw);
  const allTokens = tokenizeClause(norm);

  // Formula-shortcut check (ONLY when rubric defines strict formulaRegexes AND no extra requiredExplanationPairs fail)
  const normFormula = normalizeFormulaStr(raw);
  const formulaMatches = (rubric.formulaRegexes || []).some((rx) => {
    const r = rx instanceof RegExp ? rx : new RegExp(rx, 'i');
    return r.test(normFormula);
  });

  // If rubric allows a pure formula answer and formula structure matched cleanly,
  // still ensure no anti-pattern appears in the prose (e.g. "VALUE(" on Q01).
  if (formulaMatches && rubric.formulaPassesAlone) {
    const badFormula = (rubric.formulaForbidden || []).some((rx) => {
      const r = rx instanceof RegExp ? rx : new RegExp(rx, 'i');
      return r.test(normFormula);
    });
    if (!badFormula) return { ok: true };
  }

  // Reject bare short gibberish / keyword dumps unless formula matched
  const minWords = rubric.minWords || 5;
  if (!formulaMatches && allTokens.length < minWords) return { ok: false };

  const minLinks = rubric.minLinks ?? 2;
  const linkCount = countLinkWords(allTokens);
  if (!formulaMatches && linkCount < minLinks) return { ok: false };

  // Global forbidden statements (e.g. claiming correlation proves causation without negation)
  const clauses = splitClauses(norm);
  if (rubric.forbiddenClauses) {
    for (const fc of rubric.forbiddenClauses) {
      for (const cl of clauses) {
        const a = findAnyTerm(cl.text, cl.tokens, fc.anchor);
        const b = findAnyTerm(cl.text, cl.tokens, fc.target);
        if (a && b && !isNegatedNear(cl.tokens, b.idx) && !isNegatedNear(cl.tokens, a.idx)) {
          return { ok: false };
        }
      }
    }
  }

  // Check required MEANING PAIRS (anchor <-> target inside same clause, NOT swapped with antiTarget)
  if (rubric.pairs && rubric.pairs.length) {
    for (const pair of rubric.pairs) {
      // Allow formula match to satisfy a specifically flagged formula-linked pair
      if (pair.satisfiedByFormula && formulaMatches) continue;

      let matchedGood = false;
      let sawSwap = false;

      for (const cl of clauses) {
        const a = findAnyTerm(cl.text, cl.tokens, pair.anchor);
        if (!a) continue;

        // Check swap first: anchor linked directly to antiTarget WITHOUT negation
        if (pair.antiTarget && pair.antiTarget.length) {
          const anti = findAnyTerm(cl.text, cl.tokens, pair.antiTarget);
          if (anti) {
            const negated = isNegatedNear(cl.tokens, anti.idx);
            // If anchor also appears close to an unnegated antiTarget without the right target, flag swap
            if (!negated) {
              // Ensure antiTarget isn't itself anchored to a different subject in the same clause
              sawSwap = true;
            }
          }
        }

        const t = findAnyTerm(cl.text, cl.tokens, pair.target);
        if (t) {
          // Ensure target is NOT accidentally negated ("WHERE does not filter rows") unless pair explicitly allows negation
          if (!pair.allowNegatedTarget && isNegatedNear(cl.tokens, t.idx)) {
            sawSwap = true;
            continue;
          }
          // Ensure actual clause link exists (prevents "WHERE HAVING rows groups")
          if (pair.requireLink !== false && !hasClauseLink(cl.tokens, a.idx, t.idx)) {
            continue;
          }
          matchedGood = true;
        }
      }

      if (sawSwap || !matchedGood) return { ok: false };
    }
  }

  // Check additional required IDEAS (each idea must appear in at least one clause; optional linking)
  if (rubric.ideas && rubric.ideas.length) {
    for (const idea of rubric.ideas) {
      if (idea.satisfiedByFormula && formulaMatches) continue;
      let found = false;
      for (const cl of clauses) {
        const hit = findAnyTerm(cl.text, cl.tokens, idea.anyOf);
        if (!hit) continue;
        if (idea.requireNegation && !isNegatedNear(cl.tokens, hit.idx)) continue;
        if (idea.forbidNegation && isNegatedNear(cl.tokens, hit.idx)) continue;
        if (idea.requireLink && countLinkWords(cl.tokens) < 1) continue;
        found = true;
        break;
      }
      // Fallback: check normalized full text for multi-word ideas spanning comma lists
      if (!found && idea.fullTextOk) {
        const hit = findAnyTerm(norm, allTokens, idea.anyOf);
        if (hit && (!idea.requireNegation || isNegatedNear(allTokens, hit.idx)) && (!idea.forbidNegation || !isNegatedNear(allTokens, hit.idx))) {
          found = true;
        }
      }
      if (!found) return { ok: false };
    }
  }

  // Check minimum distinct matched groups if rubric uses flexible N-of-M ideas (`anyIdeasMin` / `anyIdeas`)
  if (rubric.anyIdeas && rubric.anyIdeas.length) {
    const need = rubric.anyIdeasMin || 2;
    let hits = 0;
    for (const group of rubric.anyIdeas) {
      let matched = false;
      for (const cl of clauses) {
        if (findAnyTerm(cl.text, cl.tokens, group)) {
          if (countLinkWords(cl.tokens) >= 1 || formulaMatches) {
            matched = true;
            break;
          }
        }
      }
      if (!matched && findAnyTerm(norm, allTokens, group) && linkCount >= minLinks) {
        matched = true;
      }
      if (matched) hits++;
    }
    if (hits < need) return { ok: false };
  }

  return { ok: true };
}
