import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, Package, LogOut, Plus, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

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
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/10 bg-[#0d0d0d] p-5 md:block">
        <Link to="/" className="block px-3 py-4 text-lg font-black">ATELIER<span className="text-zinc-500">/01</span></Link>
        <nav className="mt-8 space-y-1">
          <Link to="/admin/dashboard" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><LayoutDashboard className="h-4 w-4" /> Dashboard</Link>
          <Link to="/admin/products" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><Package className="h-4 w-4" /> Produtos</Link>
          <Link to="/admin/products/new" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><Plus className="h-4 w-4" /> Novo produto</Link>
          <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><Store className="h-4 w-4" /> Ver loja</Link>
        </nav>
        <div className="absolute bottom-5 left-5 right-5 border-t border-white/10 pt-4">
          <p className="truncate px-3 text-xs text-zinc-500">{email || "Administrador"}</p>
          <button onClick={logout} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><LogOut className="h-4 w-4" /> Sair</button>
        </div>
      </aside>
      <main className="min-h-screen md:ml-64"><Outlet /></main>
    </div>
  );
}
