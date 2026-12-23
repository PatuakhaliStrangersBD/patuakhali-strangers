-- Supabase SQL Editor-এ পুরো SQL একবারে চালাও।
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 20),
  created_at timestamptz not null default now()
);
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 20),
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (char_length(reason) between 1 and 300),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.messages enable row level security;
alter table public.reports enable row level security;
create policy "read profiles" on public.profiles for select to anon, authenticated using (true);
create policy "insert own profile" on public.profiles for insert to authenticated with check (auth.uid()=id);
create policy "update own profile" on public.profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);
create policy "read messages" on public.messages for select to anon, authenticated using (true);
create policy "send as self" on public.messages for insert to authenticated with check (auth.uid()=user_id);
create policy "send reports" on public.reports for insert to authenticated with check (auth.uid()=reporter_id);
alter publication supabase_realtime add table public.messages;
-- Supabase Dashboard > Authentication > Providers > Anonymous Sign-Ins চালু করো।
