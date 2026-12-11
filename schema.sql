-- Philologia (Lingora) Supabase Schema
-- Supabase Dashboard -> SQL Editor icerisine yapistirip calistirin.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Learner',
  xp integer not null default 0,
  weekly_xp integer not null default 0,
  streak integer not null default 1,
  active_lang text not null default 'es',
  friend_code text unique,
  daily_quests_sync jsonb not null default '{}'::jsonb,
  user_state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Mevcut tablolar icin guvenli kolon eklemeleri
alter table public.profiles add column if not exists weekly_xp integer not null default 0;
alter table public.profiles add column if not exists friend_code text unique;
alter table public.profiles add column if not exists daily_quests_sync jsonb not null default '{}'::jsonb;

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

drop policy if exists "Users can delete own profile" on public.profiles;
create policy "Users can delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- Arkadaslik tablosu
create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  friend_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, friend_id)
);

alter table public.friendships enable row level security;

drop policy if exists "Users can view own friendships" on public.friendships;
create policy "Users can view own friendships"
  on public.friendships for select
  using (auth.uid() = user_id or auth.uid() = friend_id);

drop policy if exists "Users can add friendships" on public.friendships;
create policy "Users can add friendships"
  on public.friendships for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can remove own friendships" on public.friendships;
create policy "Users can remove own friendships"
  on public.friendships for delete
  using (auth.uid() = user_id);

-- Haftalik Lig siralamasi icin herkese acik salt-okunur gorunum (hassas alanlar haric)
create or replace view public.weekly_leaderboard as
  select id, display_name, weekly_xp, xp, streak, active_lang, friend_code
  from public.profiles
  order by weekly_xp desc, xp desc
  limit 50;

-- Haftalik Lig RPC fonksiyonu
create or replace function public.get_weekly_league(p_limit integer default 30)
returns table (
  id uuid,
  display_name text,
  weekly_xp integer,
  xp integer,
  streak integer,
  active_lang text,
  friend_code text
)
language sql
security definer
set search_path = public
as $$
  select p.id, p.display_name, p.weekly_xp, p.xp, p.streak, p.active_lang, p.friend_code
  from public.profiles p
  order by p.weekly_xp desc, p.xp desc
  limit greatest(1, least(p_limit, 100));
$$;

grant execute on function public.get_weekly_league(integer) to anon, authenticated;

-- Arkadas kodu ile arkadas ekleme RPC fonksiyonu
create or replace function public.add_friend_by_code(p_code text)
returns table (
  id uuid,
  display_name text,
  weekly_xp integer,
  xp integer,
  streak integer,
  active_lang text,
  friend_code text
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_friend public.profiles%rowtype;
begin
  select * into v_friend
  from public.profiles
  where upper(trim(friend_code)) = upper(trim(p_code))
  limit 1;

  if not found then
    raise exception 'Friend code not found';
  end if;

  if v_friend.id = auth.uid() then
    raise exception 'Cannot add yourself';
  end if;

  insert into public.friendships (user_id, friend_id)
  values (auth.uid(), v_friend.id)
  on conflict (user_id, friend_id) do nothing;

  return query
  select v_friend.id, v_friend.display_name, v_friend.weekly_xp, v_friend.xp, v_friend.streak, v_friend.active_lang, v_friend.friend_code;
end;
$$;

grant execute on function public.add_friend_by_code(text) to authenticated;

-- Arkadas listesi RPC fonksiyonu
create or replace function public.get_my_friends()
returns table (
  id uuid,
  display_name text,
  weekly_xp integer,
  xp integer,
  streak integer,
  active_lang text,
  friend_code text
)
language sql
security definer
set search_path = public
as $$
  select p.id, p.display_name, p.weekly_xp, p.xp, p.streak, p.active_lang, p.friend_code
  from public.friendships f
  join public.profiles p on p.id = f.friend_id
  where f.user_id = auth.uid()
  order by p.weekly_xp desc, p.xp desc;
$$;

grant execute on function public.get_my_friends() to authenticated;

-- Apple App Store Guideline 5.1.1(v) geregi uygulama ici "Hesabi Sil" RPC fonksiyonu
create or replace function public.delete_user_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.profiles where id = auth.uid();
  delete from public.users where id = auth.uid();
end;
$$;

grant execute on function public.delete_user_account() to authenticated;

-- Custom Backend API (api/auth/* & api/user/sync) Tablosu (Service Role Key ile kullanilir)
create table if not exists public.philologia_accounts (
  email text primary key,
  username text not null,
  username_lower text not null unique,
  password_hash text not null,
  avatar text not null default '🦊',
  email_verified boolean not null default true,
  consent_accepted boolean not null default true,
  consent_accepted_at timestamptz not null default now(),
  user_state jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.philologia_accounts enable row level security;
