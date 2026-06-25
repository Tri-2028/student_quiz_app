export default function Loading() {
  return (
    <div className="min-h-dvh bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6">
        <div className="text-sm text-zinc-600 dark:text-zinc-300">Loading your profile…</div>
        <div className="mt-6 rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950 animate-pulse">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
            <div className="min-w-0 flex-1">
              <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="mt-3 h-3 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="h-3 w-4/5 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-3/5 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-2/5 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="mt-6 h-10 w-full rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}

