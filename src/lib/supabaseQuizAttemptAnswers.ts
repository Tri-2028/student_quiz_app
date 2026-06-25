import { supabase } from "./supabaseClient";
import { getOrCreateUserRow } from "./supabaseUsers";

export type QuizAttemptAnswersRow = {
  id: string;
  user_id: string;
  subject_key: string;
  answers_json: Record<string, string>;
  created_at: string;
};

export async function insertQuizAttemptAnswers(payload: {
  clerkUserId: string;
  subjectKey: string;
  answers: Record<string, string>;
}): Promise<void> {
  const dbUser = await getOrCreateUserRow(payload.clerkUserId);

  const { error } = await supabase.from("quiz_attempt_answers").insert({

    user_id: dbUser.id,
    subject_key: payload.subjectKey,
    answers_json: payload.answers,
  });

  if (error) throw error;
}

export async function getLatestQuizAttemptAnswers(payload: {
  clerkUserId: string;
  subjectKey: string;
}): Promise<Record<string, string>> {
  const dbUser = await getOrCreateUserRow(payload.clerkUserId);

  const { data, error } = await supabase
    .from("quiz_attempt_answers")
    .select("answers_json")
    .eq("user_id", dbUser.id)
    .eq("subject_key", payload.subjectKey)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return {};

  return (data.answers_json ?? {}) as Record<string, string>;
}

