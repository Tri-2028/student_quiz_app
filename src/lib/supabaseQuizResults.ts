import { supabase } from "./supabaseClient";
import type { QuizAttempt } from "./quizHistoryTypes";
import { getOrCreateUserRow } from "./supabaseUsers";

export async function insertQuizResult(payload: {
  clerkUserId: string;
  subjectKey: string;
  subjectTitle: string;
  total: number;
  correct: number;
  wrong: number;
  percentage: number;
  finishedAtIso: string;
}): Promise<QuizAttempt> {
  const dbUser = await getOrCreateUserRow(payload.clerkUserId);


  const { data, error } = await supabase
    .from("quiz_results")
    .insert({
      user_id: dbUser.id,
      subject_key: payload.subjectKey,
      subject_title: payload.subjectTitle,
      total: payload.total,
      correct: payload.correct,
      wrong: payload.wrong,
      percentage: payload.percentage,
      finished_at: payload.finishedAtIso,
      created_at: payload.finishedAtIso,
    })
    .select("*")
    .single();

  if (error) throw error;

  const attempt: QuizAttempt = {
    id: data.id,
    subjectKey: data.subject_key,
    subjectTitle: data.subject_title,
    total: data.total,
    correct: data.correct,
    wrong: data.wrong,
    percentage: data.percentage,
    finishedAt: new Date(data.finished_at).toISOString(),
    createdAt: new Date(data.created_at).toISOString(),
  };

  return attempt;
}

