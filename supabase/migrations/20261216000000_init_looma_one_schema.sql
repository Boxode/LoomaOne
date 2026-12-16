-- Looma One — Core Supabase Database Schema
-- Project: Boxode / Looma One (getlooma.one)
-- Security: Strict RLS on every public table, private trigger schema,
--           read-only client access to billing/credits (server/webhook-only writes).

-- 1. Private schema for internal trigger functions (not exposed via PostgREST Data API)
create schema if not exists private;

-- 2. Shared updated_at trigger function
create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- TABLE 1: public.profiles (1:1 with auth.users)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  preferred_locale text not null default 'en'
    check (preferred_locale in ('en', 'es-MX')),
  plan_tier text not null default 'free'
    check (plan_tier in ('free', 'basic', 'pro', 'enterprise')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Users can update their own profile metadata"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Prevent authenticated users from escalating their own plan_tier via client API
revoke update on public.profiles from authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, avatar_url, preferred_locale) on public.profiles to authenticated;

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row
  execute function private.set_updated_at();

-- ============================================================================
-- TABLE 2: public.credit_wallets (Looma Studio AI credits balance)
-- ============================================================================
create table if not exists public.credit_wallets (
  user_id uuid primary key references auth.users (id) on delete cascade,
  monthly_credits_balance integer not null default 0
    check (monthly_credits_balance >= 0),
  pack_credits_balance integer not null default 0
    check (pack_credits_balance >= 0),
  billing_cycle text not null default 'monthly'
    check (billing_cycle in ('monthly', 'annual')),
  renews_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.credit_wallets enable row level security;

-- Read-only for authenticated users; mutations happen exclusively via backend/webhooks (service_role)
create policy "Users can view their own credit wallet"
  on public.credit_wallets
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

revoke insert, update, delete on public.credit_wallets from anon, authenticated;
grant select on public.credit_wallets to authenticated;

create trigger trg_credit_wallets_updated_at
  before update on public.credit_wallets
  for each row
  execute function private.set_updated_at();

-- ============================================================================
-- TABLE 3: public.credit_ledger (Immutable AI credit transaction history)
-- ============================================================================
create table if not exists public.credit_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  delta integer not null check (delta <> 0),
  source text not null
    check (source in ('plan_grant', 'pack_purchase', 'studio_video', 'studio_image', 'studio_text', 'refund', 'adjustment')),
  model_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_credit_ledger_user_created_at
  on public.credit_ledger (user_id, created_at desc);

alter table public.credit_ledger enable row level security;

create policy "Users can view their own credit ledger"
  on public.credit_ledger
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

revoke insert, update, delete on public.credit_ledger from anon, authenticated;
grant select on public.credit_ledger to authenticated;

-- ============================================================================
-- TABLE 4: public.subscriptions (Active Looma One / Studio subscriptions)
-- ============================================================================
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  provider text not null default 'stripe'
    check (provider in ('stripe', 'manual', 'enterprise')),
  provider_customer_id text,
  provider_subscription_id text unique,
  plan_tier text not null default 'free'
    check (plan_tier in ('free', 'basic', 'pro', 'enterprise')),
  billing_interval text not null default 'monthly'
    check (billing_interval in ('monthly', 'annual')),
  status text not null default 'active'
    check (status in ('trialing', 'active', 'past_due', 'canceled', 'incomplete')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_subscriptions_provider_customer_id
  on public.subscriptions (provider_customer_id)
  where provider_customer_id is not null;

alter table public.subscriptions enable row level security;

create policy "Users can view their own subscription"
  on public.subscriptions
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

revoke insert, update, delete on public.subscriptions from anon, authenticated;
grant select on public.subscriptions to authenticated;

create trigger trg_subscriptions_updated_at
  before update on public.subscriptions
  for each row
  execute function private.set_updated_at();

-- ============================================================================
-- TABLE 5: public.desktop_devices (Linked Looma One / Docs desktop installs)
-- ============================================================================
create table if not exists public.desktop_devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  device_name text not null,
  platform text not null
    check (platform in ('win-x64', 'mac-universal', 'linux-x64')),
  app_version text not null,
  last_seen_at timestamptz not null default now(),
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_desktop_devices_user_last_seen
  on public.desktop_devices (user_id, last_seen_at desc);

alter table public.desktop_devices enable row level security;

create policy "Users can view their own desktop devices"
  on public.desktop_devices
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can register their own desktop devices"
  on public.desktop_devices
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own desktop devices"
  on public.desktop_devices
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own desktop devices"
  on public.desktop_devices
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.desktop_devices to authenticated;

-- ============================================================================
-- TRIGGER: Auto-provision profile + credit wallet on every new signup
-- (Works for Email/Password, Google, GitHub, and Microsoft OAuth)
-- ============================================================================
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_full_name text;
  v_avatar_url text;
begin
  v_full_name := coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    split_part(coalesce(new.email, ''), '@', 1)
  );
  v_avatar_url := coalesce(
    new.raw_user_meta_data ->> 'avatar_url',
    new.raw_user_meta_data ->> 'picture'
  );

  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, nullif(v_full_name, ''), nullif(v_avatar_url, ''))
  on conflict (id) do nothing;

  insert into public.credit_wallets (user_id, monthly_credits_balance, pack_credits_balance)
  values (new.id, 0, 0)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

revoke all on function private.handle_new_user() from public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function private.handle_new_user();

-- ============================================================================
-- TABLE 6: public.auth_security_events (Audit log for password & auth events)
-- Note: Password hashes (bcrypt + per-user salt) and recovery tokens are
--       managed natively inside Supabase's private `auth.users` schema and
--       must NEVER be stored in `public.*`.
-- ============================================================================
create table if not exists public.auth_security_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  event_type text not null
    check (event_type in ('password_reset_requested', 'password_changed', 'oauth_linked', 'device_revoked', 'sign_out_all')),
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_auth_security_events_user_created_at
  on public.auth_security_events (user_id, created_at desc);

alter table public.auth_security_events enable row level security;

create policy "Users can view their own auth security events"
  on public.auth_security_events
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

revoke insert, update, delete on public.auth_security_events from anon, authenticated;
grant select on public.auth_security_events to authenticated;
