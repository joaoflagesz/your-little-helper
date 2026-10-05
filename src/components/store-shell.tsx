import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { categoryLabels, type Category, type Product } from "@/lib/types";
import { primaryImage } from "@/lib/data";

export function StoreHeader() {
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);
  const categories: Array<[string, string]> = [["", "Todos"], ["clothes", "Roupas"], ["shoes", "Calçados"], ["accessories", "Acessórios"]];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090909]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center gap-6 px-4 sm:px-6">
          <Link to="/" className="shrink-0 text-xl font-black tracking-[-0.04em]">
            ATELIER<span className="text-zinc-400">/01</span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-zinc-400 lg:flex">
            {categories.map(([value, label]) => (
              <Link key={label} to="/" search={value ? { category: value as Category } : {}} className="transition hover:text-white">{label}</Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/" className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 hover:text-white sm:flex"><Search className="h-4 w-4" /></Link>
            <button onClick={() => setOpen(true)} className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:bg-white/5">
              <ShoppingBag className="h-4 w-4" />
              {itemCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-black text-black">{itemCount}</span>}
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 lg:hidden"><Menu className="h-4 w-4" /></button>
          </div>
        </div>
      </header>
      {open && <CartDrawer onClose={() => setOpen(false)} />}
    </>
  );
}

function CartDrawer({ onClose }: { onClose: () => void }) {
  const { items, total, removeItem, updateQuantity } = useCart();
  return (
    <div className="fixed inset-0 z-50 bg-black/70">
      <button className="absolute inset-0 cursor-default" aria-label="Fechar carrinho" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#111] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <div><p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Sua seleção</p><h2 className="mt-1 text-xl font-bold">Carrinho</h2></div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-white/5"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? <div className="flex h-full flex-col items-center justify-center text-center text-zinc-500"><ShoppingBag className="mb-4 h-10 w-10" /><p>Seu carrinho está vazio.</p></div> :
            <div className="space-y-5">{items.map((item) => (
              <div key={item.product.id + item.size} className="flex gap-4">
                <img src={primaryImage(item.product)} className="h-24 w-20 rounded-xl object-cover" alt="" />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-3"><p className="truncate font-semibold">{item.product.title}</p><button onClick={() => removeItem(item.product.id, item.size)}><Trash2 className="h-4 w-4 text-zinc-500 hover:text-white" /></button></div>
                  <p className="mt-1 text-xs text-zinc-500">Tamanho {item.size} · R$ {item.product.price.toFixed(2).replace(".", ",")}</p>
                  <div className="mt-3 flex w-fit items-center gap-3 rounded-full border border-white/10 px-2 py-1">
                    <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}><Minus className="h-3 w-3" /></button>
                    <span className="w-4 text-center text-xs">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}><Plus className="h-3 w-3" /></button>
                  </div>
                </div>
              </div>
            ))}</div>}
        </div>
        <div className="border-t border-white/10 p-5">
          <div className="mb-4 flex justify-between text-lg font-bold"><span>Total</span><span>R$ {total.toFixed(2).replace(".", ",")}</span></div>
          <button disabled={!items.length} className="w-full rounded-xl bg-white py-3.5 font-bold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-30">Checkout (demo)</button>
        </div>
      </aside>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [busy, setBusy] = useState(false);
  const size = product.product_variants?.find((v) => v.stock_quantity > 0)?.size;
  const category = categoryLabels[product.category];

  return (
    <article className="group">
      <Link to="/product/$id" params={{ id: product.id }} className="block overflow-hidden rounded-2xl bg-zinc-900">
        <div className="aspect-[4/5] overflow-hidden">
          <img src={primaryImage(product)} alt={product.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        </div>
      </Link>
      <div className="pt-4">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500">{category}</p><Link to="/product/$id" params={{ id: product.id }} className="mt-1 block font-semibold hover:underline">{product.title}</Link></div>
          <p className="font-semibold">R$ {product.price.toFixed(2).replace(".", ",")}</p>
        </div>
        <button disabled={!size || busy} onClick={() => { if (!size) return; setBusy(true); addItem(product, size); setTimeout(() => setBusy(false), 350); }} className="mt-3 w-full rounded-xl border border-white/10 py-2.5 text-sm font-semibold transition hover:border-white/30 hover:bg-white/5 disabled:opacity-30">
          {size ? (busy ? "Adicionado ✓" : "Adicionar ao carrinho") : "Sem estoque"}
        </button>
      </div>
    </article>
  );
}
