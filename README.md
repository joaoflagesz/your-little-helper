# ATELIER/01 — Full-Stack E-commerce

E-commerce de moda masculina independente com storefront público, carrinho local e painel administrativo protegido por Supabase.

## Stack
- React 19 + TanStack Start/Router
- Tailwind CSS
- Supabase Auth + Postgres + Storage
- Lucide + Sonner
- Radix-compatible UI primitives

## Configuração Supabase
1. Crie um projeto no Supabase.
2. Abra o SQL Editor e execute `supabase/schema.sql`.
3. Em Authentication > Users, crie o primeiro usuário administrador.
4. Copie `.env.example` para `.env.local`.
5. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
6. Rode `npm install` e `npm run dev`.

O bucket público `product-media` é criado pelo SQL. O frontend nunca usa a service-role key; operações administrativas usam a sessão autenticada.

## Rotas
- `/` — storefront
- `/product/:id` — detalhe do produto
- `/admin/login` — autenticação
- `/admin/dashboard` — métricas
- `/admin/products` — gerenciamento
- `/admin/products/new` — cadastro
- `/admin/products/:id` — edição

## Segurança
RLS protege produtos, variantes e imagens. O frontend usa somente a chave anon/public do Supabase + Supabase Auth. Nunca coloque a service-role key em uma variável `VITE_*`.
