/* eslint-disable */
// @ts-nocheck
// Generated route tree. TanStack Start will regenerate this file during development/build.

import { Route as rootRouteImport } from './routes/__root'
import { Route as IndexRouteImport } from './routes/index'
import { Route as ProductIdRouteImport } from './routes/product/$id'
import { Route as CartRouteImport } from './routes/cart'
import { Route as CheckoutRouteImport } from './routes/checkout'
import { Route as AdminRouteImport } from './routes/admin'
import { Route as AdminLoginRouteImport } from './routes/admin/login'
import { Route as AdminDashboardRouteImport } from './routes/admin/dashboard'
import { Route as AdminOrdersRouteImport } from './routes/admin/orders'
import { Route as AdminProductsRouteImport } from './routes/admin/products'
import { Route as AdminProductsIndexRouteImport } from './routes/admin/products/index'
import { Route as AdminProductsNewRouteImport } from './routes/admin/products/new'
import { Route as AdminProductsIdRouteImport } from './routes/admin/products/$id'
import { Route as AdminStockRouteImport } from './routes/admin/stock'
import { Route as AdminCategoriesRouteImport } from './routes/admin/categories'
import { Route as AdminSettingsRouteImport } from './routes/admin/settings'

const IndexRoute = IndexRouteImport.update({ id: '/', path: '/', getParentRoute: () => rootRouteImport } as any)
const ProductIdRoute = ProductIdRouteImport.update({ id: '/product/$id', path: '/product/$id', getParentRoute: () => rootRouteImport } as any)
const CartRoute = CartRouteImport.update({ id: '/cart', path: '/cart', getParentRoute: () => rootRouteImport } as any)
const CheckoutRoute = CheckoutRouteImport.update({ id: '/checkout', path: '/checkout', getParentRoute: () => rootRouteImport } as any)
const AdminRoute = AdminRouteImport.update({ id: '/admin', path: '/admin', getParentRoute: () => rootRouteImport } as any)
const AdminLoginRoute = AdminLoginRouteImport.update({ id: '/login', path: '/login', getParentRoute: () => AdminRoute } as any)
const AdminDashboardRoute = AdminDashboardRouteImport.update({ id: '/dashboard', path: '/dashboard', getParentRoute: () => AdminRoute } as any)
const AdminOrdersRoute = AdminOrdersRouteImport.update({ id: '/orders', path: '/orders', getParentRoute: () => AdminRoute } as any)
const AdminProductsRoute = AdminProductsRouteImport.update({ id: '/products', path: '/products', getParentRoute: () => AdminRoute } as any)
const AdminProductsIndexRoute = AdminProductsIndexRouteImport.update({ id: '/', path: '/', getParentRoute: () => AdminProductsRoute } as any)
const AdminProductsNewRoute = AdminProductsNewRouteImport.update({ id: '/new', path: '/new', getParentRoute: () => AdminProductsRoute } as any)
const AdminProductsIdRoute = AdminProductsIdRouteImport.update({ id: '/$id', path: '/$id', getParentRoute: () => AdminProductsRoute } as any)
const AdminStockRoute = AdminStockRouteImport.update({ id: '/stock', path: '/stock', getParentRoute: () => AdminRoute } as any)
const AdminCategoriesRoute = AdminCategoriesRouteImport.update({ id: '/categories', path: '/categories', getParentRoute: () => AdminRoute } as any)
const AdminSettingsRoute = AdminSettingsRouteImport.update({ id: '/settings', path: '/settings', getParentRoute: () => AdminRoute } as any)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/product/$id': typeof ProductIdRoute
  '/cart': typeof CartRoute
  '/checkout': typeof CheckoutRoute
  '/admin/login': typeof AdminLoginRoute
  '/admin/dashboard': typeof AdminDashboardRoute
  '/admin/orders': typeof AdminOrdersRoute
  '/admin/products/': typeof AdminProductsIndexRoute
  '/admin/products/new': typeof AdminProductsNewRoute
  '/admin/products/$id': typeof AdminProductsIdRoute
  '/admin/products': typeof AdminProductsRoute
  '/admin/stock': typeof AdminStockRoute
  '/admin/categories': typeof AdminCategoriesRoute
  '/admin/settings': typeof AdminSettingsRoute
  '/admin': typeof AdminRoute
}
export interface FileRoutesByTo extends FileRoutesByFullPath {}
export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths: keyof FileRoutesByFullPath
  fileRoutesByTo: FileRoutesByTo
  to: keyof FileRoutesByTo
  id: '__root__' | '/' | '/product/$id' | '/cart' | '/checkout' | '/admin' | '/login' | '/dashboard' | '/orders' | '/products' | '/new' | '/$id' | '/stock' | '/categories' | '/settings'
  fileRoutesById: Record<string, any>
}
export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  ProductIdRoute: typeof ProductIdRoute
  AdminRoute: typeof AdminRoute
}
export interface AdminRouteChildren {
  AdminLoginRoute: typeof AdminLoginRoute
  AdminDashboardRoute: typeof AdminDashboardRoute
  AdminOrdersRoute: typeof AdminOrdersRoute
  AdminProductsRoute: typeof AdminProductsRoute
  AdminStockRoute: typeof AdminStockRoute
  AdminCategoriesRoute: typeof AdminCategoriesRoute
  AdminSettingsRoute: typeof AdminSettingsRoute
}
export interface AdminProductsRouteChildren {
  AdminProductsIndexRoute: typeof AdminProductsIndexRoute
  AdminProductsNewRoute: typeof AdminProductsNewRoute
  AdminProductsIdRoute: typeof AdminProductsIdRoute
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': { id: '/'; path: '/'; fullPath: '/'; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport }
    '/product/$id': { id: '/product/$id'; path: '/product/$id'; fullPath: '/product/$id'; preLoaderRoute: typeof ProductIdRouteImport; parentRoute: typeof rootRouteImport }
    '/cart': { id: '/cart'; path: '/cart'; fullPath: '/cart'; preLoaderRoute: typeof CartRouteImport; parentRoute: typeof rootRouteImport }
    '/checkout': { id: '/checkout'; path: '/checkout'; fullPath: '/checkout'; preLoaderRoute: typeof CheckoutRouteImport; parentRoute: typeof rootRouteImport }
    '/admin/login': { id: '/login'; path: '/login'; fullPath: '/admin/login'; preLoaderRoute: typeof AdminLoginRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/dashboard': { id: '/dashboard'; path: '/dashboard'; fullPath: '/admin/dashboard'; preLoaderRoute: typeof AdminDashboardRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/orders': { id: '/orders'; path: '/orders'; fullPath: '/admin/orders'; preLoaderRoute: typeof AdminOrdersRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/products': { id: '/products'; path: '/products'; fullPath: '/admin/products'; preLoaderRoute: typeof AdminProductsRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/products/': { id: '/'; path: '/'; fullPath: '/admin/products/'; preLoaderRoute: typeof AdminProductsIndexRouteImport; parentRoute: typeof AdminProductsRouteImport }
    '/admin/products/new': { id: '/new'; path: '/new'; fullPath: '/admin/products/new'; preLoaderRoute: typeof AdminProductsNewRouteImport; parentRoute: typeof AdminProductsRouteImport }
    '/admin/products/$id': { id: '/$id'; path: '/$id'; fullPath: '/admin/products/$id'; preLoaderRoute: typeof AdminProductsIdRouteImport; parentRoute: typeof AdminProductsRouteImport }
    '/admin/stock': { id: '/stock'; path: '/stock'; fullPath: '/admin/stock'; preLoaderRoute: typeof AdminStockRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/categories': { id: '/categories'; path: '/categories'; fullPath: '/admin/categories'; preLoaderRoute: typeof AdminCategoriesRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/settings': { id: '/settings'; path: '/settings'; fullPath: '/admin/settings'; preLoaderRoute: typeof AdminSettingsRouteImport; parentRoute: typeof AdminRouteImport }
  }
}

const adminProductsChildren: AdminProductsRouteChildren = {
  AdminProductsIndexRoute,
  AdminProductsNewRoute,
  AdminProductsIdRoute,
}
const adminChildren: AdminRouteChildren = {
  AdminLoginRoute,
  AdminDashboardRoute,
  AdminOrdersRoute,
  AdminProductsRoute: AdminProductsRoute._addFileChildren(adminProductsChildren),
  AdminStockRoute,
  AdminCategoriesRoute,
  AdminSettingsRoute,
}
const rootRouteChildren: RootRouteChildren = {
  IndexRoute,
  ProductIdRoute,
  CartRoute,
  CheckoutRoute,
  AdminRoute: AdminRoute._addFileChildren(adminChildren),
}

export const routeTree = rootRouteImport._addFileChildren(rootRouteChildren)._addFileTypes<FileRouteTypes>()

import type { getRouter } from './router.tsx'
import type { startInstance } from './start.ts'
declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: Awaited<ReturnType<typeof getRouter>>
    config: Awaited<ReturnType<typeof startInstance.getOptions>>
  }
}
