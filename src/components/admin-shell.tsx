import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, Package, LogOut, Plus, Store, Boxes, Tags, Settings, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/admin/products", label: "Produtos", Icon: Package },
  { to: "/admin/orders", label: "Pedidos", Icon: ShoppingCart },
  { to: "/admin/products/new", label: "Novo produto", Icon: Plus },
  { to: "/admin/stock", label: "Estoque", Icon: Boxes },
  { to: "/admin/categories", label: "Categorias", Icon: Tags },
  { to: "/admin/settings", label: "Configurações", Icon: Settings },
] as const;

export function AdminShell() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? ""));
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    await navigate({ to: "/admin/login" });
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white atelier-fade">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/10 bg-[#0d0d0d] p-5 md:block animate-[atelier-fade-in_.5s_ease-out]">
        <Link to="/" className="block px-3 py-4 text-lg font-black">
          ATELIER<span className="text-zinc-500">/01</span>
        </Link>
        <nav className="mt-8 space-y-1">
          {navItems.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 transition-all duration-300 hover:translate-x-1 hover:bg-white/5 hover:text-white"
            >
              <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" /> {label}
            </Link>
          ))}
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            <Store className="h-4 w-4" /> Ver loja
          </Link>
        </nav>
        <div className="absolute bottom-5 left-5 right-5 border-t border-white/10 pt-4">
          <p className="truncate px-3 text-xs text-zinc-500">{email || "Administrador"}</p>
          <button
            onClick={logout}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      </aside>

      <div className="border-b border-white/10 bg-[#0d0d0d] px-4 py-3 md:hidden">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="text-lg font-black">
            ATELIER<span className="text-zinc-500">/01</span>
          </Link>
          <button
            onClick={logout}
            className="rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-400"
          >
            Sair
          </button>
        </div>
        <nav className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {navItems.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300"
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </Link>
          ))}
        </nav>
      </div>

      <main className="min-h-screen md:ml-64">
        <Outlet />
      </main>
    </div>
  );
}