"use client";

import { useEffect, useState } from "react";

function getStoredTheme(): "light" | "dark" | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem("theme");
  if (raw === "light" || raw === "dark") return raw;
  return null;
}

function applyTheme(theme: "light" | "dark") {
  const root = document.documentElement;
  if (theme === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = getStoredTheme();
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const initial: "light" | "dark" = stored ?? (prefersDark ? "dark" : "light");

    // Update the DOM only; avoid setting React state synchronously in this effect.
    applyTheme(initial);
  }, []);


  function toggle() {
    const next: "light" | "dark" = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    window.localStorage.setItem("theme", next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="group inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-900 dark:text-zinc-50 shadow-sm backdrop-blur transition focus:outline-none focus:ring-2 focus:ring-indigo-400/70"
    >
      <span className="sr-only">Toggle theme</span>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-300 group-active:scale-95"
      >
        {theme === "dark" ? (
          <path
            d="M12 2a1 1 0 0 1 1 1v1.2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1ZM4.22 4.22a1 1 0 0 1 1.41 0l.85.85A1 1 0 1 1 5.07 6.48l-.85-.85a1 1 0 0 1 0-1.41Zm15.56 0a1 1 0 0 1 0 1.41l-.85.85a1 1 0 1 1-1.41-1.41l.85-.85a1 1 0 0 1 1.41 0ZM2 12a1 1 0 0 1 1-1h1.2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1Zm16.8 0a1 1 0 0 1 1-1H21a1 1 0 1 1 0 2h-1.2a1 1 0 0 1-1-1ZM4.22 19.78a1 1 0 0 1 0-1.41l.85-.85a1 1 0 0 1 1.41 1.41l-.85.85a1 1 0 0 1-1.41 0Zm15.56 0a1 1 0 0 1-1.41 0l-.85-.85a1 1 0 1 1 1.41-1.41l.85.85a1 1 0 0 1 0 1.41ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z"
            fill="currentColor"
            opacity="0.9"
          />
        ) : (
          <path
            d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"
            fill="currentColor"
            opacity="0.9"
          />
        )}
      </svg>
    </button>
  );
}


