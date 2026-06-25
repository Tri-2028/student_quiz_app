"use client";

"use client";

import { useMemo } from "react";
import { notFound, useParams } from "next/navigation";

import type { SubjectKey } from "../../../src/lib/quizTypes";
import { getSubjectQuiz } from "../../../src/data/subjects";
import QuizPage from "../../../src/components/QuizPage";

export default function SubjectQuizPage() {
  const params = useParams<{ subject: string }>();
  const subjectKey = params.subject as SubjectKey | undefined;

  const quiz = useMemo(() => {
    if (!subjectKey) return null;
    try {
      return getSubjectQuiz(subjectKey);
    } catch {
      return null;
    }
  }, [subjectKey]);

  if (!quiz) {
    notFound();
  }

  return (
    <QuizPage
      subjectTitle={quiz.subject.title}
      subjectDescription={quiz.subject.description}
      subjectKey={quiz.subject.key}
      questions={quiz.questions}
      onBackToHome={() => {
        window.location.href = "/";
      }}
    />
  );
}


