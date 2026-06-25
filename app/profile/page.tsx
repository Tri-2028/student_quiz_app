import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import ProfileActions from "./ProfileActions";

function formatDate(value: unknown) {
  if (!value) return "—";

  const date = value instanceof Date ? value : new Date(String(value));

  if (Number.isNaN(date.getTime())) return "—";

  try {
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}


export default async function ProfilePage() {
  let user;

  try {
    user = await currentUser();
  } catch {
    // If Clerk server state fails for any reason, send user to sign-in to recover.
    redirect("/sign-in");
  }

  if (!user) redirect("/sign-in");

  const fullName = user.firstName
    ? `${user.firstName} ${user.lastName ?? ""}`.trim()
    : user.username ?? "User";

  const email = user.emailAddresses?.[0]?.emailAddress ?? "—";
  const username = user.username ?? "—";
  const createdAt = user.createdAt
    ? formatDate(user.createdAt as unknown)
    : "—";



  return (
    <div className="min-h-dvh bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6">
        <header>
          <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Account</div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Your Profile
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Manage your account details and view your information.
          </p>
        </header>

        <section className="mt-6 rounded-3xl border border-zinc-900/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                {user.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.imageUrl}
                    alt="Profile"
                    className="h-14 w-14 rounded-2xl object-cover ring-1 ring-zinc-900/10 dark:ring-white/10"
                  />
                ) : (
                  <div className="h-14 w-14 rounded-2xl bg-zinc-200 dark:bg-zinc-800 ring-1 ring-zinc-900/10 dark:ring-white/10" />
                )}

                <div className="min-w-0">
                  <div className="truncate text-lg font-bold text-zinc-900 dark:text-zinc-50">
                    {fullName}
                  </div>
                  <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                    {email}
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Username</div>
                  <div className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">{username}</div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Account created</div>
                  <div className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">{createdAt}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-zinc-900/10 pt-6 dark:border-white/10">
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Session</div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Signed in via Clerk.</div>

            <ProfileActions />
          </div>
        </section>
      </div>
    </div>
  );
}

