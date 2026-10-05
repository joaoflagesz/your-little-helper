create extension if not exists "pgcrypto";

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
create policy "Public can read active products" on public.products for select using (status = 'active' or auth.uid() is not null);

drop policy if exists "Authenticated users can manage products" on public.products;
create policy "Authenticated users can manage products" on public.products for all to authenticated using (true) with check (true);

drop policy if exists "Public can read variants for active products" on public.product_variants;
create policy "Public can read variants for active products" on public.product_variants for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.status = 'active' or auth.uid() is not null))
);

drop policy if exists "Authenticated users can manage variants" on public.product_variants;
create policy "Authenticated users can manage variants" on public.product_variants for all to authenticated using (true) with check (true);

drop policy if exists "Public can read images for active products" on public.product_images;
create policy "Public can read images for active products" on public.product_images for select using (
  exists (select 1 from public.products p where p.id = product_id and (p.status = 'active' or auth.uid() is not null))
);

drop policy if exists "Authenticated users can manage images" on public.product_images;
create policy "Authenticated users can manage images" on public.product_images for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('product-media', 'product-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read product media" on storage.objects;
create policy "Public can read product media" on storage.objects for select using (bucket_id = 'product-media');

drop policy if exists "Authenticated users can upload product media" on storage.objects;
create policy "Authenticated users can upload product media" on storage.objects for insert to authenticated with check (bucket_id = 'product-media');

drop policy if exists "Authenticated users can update product media" on storage.objects;
create policy "Authenticated users can update product media" on storage.objects for update to authenticated using (bucket_id = 'product-media') with check (bucket_id = 'product-media');

drop policy if exists "Authenticated users can delete product media" on storage.objects;
create policy "Authenticated users can delete product media" on storage.objects for delete to authenticated using (bucket_id = 'product-media');

-- Crie o primeiro usuário em Authentication > Users.
-- Em produção, se houver múltiplos papéis, substitua as policies authenticated por uma tabela/claim de admin.
