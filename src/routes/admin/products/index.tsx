import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Edit3, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { getAdminProducts, deleteProduct } from "@/lib/admin";
import { categoryLabels, type Product } from "@/lib/types";
import { primaryImage } from "@/lib/data";

export const Route = createFileRoute("/admin/products/")({ component: Products });

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const load = () => getAdminProducts().then(setProducts).catch(e => toast.error(e instanceof Error ? e.message : "Erro ao carregar."));
  useEffect(load, []);
  const filtered = useMemo(() => products.filter(p => p.title.toLowerCase().includes(query.toLowerCase())), [products, query]);

  async function remove(id: string) {
    if (!confirm("Excluir este produto?")) return;
    try { await deleteProduct(id); setProducts(products.filter(p => p.id !== id)); toast.success("Produto excluído."); } catch (e) { toast.error(e instanceof Error ? e.message : "Erro ao excluir."); }
  }

  return <div className="p-5 sm:p-8"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm text-zinc-500">Catálogo</p><h1 className="mt-1 text-3xl font-black">Produtos</h1></div><Link to="/admin/products/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-black"><Plus className="h-4 w-4" /> Novo produto</Link></div>
    <div className="mt-8 flex items-center rounded-xl border border-white/10 bg-white/[.03] px-4"><Search className="mr-3 h-4 w-4 text-zinc-500" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nome..." className="w-full bg-transparent py-3 outline-none placeholder:text-zinc-600" /></div>
    <div className="mt-5 overflow-hidden rounded-2xl border border-white/10"><div className="hidden grid-cols-[72px_1fr_120px_110px_120px_100px] gap-4 border-b border-white/10 bg-white/[.03] p-4 text-[11px] uppercase tracking-wider text-zinc-500 md:grid"><span>Foto</span><span>Produto</span><span>Categoria</span><span>Preço</span><span>Estoque</span><span>Ações</span></div>{filtered.map(p => { const stock = p.product_variants?.reduce((s, v) => s + v.stock_quantity, 0) ?? 0; return <div key={p.id} className="grid gap-4 border-b border-white/10 p-4 last:border-0 md:grid-cols-[72px_1fr_120px_110px_120px_100px] md:items-center"><img src={primaryImage(p)} alt="" className="h-16 w-14 rounded-lg object-cover" /><div><p className="font-semibold">{p.title}</p><span className={"mt-1 inline-flex rounded-full px-2 py-1 text-[10px] font-bold " + (p.status === "active" ? "bg-emerald-400/10 text-emerald-300" : "bg-zinc-700 text-zinc-300")}>{p.status === "active" ? "Ativo" : "Rascunho"}</span></div><span className="text-sm text-zinc-400">{categoryLabels[p.category]}</span><span className="text-sm">R$ {p.price.toFixed(2).replace(".", ",")}</span><span className={"text-sm " + (stock === 0 ? "text-red-300" : "text-zinc-400")}>{stock} un.</span><div className="flex gap-2"><Link to="/admin/products/$id" params={{ id: p.id }} className="rounded-lg border border-white/10 p-2 hover:bg-white/5"><Edit3 className="h-4 w-4" /></Link><button onClick={() => remove(p.id)} className="rounded-lg border border-white/10 p-2 hover:bg-red-500/10 hover:text-red-300"><Trash2 className="h-4 w-4" /></button></div></div>; })}</div>
  </div>;
}
