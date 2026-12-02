-- LEVEL UP 학습 도우미(편입·승급): 학생이 문제마다 남기는 학습 기록(맞힘·틀림·힌트·풀이 본 기록, MISSION에서 고른 「한 문제 다 풀어보기」).
-- 학생은 자기 기록만 읽고 쓰고, 선생님·관리자는 읽기만 한다. 로그인하지 않은 접속(anon)은 아무것도 못 한다. 기존 표와 계정은 바꾸지 않는다.
begin;

create table public.hs_levelup_progress (
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  student text not null check (char_length(student) between 1 and 40),
  unit smallint not null check (unit between 0 and 6),
  item_id text not null check (item_id ~ '^(walk:)?u[0-9]+-[A-Za-z0-9_-]+$' and char_length(item_id) <= 80),
  data jsonb not null default '{}' check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 4000),
  updated_at timestamptz not null default now(),
  primary key (owner_id, item_id)
);

create index hs_levelup_progress_student on public.hs_levelup_progress (student, unit, updated_at desc);

alter table public.hs_levelup_progress enable row level security;
revoke all on public.hs_levelup_progress from public, anon, authenticated;
grant select, insert, delete on public.hs_levelup_progress to authenticated;
grant update (data, updated_at) on public.hs_levelup_progress to authenticated;

create policy levelup_progress_select on public.hs_levelup_progress
for select to authenticated
using (
  exists (select 1 from public.hs_accounts account where account.user_id = (select auth.uid()) and account.active)
  and (
    owner_id = (select auth.uid())
    or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role'), '') in ('admin', 'teacher')
  )
);

create policy levelup_progress_insert on public.hs_levelup_progress
for insert to authenticated
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.hs_accounts account
    where account.user_id = (select auth.uid()) and account.active and account.student = hs_levelup_progress.student
  )
);

create policy levelup_progress_update on public.hs_levelup_progress
for update to authenticated
using (
  owner_id = (select auth.uid())
  and exists (select 1 from public.hs_accounts account where account.user_id = (select auth.uid()) and account.active)
)
with check (owner_id = (select auth.uid()));

create policy levelup_progress_delete on public.hs_levelup_progress
for delete to authenticated
using (
  owner_id = (select auth.uid())
  and exists (select 1 from public.hs_accounts account where account.user_id = (select auth.uid()) and account.active)
);

-- 한 학생이 남길 수 있는 줄 수의 상한(문제 수보다 넉넉하게).
create function public.hs_levelup_progress_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.hs_levelup_progress where owner_id = new.owner_id) >= 1500 then
    raise exception 'TOO_MANY_ROWS' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;
revoke all on function public.hs_levelup_progress_limit() from public, anon, authenticated;

create trigger hs_levelup_progress_limit before insert on public.hs_levelup_progress
for each row execute function public.hs_levelup_progress_limit();

commit;
