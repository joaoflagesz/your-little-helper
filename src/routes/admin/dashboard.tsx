import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Package, Plus, Tags, AlertTriangle } from "lucide-react";
import { getAdminProducts } from "@/lib/admin";
import type { Product } from "@/lib/types";

export const Route = createFileRoute("/admin/dashboard")({ component: Dashboard });

function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => { getAdminProducts().then(setProducts).catch(console.error); }, []);
  const out = products.filter(p => !(p.product_variants?.some(v => v.stock_quantity > 0))).length;
  const categories = new Set(products.map(p => p.category)).size;
  return <div className="p-5 sm:p-8 atelier-reveal"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="text-sm text-zinc-500">Visão geral</p><h1 className="mt-1 text-3xl font-black">Dashboard</h1></div><Link to="/admin/products/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:border-white/20"><Plus className="h-4 w-4" /> Novo produto</Link></div>
    <div className="mt-8 grid gap-4 sm:grid-cols-3">{[[Package, "Produtos", products.length], [AlertTriangle, "Sem estoque", out], [Tags, "Categorias ativas", categories]].map(([Icon, label, value]) => <div key={String(label)} className="rounded-2xl border border-white/10 bg-white/[.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"><Icon className="h-5 w-5 text-zinc-500" /><p className="mt-6 text-sm text-zinc-500">{String(label)}</p><p className="mt-1 text-3xl font-black">{String(value)}</p></div>)}</div>
  </div>;
}
