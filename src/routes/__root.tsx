import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";
import { CartProvider } from "@/lib/cart";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return <div className="flex min-h-screen items-center justify-center bg-background px-4"><div className="text-center"><h1 className="text-7xl font-black">404</h1><h2 className="mt-4 text-xl font-bold">Página não encontrada</h2><Link to="/" className="mt-6 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">Voltar à loja</Link></div></div>;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => { console.error(error); }, [error]);
  return <div className="flex min-h-screen items-center justify-center bg-background px-4"><div className="max-w-md text-center"><h1 className="text-xl font-bold">Algo deu errado</h1><p className="mt-2 text-sm text-muted-foreground">Tente novamente ou volte para a loja.</p><button onClick={() => { router.invalidate(); reset(); }} className="mt-6 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">Tentar novamente</button></div></div>;
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ATELIER/01 — Men's Fashion" },
      { name: "description", content: "Moda masculina independente. Roupas, calçados e acessórios com estética urbana." },
      { property: "og:title", content: "ATELIER/01 — Men's Fashion" },
      { property: "og:description", content: "Moda masculina independente com atitude urbana." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }, { rel: "icon", href: "/favicon.ico", type: "image/x-icon" }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><CartProvider><Toaster theme="dark" position="bottom-right" richColors /><Outlet /></CartProvider></QueryClientProvider>;
}
