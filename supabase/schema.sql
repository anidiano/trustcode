-- TrustCode waitlist table
-- Run this in Supabase Dashboard → SQL Editor → New query

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  tool text not null check (tool in ('cursor', 'lovable', 'bolt', 'replit', 'other')),
  created_at timestamptz not null default now(),
  constraint waitlist_signups_email_unique unique (email)
);

create index if not exists waitlist_signups_created_at_idx
  on public.waitlist_signups (created_at desc);

alter table public.waitlist_signups enable row level security;

-- Allow anonymous visitors to submit the waitlist form only (no reads/updates/deletes)
create policy "Anyone can join the waitlist"
  on public.waitlist_signups
  for insert
  to anon, authenticated
  with check (true);
