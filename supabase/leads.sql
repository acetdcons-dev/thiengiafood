-- Bảng lưu yêu cầu tư vấn từ web thiengiafood.com
-- Chạy 1 lần trong Supabase: SQL Editor > New query > dán toàn bộ > Run
create table if not exists public.leads (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  name          text not null,
  phone         text not null,
  event_date    text not null,
  area          text not null,
  event_type    text not null,
  guest_count   text not null,
  budget        text,
  selected_menu text,
  dish_changes  text,
  note          text,
  page_url      text,
  status        text not null default 'moi'
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Bật RLS và KHÔNG tạo policy nào: khách trên web không đọc/ghi trực tiếp được.
-- Chỉ API của web (dùng secret key trên Vercel) mới ghi vào được.
alter table public.leads enable row level security;

-- Cấp quyền cho secret key (service_role) dùng bảng qua Data API.
-- Cần khi dự án tắt "Grant API access to new tables automatically".
-- Không cấp cho anon/authenticated: khách ngoài không chạm được bảng.
grant usage on schema public to service_role;
grant select, insert, update, delete on public.leads to service_role;
