create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  shipping_address text not null,
  status text not null default 'pending' check (status in ('pending','confirmed','processing','shipped','delivered','cancelled')),
  payment_method text not null default 'demo',
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  subtotal numeric(12,2) not null default 0,
  shipping_fee numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  notes text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid,
  product_title text not null,
  size text not null,
  quantity integer not null default 1 check (quantity > 0),
  unit_price numeric(12,2) not null default 0,
  total_price numeric(12,2) not null default 0
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public can create orders" on public.orders;
create policy "Public can create orders" on public.orders
for insert with check (true);

drop policy if exists "Admins can read orders" on public.orders;
create policy "Admins can read orders" on public.orders
for select using (exists (select 1 from public.admin_users a where a.user_id=auth.uid()));

drop policy if exists "Admins can update orders" on public.orders;
create policy "Admins can update orders" on public.orders
for update using (exists (select 1 from public.admin_users a where a.user_id=auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id=auth.uid()));

drop policy if exists "Public can create order items" on public.order_items;
create policy "Public can create order items" on public.order_items
for insert with check (true);

drop policy if exists "Admins can read order items" on public.order_items;
create policy "Admins can read order items" on public.order_items
for select using (exists (select 1 from public.admin_users a where a.user_id=auth.uid()));

create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists order_items_order_id_idx on public.order_items(order_id);
