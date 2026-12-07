-- 모의고사 생성기에서 이름을 정해 저장한 시험지(bank='mock')도 같은 표에 남긴다. 기존 기록과 권한 정책은 바꾸지 않는다.
-- 2026-12-08 사용자 승인 후 운영에 적용.
alter table public.hs_bank_worksheets drop constraint hs_bank_worksheets_bank_check;
alter table public.hs_bank_worksheets add constraint hs_bank_worksheets_bank_check check (bank in ('elementary4', 'testbank', 'mock'));
