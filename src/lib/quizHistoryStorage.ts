import type { QuizAttempt } from "./quizHistoryTypes";

const STORAGE_KEY = "quizHistory";

export function readQuizHistoryFromLocalStorage(): QuizAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QuizAttempt[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeQuizHistoryToLocalStorage(history: QuizAttempt[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function appendQuizAttempt(attempt: QuizAttempt) {
  const history = readQuizHistoryFromLocalStorage();
  const next = [attempt, ...history].slice(0, 1000);
  writeQuizHistoryToLocalStorage(next);
  return next;
}

