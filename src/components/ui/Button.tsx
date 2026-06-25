import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
}> &
  ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: Props) {
  const base = "inline-flex items-center justify-center rounded-full font-semibold transition";
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-5 text-base",
  }[size];

  const variants = {
    primary:
      "bg-zinc-900 text-white hover:bg-zinc-800 active:bg-zinc-950 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200",
    secondary:
      "border border-zinc-900/10 bg-white text-zinc-900 hover:bg-zinc-50 active:bg-zinc-100 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900",
    ghost:
      "bg-transparent text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 dark:text-zinc-50 dark:hover:bg-white/10 dark:active:bg-white/20 border border-transparent",
  }[variant];

  return (
    <button
      className={`${base} ${sizes} ${variants} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

