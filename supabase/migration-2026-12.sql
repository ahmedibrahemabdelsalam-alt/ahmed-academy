-- Academy upgrade (December 2026): sign-up & password reset, manual payments,
-- course sections, intro video, quizzes, certificates, reviews.
-- Safe to run more than once.

-- courses: intro video, prices in several currencies, access length, certificate on/off
alter table public.categories
  add column if not exists intro_link   text,
  add column if not exists prices       jsonb not null default '[]'::jsonb,
  add column if not exists access_days  int,
  add column if not exists cert_enabled boolean not null default true;

-- students: self sign-up and password reset
alter table public.students
  add column if not exists self_registered boolean not null default false,
  add column if not exists reset_hash      text,
  add column if not exists reset_expires   timestamptz;
create unique index if not exists students_email_unique on public.students (lower(email)) where email is not null and email <> '';

-- sections inside a course
create table if not exists public.modules (
  id          bigint generated always as identity primary key,
  category_id bigint not null references public.categories(id) on delete cascade,
  title_ar    text not null,
  title_en    text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);
create index if not exists modules_category_idx on public.modules (category_id, sort_order);
alter table public.items add column if not exists module_id bigint references public.modules(id) on delete set null;
create index if not exists items_module_idx on public.items (module_id);

-- quizzes (questions stored as JSON; answers are graded on the server only)
create table if not exists public.quizzes (
  id          bigint generated always as identity primary key,
  category_id bigint not null references public.categories(id) on delete cascade,
  module_id   bigint references public.modules(id) on delete set null,
  title_ar    text not null,
  title_en    text,
  pass_pct    int not null default 60 check (pass_pct between 1 and 100),
  questions   jsonb not null default '[]'::jsonb,
  sort_order  int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);
create index if not exists quizzes_category_idx on public.quizzes (category_id);

create table if not exists public.quiz_attempts (
  id          bigint generated always as identity primary key,
  student_id  bigint not null references public.students(id) on delete cascade,
  quiz_id     bigint not null references public.quizzes(id) on delete cascade,
  score_pct   int not null,
  passed      boolean not null,
  answers     jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists quiz_attempts_student_idx on public.quiz_attempts (student_id, quiz_id);

-- completion certificates
create table if not exists public.certificates (
  code         text primary key,
  student_id   bigint not null references public.students(id) on delete cascade,
  category_id  bigint not null references public.categories(id) on delete cascade,
  student_name text not null,
  course_name  text not null,
  issued_at    timestamptz not null default now(),
  unique (student_id, category_id)
);
create index if not exists certificates_category_idx on public.certificates (category_id);

-- student reviews
create table if not exists public.reviews (
  id          bigint generated always as identity primary key,
  category_id bigint references public.categories(id) on delete set null,
  student_id  bigint references public.students(id) on delete set null,
  name        text not null,
  rating      int not null check (rating between 1 and 5),
  body        text,
  approved    boolean not null default false,
  featured    boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists reviews_category_idx on public.reviews (category_id);
create unique index if not exists reviews_student_course_unique on public.reviews (student_id, category_id) where student_id is not null;

-- manual payments (transfer + receipt)
create table if not exists public.orders (
  id           bigint generated always as identity primary key,
  student_id   bigint not null references public.students(id) on delete cascade,
  category_id  bigint references public.categories(id) on delete set null,
  course_name  text,
  currency     text not null,
  amount       numeric(12,2) not null,
  method       text,
  reference    text,
  receipt_path text,
  note         text,
  status       text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note   text,
  created_at   timestamptz not null default now(),
  decided_at   timestamptz
);
create index if not exists orders_student_idx on public.orders (student_id);
create index if not exists orders_status_idx on public.orders (status, created_at desc);

-- only the server (secret key) can read/write
alter table public.modules       enable row level security;
alter table public.quizzes       enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.certificates  enable row level security;
alter table public.reviews       enable row level security;
alter table public.orders        enable row level security;

-- portfolio projects ("أعمالي")
create table if not exists public.projects (
  id          bigint generated always as identity primary key,
  title_ar    text not null,
  title_en    text,
  desc_ar     text,
  desc_en     text,
  tags        text,
  link        text,
  image_url   text,
  image_path  text,
  sort_order  int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);
alter table public.projects enable row level security;

-- page visits (for the statistics in the admin panel)
create table if not exists public.visits (
  id          bigint generated always as identity primary key,
  path        text,
  course_id   bigint,
  visitor     text,
  country     text,
  device      text,
  referrer    text,
  created_at  timestamptz not null default now()
);
create index if not exists visits_created_idx on public.visits (created_at desc);
alter table public.visits enable row level security;

-- starting experience timeline (edit it from the admin panel → Settings)
update public.settings set data = data || jsonb_build_object('experience', jsonb_build_array(
  jsonb_build_object('title_ar','مشرف حسابات ومشرف تحليل بيانات','title_en','Accounting & Data Analysis Supervisor','org','الأهلي للخدمات الطبية (AMC)','from','2017-08','to','','desc_ar','تقارير مالية وتشغيلية بـ Excel و Power Query و Power BI وربطها بقواعد البيانات.'),
  jsonb_build_object('title_ar','محلل بيانات ومالي','title_en','Data & Financial Analyst','org','صيدليات صحة أهل مصر','from','2026-06','to','','desc_ar','متابعة الربحية ودقة تسجيل الضرائب والخصومات بـ Power Query.'),
  jsonb_build_object('title_ar','مدير مالي واستشاري ERP (عمل حر)','title_en','Financial Manager & ERP Consultant (freelance)','org','جمعية الديسلكسيا','from','2024-06','to','','desc_ar','إدارة الحسابات واستشارات Dynamics 365.'),
  jsonb_build_object('title_ar','مدرّب','title_en','Instructor','org','منصة بالعلم','from','2026-09','to','','desc_ar','تدريس كورسات Excel و Power Query وتحليل البيانات.')
)) where id = 1 and not (data ? 'experience');
