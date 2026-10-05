# ATELIER/01 — Full-Stack E-commerce

E-commerce de moda masculina independente com storefront público, carrinho local e painel administrativo protegido por Supabase.

## Stack
- React 19 + TanStack Start/Router
- Tailwind CSS
- Supabase Auth + Postgres + Storage
- Lucide + Sonner
- Radix-compatible UI primitives

## Supabase
O projeto já está apontado para o projeto Supabase configurado para esta aplicação.

Para reproduzir a configuração em outro ambiente, use:
```env
VITE_SUPABASE_URL=https://bhhsymufouviaxszmuiz.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_ra6ZpwWAufyL_BFNUpiObg_diQgE3YW
```

1. No Supabase SQL Editor, execute `supabase/schema.sql`.
2. Em Authentication > Users, crie o primeiro usuário.
3. Copie o UUID do usuário.
4. Cadastre-o em `public.admin_users`:
```sql
insert into public.admin_users (user_id) values ('UUID-DO-USUARIO');
```
5. Rode `npm install` e `npm run dev`.

O bucket público `product-media` é criado pelo SQL. O frontend usa somente a publishable key; nunca use uma service/secret key em variáveis `VITE_*`.

## Rotas
- `/` — storefront
- `/product/:id` — detalhe do produto
- `/admin/login` — autenticação
- `/admin/dashboard` — métricas
- `/admin/products` — gerenciamento
- `/admin/products/new` — cadastro
- `/admin/products/:id` — edição

## Segurança
RLS protege produtos, variantes, imagens e Storage. Somente usuários cadastrados em `public.admin_users` podem criar, editar, excluir produtos ou enviar imagens.
