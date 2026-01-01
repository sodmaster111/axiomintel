create table if not exists public.content_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  allow_affiliate boolean not null default false,
  default_banner_tag text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists content_settings_user_id_idx on public.content_settings (user_id);
