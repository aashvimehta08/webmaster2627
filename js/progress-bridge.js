// Bridge between the frontend's lesson pages (lesson.js, modules.html) and the
// Supabase backend. It keeps the frontend's status-text format, e.g.
//   { "1-0": "COMPLETE", "1-1": "4/5 (80%) - COMPLETE" }
// but stores progress in the database so it follows the student across devices.
//
// Also acts as the login guard: pages that import this require an account.
//
// Database ids: module "module-<mod>", lesson "lesson-<les>" (matches ?mod=&les= URLs).
import { requireAuth } from './auth.js';
import { supabase, normalizeError } from './supabase-client.js';
import { getProgress, saveProgress, updateLessonCompletion, saveQuizAttempt } from './progress.js';

const moduleId = (mod) => `module-${mod}`;
const lessonId = (les) => `lesson-${les}`;

// Old builds kept progress in localStorage; it is now in the database.
// Remove it so shared computers don't show someone else's old progress.
try { localStorage.removeItem('brainGainzProgress'); } catch { /* storage blocked */ }

function toStatusText(row) {
  if (row.quiz_attempts > 0 && row.quiz_max_score) {
    const score = Number(row.quiz_score);
    const max = Number(row.quiz_max_score);
    return `${score}/${max} (${Math.round((score / max) * 100)}%) - COMPLETE`;
  }
  return row.status === 'completed' ? 'COMPLETE' : null;
}

function reportSaveError(error) {
  console.error('Progress not saved:', error);
  alert(`Your progress could not be saved. ${error.message}`);
}

let cache = {};

async function load() {
  const user = await requireAuth();
  if (!user) return new Promise(() => {}); // redirecting to login
  const { data, error } = await getProgress();
  if (error) {
    console.error('Could not load progress:', error);
    return cache;
  }
  for (const row of data) {
    const m = /^module-(\d+)$/.exec(row.module_id);
    const l = /^lesson-(\d+)$/.exec(row.lesson_id);
    const text = m && l && toStatusText(row);
    if (text) cache[`${m[1]}-${l[1]}`] = text;
  }
  return cache;
}

/** Resolves with the status map once the student's progress has loaded. */
export const ready = load();

/** Current status map (empty until `ready` resolves). */
export function getAll() {
  return cache;
}

/** Record that a lesson was opened (powers "Continue Learning"). */
export function openLesson(mod, les) {
  saveProgress(moduleId(mod), lessonId(les)).then(({ error }) => {
    if (error) console.error('Could not record lesson visit:', error);
  });
}

/**
 * Save a status. `status` is "COMPLETE", "NOT STARTED", or a quiz result string;
 * for quizzes pass `quiz = { score, total }`.
 */
export async function setStatus(mod, les, status, quiz) {
  const key = `${mod}-${les}`;
  const previous = cache[key];
  if (status === 'NOT STARTED') delete cache[key];
  else cache[key] = status;

  let result;
  if (quiz) {
    result = await saveQuizAttempt(moduleId(mod), lessonId(les), {
      score: quiz.score, maxScore: quiz.total, passed: true,
    });
  } else if (status === 'COMPLETE') {
    result = await updateLessonCompletion(moduleId(mod), lessonId(les));
  } else if (status === 'NOT STARTED') {
    const { error } = await supabase.rpc('uncomplete_lesson', {
      p_module_id: moduleId(mod), p_lesson_id: lessonId(les),
    });
    result = { error: normalizeError(error) };
  }
  if (result?.error) {
    // Roll back so the page matches what is actually saved.
    if (previous === undefined) delete cache[key];
    else cache[key] = previous;
    window.dispatchEvent(new CustomEvent('progress-save-failed', { detail: { mod, les, previous } }));
    reportSaveError(result.error);
  }
  return result;
}

// lesson.js is a classic (non-module) script, so expose the API on window too.
window.BrainGainzProgress = { ready, getAll, openLesson, setStatus };
