import { getAllSubjects } from "../src/data/subjects";
import Link from "next/link";
import type { SubjectKey } from "../src/lib/quizTypes";
import SubjectIcon from "../src/components/SubjectIcon";
import Badge from "../src/components/ui/Badge";

function SubjectCardV2({
  subject,
}: {
  subject: {
    key: SubjectKey;
    title: string;
    description: string;
    accent: { from: string; to: string };
  };
}) {
  return (
    <Link
      href={`/subject/${subject.key}`}
      className="group relative overflow-hidden rounded-3xl border border-zinc-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-950"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${subject.accent.from} ${subject.accent.to} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div className="relative p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 text-zinc-900 ring-1 ring-zinc-900/5 dark:bg-zinc-900/40 dark:text-zinc-50`}
            >
              <SubjectIcon icon={subject.key} />
            </div>

            <div>
              <Badge className="bg-white/70 text-zinc-900 ring-1 ring-zinc-900/5 dark:bg-zinc-900/40 dark:text-zinc-50">
                Subject
              </Badge>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {subject.title}
              </h2>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Start
            </p>
            <div className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900/5 text-zinc-900 transition group-hover:bg-zinc-900/10 dark:bg-white/10 dark:text-zinc-50">
              <span className="text-base font-bold">→</span>
            </div>
          </div>
        </div>

        <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          {subject.description}
        </p>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const subjects = getAllSubjects();

  return (
    <div className="min-h-dvh bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6">
        <header className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge className="bg-zinc-900/5 text-zinc-900 ring-1 ring-zinc-900/10 dark:bg-white/10 dark:text-zinc-50">
                Student Quiz
              </Badge>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
                Practice smart. <span className="text-zinc-600 dark:text-zinc-300">Score higher.</span>
              </h1>
              <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                Pick a subject and answer 10 quick multiple-choice questions.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-3xl border border-zinc-900/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold">Today’s focus</p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
                  Mobile-first quizzes with instant scoring.
                </p>
              </div>
              <div className="h-10 w-10 rounded-2xl bg-zinc-900/5 ring-1 ring-zinc-900/10 dark:bg-white/10 dark:ring-white/10" />
            </div>
          </div>
        </header>

        <main className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {subjects.map((subject) => (
              <SubjectCardV2 key={subject.key} subject={subject} />
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <h2 className="text-sm font-bold">How it works</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              <li>1. Tap a subject to start.</li>
              <li>2. Select an answer and submit.</li>
              <li>3. Finish to view your score and explanations.</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}


