import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDownUp, ArrowRight, Search, Sparkles } from "lucide-react";
import { StoreHeader, ProductCard } from "@/components/store-shell";
import { getActiveProducts } from "@/lib/data";
import { categoryLabels, type Category, type Product } from "@/lib/types";
import { getCategories, type StoreCategory } from "@/lib/categories";
import { hasSupabaseConfig } from "@/lib/supabase";

export const Route = createFileRoute("/")({ component: Storefront });

function Storefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<StoreCategory[]>([]);
  const [category, setCategory] = useState<Category | "all">("all");
  const [sort, setSort] = useState("newest");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => { getActiveProducts().then(setProducts).catch(() => setLoadError("Não foi possível carregar o catálogo.")).finally(() => setLoading(false)); getCategories().then(setCategories).catch(() => setCategories([])); }, []);

  const filtered = useMemo(() => products
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), [products, category, sort, query]);

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <StoreHeader />
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,.12),transparent_35%),linear-gradient(120deg,#090909,#171717)]" />
        <div className="relative mx-auto grid min-h-[620px] animate-[atelier-fade-in_.8s_ease-out] max-w-7xl items-end gap-10 px-4 pb-16 pt-24 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:pb-24">
          <div className="atelier-reveal">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-zinc-400"><Sparkles className="h-3.5 w-3.5" /> Nova coleção</div>
            <h1 className="max-w-4xl text-6xl font-black leading-[.9] tracking-[-.06em] sm:text-7xl lg:text-9xl">FEITO PARA<br /><span className="text-zinc-500">SE DESTACAR.</span></h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-zinc-400">Moda masculina independente para quem prefere presença a tendências. Peças essenciais, calçados e acessórios com atitude urbana.</p>
            <a href="#catalogo" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black transition-all duration-500 hover:-translate-y-1 hover:gap-3 hover:bg-zinc-200 hover:shadow-[0_20px_60px_rgba(255,255,255,.12)]">Explorar coleção <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="hidden aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 lg:block atelier-fade"><img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1000&q=85" alt="Moda masculina urbana" className="h-full w-full object-cover transition duration-[1400ms] hover:scale-105" /></div>
        </div>
      </section>
      <section id="catalogo" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 atelier-reveal">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div><p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Catálogo</p><h2 className="mt-2 text-3xl font-bold tracking-tight">A coleção atual</h2></div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center rounded-xl border border-white/10 bg-white/[.03] px-3"><Search className="mr-2 h-4 w-4 text-zinc-500" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar produto..." className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-zinc-600" /></div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 px-3"><ArrowDownUp className="h-4 w-4 text-zinc-500" /><select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent py-2.5 text-sm outline-none"><option value="newest" className="bg-zinc-900">Mais recentes</option><option value="price-low" className="bg-zinc-900">Menor preço</option><option value="price-high" className="bg-zinc-900">Maior preço</option></select></div>
          </div>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2"><button onClick={() => setCategory("all")} className={category === "all" ? "whitespace-nowrap rounded-full border border-white bg-white px-4 py-2 text-xs font-semibold text-black transition-all duration-300 scale-105" : "whitespace-nowrap rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-400 transition-all duration-300 hover:border-white/30 hover:-translate-y-0.5"}>Todos</button>{(categories.length ? categories : Object.entries(categoryLabels).map(([id,name]) => ({id,name}))).map((item) => { const key=item.id as Category; return <button key={key} onClick={() => setCategory(key)} className={category === key ? "whitespace-nowrap rounded-full border border-white bg-white px-4 py-2 text-xs font-semibold text-black" : "whitespace-nowrap rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-400"}>{item.name}</button>; })}</div>
        {!hasSupabaseConfig && <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">Supabase ainda não está conectado. Configure <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code> para carregar seu catálogo real.</div>}
        {loadError && <div className="mt-8 rounded-2xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200">{loadError}</div>}
        {loading ? <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{Array.from({length:8}).map((_,i)=><div key={i} className="animate-pulse rounded-2xl bg-white/5"><div className="aspect-[4/5] rounded-2xl bg-white/5"/><div className="p-3"><div className="h-3 w-1/2 rounded bg-white/5"/><div className="mt-2 h-4 w-3/4 rounded bg-white/5"/></div></div>)}</div> : <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
        {hasSupabaseConfig && !loading && filtered.length === 0 && <p className="py-24 text-center text-zinc-500">Nenhum produto encontrado.</p>}
      </section>
      <footer className="border-t border-white/10 px-4 py-10 text-sm text-zinc-500 sm:px-6"><div className="mx-auto flex max-w-7xl justify-between gap-4"><span className="font-bold text-white">ATELIER/01</span><span>Independent men's fashion.</span><Link to="/admin/login" className="hover:text-white">Admin</Link></div></footer>
    </div>
  );
}
