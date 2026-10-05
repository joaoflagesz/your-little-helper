create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

drop policy if exists "Admins can read own admin record" on public.admin_users;
create policy "Admins can read own admin record" on public.admin_users for select to authenticated using (user_id = auth.uid());

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  price numeric(12,2) not null check (price >= 0),
  category text not null check (category in ('clothes','shoes','accessories')),
  status text not null default 'draft' check (status in ('active','draft')),
  created_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  unique(product_id, size)
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  image_url text not null,
  is_primary boolean not null default false
);

create index if not exists products_status_idx on public.products(status);
create index if not exists products_category_idx on public.products(category);
create index if not exists variants_product_idx on public.product_variants(product_id);
create index if not exists images_product_idx on public.product_images(product_id);

alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products for select using (status = 'active' or exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can manage products" on public.products;
create policy "Admins can manage products" on public.products for all to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Public can read variants for active products" on public.product_variants;
create policy "Public can read variants for active products" on public.product_variants for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.status = 'active' or exists (select 1 from public.admin_users a where a.user_id = auth.uid())))
);

drop policy if exists "Admins can manage variants" on public.product_variants;
create policy "Admins can manage variants" on public.product_variants for all to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Public can read images for active products" on public.product_images;
create policy "Public can read images for active products" on public.product_images for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.status = 'active' or exists (select 1 from public.admin_users a where a.user_id = auth.uid())))
);

drop policy if exists "Admins can manage images" on public.product_images;
create policy "Admins can manage images" on public.product_images for all to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

insert into storage.buckets (id, name, public) values ('product-media', 'product-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read product media" on storage.objects;
create policy "Public can read product media" on storage.objects for select using (bucket_id = 'product-media');

drop policy if exists "Admins can upload product media" on storage.objects;
create policy "Admins can upload product media" on storage.objects for insert to authenticated with check (bucket_id = 'product-media' and exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can update product media" on storage.objects;
create policy "Admins can update product media" on storage.objects for update to authenticated using (bucket_id = 'product-media' and exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (bucket_id = 'product-media' and exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can delete product media" on storage.objects;
create policy "Admins can delete product media" on storage.objects for delete to authenticated using (bucket_id = 'product-media' and exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- 1) Crie um usuário em Authentication > Users.
-- 2) Copie o UUID desse usuário e execute:
-- insert into public.admin_users (user_id) values ('UUID-DO-USUARIO');
