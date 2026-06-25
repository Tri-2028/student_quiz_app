import type { Subject } from "../lib/quizTypes";
import Link from "next/link";
import Badge from "./ui/Badge";

type Props = {
  subject: Subject;
};

export default function SubjectCard({ subject }: Props) {
  return (
    <Link
      href={`/subject/${subject.key}`}
      className="group relative overflow-hidden rounded-3xl border border-zinc-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-950"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${subject.accent.from} ${subject.accent.to} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-2">
            <Badge className="bg-white/70 text-zinc-900 dark:bg-zinc-900/40 dark:text-zinc-50">
              Subject
            </Badge>
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {subject.title}
            </h2>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Start
            </span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          {subject.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Practice Quiz
          </span>
          <span className="text-sm font-semibold text-zinc-900/70 transition group-hover:text-zinc-900 dark:text-zinc-50/70 dark:group-hover:text-zinc-50">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

