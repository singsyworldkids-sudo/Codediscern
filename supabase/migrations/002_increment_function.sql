-- ============================================
-- CodeDiscern Migration 002
-- Run this if you already ran 001_init.sql
-- Adds: increment_audits_used() RPC function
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
