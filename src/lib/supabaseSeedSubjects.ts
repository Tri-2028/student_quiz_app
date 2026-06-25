import { supabase } from "./supabaseClient";
import { getAllSubjects } from "../data/subjects";

/**
 * Optional helper to seed subjects table from your existing catalog.
 * Call from a script or manually in development.
 */
export async function seedSubjectsIfNeeded() {
  const subjects = getAllSubjects();

  const { error: upsertError } = await supabase.from("subjects").upsert(
    subjects.map((s) => ({
      key: s.key,
      title: s.title,
      description: s.description,
      accent_from: s.accent.from,
      accent_to: s.accent.to,
    })),
    { onConflict: "key" }
  );

  if (upsertError) throw upsertError;
}

