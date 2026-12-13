-- Prosperar Refrigeração: leads, pedidos de peça, rate limit e equipe do painel.
-- Acesso público: NENHUM. Inserts só pela API (service role). Leitura/edição só para staff autenticado.

create extension if not exists pgcrypto;

-- Status comum
do $$ begin
  create type lead_status as enum ('novo', 'contatado', 'agendado', 'concluido', 'perdido');
exception when duplicate_object then null; end $$;

do $$ begin
  create type warranty_answer as enum ('sim', 'nao', 'nao_sei');
exception when duplicate_object then null; end $$;

-- Equipe com acesso ao painel (usuários criados manualmente no Supabase Auth)
create table if not exists public.staff_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.staff_users where user_id = auth.uid());
$$;

revoke all on function public.is_staff() from public;
grant execute on function public.is_staff() to authenticated;

-- Pedidos de orçamento
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status lead_status not null default 'novo',
  name text not null check (char_length(name) between 2 and 120),
  whatsapp text not null check (char_length(whatsapp) between 10 and 13),
  neighborhood text not null check (char_length(neighborhood) between 2 and 80),
  appliance text not null check (char_length(appliance) between 2 and 60),
  brand text not null check (char_length(brand) between 1 and 60),
  model text check (char_length(model) <= 80),
  problem text not null check (char_length(problem) between 5 and 2000),
  under_warranty warranty_answer not null,
  photo_path text,
  source_page text check (char_length(source_page) <= 200),
  consent_at timestamptz not null,
  notes text check (char_length(notes) <= 4000)
);

create index if not exists leads_status_created_idx on public.leads (status, created_at desc);

-- Pedidos de peça
create table if not exists public.part_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status lead_status not null default 'novo',
  name text not null check (char_length(name) between 2 and 120),
  whatsapp text not null check (char_length(whatsapp) between 10 and 13),
  model text not null check (char_length(model) between 2 and 80),
  part_code text check (char_length(part_code) <= 80),
  photo_path text,
  source_page text check (char_length(source_page) <= 200),
  consent_at timestamptz not null,
  notes text check (char_length(notes) <= 4000)
);

create index if not exists part_requests_status_created_idx on public.part_requests (status, created_at desc);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists leads_touch on public.leads;
create trigger leads_touch before update on public.leads
  for each row execute function public.touch_updated_at();
drop trigger if exists part_requests_touch on public.part_requests;
create trigger part_requests_touch before update on public.part_requests
  for each row execute function public.touch_updated_at();

-- Rate limit: janela deslizante por chave (hash do IP + rota)
create table if not exists public.rate_limits (
  id bigint generated always as identity primary key,
  key text not null,
  created_at timestamptz not null default now()
);

create index if not exists rate_limits_key_created_idx on public.rate_limits (key, created_at desc);

-- Retorna true se a requisição é permitida (e registra a tentativa).
create or replace function public.check_rate_limit(p_key text, p_limit int, p_window_seconds int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count int;
begin
  -- serializa tentativas da mesma chave
  perform pg_advisory_xact_lock(hashtext(p_key));

  delete from public.rate_limits
   where created_at < now() - make_interval(secs => greatest(p_window_seconds, 86400));

  select count(*) into v_count
    from public.rate_limits
   where key = p_key
     and created_at > now() - make_interval(secs => p_window_seconds);

  if v_count >= p_limit then
    return false;
  end if;

  insert into public.rate_limits (key) values (p_key);
  return true;
end;
$$;

revoke all on function public.check_rate_limit(text, int, int) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text, int, int) to service_role;

-- RLS
alter table public.leads enable row level security;
alter table public.part_requests enable row level security;
alter table public.rate_limits enable row level security;
alter table public.staff_users enable row level security;

-- Sem policies para anon: nenhuma leitura nem escrita anônima.
-- service_role ignora RLS (usado só no servidor, nas rotas /api).

drop policy if exists "staff read leads" on public.leads;
create policy "staff read leads" on public.leads
  for select to authenticated using (public.is_staff());
drop policy if exists "staff update leads" on public.leads;
create policy "staff update leads" on public.leads
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "staff read parts" on public.part_requests;
create policy "staff read parts" on public.part_requests
  for select to authenticated using (public.is_staff());
drop policy if exists "staff update parts" on public.part_requests;
create policy "staff update parts" on public.part_requests
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "staff read self" on public.staff_users;
create policy "staff read self" on public.staff_users
  for select to authenticated using (user_id = auth.uid());

revoke all on public.leads, public.part_requests, public.rate_limits, public.staff_users from anon;
revoke insert, delete on public.leads, public.part_requests from authenticated;
-- staff só altera status e anotações
revoke update on public.leads, public.part_requests from authenticated;
grant update (status, notes) on public.leads, public.part_requests to authenticated;
revoke all on public.rate_limits from authenticated;

-- Storage: bucket privado para as fotos dos formulários
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', false, 4194304, array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'])
on conflict (id) do update set public = false;

drop policy if exists "staff read uploads" on storage.objects;
create policy "staff read uploads" on storage.objects
  for select to authenticated using (bucket_id = 'uploads' and public.is_staff());
