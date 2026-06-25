import type { QuizQuestion } from "../lib/quizTypes";

type Props = {
  question: QuizQuestion;
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  showCorrectness?: boolean;
};

export default function QuizQuestionCard({
  question,
  selectedOptionId,
  onSelectOption,
  showCorrectness = false,
}: Props) {
  return (
    <div className="w-full rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
      <h2 className="text-base font-bold leading-6 text-zinc-900 dark:text-zinc-50">
        {question.prompt}
      </h2>

      <div className="mt-4 grid gap-3">
        {question.options.map((opt: { id: string; text: string }) => {
          const isSelected = opt.id === selectedOptionId;
          const isCorrect = opt.id === question.correctOptionId;

          const stateClass = showCorrectness
            ? isCorrect
              ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100"
              : isSelected
                ? "border-rose-500/60 bg-rose-500/10 text-rose-900 dark:text-rose-100"
                : "border-zinc-900/10 bg-transparent text-zinc-700 dark:text-zinc-200"
            : isSelected
              ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950"
              : "border-zinc-900/10 bg-white text-zinc-800 hover:bg-zinc-50 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900";

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectOption(opt.id)}
              className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:focus:ring-white/20 ${stateClass}`}
              aria-pressed={isSelected}
            >
              {opt.text}
            </button>
          );
        })}
      </div>

      {showCorrectness && question.explanation ? (
        <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          <span className="font-semibold text-zinc-900 dark:text-zinc-50">Explanation:</span> {" "}
          {question.explanation}
        </p>
      ) : null}
    </div>
  );
}

