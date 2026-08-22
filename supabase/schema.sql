create extension if not exists pgcrypto;

create table if not exists public.chemistry_rooms (
  id uuid primary key default gen_random_uuid(),
  host_member_id uuid not null,
  host_nickname varchar(12) not null,
  created_at timestamptz not null default now()
);

create table if not exists public.chemistry_results (
  room_id uuid not null references public.chemistry_rooms(id) on delete cascade,
  member_id uuid not null,
  nickname varchar(12) not null,
  theme_id text not null check (theme_id in ('pokemon', 'marvel', 'demon-slayer', 'ghibli', 'harry-potter')),
  result_type text not null check (result_type in ('spark', 'anchor', 'brain', 'wild')),
  result_index smallint not null check (result_index between 0 and 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (room_id, member_id, theme_id)
);

create index if not exists idx_chemistry_results_room_updated
on public.chemistry_results (room_id, updated_at desc);

alter table public.chemistry_rooms enable row level security;
alter table public.chemistry_results enable row level security;

revoke all on public.chemistry_rooms from anon, authenticated;
revoke all on public.chemistry_results from anon, authenticated;
grant select, insert, update, delete on public.chemistry_rooms to service_role;
grant select, insert, update, delete on public.chemistry_results to service_role;
