"use client";

import Link from "next/link";
import { useAuth, UserButton } from "@clerk/nextjs";

export default function TopNavbarAuthButtons() {
  const { isSignedIn } = useAuth();

  if (!isSignedIn) {
    return (
      <div className="hidden sm:flex items-center gap-2">
        <Link
          href="/sign-in"
          className="pointer-events-auto h-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50 shadow-sm backdrop-blur transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400/70 inline-flex"
        >
          Sign in
        </Link>
        <Link
          href="/sign-up"
          className="pointer-events-auto h-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50 shadow-sm backdrop-blur transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400/70 inline-flex"
        >
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden sm:flex items-center gap-2">
      <Link
        href="/dashboard"
        className="pointer-events-auto h-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50 shadow-sm backdrop-blur transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400/70 inline-flex"
      >
        Dashboard
      </Link>
      <Link
        href="/profile"
        className="pointer-events-auto h-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50 shadow-sm backdrop-blur transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400/70 inline-flex"
      >
        Profile
      </Link>
      <UserButton />
    </div>
  );
}

