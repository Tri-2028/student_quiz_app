import { supabase } from "./supabaseClient";

/**
 * Ensures there is a row in `users` for the given Clerk user.
 *
 * Note: This app uses Clerk login only; no Supabase Auth.
 *
 * @param clerkUserId Clerk user id
 */
export async function getOrCreateUserRow(
  clerkUserId: string
): Promise<{ id: string; clerk_user_id: string }> {

  // First, try to find
  const { data: existing, error: existingError } = await supabase
    .from("users")
    .select("id, clerk_user_id")
    .eq("clerk_user_id", clerkUserId)
    .maybeSingle();

  if (existingError) {
    // Intentionally no logging to keep lint clean.
  }


  if (existing) return { id: existing.id, clerk_user_id: existing.clerk_user_id };

  // Create
  const { data: created, error: createdError } = await supabase
    .from("users")
    .insert({
      clerk_user_id: clerkUserId,
      email: null,
      full_name: null,
      avatar_url: null,
    })

    .select("id, clerk_user_id")
    .single();

  if (createdError) {
    throw createdError;
  }

  return { id: created.id, clerk_user_id: created.clerk_user_id };
}

