-- Konnect Certify initial schema. Review and adapt policies before production.
create extension if not exists pgcrypto;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  event_type text not null default 'Workshop',
  status text not null default 'draft' check (status in ('draft','published','completed','archived')),
  claim_token_hash text,
  claim_starts_at timestamptz,
  claim_ends_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.certificate_templates (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  name text not null,
  storage_path text not null,
  field_config jsonb not null default '{"name":{"x":0.5,"y":0.56,"fontSize":48,"align":"center"}}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  template_id uuid references public.certificate_templates(id) on delete set null,
  participant_name text not null,
  participant_email text,
  certificate_code text unique not null default upper(encode(gen_random_bytes(8),'hex')),
  file_path text,
  issued_at timestamptz not null default now(),
  revoked_at timestamptz
);

create index if not exists certificates_event_id_idx on public.certificates(event_id);
create index if not exists certificates_code_idx on public.certificates(certificate_code);
create index if not exists events_slug_idx on public.events(slug);

alter table public.events enable row level security;
alter table public.certificate_templates enable row level security;
alter table public.certificates enable row level security;

-- Admin policies intentionally require an authenticated user. Add an admin-role
-- table/claim and tighten these policies before exposing an admin dashboard.
create policy "authenticated admins can manage events"
on public.events for all to authenticated
using (true) with check (true);

create policy "authenticated admins can manage templates"
on public.certificate_templates for all to authenticated
using (true) with check (true);

create policy "authenticated admins can manage certificates"
on public.certificates for all to authenticated
using (true) with check (true);

-- Public verification should be implemented through a narrowly scoped server
-- endpoint or a dedicated security-definer function, not broad table SELECT access.
