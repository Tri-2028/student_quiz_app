"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";


import type { SubjectKey } from "../../../../src/lib/quizTypes";
import { getSubjectQuiz } from "../../../../src/data/subjects";

export default function ResultPage() {
  const params = useParams<{ subject: string }>();
  const subjectKey = params.subject as SubjectKey | undefined;

  const { questions, subjectTitle } = useMemo(() => {
    if (!subjectKey) return { questions: [], subjectTitle: "" };
    const quiz = getSubjectQuiz(subjectKey);
    return { questions: quiz.questions, subjectTitle: quiz.subject.title };
  }, [subjectKey]);

  // Answers were stored in memory in QuizPage; since result is a separate route,
  // we read them from localStorage.
  // (If nothing exists, treat as empty answers.)
  const answers: Record<string, string> = (() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem("quizAnswers");
      if (!raw) return {};
      const parsed = JSON.parse(raw) as Record<string, string>;
      return parsed ?? {};
    } catch {
      return {};
    }
  })();

  const total = questions.length;

  const correctAnswers = questions.reduce((acc, q) => {
    const user = answers[q.id];
    return acc + (user === q.correctOptionId ? 1 : 0);
  }, 0);

  const wrongAnswers = total - correctAnswers;
  const pct = total === 0 ? 0 : Math.round((correctAnswers / total) * 100);

  const message =
    pct >= 90
      ? "Excellent work!"
      : pct >= 70
        ? "Great job!"
        : pct >= 40
          ? "Good effort — keep practicing."
          : "Don’t give up — try again!";

  const badge = (() => {
    if (pct >= 90) {
      return {
        label: "🏆 Excellent",
        className:
          "border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100",
      };
    }
    if (pct >= 70) {
      return {
        label: "✨ Great",
        className:
          "border-sky-500/40 bg-sky-500/10 text-sky-900 dark:text-sky-100",
      };
    }
    if (pct >= 40) {
      return {
        label: "💪 Good",
        className:
          "border-violet-500/40 bg-violet-500/10 text-violet-900 dark:text-violet-100",
      };
    }
    return {
      label: "🌱 Keep Going",
      className:
        "border-rose-500/40 bg-rose-500/10 text-rose-900 dark:text-rose-100",
    };
  })();

  return (
    <div className="min-h-dvh bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <header className="mb-6">
            <div className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
              Result
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {subjectTitle} Quiz
            </h1>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              Your performance summary
            </p>
          </header>

          <section className="relative overflow-hidden rounded-3xl border border-zinc-900/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_circle_at_20%_0%,rgba(99,102,241,0.18),transparent_50%),radial-gradient(700px_circle_at_80%_10%,rgba(56,189,248,0.14),transparent_55%)] dark:opacity-90" />

            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                    Percentage
                  </div>
                  <div className={`rounded-full border px-3 py-1 text-xs font-bold ${badge.className}`}>
                    {badge.label}
                  </div>
                </div>

                <div className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {pct}%
                </div>

                <div className="mt-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  {message}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <motion.div
                  initial={{ scale: 0.98, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.05 }}
                  className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4"
                >
                  <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                    Correct
                  </div>
                  <div className="mt-1 text-2xl font-bold text-emerald-900 dark:text-emerald-50">
                    {correctAnswers}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ scale: 0.98, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.1 }}
                  className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4"
                >
                  <div className="text-xs font-semibold text-rose-800 dark:text-rose-200">
                    Wrong
                  </div>
                  <div className="mt-1 text-2xl font-bold text-rose-900 dark:text-rose-50">
                    {wrongAnswers}
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  title: "Total Questions",
                  value: total,
                  sub: "All attempts",
                  base: "border-zinc-900/10 bg-zinc-50 dark:border-white/10 dark:bg-white/5",
                },
                {
                  title: "Correct Answers",
                  value: correctAnswers,
                  sub: "Right choices",
                  base: "border-emerald-500/20 bg-emerald-500/10 dark:border-emerald-400/20 dark:bg-emerald-500/5",
                },
                {
                  title: "Wrong Answers",
                  value: wrongAnswers,
                  sub: "Needs revision",
                  base: "border-rose-500/20 bg-rose-500/10 dark:border-rose-400/20 dark:bg-rose-500/5",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 + idx * 0.05 }}
                  className={`rounded-2xl border p-4 ${item.base}`}
                >
                  <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                    {item.title}
                  </div>
                  <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {item.sub}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={`/subject/${subjectKey ?? ""}`} className="w-full">
                <button className="inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-5 py-3 text-base font-semibold text-white transition hover:bg-zinc-800 active:bg-zinc-950 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
                  Retry Quiz
                </button>
              </Link>

              <Link href={`/subject/${subjectKey ?? ""}/review`} className="w-full">
                <button className="inline-flex w-full items-center justify-center rounded-full border border-zinc-900/10 bg-white px-5 py-3 text-base font-semibold text-zinc-900 transition hover:bg-zinc-50 active:bg-zinc-100 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900">
                  Review Answers
                </button>
              </Link>

              <Link href="/" className="w-full">
                <button className="inline-flex w-full items-center justify-center rounded-full border border-zinc-900/10 bg-white px-5 py-3 text-base font-semibold text-zinc-900 transition hover:bg-zinc-50 active:bg-zinc-100 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900">
                  Home
                </button>
              </Link>
            </div>


            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="mt-4 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400"
              >
                Keep practicing—small steps every day!
              </motion.div>
            </AnimatePresence>
          </section>
        </motion.div>
      </div>
    </div>
  );
}

