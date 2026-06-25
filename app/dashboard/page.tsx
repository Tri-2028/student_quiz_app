import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import Button from "../../src/components/ui/Button";
import Badge from "../../src/components/ui/Badge";
import QuizStatsClient from "./QuizStatsClient";

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");

  const displayName = user.firstName
    ? `${user.firstName} ${user.lastName ?? ""}`.trim()
    : user.username ?? "User";

  return (
    <div className="min-h-dvh bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge className="bg-zinc-900/5 text-zinc-900 ring-1 ring-zinc-900/10 dark:bg-white/5 dark:text-zinc-50">
              Dashboard
            </Badge>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              Student Profile
            </h1>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              Your quiz performance overview.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <Link href="/">
              <Button variant="ghost" className="w-full sm:w-auto">
                Back to Subjects
              </Button>
            </Link>
          </div>
        </header>

        <main className="mt-6 space-y-5">
          {/* Name */}
          <section className="rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Student
            </div>
            <div className="mt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                  {displayName}
                </div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  {`Welcome back, ${displayName.split(" ")[0] ?? ""}.`}
                </div>
              </div>
              <div className="inline-flex items-center rounded-full border border-zinc-900/10 bg-zinc-50 px-3 py-1 text-xs font-bold text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-zinc-50">
                Best: —
              </div>
            </div>
          </section>

          <QuizStatsClient />
        </main>
      </div>
    </div>
  );
}

