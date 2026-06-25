"use client";

import { useMemo, useState, useEffect } from "react";

import { useParams } from "next/navigation";
import Link from "next/link";

import type { SubjectKey, QuizQuestion } from "../../../../src/lib/quizTypes";
import { getSubjectQuiz } from "../../../../src/data/subjects";


import Button from "../../../../src/components/ui/Button";

function readAnswersFromLocalStorage(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem("quizAnswers");
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed ?? {};
  } catch {
    return {};
  }
}

function getUserAnswerText(question: QuizQuestion, userOptionId?: string) {
  if (!userOptionId) return "Not answered";
  return question.options.find((o) => o.id === userOptionId)?.text ?? "—";
}

export default function ReviewAnswersPage() {
  const params = useParams<{ subject: string }>();
  const subjectKey = params.subject as SubjectKey | undefined;

  const { questions, subjectTitle } = useMemo(() => {
    if (!subjectKey) return { questions: [] as QuizQuestion[], subjectTitle: "" };
    const quiz = getSubjectQuiz(subjectKey);
    return { questions: quiz.questions, subjectTitle: quiz.subject.title };
  }, [subjectKey]);

  // Avoid hydration mismatch: only read from localStorage on the client.
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    // Avoid setState synchronously inside effect body (lint rule).
    queueMicrotask(() => {
      setAnswers(readAnswersFromLocalStorage());
    });
  }, []);




  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion = questions[currentIndex];

  const [jumpInput, setJumpInput] = useState<string>("");

  const total = questions.length;

  const goPrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const goNext = () => setCurrentIndex((i) => Math.min(total - 1, i + 1));

  const handleJump = () => {
    const num = Number(jumpInput);
    if (!Number.isFinite(num)) return;
    const idx = Math.min(total - 1, Math.max(0, Math.floor(num - 1)));
    setCurrentIndex(idx);
  };

  return (
    <div className="min-h-dvh bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
              Review Answers
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {subjectTitle}
            </h1>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              Correct/incorrect highlights + explanations for each question.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <Link href={`/subject/${subjectKey ?? ""}`}>
              <Button variant="ghost" className="w-full sm:w-auto">
                Back to Subjects
              </Button>
            </Link>
          </div>
        </header>

        <main className="mt-6 space-y-5">
          {/* Jump to question */}
          <section className="rounded-3xl border border-zinc-900/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                  Question {Math.min(currentIndex + 1, total)} of {total}
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Jump directly by number.
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  inputMode="numeric"
                  placeholder="e.g. 2"
                  className="h-12 w-24 rounded-full border border-zinc-900/10 bg-white px-4 text-sm font-semibold text-zinc-900 outline-none transition focus:border-zinc-900/30 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50"
                />
                <Button
                  variant="secondary"
                  onClick={handleJump}
                  className="h-12 px-5"
                  disabled={total === 0}
                >
                  Jump
                </Button>
              </div>
            </div>

            {/* Mobile-friendly jump list */}
            {total > 0 ? (
              <div className="mt-4">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Quick jump
                </div>
                <div className="mt-2 grid grid-cols-6 gap-2">

                  {questions.map((q, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-9 rounded-xl border px-2 text-xs font-bold transition focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:focus:ring-white/20 ${
                          isActive
                            ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                            : "border-zinc-900/10 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        }`}
                        aria-current={isActive}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

          </section>

          {/* Question Review */}
          {currentQuestion ? (
            <section className="rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Question
                  </div>
                  <h2 className="mt-1 text-base font-bold leading-6 text-zinc-900 dark:text-zinc-50">
                    {currentQuestion.prompt}
                  </h2>
                </div>

                <div className="shrink-0 text-right">
                  {(() => {
                    const userSelected = answers[currentQuestion.id];
                    const isCorrect = userSelected === currentQuestion.correctOptionId;
                    return (
                      <div
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${
                          isCorrect
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100"
                            : "border-rose-500/40 bg-rose-500/10 text-rose-900 dark:text-rose-100"
                        }`}
                      >
                        {userSelected
                          ? isCorrect
                            ? "Correct"
                            : "Incorrect"
                          : "Not answered"}
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Your answer
                </div>
                <div className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {getUserAnswerText(currentQuestion, answers[currentQuestion.id])}
                </div>
              </div>

              <div className="mt-3 grid gap-3">
                {currentQuestion.options.map((opt) => {
                  const isCorrect = opt.id === currentQuestion.correctOptionId;
                  const userSelected = opt.id === answers[currentQuestion.id];

                  let stateClass =
                    "border-zinc-900/10 bg-transparent text-zinc-700 dark:text-zinc-200";

                  if (isCorrect) {
                    stateClass =
                      "border-emerald-500/60 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100";
                  } else if (userSelected) {
                    stateClass =
                      "border-rose-500/60 bg-rose-500/10 text-rose-900 dark:text-rose-100";
                  }

                  return (
                    <div
                      key={opt.id}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${stateClass}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="break-words">{opt.text}</div>
                        <div className="shrink-0 text-xs font-extrabold">
                          {isCorrect ? "✓" : userSelected ? "✗" : ""}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {currentQuestion.explanation ? (
                <div className="mt-4 rounded-2xl border border-zinc-900/10 bg-zinc-50 p-4 dark:border-white/10 dark:bg-zinc-900/20">
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-50">
                    Explanation
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-200">
                    {currentQuestion.explanation}
                  </p>
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="secondary"
                  onClick={goPrev}
                  className="w-full sm:w-auto"
                  disabled={currentIndex === 0}
                >
                  Previous
                </Button>

                <Button
                  variant="primary"
                  onClick={goNext}
                  className="w-full sm:w-auto"
                  disabled={currentIndex >= total - 1}
                >
                  Next
                </Button>
              </div>
            </section>
          ) : (
            <section className="rounded-3xl border border-zinc-900/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
              <div className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                No questions found for this subject.
              </div>
            </section>
          )}

          {/* Full list hint (requirement: show all questions) */}
          {total > 0 ? (
            <section className="rounded-3xl border border-zinc-900/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-950">
              <div className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                All questions overview
              </div>
              <div className="mt-2 grid gap-3">
                {questions.map((q, idx) => {
                  const userSelected = answers[q.id];
                  const isCorrect = userSelected === q.correctOptionId;

                  const correctText = q.options.find((o) => o.id === q.correctOptionId)?.text ?? "—";
                  const userText = getUserAnswerText(q, userSelected);

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`text-left rounded-2xl border p-4 transition focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:focus:ring-white/20 ${
                        idx === currentIndex
                          ? "border-zinc-900 bg-zinc-50"
                          : isCorrect
                            ? "border-emerald-500/30 hover:border-emerald-500/50 bg-emerald-500/5 hover:bg-emerald-500/10"
                            : "border-rose-500/30 hover:border-rose-500/50 bg-rose-500/5 hover:bg-rose-500/10"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                            Question {idx + 1}
                          </div>
                          <div className="mt-1 text-sm font-bold text-zinc-900 dark:text-zinc-50">
                            {q.prompt}
                          </div>
                          <div className="mt-2 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                            Your answer: <span className="font-bold">{userText}</span>
                          </div>
                          <div className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                            Correct: <span className="font-bold">{correctText}</span>
                          </div>
                        </div>

                        <div className="shrink-0 text-xs font-extrabold">
                          {userSelected ? (isCorrect ? "✓" : "✗") : "—"}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ) : null}
        </main>
      </div>
    </div>
  );
}

