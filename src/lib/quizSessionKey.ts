import type { SubjectKey } from "./quizTypes";

// We currently store only the latest attempt per (user, subject)
// so we can read answers for the Result/Review pages.
export function quizSessionKey(subjectKey: SubjectKey): string {
  return subjectKey;
}

