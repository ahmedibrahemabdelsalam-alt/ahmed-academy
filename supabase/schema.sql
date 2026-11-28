-- Already applied to your Supabase project "ahmed-portfolio".
-- Keep this file only if you ever need to rebuild the database from scratch
-- (Supabase → SQL Editor → New query → paste → Run).

create table if not exists public.categories (
  id          bigint generated always as identity primary key,
  slug        text unique not null,
  name_ar     text not null,
  name_en     text not null,
  desc_ar     text,
  desc_en     text,
  icon        text default '📘',
  color       text default '#107c41',
  price       text,
  level_ar    text,
  level_en    text,
  cover_url   text,
  cover_path  text,
  sort_order  int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.items (
  id           bigint generated always as identity primary key,
  section      text not null check (section in ('video','template')),
  category_id  bigint references public.categories(id) on delete set null,
  title_ar     text,
  title_en     text,
  desc_ar      text,
  desc_en      text,
  link         text,
  file_url     text,
  file_path    text,
  thumb_url    text,
  thumb_path   text,
  price        text,
  duration     text,
  is_free      boolean not null default false,
  published    boolean not null default true,
  sort_order   int not null default 0,
  views        int not null default 0,
  created_at   timestamptz not null default now()
);
create index if not exists items_section_cat_idx on public.items (section, category_id, sort_order);

create table if not exists public.requests (
  id          bigint generated always as identity primary key,
  item_id     bigint references public.items(id) on delete set null,
  category_id bigint references public.categories(id) on delete set null,
  item_title  text,
  name        text not null,
  phone       text not null,
  message     text,
  status      text not null default 'new' check (status in ('new','contacted','done')),
  created_at  timestamptz not null default now()
);
create index if not exists requests_item_idx on public.requests (item_id);
create index if not exists requests_cat_idx on public.requests (category_id);

create table if not exists public.settings (
  id    int primary key default 1,
  data  jsonb not null default '{}'::jsonb,
  constraint settings_single_row check (id = 1)
);

-- Only the server (secret key) can read/write. No public policies on purpose.
alter table public.categories enable row level security;
alter table public.items      enable row level security;
alter table public.requests   enable row level security;
alter table public.settings   enable row level security;

create or replace function public.increment_views(item bigint)
returns void language sql security definer set search_path = public as $$
  update public.items set views = views + 1 where id = item and published;
$$;
revoke all on function public.increment_views(bigint) from public, anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit)
values ('portfolio', 'portfolio', true, 52428800)
on conflict (id) do nothing;

-- Starter courses
insert into public.categories (slug,name_ar,name_en,desc_ar,desc_en,icon,color,level_ar,level_en,sort_order) values
('excel','كورس Excel','Excel Course','من الصفر لحد الداشبوردات: الدوال، الـ Pivot، والتحليل.','From zero to dashboards: formulas, PivotTables and analysis.','📊','#107c41','من المبتدئ للمحترف','Beginner → Advanced',1),
('power-bi','كورس Power BI','Power BI Course','تقارير وداشبوردات تفاعلية بـ Power Query و DAX.','Interactive reports and dashboards with Power Query and DAX.','📈','#c99a00','متوسط','Intermediate',2),
('dynamics','كورس Dynamics','Dynamics Course','استخراج وتحليل بيانات Microsoft Dynamics وتقاريرها.','Extracting and analyzing Microsoft Dynamics data and reports.','🏢','#0f6cbd','متوسط','Intermediate',3),
('hr','كورس Excel للـ HR','Excel for HR','المرتبات، الحضور والانصراف، وتقارير الموارد البشرية.','Payroll, attendance and HR reporting in Excel.','👥','#8e44ad','كل المستويات','All levels',4),
('databases','ربط قواعد البيانات','Database Connections','ربط Excel و Power BI بـ SQL Server وقواعد البيانات وتحديث التقارير أوتوماتيك.','Connect Excel & Power BI to SQL Server and auto-refresh reports.','🗄️','#d35400','متقدم','Advanced',5)
on conflict (slug) do nothing;

insert into public.settings (id, data) values (1, '{
  "name_ar": "أحمد إبراهيم", "name_en": "Ahmed Ibrahim",
  "title_ar": "متخصص Excel و Power BI و Dynamics ومدرّب",
  "title_en": "Excel, Power BI & Dynamics Specialist and Trainer",
  "bio_ar": "بحوّل البيانات المعقدة لتقارير وداشبوردات واضحة، وبعلّمك تعمل ده بنفسك.",
  "bio_en": "I turn messy data into clear reports and dashboards — and teach you to do it yourself.",
  "skills": ["Excel","Power Query","Power BI","DAX","Dynamics","SQL Server","Google Apps Script"],
  "stats": {"students": "", "years": ""},
  "email": "", "linkedin": "", "youtube": "", "github": "", "whatsapp": ""
}'::jsonb) on conflict (id) do nothing;

-- ===== Learning platform (students, subscriptions, live sessions) =====
alter table public.categories
  add column if not exists group_ar text, add column if not exists group_en text,
  add column if not exists is_free boolean not null default false,
  add column if not exists visibility text not null default 'public',
  add column if not exists outcomes_ar text, add column if not exists outcomes_en text;
alter table public.categories drop constraint if exists categories_visibility_check;
alter table public.categories add constraint categories_visibility_check check (visibility in ('public','members'));
alter table public.items add column if not exists file_name text;

create table if not exists public.students (
  id bigint generated always as identity primary key,
  username text unique not null check (username ~ '^[a-z0-9._-]{3,40}$'),
  password_hash text not null, name text not null, phone text, email text, notes text,
  active boolean not null default true, token_version int not null default 0,
  last_login timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.enrollments (
  student_id bigint not null references public.students(id) on delete cascade,
  category_id bigint not null references public.categories(id) on delete cascade,
  expires_at timestamptz, created_at timestamptz not null default now(),
  primary key (student_id, category_id)
);
create index if not exists enrollments_category_idx on public.enrollments (category_id);
create table if not exists public.progress (
  student_id bigint not null references public.students(id) on delete cascade,
  item_id bigint not null references public.items(id) on delete cascade,
  created_at timestamptz not null default now(), primary key (student_id, item_id)
);
create index if not exists progress_item_idx on public.progress (item_id);
create table if not exists public.sessions (
  id bigint generated always as identity primary key,
  category_id bigint references public.categories(id) on delete cascade,
  title_ar text, title_en text, starts_at timestamptz not null,
  duration_min int not null default 60, link text, notes_ar text, notes_en text,
  published boolean not null default true, created_at timestamptz not null default now()
);
create index if not exists sessions_starts_idx on public.sessions (starts_at);
create index if not exists sessions_category_idx on public.sessions (category_id);
alter table public.students enable row level security;
alter table public.enrollments enable row level security;
alter table public.progress enable row level security;
alter table public.sessions enable row level security;
insert into storage.buckets (id, name, public, file_size_limit) values ('private', 'private', false, 52428800) on conflict (id) do nothing;

-- ===== Category tree (topics) =====
create table if not exists public.topics (
  id bigint generated always as identity primary key,
  parent_id bigint references public.topics(id) on delete restrict,
  name_ar text not null, name_en text, desc_ar text, desc_en text,
  icon text default '📁', sort_order int not null default 0,
  published boolean not null default true, created_at timestamptz not null default now(),
  constraint topics_not_own_parent check (parent_id is null or parent_id <> id)
);
create index if not exists topics_parent_idx on public.topics (parent_id);
alter table public.topics enable row level security;
alter table public.categories add column if not exists topic_id bigint references public.topics(id) on delete set null;
create index if not exists categories_topic_idx on public.categories (topic_id);
