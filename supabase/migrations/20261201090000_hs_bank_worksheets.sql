-- 문제은행에서 학생이 만든 문제지 기록(4학년 유사문제 은행·테스트 문제은행).
-- 문제 전체가 아니라 고른 유형·난이도·문항 수·번호표(seed)와 틀린 번호만 남긴다.
-- 학생은 자기 기록만 읽고 쓰고 지운다. 선생님·관리자는 읽기만 한다. 로그인하지 않은 접속(anon)은 아무것도 못 한다.
-- 기존 표와 계정은 바꾸지 않는다.
begin;

create table public.hs_bank_worksheets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  student text not null check (char_length(student) between 1 and 40),
  bank text not null check (bank in ('elementary4', 'testbank')),
  title text not null check (char_length(title) between 1 and 120),
  question_count smallint not null check (question_count between 1 and 150),
  recipe jsonb not null check (jsonb_typeof(recipe) = 'object' and octet_length(recipe::text) <= 40000),
  wrong smallint[] not null default '{}' check (cardinality(wrong) <= 150),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index hs_bank_worksheets_owner_created on public.hs_bank_worksheets (owner_id, created_at desc);
create index hs_bank_worksheets_student_created on public.hs_bank_worksheets (student, created_at desc);

alter table public.hs_bank_worksheets enable row level security;
revoke all on public.hs_bank_worksheets from public, anon, authenticated;
grant select, insert, delete on public.hs_bank_worksheets to authenticated;
grant update (title, question_count, recipe, wrong, updated_at) on public.hs_bank_worksheets to authenticated;

create policy bank_worksheets_select on public.hs_bank_worksheets
for select to authenticated
using (
  exists (
    select 1 from public.hs_accounts account
    where account.user_id = (select auth.uid()) and account.active
  )
  and (
    owner_id = (select auth.uid())
    or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role'), '') in ('admin', 'teacher')
  )
);

create policy bank_worksheets_insert on public.hs_bank_worksheets
for insert to authenticated
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.hs_accounts account
    where account.user_id = (select auth.uid())
      and account.active and account.student = hs_bank_worksheets.student
  )
);

create policy bank_worksheets_update on public.hs_bank_worksheets
for update to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.hs_accounts account
    where account.user_id = (select auth.uid()) and account.active
  )
)
with check (owner_id = (select auth.uid()));

create policy bank_worksheets_delete on public.hs_bank_worksheets
for delete to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.hs_accounts account
    where account.user_id = (select auth.uid()) and account.active
  )
);

-- 한 학생이 남길 수 있는 기록 수의 상한(화면은 최근 60개만 남기고 오래된 것을 지운다).
create function public.hs_bank_worksheets_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.hs_bank_worksheets where owner_id = new.owner_id) >= 200 then
    raise exception 'TOO_MANY_WORKSHEETS' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;
revoke all on function public.hs_bank_worksheets_limit() from public, anon, authenticated;

create trigger hs_bank_worksheets_limit before insert on public.hs_bank_worksheets
for each row execute function public.hs_bank_worksheets_limit();

commit;
