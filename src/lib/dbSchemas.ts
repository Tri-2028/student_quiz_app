export const supabaseSql = `
-- Users table: store Clerk users (no Supabase Auth)
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text unique not null,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_users_clerk_user_id on users (clerk_user_id);

-- Subjects table (source of truth for your quiz catalog)
create table if not exists subjects (
  key text primary key,
  title text not null,
  description text,
  accent_from text,
  accent_to text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Quiz Results
create table if not exists quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  subject_key text references subjects(key) on delete set null,
  subject_title text not null,
  total integer not null,
  correct integer not null,
  wrong integer not null,
  percentage integer not null,
  finished_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_quiz_results_user_id_created_at on quiz_results (user_id, created_at desc);
create index if not exists idx_quiz_results_subject_key on quiz_results (subject_key);

-- Quiz attempt answers (for Result/Review pages)
-- Stores the user's selected optionId per questionId.
create table if not exists quiz_attempt_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  subject_key text references subjects(key) on delete set null,
  answers_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_quiz_attempt_answers_user_subject_created
  on quiz_attempt_answers (user_id, subject_key, created_at desc);

-- Quiz History (logical alias of quiz_results; kept per existing app types)
create or replace view quiz_history as
select 
  r.id as id,
  r.subject_key as subjectKey,
  r.subject_title as subjectTitle,
  r.total,
  r.correct,
  r.wrong,
  r.percentage,
  r.finished_at as finishedAt,
  r.created_at as createdAt
from quiz_results r;


-- RLS (enable then allow via anon key using service role is better; for dev we allow public read/write)
-- IMPORTANT: You should tighten these rules for production.
-- For development only:
--
-- alter table users enable row level security;
-- alter table subjects enable row level security;
-- alter table quiz_results enable row level security;
--
-- Here we keep default privileges. Configure in Supabase dashboard.
`;

