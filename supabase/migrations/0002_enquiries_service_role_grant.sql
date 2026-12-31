-- Newer Supabase projects no longer grant table privileges to the API roles by default.
-- Only the server (service role / secret key) may touch enquiries; anon and authenticated get nothing.
grant select, insert, update on table public.enquiries to service_role;
revoke all on table public.enquiries from anon, authenticated;
