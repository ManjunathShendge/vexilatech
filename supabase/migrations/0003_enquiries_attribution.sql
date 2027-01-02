-- Lead source for each enquiry: first and latest acquisition touch (UTM tags or referring site),
-- the landing page, and the on-site page the visitor came from before /contact.
-- Written by the server route only. Contains no personal data beyond what the enquiry already holds.
-- Until this runs, the route stores enquiries without it (see enquiry-handler.ts).

alter table public.enquiries add column if not exists attribution jsonb;

create index if not exists enquiries_last_source_idx on public.enquiries ((attribution -> 'last' ->> 'source'));
