-- ============================================================
-- ReviewQR / Cafe Project — Supabase Schema + RLS Policies
-- Run this in Supabase > SQL Editor after pasting into the file
-- ============================================================

-- 1. EXTENSIONS
create extension if not exists "uuid-ossp";

-- 2. TABLES

-- Businesses: one row per cafe/restaurant
create table public.businesses (
  id              uuid primary key default uuid_generate_v4(),
  owner_id        uuid references auth.users(id) on delete cascade not null,
  name            text not null,
  slug            text unique not null,
  google_place_id text,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now(),
  constraint slug_format check (slug ~ '^[a-z0-9][a-z0-9\-]*[a-z0-9]$')
);

-- Keywords: the tappable chips, customizable per business
create table public.keywords (
  id          uuid primary key default uuid_generate_v4(),
  business_id uuid references public.businesses(id) on delete cascade not null,
  text        text not null,
  is_active   boolean default true,
  sort_order  int default 0,
  created_at  timestamptz default now()
);

-- Feedback: captures ALL ratings (both public-bound and private)
create table public.feedback (
  id                uuid primary key default uuid_generate_v4(),
  business_id       uuid references public.businesses(id) on delete cascade not null,
  rating            int not null check (rating >= 1 and rating <= 5),
  selected_keywords text[] default '{}',
  feedback_text     text,
  created_at        timestamptz default now()
);

-- 3. INDEXES
create index idx_businesses_slug       on public.businesses(slug);
create index idx_businesses_owner      on public.businesses(owner_id);
create index idx_keywords_business     on public.keywords(business_id);
create index idx_keywords_active       on public.keywords(business_id, is_active);
create index idx_feedback_business     on public.feedback(business_id);
create index idx_feedback_created      on public.feedback(business_id, created_at desc);
create index idx_feedback_rating       on public.feedback(business_id, rating);

-- 4. AUTO-UPDATE updated_at TRIGGER
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_businesses_updated_at
  before update on public.businesses
  for each row execute function public.set_updated_at();

-- 5. ROW LEVEL SECURITY
alter table public.businesses enable row level security;
alter table public.keywords   enable row level security;
alter table public.feedback   enable row level security;

-- BUSINESSES policies
create policy "Owners can view own businesses"
  on public.businesses for select
  using (owner_id = auth.uid());

create policy "Owners can create businesses"
  on public.businesses for insert
  with check (owner_id = auth.uid());

create policy "Owners can update own businesses"
  on public.businesses for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "Owners can delete own businesses"
  on public.businesses for delete
  using (owner_id = auth.uid());

-- KEYWORDS policies
create policy "Owners can view own keywords"
  on public.keywords for select
  using (business_id in (select id from public.businesses where owner_id = auth.uid()));

create policy "Owners can insert own keywords"
  on public.keywords for insert
  with check (business_id in (select id from public.businesses where owner_id = auth.uid()));

create policy "Owners can update own keywords"
  on public.keywords for update
  using (business_id in (select id from public.businesses where owner_id = auth.uid()));

create policy "Owners can delete own keywords"
  on public.keywords for delete
  using (business_id in (select id from public.businesses where owner_id = auth.uid()));

-- FEEDBACK policies
create policy "Anyone can submit feedback"
  on public.feedback for insert
  with check (true);

create policy "Owners can view own feedback"
  on public.feedback for select
  using (business_id in (select id from public.businesses where owner_id = auth.uid()));

create policy "Owners can delete own feedback"
  on public.feedback for delete
  using (business_id in (select id from public.businesses where owner_id = auth.uid()));

-- 6. PUBLIC-FACING FUNCTION (for /r/:slug page)
create or replace function public.get_public_business(p_slug text)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_business record;
  v_keywords json;
begin
  select id, name, slug, google_place_id
  into v_business
  from public.businesses
  where slug = p_slug
  limit 1;

  if not found then
    return null;
  end if;

  select coalesce(
    json_agg(
      json_build_object('id', k.id, 'text', k.text)
      order by k.sort_order asc
    ),
    '[]'::json
  )
  into v_keywords
  from public.keywords k
  where k.business_id = v_business.id
    and k.is_active = true;

  return json_build_object(
    'name',             v_business.name,
    'slug',             v_business.slug,
    'google_place_id',  v_business.google_place_id,
    'keywords',         v_keywords
  );
end;
$$;