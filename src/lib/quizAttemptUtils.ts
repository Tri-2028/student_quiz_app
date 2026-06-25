import type { QuizAttempt } from "./quizHistoryTypes";

export function computeQuizStats(attempts: QuizAttempt[]) {
  const totalAttempts = attempts.length;
  const averageScore =
    totalAttempts === 0
      ? 0
      : Math.round(
          attempts.reduce((acc, a) => acc + a.percentage, 0) / totalAttempts
        );

  const bestScore = totalAttempts
    ? Math.max(...attempts.map((a) => a.percentage))
    : 0;

  const recent = attempts.slice(0, 5);

  // Progress statistics: last 7 attempts percentages, oldest -> newest
  const last7 = attempts
    .slice(0, 7)
    .reverse()
    .map((a) => a.percentage);

  return {
    totalAttempts,
    averageScore,
    bestScore,
    recent,
    last7,
  };
}

