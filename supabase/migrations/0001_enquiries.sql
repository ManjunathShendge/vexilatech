-- Project enquiries submitted from /contact.
-- Rows are written only by the server route (service role). RLS is enabled with
-- no policies, so the anon and authenticated roles can neither read nor write.

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null unique,          -- prevents duplicate submissions of the same attempt
  created_at timestamptz not null default now(),
  services text[] not null,
  description text not null,
  website text,
  stage text not null,
  timeline text not null,
  budget text not null,
  name text not null,
  email text not null,
  company text,
  phone text,
  country text not null,
  contact_method text not null,
  privacy_accepted_at timestamptz not null,
  user_agent text,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed'))
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);

alter table public.enquiries enable row level security;
