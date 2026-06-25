import { currentUser } from "@clerk/nextjs/server";

/**
 * Returns the currently authenticated Clerk user id (server context).
 */
export async function getClerkUserIdOrThrow(): Promise<string> {
  const user = await currentUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  // Clerk uses `id` as the stable user id
  return user.id;
}


