import type { PropsWithChildren } from "react";

export default function Badge({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-zinc-900/5 px-3 py-1 text-xs font-semibold text-zinc-900 dark:bg-white/10 dark:text-zinc-50 ${className}`}
    >
      {children}
    </span>
  );
}

