-- WHERETO Supabase Schema (Optional Cloud Persistence)
-- Run in Supabase SQL Editor if connecting a live Supabase project.

create table if not exists public.enquiries_and_bookings (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  full_name text not null,
  email text not null,
  mobile text not null,
  destination_slug text not null,
  destination_name text not null,
  departure_date date not null,
  return_date date not null,
  adults integer not null check (adults >= 1),
  children integer not null default 0 check (children >= 0),
  package_tier text not null,
  special_requirements text,
  estimated_total_usd numeric(10, 2) not null,
  status text not null default 'pending_confirmation',
  created_at timestamptz not null default now()
);

create table if not exists public.saved_itineraries (
  id uuid primary key default gen_random_uuid(),
  destination_slug text not null,
  departure_city text not null,
  start_date date not null,
  end_date date not null,
  travellers integer not null,
  budget_tier text not null,
  accommodation_type text not null,
  travel_style text not null,
  preferences jsonb not null default '[]'::jsonb,
  itinerary_payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  guide_edition text not null default '2027',
  created_at timestamptz not null default now()
);

alter table public.enquiries_and_bookings enable row level security;
alter table public.saved_itineraries enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Allow public insert for enquiry submission & newsletter subscription
create policy "Allow public booking enquiry insert"
  on public.enquiries_and_bookings for insert
  with check (true);

create policy "Allow public itinerary save"
  on public.saved_itineraries for insert
  with check (true);

create policy "Allow public newsletter insert"
  on public.newsletter_subscribers for insert
  with check (true);
