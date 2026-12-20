create type public.app_role as enum ('admin');
create type public.plan_type as enum ('free', 'pro');
create type public.kit_type as enum ('couple', 'small_family', 'large_family', 'custom');
create type public.quote_status as enum ('Novo Lead', 'Em Cotação', 'Orçamento Enviado', 'Fechado', 'Cancelado');
create type public.delivery_status as enum ('Agendada', 'Em Rota', 'Entregue');
create type public.message_status as enum ('pending', 'processing', 'accepted', 'sent', 'delivered', 'read', 'failed', 'cancelled');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
create index user_roles_user_id_idx on public.user_roles (user_id);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create policy "Users read own roles and admins read all"
on public.user_roles for select to authenticated
using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "Users read own profile and admins read all"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Users create own profile"
on public.profiles for insert to authenticated
with check (id = (select auth.uid()));
create policy "Users update own profile and admins update all"
on public.profiles for update to authenticated
using (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')))
with check (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'))
  on conflict (id) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  whatsapp text not null,
  neighborhood text not null,
  address text,
  plan public.plan_type not null default 'free',
  is_recurring boolean not null default false,
  whatsapp_consent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index customers_whatsapp_idx on public.customers (whatsapp);
grant select, insert, update, delete on public.customers to authenticated;
grant all on public.customers to service_role;
alter table public.customers enable row level security;
create policy "Admins manage customers"
on public.customers for all to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  whatsapp text not null,
  neighborhood text not null,
  plan public.plan_type not null default 'free',
  kit public.kit_type not null default 'custom',
  is_recurring boolean not null default false,
  whatsapp_consent_at timestamptz,
  status public.quote_status not null default 'Novo Lead',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index quote_requests_customer_id_idx on public.quote_requests (customer_id, created_at desc);
create index quote_requests_status_created_idx on public.quote_requests (status, created_at desc);
create index quote_requests_created_idx on public.quote_requests (created_at desc, id);
grant select, insert, update, delete on public.quote_requests to authenticated;
grant all on public.quote_requests to service_role;
alter table public.quote_requests enable row level security;
create policy "Admins manage quote requests"
on public.quote_requests for all to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.quote_request_items (
  id uuid primary key default gen_random_uuid(),
  quote_request_id uuid not null references public.quote_requests(id) on delete cascade,
  product_name text not null,
  quantity numeric(10,2) not null,
  unit text not null default 'un',
  notes text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint quote_request_items_quantity_positive check (quantity > 0 and quantity <= 9999)
);
create index quote_request_items_request_idx on public.quote_request_items (quote_request_id, sort_order);
grant select, insert, update, delete on public.quote_request_items to authenticated;
grant all on public.quote_request_items to service_role;
alter table public.quote_request_items enable row level security;
create policy "Admins manage quote request items"
on public.quote_request_items for all to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.deliveries (
  id uuid primary key default gen_random_uuid(),
  quote_request_id uuid not null references public.quote_requests(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  scheduled_for timestamptz not null,
  address text not null,
  neighborhood text not null,
  partner_market text not null,
  status public.delivery_status not null default 'Agendada',
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index deliveries_customer_idx on public.deliveries (customer_id, scheduled_for desc);
create index deliveries_request_idx on public.deliveries (quote_request_id);
create index deliveries_status_schedule_idx on public.deliveries (status, scheduled_for);
grant select, insert, update, delete on public.deliveries to authenticated;
grant all on public.deliveries to service_role;
alter table public.deliveries enable row level security;
create policy "Admins manage deliveries"
on public.deliveries for all to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.reminders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  delivery_id uuid not null unique references public.deliveries(id) on delete cascade,
  due_at timestamptz not null,
  status public.message_status not null default 'pending',
  attempts integer not null default 0,
  last_error text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index reminders_customer_idx on public.reminders (customer_id, due_at desc);
create index reminders_status_due_idx on public.reminders (status, due_at);
grant select, insert, update, delete on public.reminders to authenticated;
grant all on public.reminders to service_role;
alter table public.reminders enable row level security;
create policy "Admins manage reminders"
on public.reminders for all to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.whatsapp_outbound_messages (
  id uuid primary key default gen_random_uuid(),
  reminder_id uuid references public.reminders(id) on delete set null,
  recipient_whatsapp text not null,
  template_name text not null,
  language_code text not null default 'pt_BR',
  provider_message_id text unique,
  status public.message_status not null default 'pending',
  status_history jsonb not null default '[]'::jsonb,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index whatsapp_outbound_reminder_idx on public.whatsapp_outbound_messages (reminder_id);
create index whatsapp_outbound_status_idx on public.whatsapp_outbound_messages (status, created_at);
grant select, insert, update, delete on public.whatsapp_outbound_messages to authenticated;
grant all on public.whatsapp_outbound_messages to service_role;
alter table public.whatsapp_outbound_messages enable row level security;
create policy "Admins manage outbound WhatsApp messages"
on public.whatsapp_outbound_messages for all to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.whatsapp_webhook_events (
  id uuid primary key default gen_random_uuid(),
  delivery_id text not null unique,
  event text not null,
  payload jsonb not null,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  processing_error text,
  process_after timestamptz not null default now(),
  attempts integer not null default 0
);
create index whatsapp_webhook_pending_idx on public.whatsapp_webhook_events (process_after, received_at) where processed_at is null;
grant select on public.whatsapp_webhook_events to authenticated;
grant all on public.whatsapp_webhook_events to service_role;
alter table public.whatsapp_webhook_events enable row level security;
create policy "Admins read WhatsApp webhook events"
on public.whatsapp_webhook_events for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create or replace function public.convert_quote_request(p_quote_id uuid)
returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_quote public.quote_requests%rowtype;
  v_customer_id uuid;
begin
  if not public.has_role((select auth.uid()), 'admin') then
    raise exception 'Not authorized';
  end if;

  select * into v_quote from public.quote_requests where id = p_quote_id for update;
  if not found then
    raise exception 'Quote request not found';
  end if;

  if v_quote.customer_id is not null then
    return v_quote.customer_id;
  end if;

  select id into v_customer_id from public.customers where whatsapp = v_quote.whatsapp;
  if v_customer_id is null then
    insert into public.customers (full_name, whatsapp, neighborhood, plan, is_recurring, whatsapp_consent_at)
    values (v_quote.customer_name, v_quote.whatsapp, v_quote.neighborhood, v_quote.plan, v_quote.is_recurring, v_quote.whatsapp_consent_at)
    returning id into v_customer_id;
  else
    update public.customers set
      full_name = v_quote.customer_name,
      neighborhood = v_quote.neighborhood,
      plan = v_quote.plan,
      is_recurring = v_quote.is_recurring,
      whatsapp_consent_at = v_quote.whatsapp_consent_at,
      updated_at = now()
    where id = v_customer_id;
  end if;

  update public.quote_requests set customer_id = v_customer_id, updated_at = now()
  where id = p_quote_id;
  return v_customer_id;
end;
$$;
revoke execute on function public.convert_quote_request(uuid) from public, anon;
grant execute on function public.convert_quote_request(uuid) to authenticated, service_role;

create policy "Admins read avatar files"
on storage.objects for select to authenticated
using (bucket_id = 'admin-avatars' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Users upload own avatar and admins upload all"
on storage.objects for insert to authenticated
with check (bucket_id = 'admin-avatars' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.has_role((select auth.uid()), 'admin'))));
create policy "Users update own avatar and admins update all"
on storage.objects for update to authenticated
using (bucket_id = 'admin-avatars' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.has_role((select auth.uid()), 'admin'))))
with check (bucket_id = 'admin-avatars' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.has_role((select auth.uid()), 'admin'))));
create policy "Users delete own avatar and admins delete all"
on storage.objects for delete to authenticated
using (bucket_id = 'admin-avatars' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.has_role((select auth.uid()), 'admin'))));
