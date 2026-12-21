import { useEffect, useMemo, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Search, SlidersHorizontal, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { StoreHeader } from "@/components/store-shell";
import { getActiveProducts, primaryImage } from "@/lib/data";
import { categoryLabels, type Product } from "@/lib/types";

export const Route = createFileRoute("/")({ component: () => <AthlexStore /> });

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const categoryMatch: Record<string, string[]> = {
  "Todos": [],
  "Roupas": ["clothes", "Vestuário", "Roupas"],
  "Vestuário": ["clothes", "Vestuário", "Roupas"],
  "Calçados": ["shoes", "Calçados"],
  "Acessórios": ["accessories", "Acessórios"],
  "Equipamentos": ["equipment", "Equipamentos"],
};

export function AthlexStore({ initialCategory = "Todos" }: { initialCategory?: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("recent");
  const [maxPrice, setMaxPrice] = useState("1500");

  useEffect(() => {
    let active = true;
    getActiveProducts()
      .then((items) => { if (active) setProducts(items); })
      .catch(() => { if (active) setError("Não foi possível carregar o catálogo. Tente novamente em instantes."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const categories = categoryMatch[category] ?? [category];
    return products
      .filter((p) => !categories.length || categories.includes(p.category))
      .filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase()))
      .filter((p) => p.price <= Number(maxPrice || 1500))
      .sort((a, b) => sort === "price-asc" ? a.price - b.price
        : sort === "price-desc" ? b.price - a.price
        : new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [products, category, query, sort, maxPrice]);

  const categories = [
    { name: "Roupas", image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85" },
    { name: "Calçados", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85" },
    { name: "Acessórios", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85" },
  ];

  return <div className="min-h-screen bg-[#090909] text-white">
    <div className="bg-white px-3 py-2 text-center text-[10px] font-bold tracking-[.18em] text-black sm:text-xs">FRETE GRÁTIS A PARTIR DE R$ 299 · TROCA FACILITADA</div>
    <StoreHeader />
    {category === "Todos" && <main>
      <section className="relative isolate min-h-[560px] overflow-hidden bg-[#171717] sm:min-h-[660px]">
        <img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=2200&q=90" alt="Coleção masculina ATHLEX" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/55 to-black/10" />
        <div className="mx-auto flex min-h-[560px] max-w-7xl items-end px-5 pb-16 pt-24 sm:min-h-[660px] sm:px-8 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[.35em] text-white/65 sm:text-xs">ATHLEX · NOVA TEMPORADA</p>
            <h1 className="mt-5 text-5xl font-black leading-[.92] tracking-[-.06em] sm:text-7xl lg:text-8xl">VISTA SUA<br/>ATITUDE.</h1>
            <p className="mt-6 max-w-md text-sm leading-6 text-white/70 sm:text-base">Streetwear, sneakers e essenciais para acompanhar o seu ritmo. Encontre sua próxima peça.</p>
            <a href="#catalogo" className="mt-8 inline-flex items-center gap-3 bg-white px-6 py-4 text-xs font-black tracking-[.12em] text-black transition hover:bg-zinc-200">EXPLORAR COLEÇÃO <ArrowUpRight className="h-4 w-4"/></a>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="mb-7 flex items-end justify-between"><div><p className="text-[10px] tracking-[.25em] text-zinc-500">ESCOLHA SUA LINHA</p><h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Explore por categoria</h2></div></div>
        <div className="grid gap-3 sm:grid-cols-3">{categories.map((c) => <button key={c.name} onClick={() => { setCategory(c.name); document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" }); }} className="group relative h-64 overflow-hidden bg-zinc-900 text-left sm:h-80"><img src={c.image} alt={c.name} className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-90"/><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"/><span className="absolute bottom-5 left-5 text-xl font-black uppercase tracking-tight">{c.name}<ArrowUpRight className="ml-2 inline h-4 w-4"/></span></button>)}</div>
      </section>
    </main>}
    <section id="catalogo" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
        <div><p className="text-[10px] tracking-[.25em] text-zinc-500">A CURADORIA ATHLEX</p><h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{category === "Todos" ? "Todos os produtos" : category}</h2><p className="mt-2 text-sm text-zinc-500">{filtered.length} produtos disponíveis</p></div>
        <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_150px_140px]">
          <label className="flex items-center gap-2 border border-white/15 bg-white/[.03] px-3"><Search className="h-4 w-4 text-zinc-500"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar produto" className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-zinc-600"/></label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 border border-white/15 bg-[#111] px-3 text-sm outline-none"><option value="recent">Mais recentes</option><option value="price-asc">Menor preço</option><option value="price-desc">Maior preço</option></select>
          <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="h-11 border border-white/15 bg-[#111] px-3 text-sm outline-none"><option value="1500">Qualquer preço</option><option value="200">Até R$ 200</option><option value="400">Até R$ 400</option><option value="700">Até R$ 700</option></select>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">{["Todos","Roupas","Calçados","Acessórios"].map((c) => <button key={c} onClick={() => setCategory(c)} className={"border px-4 py-2 text-xs font-bold transition " + (category === c ? "border-white bg-white text-black" : "border-white/15 text-zinc-400 hover:border-white/50 hover:text-white")}>{c}</button>)}</div>
      {loading ? <div className="grid grid-cols-2 gap-3 py-10 sm:grid-cols-3 lg:grid-cols-4">{Array.from({length:8},(_,i)=><div key={i} className="animate-pulse"><div className="aspect-[3/4] bg-white/[.06]"/><div className="mt-3 h-3 w-2/3 bg-white/[.06]"/><div className="mt-2 h-3 w-1/3 bg-white/[.06]"/></div>)}</div>
      : error ? <div className="py-20 text-center text-sm text-zinc-400">{error}</div>
      : filtered.length ? <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">{filtered.map((p) => <Link key={p.id} to="/product/$id" params={{id:p.id}} className="group min-w-0"><div className="relative aspect-[3/4] overflow-hidden bg-[#171717]"><img src={primaryImage(p)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"/><span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center bg-white text-black opacity-0 transition group-hover:opacity-100"><ArrowUpRight className="h-4 w-4"/></span></div><div className="pt-3"><p className="truncate text-sm font-bold">{p.title}</p><p className="mt-1 text-[11px] text-zinc-500">{categoryLabels[p.category] ?? p.category}</p><p className="mt-2 text-sm font-semibold">{money(p.price)}</p></div></Link>)}</div>
      : <div className="py-20 text-center"><SlidersHorizontal className="mx-auto h-7 w-7 text-zinc-600"/><p className="mt-4 font-bold">Nenhum produto encontrado</p><p className="mt-1 text-sm text-zinc-500">Ajuste os filtros ou escolha outra categoria.</p></div>}
    </section>
    <section className="border-y border-white/10 bg-white/[.025]"><div className="mx-auto grid max-w-7xl gap-7 px-5 py-10 sm:grid-cols-3 sm:px-8"><Benefit icon={<ShieldCheck/>} title="Compra segura" copy="Seus dados protegidos em todas as etapas."/><Benefit icon={<Truck/>} title="Entrega nacional" copy="Enviamos para todo o Brasil."/><Benefit icon={<RotateCcw/>} title="Troca facilitada" copy="Suporte para comprar com tranquilidade."/></div></section>
    <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-10 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-8"><b className="text-lg tracking-tight text-white">ATHLEX<span className="text-zinc-500">.</span></b><span>Moda urbana. Feita para acompanhar seu movimento.</span><span>© {new Date().getFullYear()} ATHLEX</span></footer>
  </div>;
}

function Benefit({icon,title,copy}:{icon:ReactNode;title:string;copy:string}) {
  return <div className="flex items-start gap-4">{<span className="text-zinc-400">{icon}</span>}<div><p className="text-sm font-bold">{title}</p><p className="mt-1 text-xs text-zinc-500">{copy}</p></div></div>;
}
