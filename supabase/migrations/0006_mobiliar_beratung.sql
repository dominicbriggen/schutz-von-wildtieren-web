-- Mobiliar partnership: consultation requests from the private partner page.
--
-- A visitor (farmer, private person or company) requests a free, non-binding
-- consultation with die Mobiliar; the association forwards the lead and, on a
-- qualified conclusion, receives a contribution that funds wildlife projects.
--
-- Trust model identical to project_interests / contact_messages: anonymous
-- visitors may INSERT their own request, but only the admin (profiles.is_admin
-- via is_admin()) can read, manage, export or delete. There is deliberately NO
-- public SELECT policy.

create type mobiliar_request_status as enum (
  'neu', 'kontaktiert', 'termin_vereinbart', 'abgeschlossen', 'abgelehnt'
);

create table mobiliar_requests (
  id uuid primary key default gen_random_uuid(),
  -- 'landwirt' | 'privat' | 'unternehmen'
  customer_type text not null,
  -- Contact
  organization text,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  address text,
  postal_code text,
  city text,
  canton text not null,
  -- Request
  topic text,
  -- 'telefon' | 'email' | 'egal'
  contact_preference text,
  notes text,
  -- Admin workflow
  status mobiliar_request_status not null default 'neu',
  admin_note text,
  created_at timestamptz not null default now()
);

create index idx_mobiliar_requests_created on mobiliar_requests (created_at desc);
create index idx_mobiliar_requests_status on mobiliar_requests (status);

alter table mobiliar_requests enable row level security;

-- Public may submit (INSERT only). No public SELECT: lead data is private.
create policy "mobiliar_insert_public" on mobiliar_requests
  for insert with check (true);
create policy "mobiliar_select_admin" on mobiliar_requests
  for select using (is_admin());
create policy "mobiliar_update_admin" on mobiliar_requests
  for update using (is_admin());
create policy "mobiliar_delete_admin" on mobiliar_requests
  for delete using (is_admin());
