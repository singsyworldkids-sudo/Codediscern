-- ============================================
-- CodeDiscern Database Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  audits_used integer not null default 0,
  audits_limit integer not null default 5,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Audits table (stores every audit run)
create table if not exists public.audits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade,
  original_code text not null,
  refactored_code text not null,
  scores jsonb not null,
  issues jsonb not null default '[]'::jsonb,
  summary text,
  language text default 'javascript',
  created_at timestamp with time zone default now()
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

alter table public.profiles enable row level security;
alter table public.audits enable row level security;

-- Profiles: users can only read/update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Audits: users can only see/insert their own audits
create policy "Users can view own audits"
  on public.audits for select
  using (auth.uid() = user_id);

create policy "Users can insert own audits"
  on public.audits for insert
  with check (auth.uid() = user_id);

-- ============================================
-- Trigger: auto-create profile on signup
-- ============================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, plan, audits_used, audits_limit)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    'free',
    0,
    5
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================
-- Function: increment a user's audits_used counter
-- ============================================

create or replace function public.increment_audits_used(uid uuid)
returns void as $$
begin
  update public.profiles
  set audits_used = audits_used + 1,
      updated_at = now()
  where id = uid;
end;
$$ language plpgsql security definer;

-- ============================================
-- Indexes
-- ============================================

create index if not exists audits_user_id_idx on public.audits(user_id);
create index if not exists audits_created_at_idx on public.audits(created_at desc);
