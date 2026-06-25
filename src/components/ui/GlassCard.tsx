import type { PropsWithChildren } from "react";

export default function GlassCard({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/60 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 ${className}`}
    >
      {children}
    </div>
  );
}

