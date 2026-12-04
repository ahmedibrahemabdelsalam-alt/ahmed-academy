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

-- portfolio projects (works)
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

-- starting experience timeline (edit it from the admin panel -> Settings)
update public.settings set data = data || jsonb_build_object('experience', jsonb_build_array(
  jsonb_build_object('title_ar',U&'\0645\0634\0631\0641 \062d\0633\0627\0628\0627\062a \0648\0645\0634\0631\0641 \062a\062d\0644\064a\0644 \0628\064a\0627\0646\0627\062a','title_en','Accounting & Data Analysis Supervisor','org',U&'\0627\0644\0623\0647\0644\064a \0644\0644\062e\062f\0645\0627\062a \0627\0644\0637\0628\064a\0629 (AMC)','from','2017-08','to','','desc_ar',U&'\062a\0642\0627\0631\064a\0631 \0645\0627\0644\064a\0629 \0648\062a\0634\063a\064a\0644\064a\0629 \0628\0640 Excel \0648 Power Query \0648 Power BI \0648\0631\0628\0637\0647\0627 \0628\0642\0648\0627\0639\062f \0627\0644\0628\064a\0627\0646\0627\062a.'),
  jsonb_build_object('title_ar',U&'\0645\062d\0644\0644 \0628\064a\0627\0646\0627\062a \0648\0645\0627\0644\064a','title_en','Data & Financial Analyst','org',U&'\0635\064a\062f\0644\064a\0627\062a \0635\062d\0629 \0623\0647\0644 \0645\0635\0631','from','2026-06','to','','desc_ar',U&'\0645\062a\0627\0628\0639\0629 \0627\0644\0631\0628\062d\064a\0629 \0648\062f\0642\0629 \062a\0633\062c\064a\0644 \0627\0644\0636\0631\0627\0626\0628 \0648\0627\0644\062e\0635\0648\0645\0627\062a \0628\0640 Power Query.'),
  jsonb_build_object('title_ar',U&'\0645\062f\064a\0631 \0645\0627\0644\064a \0648\0627\0633\062a\0634\0627\0631\064a ERP (\0639\0645\0644 \062d\0631)','title_en','Financial Manager & ERP Consultant (freelance)','org',U&'\062c\0645\0639\064a\0629 \0627\0644\062f\064a\0633\0644\0643\0633\064a\0627','from','2024-06','to','','desc_ar',U&'\0625\062f\0627\0631\0629 \0627\0644\062d\0633\0627\0628\0627\062a \0648\0627\0633\062a\0634\0627\0631\0627\062a Dynamics 365.'),
  jsonb_build_object('title_ar',U&'\0645\062f\0631\0651\0628','title_en','Instructor','org',U&'\0645\0646\0635\0629 \0628\0627\0644\0639\0644\0645','from','2026-09','to','','desc_ar',U&'\062a\062f\0631\064a\0633 \0643\0648\0631\0633\0627\062a Excel \0648 Power Query \0648\062a\062d\0644\064a\0644 \0627\0644\0628\064a\0627\0646\0627\062a.')
)) where id = 1 and not (data ? 'experience');
