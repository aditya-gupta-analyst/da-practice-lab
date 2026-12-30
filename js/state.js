/**
 * Browser storage, progress tracking, streak calculation, Export/Import JSON,
 * and topic unlock rule (4 of 5 solved unlocks the next topic).
 */

const STORAGE_KEY = 'da_practice_lab_v1';

const DEFAULT_STATE = {
  theme: 'light',
  solved: {},        // { [questionId]: { solvedAt, bestCode, attempts } }
  attempts: {},      // { [questionId]: number } (failed + passed tries)
  failures: {},      // { [questionId]: number } (failed tries count — >= 2 shows worked example)
  drafts: {},        // { [questionId]: string } (saved SQL / formula / case answer)
  selfCheck: {},     // { [questionId]: { [idx]: boolean } }
  practiceDates: [], // ['2026-12-30', ...] for streak calculation
  lastVisited: { section: 'home', questionId: null },
};

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      solved: parsed.solved || {},
      attempts: parsed.attempts || {},
      failures: parsed.failures || {},
      drafts: parsed.drafts || {},
      selfCheck: parsed.selfCheck || {},
      practiceDates: Array.isArray(parsed.practiceDates) ? parsed.practiceDates : [],
      lastVisited: parsed.lastVisited || { section: 'home', questionId: null },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function touchStreak(state) {
  const t = todayISO();
  if (!state.practiceDates.includes(t)) {
    state.practiceDates.push(t);
    state.practiceDates.sort();
  }
}

export function computeStreak(state) {
  if (!state.practiceDates.length) return 0;
  const set = new Set(state.practiceDates);
  const d = new Date();
  let streak = 0;
  while (true) {
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (set.has(iso)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else if (streak === 0) {
      // Allow yesterday to count as an active streak if user hasn't finished one today yet
      d.setDate(d.getDate() - 1);
      const yIso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (set.has(yIso)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    } else {
      break;
    }
  }
  return streak;
}

export function recordAttempt(state, questionId, passed, code) {
  state.attempts[questionId] = (state.attempts[questionId] || 0) + 1;
  state.drafts[questionId] = code;
  touchStreak(state);
  if (passed) {
    state.solved[questionId] = {
      solvedAt: new Date().toISOString(),
      bestCode: code,
      attempts: state.attempts[questionId],
    };
  } else {
    state.failures[questionId] = (state.failures[questionId] || 0) + 1;
  }
  saveState(state);
}

export function saveDraft(state, questionId, code) {
  state.drafts[questionId] = code;
  saveState(state);
}

export function exportProgress(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `da-practice-progress-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function importProgress(file) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || typeof parsed.solved !== 'object') {
    throw new Error('This file is not a valid progress backup JSON.');
  }
  const merged = {
    ...structuredClone(DEFAULT_STATE),
    ...parsed,
  };
  saveState(merged);
  return merged;
}

/**
 * Compute topic lock statuses using the 4-of-5 rule (or 80% rounded up for small topics).
 * Wait: for a topic with < 5 questions in Stage 2, the first topic is always unlocked,
 * and subsequent topics require solving >= 4 of 5 (or ceil(0.8 * count)).
 */
export function getTopicStatuses(topics, questions, solvedMap) {
  const statuses = {};
  let prevUnlockedAndComplete = true;
  for (let i = 0; i < topics.length; i++) {
    const t = topics[i];
    const tQuestions = questions.filter((q) => q.topicId === t.id);
    const total = tQuestions.length;
    const solvedCount = tQuestions.filter((q) => Boolean(solvedMap[q.id])).length;
    const requiredToUnlockNext = total >= 5 ? 4 : Math.max(1, Math.ceil(total * 0.8));

    let status = 'locked';
    if (i === 0 || prevUnlockedAndComplete) {
      status = total > 0 && solvedCount >= requiredToUnlockNext ? 'completed' : 'current';
    }
    if (t.comingSoon) {
      status = 'locked';
    }
    statuses[t.id] = {
      status,
      solvedCount,
      total,
      requiredToUnlockNext,
      comingSoon: Boolean(t.comingSoon),
    };
    prevUnlockedAndComplete = !t.comingSoon && total > 0 && solvedCount >= requiredToUnlockNext;
  }
  return statuses;
}
