create table if not exists public.generated_content (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  prompt text not null,
  provider text,
  model text,
  output text,
  created_at timestamptz not null default now()
);

create index if not exists generated_content_user_id_idx on public.generated_content (user_id);
