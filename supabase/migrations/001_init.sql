
do $$ begin
  create type user_role as enum ('user', 'admin', 'organizer');
exception when duplicate_object then null; end $$;
do $$ begin
  create type registration_status as enum ('pending', 'confirmed', 'cancelled');
exception when duplicate_object then null; end $$;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password text not null,
  role user_role not null default 'user',
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id text primary key,
  title text not null,
  description text,
  location text,
  date timestamptz not null,
  created_by uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists idx_events_date on public.events(date);
create index if not exists idx_events_created_by on public.events(created_by);


create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  event_id text not null references public.events(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  status registration_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique(event_id, user_id)
);
create index if not exists idx_registrations_event on public.registrations(event_id);
create index if not exists idx_registrations_user on public.registrations(user_id);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  event_id text references public.events(id) on delete set null,
  message text not null,
  read_status boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists idx_notifications_user on public.notifications(user_id);
create index if not exists idx_notifications_read on public.notifications(read_status);