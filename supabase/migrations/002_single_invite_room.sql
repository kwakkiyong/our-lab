alter table public.chemistry_rooms
drop column if exists theme_id;

alter table public.chemistry_results
drop constraint if exists chemistry_results_pkey;

alter table public.chemistry_results
add primary key (room_id, member_id, theme_id);
