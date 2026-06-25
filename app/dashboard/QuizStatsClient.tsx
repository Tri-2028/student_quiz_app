"use client";

import { useEffect, useMemo, useState } from "react";

import Button from "../../src/components/ui/Button";
import Badge from "../../src/components/ui/Badge";

import type { QuizAttempt } from "../../src/lib/quizHistoryTypes";
import { readQuizHistoryFromLocalStorage } from "../../src/lib/quizHistoryStorage";
import { computeQuizStats } from "../../src/lib/quizAttemptUtils";

function SparkBars({ values }: { values: number[] }) {
  const max = Math.max(100, ...values);
  return (
    <div className="flex items-end gap-2">
      {values.map((v, idx) => {
        const h = Math.max(6, Math.round((v / max) * 64));
        const isUp = idx > 0 && v >= values[idx - 1];
        return (
          <div key={`${v}-${idx}`} className="flex-1">
            <div
              className={`mx-auto w-4 rounded-lg border ${
                isUp
                  ? "border-emerald-500/30 bg-emerald-500/15"
                  : "border-sky-500/30 bg-sky-500/15"
              }`}
              style={{ height: h }}
              aria-label={`progress ${v}%`}
              title={`${v}%`}
            />
          </div>
        );
      })}
    </div>
  );
}

export type QuizStatsPayload = {
  stats: ReturnType<typeof computeQuizStats>;
  recent: QuizAttempt[];
  last7: number[];
  history: QuizAttempt[];
};

export default function QuizStatsClient() {
  const [history, setHistory] = useState<QuizAttempt[]>([]);

  useEffect(() => {
    queueMicrotask(() => setHistory(readQuizHistoryFromLocalStorage()));
  }, []);

  const stats = useMemo(() => computeQuizStats(history), [history]);
  const recent = stats.recent;
  const last7 = stats.last7;

  return (
    <>
      {/* KPI cards */}
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Total quizzes
          </div>
          <div className="mt-2 text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">
            {stats.totalAttempts}
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Attempted
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Average score
          </div>
          <div className="mt-2 text-3xl font-extrabold text-emerald-700 dark:text-emerald-300">
            {stats.averageScore}%
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Across all attempts
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            Best score
          </div>
          <div className="mt-2 text-3xl font-extrabold text-sky-700 dark:text-sky-300">
            {stats.bestScore}%
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Highest percentage
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Progress statistics
            </div>
            <div className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Last attempts (up to 7)
            </div>
          </div>
          <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            {last7.length ? `${last7.length} points` : "—"}
          </div>
        </div>

        <div className="mt-4">
          {history.length ? (
            <SparkBars values={last7} />
          ) : (
            <div className="text-sm text-zinc-600 dark:text-zinc-300">
              Complete a quiz to see your progress chart.
            </div>
          )}
        </div>
      </section>

      {/* Recent activity */}
      <section className="rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
        <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          Recent activity
        </div>
        <div className="mt-3 space-y-2">
          {recent.length ? (
            recent.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-900/10 bg-zinc-50 px-4 py-3 dark:border-white/10 dark:bg-white/5"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-zinc-900 dark:text-zinc-50">
                    {a.subjectTitle}
                  </div>
                  <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
                    {new Date(a.finishedAt).toLocaleString()}
                  </div>
                </div>
                <div className="shrink-0">
                  <div className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                    {a.percentage}%
                  </div>
                  <div className="mt-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                    {a.correct}/{a.total} correct
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-sm text-zinc-600 dark:text-zinc-300">
              No attempts yet.
            </div>
          )}
        </div>
      </section>
    </>
  );
}

