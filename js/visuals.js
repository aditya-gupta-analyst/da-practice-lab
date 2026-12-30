/**
 * Reusable SVG charts, progress rings, table renderers, and post-correct visual explanations.
 */

export function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderProgressRing(solved, total, size = 84, stroke = 8) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = total > 0 ? Math.min(1, solved / total) : 0;
  const offset = c * (1 - pct);
  const label = `${solved}/${total}`;
  return `
    <div class="ring-wrap" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
        <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" fill="none" />
        <circle class="ring-fill" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" fill="none"
          stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"
          stroke-linecap="round" transform="rotate(-90 ${size / 2} ${size / 2})" />
      </svg>
      <span class="ring-label">${escapeHtml(label)}</span>
    </div>
  `;
}

export function renderDataTable(columns, rows, caption = '') {
  const head = columns.map((col) => `<th>${escapeHtml(col)}</th>`).join('');
  const body = rows.length
    ? rows
        .map(
          (row) =>
            `<tr>${row
              .map((cell) =>
                cell === null || cell === undefined
                  ? '<td class="null-cell">NULL</td>'
                  : `<td>${escapeHtml(cell)}</td>`
              )
              .join('')}</tr>`
        )
        .join('')
    : `<tr><td colspan="${Math.max(1, columns.length)}" class="muted-cell">(0 rows)</td></tr>`;

  return `
    <div class="table-card">
      ${caption ? `<div class="table-caption">${escapeHtml(caption)}</div>` : ''}
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr>${head}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderExcelGrid(sheet, gridCfg, highlight = null) {
  const [rStart, rEnd] = gridCfg.rows;
  const cols = gridCfg.cols;
  const headerCells = ['<th class="grid-corner"></th>']
    .concat(
      cols.map((c) => {
        const isKey = highlight && highlight.keyCol === c;
        const isRes = highlight && highlight.resultCol === c;
        const cls = isRes ? 'col-hl-result' : isKey ? 'col-hl-key' : '';
        return `<th class="${cls}">${escapeHtml(c)}</th>`;
      })
    )
    .join('');

  const bodyRows = [];
  for (let r = rStart; r <= rEnd; r++) {
    const isMatchRow = highlight && highlight.matchRow === r;
    const cells = [`<th class="row-num ${isMatchRow ? 'row-hl' : ''}">${r}</th>`];
    for (const c of cols) {
      const addr = `${c}${r}`;
      const val = sheet[addr];
      const classes = [];
      if (highlight) {
        if (isMatchRow && highlight.resultCol === c) classes.push('cell-hl-result');
        else if (isMatchRow && highlight.keyCol === c) classes.push('cell-hl-key');
        else if (isMatchRow) classes.push('cell-hl-row');
        else if (highlight.resultCol === c && r > rStart) classes.push('cell-hl-col');
        else if (highlight.keyCol === c && r > rStart) classes.push('cell-hl-col-soft');
      }
      if (r === rStart && val !== undefined && val !== null) classes.push('cell-header');
      if (typeof val === 'number') classes.push('cell-num');
      cells.push(
        `<td class="${classes.join(' ')}" title="${addr}">${val === undefined || val === null ? '' : escapeHtml(val)}</td>`
      );
    }
    bodyRows.push(`<tr>${cells.join('')}</tr>`);
  }

  return `
    <div class="excel-grid-wrap">
      <div class="excel-grid-title">${escapeHtml(gridCfg.title || 'Spreadsheet')}</div>
      <div class="table-scroll">
        <table class="excel-grid">
          <thead><tr>${headerCells}</tr></thead>
          <tbody>${bodyRows.join('')}</tbody>
        </table>
      </div>
      ${
        highlight && highlight.caption
          ? `<div class="highlight-caption">${escapeHtml(highlight.caption)}</div>`
          : ''
      }
    </div>
  `;
}

export function renderSqlVisual(visual) {
  if (!visual) return '';
  if (visual.type === 'join') {
    const leftHtml = visual.leftRows
      .map(
        (r) => `
        <div class="viz-row ${r.matched ? 'viz-match' : 'viz-drop'}">
          <span class="viz-key">${escapeHtml(r.label)}</span>
          <span class="viz-meta">×${r.count}</span>
          <span class="viz-note">${escapeHtml(r.note)}</span>
        </div>`
      )
      .join('');
    const rightHtml = visual.rightRows
      .map(
        (r) => `
        <div class="viz-row ${r.matched ? 'viz-match' : 'viz-drop'}">
          <span class="viz-key">${escapeHtml(r.label)}</span>
          <span class="viz-meta">×${r.count}</span>
        </div>`
      )
      .join('');
    return `
      <div class="viz-card">
        <div class="viz-title">${escapeHtml(visual.title)}</div>
        <div class="viz-join-grid">
          <div>
            <div class="viz-col-head">${escapeHtml(visual.leftName)}</div>
            ${leftHtml}
          </div>
          <div class="viz-arrow">⇄</div>
          <div>
            <div class="viz-col-head">${escapeHtml(visual.rightName)}</div>
            ${rightHtml}
          </div>
        </div>
        <div class="viz-output-bar">${escapeHtml(visual.outputSummary)}</div>
      </div>
    `;
  }

  if (visual.type === 'groupby') {
    const groupsHtml = visual.groups
      .map(
        (g) => `
        <div class="viz-group-row">
          <div class="viz-group-key">${escapeHtml(g.key)}</div>
          <div class="viz-group-body">
            <div><strong>Before:</strong> ${escapeHtml(g.inputNote)}</div>
            <div><strong>After:</strong> ${escapeHtml(g.outputNote)}</div>
            <div class="viz-group-tip">${escapeHtml(g.highlight)}</div>
          </div>
        </div>`
      )
      .join('');
    return `
      <div class="viz-card">
        <div class="viz-title">${escapeHtml(visual.title)}</div>
        <div class="viz-groups">${groupsHtml}</div>
      </div>
    `;
  }

  return '';
}

export function renderAccuracyChart(items) {
  if (!items.length) {
    return '<p class="muted">No attempts yet. Solve a question to see your accuracy chart.</p>';
  }
  const bars = items
    .map((item) => {
      const pct = Math.round(item.accuracy);
      const colorClass = pct >= 80 ? 'bar-good' : pct >= 50 ? 'bar-mid' : 'bar-low';
      return `
        <div class="chart-row">
          <div class="chart-label">
            <span>${escapeHtml(item.label)}</span>
            <span class="chart-pct">${pct}% (${item.solved}/${item.attempts} tries)</span>
          </div>
          <div class="chart-track">
            <div class="chart-fill ${colorClass}" style="width:${Math.max(4, pct)}%"></div>
          </div>
        </div>
      `;
    })
    .join('');
  return `<div class="chart-list">${bars}</div>`;
}

export function renderEfficiencyBadge(label) {
  const txt = String(label || 'Medium efficient');
  const lower = txt.toLowerCase();
  const cls = lower.includes('more')
    ? 'eff-more'
    : lower.includes('less')
      ? 'eff-less'
      : 'eff-medium';
  return `<span class="eff-badge ${cls}">${escapeHtml(txt)}</span>`;
}

export function renderScoreBadge(score) {
  return `
    <div class="score-box">
      <div class="score-total">${score.total}<span>/100</span></div>
      <div class="score-label">estimated score</div>
      <div class="score-parts">
        <span>Readability ${score.readability}/30</span>
        <span>Performance ${score.performance}/40</span>
        <span>NULL/Dup safety ${score.safety}/30</span>
      </div>
    </div>
  `;
}
