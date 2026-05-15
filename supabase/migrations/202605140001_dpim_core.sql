create extension if not exists pgcrypto;

create type public.member_role as enum ('pending_member', 'approved_member', 'admin');
create type public.review_status as enum ('draft', 'review', 'published', 'archived');
create type public.match_status as enum ('pending', 'accepted', 'declined');
create type public.pledge_category as enum ('zakat', 'wang', 'kepakaran', 'vendor_produk', 'masa_tenaga');
create type public.pledge_status as enum ('new', 'contacted', 'fulfilled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role public.member_role not null default 'pending_member',
  company text,
  title text,
  avatar_url text,
  created_at timestamptz not null default now(),
  approved_at timestamptz
);

create table public.business_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  company text not null,
  title text,
  phone text,
  email text,
  address text,
  industry text,
  location text,
  offers text[] not null default '{}',
  needs text[] not null default '{}',
  status text not null default 'pending_review',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.business_cards (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text,
  extracted jsonb not null default '{}'::jsonb,
  confidence numeric(4, 3) not null default 0,
  status text not null default 'review',
  duplicate_of uuid references public.business_profiles(id),
  created_at timestamptz not null default now()
);

create table public.match_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  target_profile_id uuid not null references public.profiles(id) on delete cascade,
  purpose text not null,
  status public.match_status not null default 'pending',
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  check (requester_id <> target_profile_id)
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz not null,
  venue text not null,
  media_path text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.event_rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'going',
  created_at timestamptz not null default now(),
  unique (event_id, profile_id)
);

create table public.contribution_pledges (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  category public.pledge_category not null,
  amount numeric(12, 2),
  description text not null,
  status public.pledge_status not null default 'new',
  created_at timestamptz not null default now()
);

create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('tip', 'hadis', 'video')),
  title text not null,
  body text,
  excerpt text,
  source text,
  status public.review_status not null default 'draft',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  published_at timestamptz,
  constraint hadis_source_required check (type <> 'hadis' or status <> 'published' or source is not null)
);

create table public.video_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  youtube_url text not null,
  description text,
  status public.review_status not null default 'review',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_table text,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index business_profiles_search_idx on public.business_profiles using gin (
  to_tsvector('simple', coalesce(name, '') || ' ' || coalesce(company, '') || ' ' || coalesce(industry, '') || ' ' || coalesce(location, ''))
);
create index business_profiles_owner_idx on public.business_profiles(owner_id);
create index business_cards_owner_idx on public.business_cards(owner_id);
create index match_requests_requester_idx on public.match_requests(requester_id);
create index match_requests_target_idx on public.match_requests(target_profile_id);
create index event_rsvps_event_idx on public.event_rsvps(event_id);
create index content_status_idx on public.content_items(status, type);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_approved_member()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('approved_member', 'admin')
  );
$$;

alter table public.profiles enable row level security;
alter table public.business_profiles enable row level security;
alter table public.business_cards enable row level security;
alter table public.match_requests enable row level security;
alter table public.events enable row level security;
alter table public.event_rsvps enable row level security;
alter table public.contribution_pledges enable row level security;
alter table public.content_items enable row level security;
alter table public.video_items enable row level security;
alter table public.audit_logs enable row level security;

create policy "profiles read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy "profiles insert self" on public.profiles
  for insert with check (id = auth.uid());
create policy "profiles update self basic or admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

create policy "approved members read directory" on public.business_profiles
  for select using (public.is_approved_member());
create policy "members manage own business profile" on public.business_profiles
  for all using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

create policy "members manage own cards" on public.business_cards
  for all using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

create policy "members read own matches" on public.match_requests
  for select using (requester_id = auth.uid() or target_profile_id = auth.uid() or public.is_admin());
create policy "approved members create match requests" on public.match_requests
  for insert with check (requester_id = auth.uid() and public.is_approved_member());
create policy "target or admin respond to match" on public.match_requests
  for update using (target_profile_id = auth.uid() or public.is_admin())
  with check (target_profile_id = auth.uid() or public.is_admin());

create policy "approved members read events" on public.events
  for select using (public.is_approved_member());
create policy "admin manages events" on public.events
  for all using (public.is_admin()) with check (public.is_admin());

create policy "members manage own rsvp" on public.event_rsvps
  for all using (profile_id = auth.uid() or public.is_admin())
  with check (profile_id = auth.uid() or public.is_admin());

create policy "members create own pledges" on public.contribution_pledges
  for insert with check (profile_id = auth.uid() and public.is_approved_member());
create policy "members read own pledges admin all" on public.contribution_pledges
  for select using (profile_id = auth.uid() or public.is_admin());
create policy "admin updates pledges" on public.contribution_pledges
  for update using (public.is_admin()) with check (public.is_admin());

create policy "members read published content" on public.content_items
  for select using (status = 'published' or public.is_admin());
create policy "admin manages content" on public.content_items
  for all using (public.is_admin()) with check (public.is_admin());

create policy "members read published videos" on public.video_items
  for select using (status = 'published' or public.is_admin());
create policy "admin manages videos" on public.video_items
  for all using (public.is_admin()) with check (public.is_admin());

create policy "admin reads audit logs" on public.audit_logs
  for select using (public.is_admin());
create policy "admin writes audit logs" on public.audit_logs
  for insert with check (public.is_admin());

insert into storage.buckets (id, name, public)
values
  ('business-card-images', 'business-card-images', false),
  ('content-media', 'content-media', false),
  ('event-media', 'event-media', false)
on conflict (id) do nothing;

create policy "members upload own card images" on storage.objects
  for insert with check (
    bucket_id = 'business-card-images'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
create policy "members read own card images admin all" on storage.objects
  for select using (
    bucket_id = 'business-card-images'
    and (auth.uid()::text = (storage.foldername(name))[1] or public.is_admin())
  );
create policy "admin manages content and event media" on storage.objects
  for all using (
    bucket_id in ('content-media', 'event-media') and public.is_admin()
  )
  with check (
    bucket_id in ('content-media', 'event-media') and public.is_admin()
  );
