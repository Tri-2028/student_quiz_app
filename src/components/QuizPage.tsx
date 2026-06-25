"use client";

import { useState } from "react";

import type { QuizQuestion } from "../lib/quizTypes";
import QuizProgress from "./QuizProgress";
import QuizQuestionCard from "./QuizQuestionCard";
import QuestionCountdownTimer from "./QuestionCountdownTimer";
import Button from "./ui/Button";


type Props = {
  subjectTitle: string;
  subjectDescription: string;
  subjectKey?: string;
  questions: QuizQuestion[];
  onBackToHome: () => void;
};

export default function QuizPage({
  subjectTitle,
  subjectDescription,
  subjectKey,
  questions,
  onBackToHome,
}: Props) { 



  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | undefined>(
    undefined
  );

  // Stores user's selected optionId per questionId
  const [answers, setAnswers] = useState<Record<string, string>>({});



  const currentQuestion = questions[currentIndex];

  const showCorrectness =
    currentQuestion && answers[currentQuestion.id] !== undefined;

  const allAnswered = Object.keys(answers).length === questions.length;



  function reset() {
    setCurrentIndex(0);
    setSelectedOptionId(undefined);
    setAnswers({});
  }

  function onSubmit() { // eslint-disable-next-line @typescript-eslint/no-unused-vars

    if (!currentQuestion || !selectedOptionId) return;

    const isCorrect = selectedOptionId === currentQuestion.correctOptionId;

    // Save selected answer.
    setAnswers((prev) => {
      const nextAnswers = { ...prev, [currentQuestion.id]: selectedOptionId };

      // Compute running score (kept for potential future UI stats).
      Object.keys(nextAnswers).reduce((acc, qid) => {
        const q = questions.find((x) => x.id === qid);
        if (!q) return acc;
        return acc + (nextAnswers[qid] === q.correctOptionId ? 1 : 0);
      }, 0);


      return nextAnswers;
    });

    // Redirect to result after final question is answered.
    const isLastQuestion = currentIndex === questions.length - 1;
    if (isLastQuestion) {
      const finalAnswers: Record<string, string> = {
        ...answers,
        [currentQuestion.id]: selectedOptionId,
      };


      const finalCorrect = questions.reduce((acc, q) => {
        const user = finalAnswers[q.id];
        return acc + (user === q.correctOptionId ? 1 : 0);
      }, 0);

      const total = questions.length;
      const percentage = total === 0 ? 0 : Math.round((finalCorrect / total) * 100);

      // Persist quiz results for the Result page.
      if (typeof window !== "undefined") {
        const finishedAtIso = new Date().toISOString();
        const quizResultsPayload = {
          subjectTitle,
          total,
          correct: finalCorrect,
          wrong: total - finalCorrect,
          percentage,
          finishedAt: finishedAtIso,
        };

        window.localStorage.setItem(
          "quizAnswers",
          JSON.stringify(finalAnswers)
        );
        window.localStorage.setItem(
          "quizResults",
          JSON.stringify(quizResultsPayload)
        );

        // Append attempt to quiz history.
        // History is stored as `quizHistory` (newest first).
        try {
          const historyKey = "quizHistory";
          const rawHistory = window.localStorage.getItem(historyKey);
          const parsed = rawHistory ? JSON.parse(rawHistory) : [];
          const history = Array.isArray(parsed) ? parsed : [];

          const attempt = {
            id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            subjectKey: subjectKey ?? "unknown",
            subjectTitle,
            total,
            correct: finalCorrect,
            wrong: total - finalCorrect,
            percentage,
            finishedAt: finishedAtIso,
            createdAt: finishedAtIso,
          };

          const next = [attempt, ...history].slice(0, 1000);
          window.localStorage.setItem(historyKey, JSON.stringify(next));
        } catch {
          // ignore
        }
      }


      // Navigate to Result page.
      // Result route is based on subjectKey.
      if (typeof window !== "undefined") {
        window.location.href = `/subject/${subjectKey ?? ""}/result`;
      }
    }


    // Move to next question.
    setTimeout(() => {
      setCurrentIndex((i) => {
        const next = i + 1;
        if (next >= questions.length) return i;
        return next;
      });
    }, 250);
  }

  const currentNumber = Math.min(currentIndex + 1, questions.length);

  const handleTimerExpire = () => {
    // If the user didn't answer, just move forward.
    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex((i) => Math.min(i + 1, questions.length - 1));
        setSelectedOptionId(undefined);
      }, 0);
    } else {
      // Last question expired: submit with no selection.
      // We still want the quiz to finish, so persist computed correct/wrong.
      // (If no answer selected, it will be treated as incorrect.)
      const finalAnswers: Record<string, string> = {
        ...answers,
        ...(selectedOptionId ? { [currentQuestion?.id ?? ""]: selectedOptionId } : {}),
      };

      const finalCorrect = questions.reduce((acc, q) => {
        const user = finalAnswers[q.id];
        return acc + (user === q.correctOptionId ? 1 : 0);
      }, 0);

      const total = questions.length;
      const percentage = total === 0 ? 0 : Math.round((finalCorrect / total) * 100);

      if (typeof window !== "undefined") {
        const finishedAtIso = new Date().toISOString();
        const quizResultsPayload = {
          subjectTitle,
          total,
          correct: finalCorrect,
          wrong: total - finalCorrect,
          percentage,
          finishedAt: finishedAtIso,
        };

        window.localStorage.setItem("quizAnswers", JSON.stringify(finalAnswers));
        window.localStorage.setItem(
          "quizResults",
          JSON.stringify(quizResultsPayload)
        );

        // Append attempt to quiz history.
        try {
          const historyKey = "quizHistory";
          const rawHistory = window.localStorage.getItem(historyKey);
          const parsed = rawHistory ? JSON.parse(rawHistory) : [];
          const history = Array.isArray(parsed) ? parsed : [];

          const attempt = {
            id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            subjectKey: subjectKey ?? "unknown",
            subjectTitle,
            total,
            correct: finalCorrect,
            wrong: total - finalCorrect,
            percentage,
            finishedAt: finishedAtIso,
            createdAt: finishedAtIso,
          };

          const next = [attempt, ...history].slice(0, 1000);
          window.localStorage.setItem(historyKey, JSON.stringify(next));
        } catch {
          // ignore
        }

        window.location.href = `/subject/${subjectKey ?? ""}/result`;
      }
    }

  };

  return (
    <div className="min-h-dvh bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6">
        <header className="flex items-start justify-between gap-4">

          <div>
            <div className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
              Student Quiz
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {subjectTitle}
            </h1>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {subjectDescription}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <button
              type="button"
              onClick={onBackToHome}
              className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-zinc-50"
            >
              Home
            </button>
          </div>
        </header>

        <main className="mt-6">
          {!allAnswered ? (
            <>
              <QuizProgress current={currentNumber} total={questions.length} />

              {currentQuestion ? (
                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <QuizProgress
                      current={currentNumber}
                      total={questions.length}
                    />

                    <div className="shrink-0">
                      <QuestionCountdownTimer
                        resetKey={currentIndex}
                        durationSeconds={30}
                        onExpire={handleTimerExpire}
                      />
                    </div>
                  </div>

                  <QuizQuestionCard
                    question={currentQuestion}
                    selectedOptionId={selectedOptionId}
                    onSelectOption={(optId) => setSelectedOptionId(optId)}
                    showCorrectness={showCorrectness}
                  />

<div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setSelectedOptionId(undefined);
                        if (currentIndex > 0) {
                          setCurrentIndex((i) => Math.max(0, i - 1));
                        }
                      }}
                      className="w-full sm:w-auto"
                      disabled={currentIndex === 0}
                    >
                      Previous
                    </Button>

                    <Button
                      variant="primary"
                      onClick={onSubmit}
                      className="w-full sm:w-auto"
                      disabled={!selectedOptionId}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            <div className="mt-5 rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                Quiz completed
              </h2>

              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                {(() => {
                  const correct = questions.reduce((acc, q) => {
                    const user = answers[q.id];
                    return acc + (user === q.correctOptionId ? 1 : 0);
                  }, 0);

                  return `You scored ${correct} out of ${questions.length}.`;
                })()}
              </p>

              <div className="mt-5 grid gap-3">
                {questions.map((q) => {
                  const user = answers[q.id];
                  const isCorrect = user === q.correctOptionId;

                  const userText =
                    q.options.find((o) => o.id === user)?.text ?? "—";
                  const correctText =
                    q.options.find((o) => o.id === q.correctOptionId)?.text ?? "—";

                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border p-4 ${
                        isCorrect
                          ? "border-emerald-500/40 bg-emerald-500/10"
                          : "border-rose-500/40 bg-rose-500/10"
                      }`}
                    >
                      <div className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                        {q.prompt}

                      </div>
                      <div className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">
                        Your answer:{" "}
                        <span className="font-semibold">{userText}</span>
                      </div>
                      <div className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">
                        Correct:{" "}
                        <span className="font-semibold">{correctText}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="primary"
                  onClick={reset}
                  className="w-full"
                >
                  Retry
                </Button>

                <Button
                  variant="secondary"
                  onClick={onBackToHome}
                  className="w-full"
                >
                  Back to Subjects
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

