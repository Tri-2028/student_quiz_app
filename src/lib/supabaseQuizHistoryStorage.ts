import type { QuizAttempt } from "./quizHistoryTypes";
import { supabase } from "./supabaseClient";
import { getOrCreateUserRow } from "./supabaseUsers";

const MAX_HISTORY = 1000;

export async function getQuizHistoryForUser(user: { id: string }): Promise<QuizAttempt[]> {
  const dbUser = await getOrCreateUserRow(user.id);


  const { data: attempts, error } = await supabase
    .from("quiz_results")
    .select(
      "id, subject_key, subject_title, total, correct, wrong, percentage, finished_at, created_at"
    )
    .eq("user_id", dbUser.id)
    .order("created_at", { ascending: false })
    .limit(MAX_HISTORY);

  if (error) throw error;

  type AttemptRow = {
    id: string;
    subject_key: string;
    subject_title: string;
    total: number;
    correct: number;
    wrong: number;
    percentage: number;
    finished_at: string;
    created_at: string;
  };

  return (attempts ?? []).map((a: AttemptRow) => ({
    id: a.id,
    subjectKey: a.subject_key,
    subjectTitle: a.subject_title,
    total: a.total,
    correct: a.correct,
    wrong: a.wrong,
    percentage: a.percentage,
    finishedAt: new Date(a.finished_at).toISOString(),
    createdAt: new Date(a.created_at).toISOString(),
  }));

}

