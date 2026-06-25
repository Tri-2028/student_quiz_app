type Props = {
  current: number; // 1-based
  total: number;
};

export default function QuizProgress({ current, total }: Props) {
  const pct = total === 0 ? 0 : Math.min(100, (current / total) * 100);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs font-semibold text-zinc-600 dark:text-zinc-300">
        <span>
          Question <span className="text-zinc-900 dark:text-zinc-50">{current}</span> of {total}
        </span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-900/5 dark:bg-white/10">
        <div
          className="h-full origin-left rounded-full bg-zinc-900 dark:bg-white transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          {current}/{total} questions
        </div>
        <div className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">
          {Math.round(pct)}%
        </div>
      </div>

    </div>
  );
}

