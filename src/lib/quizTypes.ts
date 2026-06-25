export type SubjectKey =
  | "physics"
  | "chemistry"
  | "mathematics"
  | "computer-science";

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation?: string;
};

export type Subject = {
  key: SubjectKey;
  title: string;
  description: string;
  accent: {
    from: string;
    to: string;
  };
};

export type SubjectQuiz = {
  subject: Subject;
  questions: QuizQuestion[];
};

