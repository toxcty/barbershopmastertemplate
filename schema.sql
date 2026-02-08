-- Create Profiles Table
-- Extends auth.users, stores shop details
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade not null,
  shop_name text not null,
  slug text unique not null,
  theme_colors jsonb default '{}'::jsonb not null,
  contact_info jsonb default '{}'::jsonb not null,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Create Services Table
-- Stores barber services linked to a profile
create table public.services (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  price numeric(10,2) not null,
  duration integer not null, -- Duration in minutes
  description text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Create Portfolio Items Table
-- Stores gallery images linked to a profile
create table public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade not null,
  image_url text not null,
  caption text,
  created_at timestamptz default now() not null
);

-- Create Reviews Table (formerly testimonials)
-- Stores client reviews linked to a profile
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade not null,
  client_name text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  text text not null,
  created_at timestamptz default now() not null
);

-- Enable Row Level Security (RLS) on all tables
alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.reviews enable row level security;

-- RLS Policies for Profiles
create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on public.profiles for update
  using ( auth.uid() = id );

create policy "Users can delete own profile."
  on public.profiles for delete
  using ( auth.uid() = id );

-- RLS Policies for Services
create policy "Services are public."
  on public.services for select
  using ( true );

create policy "Users can modify own services."
  on public.services for all
  using ( auth.uid() = profile_id )
  with check ( auth.uid() = profile_id );

-- RLS Policies for Portfolio Items
create policy "Portfolio items are public."
  on public.portfolio_items for select
  using ( true );

create policy "Users can modify own portfolio."
  on public.portfolio_items for all
  using ( auth.uid() = profile_id )
  with check ( auth.uid() = profile_id );

-- RLS Policies for Reviews
create policy "Reviews are public."
  on public.reviews for select
  using ( true );

create policy "Users can modify own reviews."
  on public.reviews for all
  using ( auth.uid() = profile_id )
  with check ( auth.uid() = profile_id );

-- Create Indexes for foreign keys and common query paths
create index profiles_slug_idx on public.profiles (slug);
create index services_profile_id_idx on public.services (profile_id);
create index portfolio_items_profile_id_idx on public.portfolio_items (profile_id);
create index reviews_profile_id_idx on public.reviews (profile_id);
