export type QuizAttempt = {
  id: string;
  subjectKey: string;
  subjectTitle: string;
  total: number;
  correct: number;
  wrong: number;
  percentage: number;
  finishedAt: string; // ISO
  createdAt: string; // ISO
};

