-- Chạy 1 lần trong Supabase > SQL Editor.
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  role text not null default 'USER' check (role in ('USER','ADMIN')),
  is_blocked boolean not null default false,
  created_at timestamptz not null default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  author_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  category text not null check (category in ('led-screen','charity','coffee-event-offline','ads','gift','transport','special')),
  location_country text not null,
  project_status text not null check (project_status in ('COMPLETED','ONGOING')),
  source_url text not null check (source_url ~* '^https?://'),
  image_url text not null,
  thumb_url text not null,
  moderation_status text not null default 'PENDING' check (moderation_status in ('PENDING','APPROVED','REJECTED')),
  rejection_reason text,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on projects (moderation_status, category, approved_at desc);
create index on projects (author_id, created_at desc);

create table email_logs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete set null,
  recipient_email text not null,
  ok boolean not null,
  sent_at timestamptz not null default now()
);

-- Bật RLS và KHÔNG tạo policy: khoá anon/authenticated không đọc/ghi được gì.
-- Mọi truy cập đi qua server (service role) sau khi đã kiểm tra quyền.
alter table profiles enable row level security;
alter table projects enable row level security;
alter table email_logs enable row level security;

-- Cấp quyền admin (sau khi người đó đã đăng nhập ít nhất 1 lần):
-- update profiles set role = 'ADMIN' where email = 'admin@example.com';
