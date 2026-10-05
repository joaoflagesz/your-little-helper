create table if not exists public.categories (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 slug text not null unique,
 active boolean not null default true,
 sort_order integer not null default 0,
 created_at timestamptz not null default now()
);
insert into public.categories(name,slug,sort_order) values ('Roupas','roupas',10),('Calçados','calcados',20),('Acessórios','acessorios',30) on conflict(slug) do nothing;
alter table public.categories enable row level security;
drop policy if exists "Public can read active categories" on public.categories;
create policy "Public can read active categories" on public.categories for select using(active=true);
drop policy if exists "Admins can manage categories" on public.categories;
create policy "Admins can manage categories" on public.categories for all using(exists(select 1 from public.admin_users a where a.user_id=auth.uid())) with check(exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
