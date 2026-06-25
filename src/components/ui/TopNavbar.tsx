"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import TopNavbarAuthButtons from "./TopNavbarAuthButtons";
import MobileAuthLinks from "./MobileAuthLinks";




export default function TopNavbar() {
  const pathname = usePathname();
  const isQuiz = pathname?.startsWith("/subject/") && !pathname?.endsWith("/result");

  return (
    <header className="sticky top-0 z-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/10 via-black/0 to-transparent dark:from-black/40" />
      <div className="mx-auto w-full max-w-3xl px-4">
        <div className="mt-3 flex items-center justify-between rounded-3xl border border-white/10 bg-white/60 px-4 py-3 shadow-sm backdrop-blur dark:border-white/10 dark:bg-black/30">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-9 w-9 overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 shadow-sm">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.65),transparent_55%)]" />
              <svg
                className="relative z-10 m-auto h-9 w-9 p-1 text-white"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M5 12a7 7 0 0 1 14 0"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 12l3.2-3.2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M7.5 18.5c1.2 1 2.7 1.5 4.5 1.5s3.3-.5 4.5-1.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">Student Quiz</div>
              <div className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Premium learning</div>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            {isQuiz ? (
              <Link
                href="/"
                className="pointer-events-auto hidden sm:inline-flex h-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50 shadow-sm backdrop-blur transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400/70"
              >
                Home
              </Link>
            ) : null}

            {/* Auth links */}
            <MobileAuthLinks />

            {/* Desktop auth/dashboard */}
            <div className="hidden sm:flex items-center gap-2">
              <TopNavbarAuthButtons />
            </div>

            <ThemeToggle />
          </div>


        </div>
      </div>
    </header>
  );
}

