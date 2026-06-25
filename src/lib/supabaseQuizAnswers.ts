import type { SubjectKey } from "./quizTypes";
import type { QuizQuestion } from "./quizTypes";
import { getLatestQuizAttemptAnswers } from "./supabaseQuizAttemptAnswers";

export async function loadQuizAnswersFromDb(params: {
  clerkUserId: string;
  subjectKey: SubjectKey;
}): Promise<Record<string, string>> {
  const answers = await getLatestQuizAttemptAnswers({
    clerkUserId: params.clerkUserId,
    subjectKey: params.subjectKey,
  });

  // Normalize
  return (answers ?? {}) as Record<string, string>;
}

export function computeQuizResultFromAnswers(params: {
  questions: QuizQuestion[];
  answers: Record<string, string>;
}): {
  total: number;
  correct: number;
  wrong: number;
  percentage: number;
} {
  const total = params.questions.length;
  const correct = params.questions.reduce((acc, q) => {
    const user = params.answers[q.id];
    return acc + (user === q.correctOptionId ? 1 : 0);
  }, 0);

  const wrong = total - correct;
  const percentage = total === 0 ? 0 : Math.round((correct / total) * 100);

  return { total, correct, wrong, percentage };
}

