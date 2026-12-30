/**
 * Main SPA controller for the Data Analyst Interview Practice Lab.
 * Solutions are kept in separate modules under ../data/solutions/ and dynamically
 * imported ONLY after a correct answer (or after submitting a case study answer).
 */

import {
  loadState,
  saveState,
  recordAttempt,
  saveDraft,
  computeStreak,
  exportProgress,
  importProgress,
  getTopicStatuses,
} from './state.js';
import { runAndGradeSql } from './sql-engine.js';
import {
  evaluateFormula,
  compareExcelValues,
  SUPPORTED_FUNCTIONS,
  UNSUPPORTED_FUNCTIONS,
} from './excel-engine.js';
import {
  escapeHtml,
  renderProgressRing,
  renderDataTable,
  renderExcelGrid,
  renderSqlVisual,
  renderAccuracyChart,
  renderScoreBadge,
} from './visuals.js';

import { SQL_TOPICS, SQL_QUESTIONS } from '../data/questions/sql.js';
import { EXCEL_TOPICS, EXCEL_QUESTIONS as EXCEL_PART1, LOOKUP_SHEET_VISIBLE } from '../data/questions/excel.js';
import { EXCEL_QUESTIONS_PART2 } from '../data/questions/excel-part2.js';
import { EXCEL_EXTRA_QUESTIONS } from '../data/questions/excel-extra.js';
import { EXCEL_BI_TOPICS, EXCEL_BI_QUESTIONS } from '../data/questions/excel-bi.js';
import { CASE_TOPICS as CASE_BASE_TOPICS, CASE_STUDIES as CASE_BASE_STUDIES } from '../data/questions/cases.js';
import { CASE_PDF_TOPICS, CASE_PDF_QUESTIONS } from '../data/questions/cases-pdf.js';

const CASE_TOPICS = [...CASE_BASE_TOPICS, ...CASE_PDF_TOPICS];
const CASE_STUDIES = [...CASE_BASE_STUDIES, ...CASE_PDF_QUESTIONS];

const EXCEL_QUESTIONS = [...EXCEL_PART1, ...EXCEL_QUESTIONS_PART2, ...EXCEL_EXTRA_QUESTIONS, ...EXCEL_BI_QUESTIONS];
const LIVE_EXCEL_TOPICS = [...EXCEL_TOPICS, ...EXCEL_BI_TOPICS];
let retailSetupCache = null;
async function getRetailSetupSql() {
  if (retailSetupCache) return retailSetupCache;
  const resp = await fetch('./data/retail-setup.sql');
  if (!resp.ok) throw new Error('Could not load retail-setup.sql');
  retailSetupCache = await resp.text();
  return retailSetupCache;
}

let state = loadState();
let currentTab = state.lastVisited?.section || 'home';
let currentSqlIdx = 0;
let currentExcelIdx = 0;
let currentCaseIdx = 0;
let difficultyFilter = 'All';
let topicFilter = 'All';
let hintLevels = {};        // { [questionId]: 0 | 1 | 2 }
let lastFeedback = {};      // { [questionId]: feedback object }
let loadedSolutions = {};   // Cached AFTER unlock only!
let isRunningSql = false;

const appEl = document.getElementById('app');
const themeBtn = document.getElementById('theme-toggle');
const importInput = document.getElementById('import-file-input');

// Apply theme
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme || 'light');
  themeBtn.textContent = state.theme === 'dark' ? 'Light mode' : 'Dark mode';
}

themeBtn.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState(state);
  applyTheme();
});

document.getElementById('brand-btn').addEventListener('click', () => goTab('home'));

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => goTab(btn.dataset.tab));
});

importInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    state = await importProgress(file);
    applyTheme();
    showToast('Progress imported successfully.');
    render();
  } catch (err) {
    showToast(`Import failed: ${err.message}`);
  } finally {
    importInput.value = '';
  }
});

function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function goTab(tab, opts = {}) {
  currentTab = tab;
  if (opts.topicFilter) topicFilter = opts.topicFilter;
  else topicFilter = 'All';
  if (opts.difficultyFilter) difficultyFilter = opts.difficultyFilter;
  else difficultyFilter = 'All';
  state.lastVisited = { section: tab, questionId: opts.questionId || null };
  saveState(state);
  render();
}

function updateNavActive() {
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === currentTab);
  });
}

// Lazy-load solutions ONLY when unlocked
async function getSqlSolution(id) {
  if (!loadedSolutions[id]) {
    const mod = await import('../data/solutions/sql-solutions.js');
    loadedSolutions[id] = mod.SQL_SOLUTIONS[id];
  }
  return loadedSolutions[id];
}

async function getExcelSolution(id) {
  if (!loadedSolutions[id]) {
    const [m1, m2, m3, m4] = await Promise.all([
      import('../data/solutions/excel-solutions.js'),
      import('../data/solutions/excel-part2-solutions.js'),
      import('../data/solutions/excel-extra-solutions.js'),
      import('../data/solutions/excel-bi-solutions.js'),
    ]);
    loadedSolutions[id] =
      m1.EXCEL_SOLUTIONS[id] ||
      m2.EXCEL_SOLUTIONS_PART2[id] ||
      m3.EXCEL_EXTRA_SOLUTIONS[id] ||
      m4.EXCEL_BI_SOLUTIONS[id];
  }
  return loadedSolutions[id];
}

async function getCaseSolution(id) {
  if (!loadedSolutions[id]) {
    const [m1, m2] = await Promise.all([
      import('../data/solutions/case-solutions.js'),
      import('../data/solutions/cases-pdf-solutions.js'),
    ]);
    loadedSolutions[id] = m1.CASE_SOLUTIONS[id] || m2.CASE_PDF_SOLUTIONS[id];
  }
  return loadedSolutions[id];
}

function allQuestions() {
  return [
    ...SQL_QUESTIONS.map((q) => ({ ...q, section: 'sql' })),
    ...EXCEL_QUESTIONS.map((q) => ({ ...q, section: 'excel' })),
    ...CASE_STUDIES.map((q) => ({ ...q, section: 'cases' })),
  ];
}

function findNextUnsolved() {
  const all = allQuestions();
  return all.find((q) => !state.solved[q.id]) || all[0];
}

// ---------- RENDERERS ----------

function renderHome() {
  const sqlSolved = SQL_QUESTIONS.filter((q) => state.solved[q.id]).length;
  const exSolved = EXCEL_QUESTIONS.filter((q) => state.solved[q.id]).length;
  const csSolved = CASE_STUDIES.filter((q) => state.solved[q.id]).length;
  const streak = computeStreak(state);
  const nextQ = findNextUnsolved();

  appEl.innerHTML = `
    <section class="card hero-card">
      <div>
        <h1>Data Analyst Practice Lab</h1>
        <p>One topic at a time. Short steps, real queries, real Excel formulas, and no skipping.</p>
        <button class="btn-primary" id="continue-btn" type="button">
          Continue practice →
        </button>
      </div>
      <div class="streak-pill">
        <div class="streak-num">${streak}</div>
        <div class="streak-lbl">${streak === 1 ? 'Day streak' : 'Days streak'}</div>
      </div>
    </section>

    <section class="home-grid">
      <div class="card section-card" data-open="sql" role="button" tabindex="0">
        <div class="section-card-top">
          <div>
            <h2>SQL</h2>
            <p>PostgreSQL in your browser with PGlite. Tables reset before every run.</p>
          </div>
          ${renderProgressRing(sqlSolved, SQL_QUESTIONS.length)}
        </div>
        <span class="tag tag-accent">${SQL_QUESTIONS.length} cards live (70 PDF + 10 Retail + 10 Bonus)</span>
      </div>

      <div class="card section-card" data-open="excel" role="button" tabindex="0">
        <div class="section-card-top">
          <div>
            <h2>Excel &amp; BI</h2>
            <p>Formula grading on visible + hidden sheets, plus 40 Excel &amp; BI interview cards.</p>
          </div>
          ${renderProgressRing(exSolved, EXCEL_QUESTIONS.length)}
        </div>
        <span class="tag tag-accent">${EXCEL_QUESTIONS.length} live (30 Lookups + 40 Excel &amp; BI + 10 Retail/Bonus)</span>
      </div>

      <div class="card section-card" data-open="cases" role="button" tabindex="0">
        <div class="section-card-top">
          <div>
            <h2>Case Studies &amp; Guesstimates</h2>
            <p>BFSI &amp; Retail data cases plus all 36 Case Study &amp; Guesstimate frameworks.</p>
          </div>
          ${renderProgressRing(csSolved, CASE_STUDIES.length)}
        </div>
        <span class="tag tag-accent">${CASE_STUDIES.length} live (36 PDF + 3 BFSI/Retail CSV)</span>
      </div>
    </section>

    <div class="stage-banner">
      <strong>Complete pack loaded (${SQL_QUESTIONS.length + EXCEL_QUESTIONS.length + CASE_STUDIES.length} cards):</strong> ${SQL_QUESTIONS.length} SQL cards, ${EXCEL_QUESTIONS.length} Excel &amp; BI questions, and ${CASE_STUDIES.length} Case Studies &amp; Guesstimates. All uploaded PDFs and datasets are live.
    </div>
  `;

  document.getElementById('continue-btn').addEventListener('click', () => {
    if (nextQ.section === 'sql') currentSqlIdx = SQL_QUESTIONS.findIndex((q) => q.id === nextQ.id);
    if (nextQ.section === 'excel') currentExcelIdx = EXCEL_QUESTIONS.findIndex((q) => q.id === nextQ.id);
    if (nextQ.section === 'cases') currentCaseIdx = CASE_STUDIES.findIndex((q) => q.id === nextQ.id);
    goTab(nextQ.section);
  });

  appEl.querySelectorAll('[data-open]').forEach((card) => {
    card.addEventListener('click', () => goTab(card.dataset.open));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') goTab(card.dataset.open);
    });
  });
}

function renderTopicMap(topics, questions, statuses, activeTopicId, onSelectTopic) {
  return `
    <div class="topic-map">
      ${topics
        .map((t) => {
          const st = statuses[t.id];
          const badge = st.comingSoon ? 'Coming in Stage 4' : st.status === 'completed' ? 'Completed' : st.status === 'current' ? 'Current' : 'Locked';
          const countLabel = st.comingSoon ? 'Locked until batch added' : `${st.solvedCount}/${st.total} solved`;
          return `
            <button type="button"
              class="topic-node ${st.status} ${activeTopicId === t.id ? 'selected' : ''}"
              data-topic-id="${t.id}"
              ${st.status === 'locked' ? 'disabled' : ''}>
              <span class="topic-badge">${escapeHtml(badge)}</span>
              <strong>${escapeHtml(t.title)}</strong>
              <span class="muted" style="font-size:0.84rem">${escapeHtml(countLabel)}</span>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderFilters(difficulties = ['All', 'Easy', 'Medium', 'Hard']) {
  return `
    <div class="filter-bar">
      <span class="muted" style="font-size:0.9rem;font-weight:600">Difficulty:</span>
      ${difficulties
        .map(
          (d) =>
            `<button type="button" class="pill-btn ${difficultyFilter === d ? 'active' : ''}" data-diff="${d}">${d}</button>`
        )
        .join('')}
    </div>
  `;
}

function renderAlternatives(alts) {
  return `
    <div class="solutions-section">
      <h3>Other Ways to Solve This (${alts.length})</h3>
      ${alts
        .map(
          (alt) => `
          <div class="alt-card">
            <div class="alt-head">
              <strong>${escapeHtml(alt.label)}</strong>
              ${renderScoreBadge(alt.score)}
            </div>
            <pre class="alt-code"><code>${escapeHtml(alt.code)}</code></pre>
            <p class="muted" style="margin:0;font-size:0.92rem">${escapeHtml(alt.explanation)}</p>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderHintsHtml(q) {
  const level = hintLevels[q.id] || 0;
  let html = '';
  if (level >= 1 && q.hints[0]) {
    html += `<div class="hint-box"><strong>Hint 1 (Idea):</strong> ${escapeHtml(q.hints[0])}</div>`;
  }
  if (level >= 2 && q.hints[1]) {
    html += `<div class="hint-box"><strong>Hint 2 (Function / Clause):</strong> ${escapeHtml(q.hints[1])}</div>`;
  }
  return html;
}

function renderWorkedExampleIfNeeded(q) {
  const fails = state.failures[q.id] || 0;
  if (fails < 2 || state.solved[q.id] || !q.workedExample) return '';
  return `
    <div class="worked-box">
      <h4>${escapeHtml(q.workedExample.title)} (shown after 2 failed tries)</h4>
      <ol>
        ${q.workedExample.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
      </ol>
    </div>
  `;
}

// ---------- SQL TAB ----------

function renderSql() {
  const statuses = getTopicStatuses(SQL_TOPICS, SQL_QUESTIONS, state.solved);
  const filtered = SQL_QUESTIONS.filter((q) => {
    const okTopic = topicFilter === 'All' || q.topicId === topicFilter;
    const okDiff = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
    return okTopic && okDiff;
  });

  if (currentSqlIdx >= filtered.length) currentSqlIdx = 0;
  const q = filtered[currentSqlIdx];

  const headerHtml = `
    <div class="section-head">
      <div>
        <h1>SQL Practice</h1>
        <p class="muted" style="margin:0">PostgreSQL syntax via PGlite. Next topic unlocks after 4 of 5 solved (Stage 2 has 2 unlocked preview questions).</p>
      </div>
    </div>
    ${renderTopicMap(SQL_TOPICS, SQL_QUESTIONS, statuses, topicFilter)}
    ${renderFilters()}
  `;

  if (!q) {
    appEl.innerHTML = `${headerHtml}<div class="card"><p class="muted">No SQL questions match this filter.</p></div>`;
    bindFilterEvents();
    return;
  }

  const savedCode = state.drafts[q.id] ?? q.starterSql;
  const isSolved = Boolean(state.solved[q.id]);
  const fb = lastFeedback[q.id];
  const sol = isSolved ? loadedSolutions[q.id] : null;
  const hLevel = hintLevels[q.id] || 0;

  if (q.kind === 'concept') {
    const savedAnswer = state.drafts[q.id] ?? '';
    const submitted = Boolean(fb?.submitted || isSolved);
    const cSol = submitted ? loadedSolutions[q.id] : null;
    const checks = state.selfCheck[q.id] || {};
    appEl.innerHTML = `
      ${headerHtml}
      <section class="card">
        <div class="q-meta">
          <span class="tag tag-accent">${escapeHtml(q.sourceLabel)}</span>
          <span class="tag">${escapeHtml(q.difficulty)}</span>
          <span class="tag">Concept</span>
          ${isSolved ? '<span class="tag tag-ok">✓ Completed</span>' : ''}
        </div>
        <h2 class="q-title">${escapeHtml(q.title)}</h2>
        <p style="margin:0 0 10px">${escapeHtml(q.prompt)}</p>
        <ul class="q-notes">${q.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
        <div class="editor-label"><span>Your answer</span><span class="muted" style="font-size:0.82rem;font-weight:500">Auto-saved in browser</span></div>
        <textarea class="case-editor" id="sql-concept-input" placeholder="Write your explanation in simple English...">${escapeHtml(savedAnswer)}</textarea>
        <div class="editor-actions">
          <button class="btn-primary" id="sql-concept-submit" type="button">Submit &amp; View Model Answer</button>
          <button class="btn-secondary" id="hint-btn" type="button" ${hLevel >= 2 ? 'disabled' : ''}>${hLevel === 0 ? 'Show Hint 1' : hLevel === 1 ? 'Show Hint 2' : 'Both hints shown'}</button>
        </div>
        ${renderHintsHtml(q)}
        ${submitted && cSol ? `
          <div class="feedback ok" style="margin-top:18px">
            <div class="feedback-head">✓ Compare with model answer</div>
            <p style="margin:6px 0 12px">${escapeHtml(cSol.modelAnswer)}</p>
            ${(cSol.selfCheck || []).map((item, idx) => `
              <label class="selfcheck-item">
                <input type="checkbox" data-check-idx="${idx}" ${checks[idx] ? 'checked' : ''} />
                <span>${escapeHtml(item)}</span>
              </label>`).join('')}
            <div class="editor-actions">
              <button class="btn-primary" id="sql-concept-done" type="button">${isSolved ? '✓ Completed' : 'Mark Completed'}</button>
            </div>
          </div>` : ''}
      </section>
      <div class="q-nav-footer">
        <button class="btn-secondary" id="prev-q-btn" type="button" ${currentSqlIdx === 0 ? 'disabled' : ''}>← Previous</button>
        <span class="muted">Card ${currentSqlIdx + 1} of ${filtered.length}</span>
        <button class="btn-secondary" id="next-q-btn" type="button" ${currentSqlIdx >= filtered.length - 1 ? 'disabled' : ''}>Next →</button>
      </div>
    `;
    bindFilterEvents();
    appEl.querySelectorAll('.topic-node[data-topic-id]').forEach((btn) => {
      if (!btn.disabled) btn.addEventListener('click', () => { topicFilter = topicFilter === btn.dataset.topicId ? 'All' : btn.dataset.topicId; currentSqlIdx = 0; render(); });
    });
    const ci = document.getElementById('sql-concept-input');
    ci.addEventListener('input', () => saveDraft(state, q.id, ci.value));
    document.getElementById('hint-btn').addEventListener('click', () => { hintLevels[q.id] = Math.min(2, (hintLevels[q.id] || 0) + 1); render(); });
    document.getElementById('sql-concept-submit').addEventListener('click', async () => {
      if (ci.value.trim().length < 5) { showToast('Write a short answer first before unlocking the model answer.'); return; }
      saveDraft(state, q.id, ci.value);
      lastFeedback[q.id] = { submitted: true };
      await getSqlSolution(q.id);
      render();
    });
    appEl.querySelectorAll('[data-check-idx]').forEach((cb) => cb.addEventListener('change', () => {
      if (!state.selfCheck[q.id]) state.selfCheck[q.id] = {};
      state.selfCheck[q.id][cb.dataset.checkIdx] = cb.checked; saveState(state);
    }));
    const dBtn = document.getElementById('sql-concept-done');
    if (dBtn) dBtn.addEventListener('click', () => { recordAttempt(state, q.id, true, ci.value); showToast('Marked completed!'); render(); });
    document.getElementById('prev-q-btn').addEventListener('click', () => { if (currentSqlIdx > 0) { currentSqlIdx--; render(); } });
    document.getElementById('next-q-btn').addEventListener('click', () => { if (currentSqlIdx < filtered.length - 1) { currentSqlIdx++; render(); } });
    if (submitted && !cSol) getSqlSolution(q.id).then(() => render());
    return;
  }

  const hintBtnLabel = hLevel === 0 ? 'Show Hint 1 (Idea)' : hLevel === 1 ? 'Show Hint 2 (Clause)' : 'Both hints shown';

  const tablesHtml = q.tables
    .map((t) => renderDataTable(t.columns, t.rows, `Table: ${t.name}`))
    .join('');

  let feedbackHtml = '';
  if (fb) {
    if (fb.ok) {
      feedbackHtml = `
        <div class="feedback ok">
          <div class="feedback-head">✓ Correct! Your result matches PostgreSQL.</div>
          ${sol ? `<p style="margin:0 0 8px">${escapeHtml(sol.summary)}</p>` : '<p class="muted">Loading explanation…</p>'}
        </div>
        ${sol?.visual ? renderSqlVisual(sol.visual) : ''}
        ${sol?.alternatives ? renderAlternatives(sol.alternatives) : ''}
      `;
    } else {
      feedbackHtml = `
        <div class="feedback bad">
          <div class="feedback-head">✗ Not quite right</div>
          <p style="margin:0 0 8px">${escapeHtml(fb.error || 'Result does not match expected output.')}</p>
          <div class="compare-grid">
            ${
              fb.actual
                ? renderDataTable(fb.actual.fields, fb.actual.rows, 'Your Output')
                : '<div class="table-card"><div class="table-caption">Your Output</div><div style="padding:14px" class="muted">Query failed with an error.</div></div>'
            }
            ${
              fb.expected
                ? renderDataTable(fb.expected.fields, fb.expected.rows, 'Expected Output')
                : ''
            }
          </div>
        </div>
      `;
    }
  } else if (isSolved && sol) {
    feedbackHtml = `
      <div class="feedback ok">
        <div class="feedback-head">✓ Already solved</div>
        <p style="margin:0">${escapeHtml(sol.summary)}</p>
      </div>
      ${sol.visual ? renderSqlVisual(sol.visual) : ''}
      ${renderAlternatives(sol.alternatives)}
    `;
  }

  appEl.innerHTML = `
    ${headerHtml}
    <div class="split-grid">
      <section class="card">
        <div class="q-meta">
          <span class="tag tag-accent">${escapeHtml(q.sourceLabel)}</span>
          <span class="tag">${escapeHtml(q.difficulty)}</span>
          <span class="tag">${q.checkOrder ? 'Order checked' : 'Order ignored'}</span>
          ${isSolved ? '<span class="tag tag-ok">✓ Solved</span>' : ''}
        </div>
        <h2 class="q-title">${escapeHtml(q.title)}</h2>
        <p style="margin:0 0 10px">${escapeHtml(q.prompt)}</p>
        <ul class="q-notes">${q.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
        ${q.reviewSql ? `<div style="margin:12px 0"><div class="table-caption" style="border:1px solid var(--border);border-bottom:none;border-radius:10px 10px 0 0">Buggy Query to Review</div><pre class="alt-code" style="border-radius:0 0 10px 10px;margin:0"><code>${escapeHtml(q.reviewSql)}</code></pre></div>` : ''}
        ${tablesHtml}
      </section>

      <section class="card">
        <div class="editor-label">
          <span>SQL Editor (PostgreSQL)</span>
          <span class="muted" style="font-size:0.82rem;font-weight:500">Data resets on every Run</span>
        </div>
        <textarea class="sql-editor" id="sql-input" spellcheck="false" aria-label="SQL Query Editor">${escapeHtml(savedCode)}</textarea>
        <div class="editor-actions">
          <button class="btn-primary" id="sql-run-btn" type="button" ${isRunningSql ? 'disabled' : ''}>
            ${isRunningSql ? 'Running…' : 'Run Query'}
          </button>
          <button class="btn-secondary" id="hint-btn" type="button" ${hLevel >= 2 ? 'disabled' : ''}>
            ${hintBtnLabel}
          </button>
          <button class="btn-secondary" id="sql-reset-btn" type="button">Reset Code</button>
        </div>
        ${renderHintsHtml(q)}
        ${renderWorkedExampleIfNeeded(q)}
        ${feedbackHtml}
      </section>
    </div>

    <div class="q-nav-footer">
      <button class="btn-secondary" id="prev-q-btn" type="button" ${currentSqlIdx === 0 ? 'disabled' : ''}>← Previous</button>
      <span class="muted">Question ${currentSqlIdx + 1} of ${filtered.length}</span>
      <button class="btn-secondary" id="next-q-btn" type="button" ${currentSqlIdx >= filtered.length - 1 ? 'disabled' : ''}>Next →</button>
    </div>
  `;

  bindFilterEvents();
  appEl.querySelectorAll('.topic-node[data-topic-id]').forEach((btn) => {
    if (!btn.disabled) {
      btn.addEventListener('click', () => {
        topicFilter = topicFilter === btn.dataset.topicId ? 'All' : btn.dataset.topicId;
        currentSqlIdx = 0;
        render();
      });
    }
  });

  const sqlInput = document.getElementById('sql-input');
  sqlInput.addEventListener('input', () => saveDraft(state, q.id, sqlInput.value));
  sqlInput.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      document.getElementById('sql-run-btn').click();
    }
  });

  document.getElementById('sql-reset-btn').addEventListener('click', () => {
    sqlInput.value = q.starterSql;
    saveDraft(state, q.id, q.starterSql);
  });

  document.getElementById('hint-btn').addEventListener('click', () => {
    hintLevels[q.id] = Math.min(2, (hintLevels[q.id] || 0) + 1);
    render();
  });

  document.getElementById('sql-run-btn').addEventListener('click', async () => {
    const code = sqlInput.value;
    isRunningSql = true;
    render();
    try {
      const setup = q.usesRetailDb ? await getRetailSetupSql() : q.setupSql;
      const result = await runAndGradeSql(setup, code, q.expectedResult, q.checkOrder);
      recordAttempt(state, q.id, result.ok, code);
      lastFeedback[q.id] = result;
      if (result.ok) {
        await getSqlSolution(q.id);
      }
    } catch (err) {
      lastFeedback[q.id] = {
        ok: false,
        error: `Could not load PostgreSQL in the browser (needs internet for PGlite CDN). Details: ${err.message}`,
        actual: null,
        expected: q.expectedResult,
      };
    } finally {
      isRunningSql = false;
      render();
    }
  });

  document.getElementById('prev-q-btn').addEventListener('click', () => {
    if (currentSqlIdx > 0) { currentSqlIdx--; render(); }
  });
  document.getElementById('next-q-btn').addEventListener('click', () => {
    if (currentSqlIdx < filtered.length - 1) { currentSqlIdx++; render(); }
  });

  // If already solved before reload, load solution silently now
  if (isSolved && !sol) {
    getSqlSolution(q.id).then(() => render());
  }
}

// ---------- EXCEL TAB ----------

function renderExcel() {
  const statuses = getTopicStatuses(LIVE_EXCEL_TOPICS, EXCEL_QUESTIONS, state.solved);
  const filtered = EXCEL_QUESTIONS.filter((q) => {
    const okTopic = topicFilter === 'All' || q.topicId === topicFilter;
    const okDiff = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
    return okTopic && okDiff;
  });

  if (currentExcelIdx >= filtered.length) currentExcelIdx = 0;
  const q = filtered[currentExcelIdx];

  const headerHtml = `
    <div class="section-head">
      <div>
        <h1>Excel Practice</h1>
        <p class="muted" style="margin:0">Type real formulas. Checked on the visible sheet AND a second hidden dataset.</p>
      </div>
    </div>
    ${renderTopicMap(LIVE_EXCEL_TOPICS, EXCEL_QUESTIONS, statuses, topicFilter)}
    ${renderFilters()}
  `;

  if (!q) {
    appEl.innerHTML = `${headerHtml}<div class="card"><p class="muted">No Excel questions match this filter.</p></div>`;
    bindFilterEvents();
    appEl.querySelectorAll('.topic-node[data-topic-id]').forEach((btn) => {
      if (!btn.disabled) btn.addEventListener('click', () => { topicFilter = topicFilter === btn.dataset.topicId ? 'All' : btn.dataset.topicId; currentExcelIdx = 0; render(); });
    });
    return;
  }

  if (q.kind === 'concept') {
    const isSolved = Boolean(state.solved[q.id]);
    const savedAnswer = state.drafts[q.id] ?? '';
    const submitted = Boolean(lastFeedback[q.id]?.submitted || isSolved);
    const cSol = submitted ? loadedSolutions[q.id] : null;
    const checks = state.selfCheck[q.id] || {};
    const hLevel = hintLevels[q.id] || 0;
    appEl.innerHTML = `
      ${headerHtml}
      <section class="card">
        <div class="q-meta">
          <span class="tag tag-accent">${escapeHtml(q.sourceLabel)}</span>
          <span class="tag">${escapeHtml(q.difficulty)}</span>
          <span class="tag">${q.topicId.startsWith('bi-') ? 'BI Concept' : 'Concept / Desktop Excel'}</span>
          ${isSolved ? '<span class="tag tag-ok">✓ Completed</span>' : ''}
        </div>
        <h2 class="q-title">${escapeHtml(q.title)}</h2>
        <p style="margin:0 0 10px">${escapeHtml(q.prompt)}</p>
        <ul class="q-notes">${q.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
        <div class="editor-label"><span>Your answer</span><span class="muted" style="font-size:0.82rem;font-weight:500">Auto-saved in browser</span></div>
        <textarea class="case-editor" id="ex-concept-input" placeholder="Write your formula / steps in simple English...">${escapeHtml(savedAnswer)}</textarea>
        <div class="editor-actions">
          <button class="btn-primary" id="ex-concept-submit" type="button">Submit &amp; View Model Answer</button>
          <button class="btn-secondary" id="hint-btn" type="button" ${hLevel >= 2 ? 'disabled' : ''}>${hLevel === 0 ? 'Show Hint 1' : hLevel === 1 ? 'Show Hint 2' : 'Both hints shown'}</button>
        </div>
        ${renderHintsHtml(q)}
        ${submitted && cSol ? `
          <div class="feedback ok" style="margin-top:18px">
            <div class="feedback-head">✓ Compare with model answer</div>
            ${cSol.formula ? `<pre class="alt-code" style="margin:8px 0 10px"><code>${escapeHtml(cSol.formula)}</code></pre>` : ''}
            <p style="margin:6px 0 12px">${escapeHtml(cSol.modelAnswer)}</p>
            ${(cSol.selfCheck || []).map((item, idx) => `
              <label class="selfcheck-item">
                <input type="checkbox" data-check-idx="${idx}" ${checks[idx] ? 'checked' : ''} />
                <span>${escapeHtml(item)}</span>
              </label>`).join('')}
            <div class="editor-actions">
              <button class="btn-primary" id="ex-concept-done" type="button">${isSolved ? '✓ Completed' : 'Mark Completed'}</button>
            </div>
          </div>` : ''}
      </section>
      <div class="q-nav-footer">
        <button class="btn-secondary" id="prev-q-btn" type="button" ${currentExcelIdx === 0 ? 'disabled' : ''}>← Previous</button>
        <span class="muted">Question ${currentExcelIdx + 1} of ${filtered.length}</span>
        <button class="btn-secondary" id="next-q-btn" type="button" ${currentExcelIdx >= filtered.length - 1 ? 'disabled' : ''}>Next →</button>
      </div>
    `;
    bindFilterEvents();
    appEl.querySelectorAll('.topic-node[data-topic-id]').forEach((btn) => {
      if (!btn.disabled) btn.addEventListener('click', () => { topicFilter = topicFilter === btn.dataset.topicId ? 'All' : btn.dataset.topicId; currentExcelIdx = 0; render(); });
    });
    const ci = document.getElementById('ex-concept-input');
    ci.addEventListener('input', () => saveDraft(state, q.id, ci.value));
    document.getElementById('hint-btn').addEventListener('click', () => { hintLevels[q.id] = Math.min(2, (hintLevels[q.id] || 0) + 1); render(); });
    document.getElementById('ex-concept-submit').addEventListener('click', async () => {
      if (ci.value.trim().length < 5) { showToast('Write a short answer first before unlocking the model answer.'); return; }
      saveDraft(state, q.id, ci.value);
      lastFeedback[q.id] = { submitted: true };
      await getExcelSolution(q.id);
      render();
    });
    appEl.querySelectorAll('[data-check-idx]').forEach((cb) => cb.addEventListener('change', () => {
      if (!state.selfCheck[q.id]) state.selfCheck[q.id] = {};
      state.selfCheck[q.id][cb.dataset.checkIdx] = cb.checked; saveState(state);
    }));
    const dBtn = document.getElementById('ex-concept-done');
    if (dBtn) dBtn.addEventListener('click', () => { recordAttempt(state, q.id, true, ci.value); showToast('Marked completed!'); render(); });
    document.getElementById('prev-q-btn').addEventListener('click', () => { if (currentExcelIdx > 0) { currentExcelIdx--; render(); } });
    document.getElementById('next-q-btn').addEventListener('click', () => { if (currentExcelIdx < filtered.length - 1) { currentExcelIdx++; render(); } });
    if (submitted && !cSol) getExcelSolution(q.id).then(() => render());
    return;
  }

  const savedFormula = state.drafts[q.id] ?? '';
  const isSolved = Boolean(state.solved[q.id]);
  const fb = lastFeedback[q.id];
  const sol = isSolved ? loadedSolutions[q.id] : null;
  const hLevel = hintLevels[q.id] || 0;
  const hintBtnLabel = hLevel === 0 ? 'Show Hint 1 (Idea)' : hLevel === 1 ? 'Show Hint 2 (Function)' : 'Both hints shown';

  const activeHighlight = isSolved && sol?.highlight ? sol.highlight : null;
  const primaryHl = activeHighlight && (!activeHighlight.gridId || activeHighlight.gridId === q.primaryGrid.id) ? activeHighlight : null;
  const extraGridsHtml = (q.extraGrids || [])
    .map((g) => {
      const hl = activeHighlight && activeHighlight.gridId === g.id ? activeHighlight : null;
      return renderExcelGrid(q.sheet, g, hl);
    })
    .join('');

  let feedbackHtml = '';
  if (fb) {
    if (fb.ok) {
      feedbackHtml = `
        <div class="feedback ok">
          <div class="feedback-head">✓ Correct on BOTH visible and hidden datasets!</div>
          <p style="margin:0 0 6px">Visible result: <strong>${escapeHtml(fb.visibleVal)}</strong></p>
          ${fb.note ? `<p class="muted" style="margin:0;font-size:0.9rem">${escapeHtml(fb.note)}</p>` : ''}
        </div>
        ${sol?.alternatives ? renderAlternatives(sol.alternatives) : ''}
      `;
    } else {
      feedbackHtml = `
        <div class="feedback bad">
          <div class="feedback-head">✗ Not quite right</div>
          <p style="margin:0 0 10px">${escapeHtml(fb.error)}</p>
          <div class="compare-grid">
            ${renderDataTable(['Cell', 'Your Result'], [[q.targetCell, fb.visibleVal ?? '(empty)']], 'Your Output (Visible Data)')}
            ${renderDataTable(['Cell', 'Expected'], [[q.targetCell, q.expectedVisible]], 'Expected Output (Visible Data)')}
          </div>
        </div>
      `;
    }
  } else if (isSolved && sol) {
    feedbackHtml = `
      <div class="feedback ok">
        <div class="feedback-head">✓ Already solved</div>
        <p style="margin:0">${escapeHtml(sol.summary)}</p>
      </div>
      ${renderAlternatives(sol.alternatives)}
    `;
  }

  appEl.innerHTML = `
    ${headerHtml}
    <div class="split-grid">
      <section class="card">
        <div class="q-meta">
          <span class="tag tag-accent">${escapeHtml(q.sourceLabel)}</span>
          <span class="tag">${escapeHtml(q.difficulty)}</span>
          ${isSolved ? '<span class="tag tag-ok">✓ Solved</span>' : ''}
        </div>
        <h2 class="q-title">${escapeHtml(q.title)}</h2>
        <p style="margin:0 0 10px">${escapeHtml(q.prompt)}</p>
        <ul class="q-notes">${q.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>

        ${renderExcelGrid(q.sheet, q.primaryGrid, primaryHl)}
        ${extraGridsHtml}

        <details class="disclosure">
          <summary>View full lookup_practice_data.xlsx sheet (A1:J31)</summary>
          ${renderExcelGrid(LOOKUP_SHEET_VISIBLE, { title: 'Customers (G1:J7)', rows: [1, 7], cols: ['G', 'H', 'I', 'J'] })}
          ${renderExcelGrid(LOOKUP_SHEET_VISIBLE, { title: 'Orders (A12:E20)', rows: [12, 20], cols: ['A', 'B', 'C', 'D', 'E'] })}
          ${renderExcelGrid(LOOKUP_SHEET_VISIBLE, { title: 'Discount Slab (G12:H16)', rows: [12, 16], cols: ['G', 'H'] })}
          ${renderExcelGrid(LOOKUP_SHEET_VISIBLE, { title: 'Monthly Target (A24:E25)', rows: [24, 25], cols: ['A', 'B', 'C', 'D', 'E'] })}
          ${renderExcelGrid(LOOKUP_SHEET_VISIBLE, { title: 'City Sales (A28:E31)', rows: [28, 31], cols: ['A', 'B', 'C', 'D', 'E'] })}
        </details>
      </section>

      <section class="card">
        <div class="editor-label">
          <span>Formula Bar</span>
          <span class="muted" style="font-size:0.82rem;font-weight:500">Type real formula starting with =</span>
        </div>
        <div class="formula-bar">
          <span class="formula-cell-tag">${escapeHtml(q.targetCell)}</span>
          <input class="formula-input" id="excel-input" type="text" placeholder="=VLOOKUP(...)" value="${escapeHtml(savedFormula)}" aria-label="Excel Formula Input" />
        </div>
        <div class="editor-actions">
          <button class="btn-primary" id="excel-run-btn" type="button">Check Formula</button>
          <button class="btn-secondary" id="hint-btn" type="button" ${hLevel >= 2 ? 'disabled' : ''}>
            ${hintBtnLabel}
          </button>
        </div>
        ${renderHintsHtml(q)}
        ${renderWorkedExampleIfNeeded(q)}
        ${feedbackHtml}

        <details class="disclosure">
          <summary>Functions this browser engine CAN and CANNOT run</summary>
          <p class="muted" style="margin:10px 0 4px;font-size:0.85rem"><strong>Supported (${SUPPORTED_FUNCTIONS.length}):</strong></p>
          <div class="fn-list">
            ${SUPPORTED_FUNCTIONS.map((f) => `<span class="fn-chip">${escapeHtml(f)}</span>`).join('')}
          </div>
          <p class="muted" style="margin:12px 0 4px;font-size:0.85rem"><strong>Cannot run (we do NOT fake these):</strong></p>
          <div class="fn-list">
            ${UNSUPPORTED_FUNCTIONS.map((f) => `<span class="fn-chip unsupported">${escapeHtml(f)}</span>`).join('')}
          </div>
        </details>
      </section>
    </div>

    <div class="q-nav-footer">
      <button class="btn-secondary" id="prev-q-btn" type="button" ${currentExcelIdx === 0 ? 'disabled' : ''}>← Previous</button>
      <span class="muted">Question ${currentExcelIdx + 1} of ${filtered.length}</span>
      <button class="btn-secondary" id="next-q-btn" type="button" ${currentExcelIdx >= filtered.length - 1 ? 'disabled' : ''}>Next →</button>
    </div>
  `;

  bindFilterEvents();
  appEl.querySelectorAll('.topic-node[data-topic-id]').forEach((btn) => {
    if (!btn.disabled) btn.addEventListener('click', () => { topicFilter = topicFilter === btn.dataset.topicId ? 'All' : btn.dataset.topicId; currentExcelIdx = 0; render(); });
  });
  const exInput = document.getElementById('excel-input');
  exInput.addEventListener('input', () => saveDraft(state, q.id, exInput.value));
  exInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('excel-run-btn').click();
  });

  document.getElementById('hint-btn').addEventListener('click', () => {
    hintLevels[q.id] = Math.min(2, (hintLevels[q.id] || 0) + 1);
    render();
  });

  document.getElementById('excel-run-btn').addEventListener('click', async () => {
    const raw = exInput.value;
    const vis = evaluateFormula(raw, q.sheet);

    if (vis.unsupportedFn) {
      recordAttempt(state, q.id, false, raw);
      lastFeedback[q.id] = { ok: false, error: vis.error, visibleVal: vis.value };
      render();
      return;
    }
    if (vis.error) {
      recordAttempt(state, q.id, false, raw);
      lastFeedback[q.id] = { ok: false, error: vis.error, visibleVal: vis.value };
      render();
      return;
    }
    if (!vis.isFormula || vis.usedRefs.size === 0) {
      recordAttempt(state, q.id, false, raw);
      lastFeedback[q.id] = {
        ok: false,
        error: 'Hardcoded answer rejected. Start with = and reference the table cells (for example, $A$2:$E$9) so your formula works when the data changes.',
        visibleVal: vis.value,
      };
      render();
      return;
    }

    const visOk = compareExcelValues(vis.value, q.expectedVisible);
    const hid = evaluateFormula(raw, q.hiddenSheet);
    const hidOk = !hid.error && compareExcelValues(hid.value, q.expectedHidden);

    if (visOk && hidOk) {
      const upper = raw.toUpperCase();
      const missedPreferred = (q.preferredFunctions || []).filter((fn) => !upper.includes(fn));
      recordAttempt(state, q.id, true, raw);
      lastFeedback[q.id] = {
        ok: true,
        visibleVal: vis.value,
        note: missedPreferred.length
          ? `Your formula passed both datasets! For interview practice, also check the ${missedPreferred.join(' + ')} version below.`
          : '',
      };
      await getExcelSolution(q.id);
    } else if (visOk && !hidOk) {
      recordAttempt(state, q.id, false, raw);
      lastFeedback[q.id] = {
        ok: false,
        error: 'Your answer matched the visible table, but FAILED on the second hidden test dataset. Do not hardcode values — make sure your formula looks up from the table.',
        visibleVal: vis.value,
      };
    } else {
      recordAttempt(state, q.id, false, raw);
      lastFeedback[q.id] = {
        ok: false,
        error: `Expected ${q.expectedVisible} on the visible table, but your formula returned ${vis.value}.`,
        visibleVal: vis.value,
      };
    }
    render();
  });

  document.getElementById('prev-q-btn').addEventListener('click', () => {
    if (currentExcelIdx > 0) { currentExcelIdx--; render(); }
  });
  document.getElementById('next-q-btn').addEventListener('click', () => {
    if (currentExcelIdx < filtered.length - 1) { currentExcelIdx++; render(); }
  });

  if (isSolved && !sol) {
    getExcelSolution(q.id).then(() => render());
  }
}

// ---------- CASE STUDIES TAB ----------

function renderCases() {
  const statuses = getTopicStatuses(CASE_TOPICS, CASE_STUDIES, state.solved);
  const q = CASE_STUDIES[currentCaseIdx];
  const savedAnswer = state.drafts[q.id] ?? '';
  const submitted = Boolean(lastFeedback[q.id]?.submitted || state.solved[q.id]);
  const sol = submitted ? loadedSolutions[q.id] : null;
  const checks = state.selfCheck[q.id] || {};
  const hLevel = hintLevels[q.id] || 0;

  appEl.innerHTML = `
    <div class="section-head">
      <div>
        <h1>Case Studies</h1>
        <p class="muted" style="margin:0">Write your structured analysis first, then compare with the model approach and tick the self-check list.</p>
      </div>
    </div>
    ${renderTopicMap(CASE_TOPICS, CASE_STUDIES, statuses, topicFilter)}

    <section class="card">
      <div class="q-meta">
        <span class="tag tag-accent">${escapeHtml(q.sourceLabel)}</span>
        <span class="tag">${escapeHtml(q.difficulty)}</span>
        ${state.solved[q.id] ? '<span class="tag tag-ok">✓ Completed</span>' : ''}
      </div>
      <h2 class="q-title">${escapeHtml(q.title)}</h2>
      <p style="margin:0 0 12px">${escapeHtml(q.context)}</p>

      ${q.columns && q.rows ? renderDataTable(q.columns, q.rows, q.datasetTitle) : ''}

      <div class="worked-box" style="margin-top:18px">
        <h4>Step-by-step questions</h4>
        <ol>
          ${q.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ol>
      </div>

      <div style="margin-top:18px">
        <div class="editor-label">
          <span>Your answer &amp; recommendation</span>
          <span class="muted" style="font-size:0.82rem;font-weight:500">Auto-saved in browser</span>
        </div>
        <textarea class="case-editor" id="case-input" placeholder="1. Clarify metric / scope...&#10;2. Break down formula / drivers...&#10;3. Segment or cross-check...&#10;4. Recommendation / range...">${escapeHtml(savedAnswer)}</textarea>
        <div class="editor-actions">
          <button class="btn-primary" id="case-submit-btn" type="button">Submit Answer & Unlock Model Approach</button>
          <button class="btn-secondary" id="hint-btn" type="button" ${hLevel >= 2 ? 'disabled' : ''}>
            ${hLevel === 0 ? 'Show Hint 1 (Idea)' : hLevel === 1 ? 'Show Hint 2 (Check)' : 'Both hints shown'}
          </button>
        </div>
        ${renderHintsHtml(q)}
      </div>

      ${
        submitted && sol
          ? `
          <div class="feedback ok" style="margin-top:20px">
            <div class="feedback-head">✓ Answer saved — compare with the model approach</div>
            <h3 style="margin:12px 0 8px">${escapeHtml(sol.title)}</h3>
            ${sol.steps
              .map(
                (st) => `
                <div style="margin-bottom:10px">
                  <strong>${escapeHtml(st.heading)}</strong>
                  <p style="margin:4px 0 0;font-size:0.95rem">${escapeHtml(st.body)}</p>
                </div>`
              )
              .join('')}
            <h4 style="margin:16px 0 8px">Self-check list (tick what you covered)</h4>
            ${sol.selfCheck
              .map(
                (item, idx) => `
                <label class="selfcheck-item">
                  <input type="checkbox" data-check-idx="${idx}" ${checks[idx] ? 'checked' : ''} />
                  <span>${escapeHtml(item)}</span>
                </label>`
              )
              .join('')}
            <div class="editor-actions">
              <button class="btn-primary" id="case-mark-done-btn" type="button">
                ${state.solved[q.id] ? '✓ Marked Completed' : 'Mark Case Study Completed'}
              </button>
            </div>
          </div>
        `
          : ''
      }
    </section>

    <div class="q-nav-footer">
      <button class="btn-secondary" id="prev-c-btn" type="button" ${currentCaseIdx === 0 ? 'disabled' : ''}>← Previous</button>
      <span class="muted">Case Study ${currentCaseIdx + 1} of ${CASE_STUDIES.length}</span>
      <button class="btn-secondary" id="next-c-btn" type="button" ${currentCaseIdx >= CASE_STUDIES.length - 1 ? 'disabled' : ''}>Next →</button>
    </div>
  `;

  document.getElementById('prev-c-btn').addEventListener('click', () => { if (currentCaseIdx > 0) { currentCaseIdx--; render(); } });
  document.getElementById('next-c-btn').addEventListener('click', () => { if (currentCaseIdx < CASE_STUDIES.length - 1) { currentCaseIdx++; render(); } });
  appEl.querySelectorAll('.topic-node[data-topic-id]').forEach((btn) => {
    if (!btn.disabled) btn.addEventListener('click', () => {
      const idx = CASE_STUDIES.findIndex((c) => c.topicId === btn.dataset.topicId);
      if (idx >= 0) { currentCaseIdx = idx; render(); }
    });
  });

  const caseInput = document.getElementById('case-input');
  caseInput.addEventListener('input', () => saveDraft(state, q.id, caseInput.value));

  document.getElementById('hint-btn').addEventListener('click', () => {
    hintLevels[q.id] = Math.min(2, (hintLevels[q.id] || 0) + 1);
    render();
  });

  document.getElementById('case-submit-btn').addEventListener('click', async () => {
    const val = caseInput.value.trim();
    if (val.length < 15) {
      showToast('Write a short answer first (at least a sentence) before viewing the model approach.');
      return;
    }
    saveDraft(state, q.id, caseInput.value);
    lastFeedback[q.id] = { submitted: true };
    await getCaseSolution(q.id);
    render();
  });

  if (submitted && !sol) {
    getCaseSolution(q.id).then(() => render());
  }

  appEl.querySelectorAll('[data-check-idx]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (!state.selfCheck[q.id]) state.selfCheck[q.id] = {};
      state.selfCheck[q.id][cb.dataset.checkIdx] = cb.checked;
      saveState(state);
    });
  });

  const markBtn = document.getElementById('case-mark-done-btn');
  if (markBtn) {
    markBtn.addEventListener('click', () => {
      recordAttempt(state, q.id, true, caseInput.value);
      showToast('Case study marked completed!');
      render();
    });
  }
}

// ---------- PROGRESS TAB ----------

function renderProgress() {
  const all = allQuestions();
  const totalSolved = all.filter((q) => state.solved[q.id]).length;
  const totalAttempts = Object.values(state.attempts).reduce((a, b) => a + b, 0);
  const totalFailures = Object.values(state.failures).reduce((a, b) => a + b, 0);
  const overallAcc = totalAttempts > 0 ? Math.round(((totalAttempts - totalFailures) / totalAttempts) * 100) : 0;
  const streak = computeStreak(state);

  const allTopics = [
    ...SQL_TOPICS.filter((t) => !t.comingSoon).map((t) => ({ ...t, section: 'sql' })),
    ...LIVE_EXCEL_TOPICS.filter((t) => !t.comingSoon).map((t) => ({ ...t, section: 'excel' })),
    ...CASE_TOPICS.filter((t) => !t.comingSoon).map((t) => ({ ...t, section: 'cases' })),
  ];

  const chartItems = allTopics
    .map((t) => {
      const tQs = all.filter((q) => q.topicId === t.id);
      const att = tQs.reduce((s, q) => s + (state.attempts[q.id] || 0), 0);
      const fail = tQs.reduce((s, q) => s + (state.failures[q.id] || 0), 0);
      const solved = tQs.filter((q) => state.solved[q.id]).length;
      if (att === 0) return null;
      const accuracy = ((att - fail) / att) * 100;
      return { label: t.title, section: t.section, topicId: t.id, attempts: att, solved, accuracy };
    })
    .filter(Boolean);

  const weakTopics = chartItems.filter((i) => i.accuracy < 75);
  const mistakeQ = all.find((q) => (state.failures[q.id] || 0) > 0 && !state.solved[q.id]);

  appEl.innerHTML = `
    <div class="section-head">
      <div>
        <h1>Progress</h1>
        <p class="muted" style="margin:0">Track accuracy by topic, retry mistakes, and back up your progress.</p>
      </div>
      <div class="editor-actions" style="margin-top:0">
        <button class="btn-secondary" id="export-btn" type="button">Export Progress</button>
        <button class="btn-secondary" id="import-btn" type="button">Import Progress</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="card stat-card"><div class="stat-val">${totalSolved}/${all.length}</div><div class="stat-lbl">Questions Solved</div></div>
      <div class="card stat-card"><div class="stat-val">${overallAcc}%</div><div class="stat-lbl">Overall Accuracy</div></div>
      <div class="card stat-card"><div class="stat-val">${totalAttempts}</div><div class="stat-lbl">Total Attempts</div></div>
      <div class="card stat-card"><div class="stat-val">${streak}</div><div class="stat-lbl">Day Streak</div></div>
    </div>

    <div class="split-grid">
      <section class="card">
        <h2 style="margin:0 0 14px">Accuracy by Topic</h2>
        ${renderAccuracyChart(chartItems)}
      </section>

      <section class="card">
        <h2 style="margin:0 0 12px">Weak Topics</h2>
        ${
          weakTopics.length
            ? `<ul class="q-notes" style="margin-top:0">${weakTopics
                .map((w) => `<li><strong>${escapeHtml(w.label)}</strong> — ${Math.round(w.accuracy)}% accuracy</li>`)
                .join('')}</ul>`
            : '<p class="muted" style="margin-top:0">No weak topics yet. Keep practising!</p>'
        }
        <button class="btn-primary" id="retry-btn" type="button" ${mistakeQ ? '' : 'disabled'}>
          ${mistakeQ ? `Retry mistake: ${escapeHtml(mistakeQ.title)}` : 'No unsolved mistakes right now'}
        </button>
      </section>
    </div>
  `;

  document.getElementById('export-btn').addEventListener('click', () => {
    exportProgress(state);
    showToast('Progress downloaded as JSON.');
  });
  document.getElementById('import-btn').addEventListener('click', () => importInput.click());
  if (mistakeQ) {
    document.getElementById('retry-btn').addEventListener('click', () => {
      if (mistakeQ.section === 'sql') currentSqlIdx = SQL_QUESTIONS.findIndex((q) => q.id === mistakeQ.id);
      if (mistakeQ.section === 'excel') currentExcelIdx = EXCEL_QUESTIONS.findIndex((q) => q.id === mistakeQ.id);
      if (mistakeQ.section === 'cases') currentCaseIdx = CASE_STUDIES.findIndex((q) => q.id === mistakeQ.id);
      goTab(mistakeQ.section);
    });
  }
}

function bindFilterEvents() {
  appEl.querySelectorAll('[data-diff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      difficultyFilter = btn.dataset.diff;
      currentSqlIdx = 0;
      currentExcelIdx = 0;
      render();
    });
  });
}

function render() {
  updateNavActive();
  if (currentTab === 'home') renderHome();
  else if (currentTab === 'sql') renderSql();
  else if (currentTab === 'excel') renderExcel();
  else if (currentTab === 'cases') renderCases();
  else if (currentTab === 'progress') renderProgress();
  else renderHome();
}

applyTheme();
render();
