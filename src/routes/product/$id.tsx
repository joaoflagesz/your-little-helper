import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { StoreHeader } from "@/components/store-shell";
import { getProduct, primaryImage } from "@/lib/data";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";

export const Route = createFileRoute("/product/$id")({ component: ProductPage });

function ProductPage() {
  const { id } = useParams({ from: "/product/$id" });
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [image, setImage] = useState("");
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => { getProduct(id).then((data) => { setProduct(data); if (data) { setSelectedSize(data.product_variants?.find(v => v.stock_quantity > 0)?.size ?? ""); setImage(primaryImage(data)); } }).catch(console.error); }, [id]);

  const images = useMemo(() => product?.product_images?.length ? product.product_images.map(i => i.image_url) : image ? [image] : [], [product, image]);

  if (!product) return <div className="min-h-screen bg-[#090909] text-white"><StoreHeader /><div className="mx-auto max-w-7xl px-4 py-32 text-center text-zinc-500">Produto não encontrado.</div></div>;

  function buy() {
    if (!selectedSize) return;
    addItem(product, selectedSize);
    navigate({ to: "/cart" });
  }

  return <div className="min-h-screen bg-[#090909] text-white"><StoreHeader /><main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 atelier-reveal">
    <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft className="h-4 w-4" /> Voltar à loja</Link>
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="grid grid-cols-4 gap-3"><div className="col-span-3 aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl transition-all duration-700 hover:-translate-y-1"><img src={image || primaryImage(product)} alt={product.title} className="h-full w-full object-cover transition duration-[1200ms] hover:scale-105" /></div><div className="space-y-3">{images.map((src, i) => <button key={src + i} onClick={() => setImage(src)} className="aspect-square w-full overflow-hidden rounded-xl border border-white/10 transition-all duration-300 hover:scale-105 hover:border-white/40"><img src={src} alt="" className="h-full w-full object-cover" /></button>)}</div></div>
      <div className="py-4 lg:py-10"><p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{product.category}</p><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{product.title}</h1><p className="mt-5 text-2xl font-semibold">R$ {product.price.toFixed(2).replace(".", ",")}</p><p className="mt-7 max-w-xl leading-7 text-zinc-400">{product.description}</p>
        <div className="mt-10"><p className="mb-3 text-sm font-semibold">Tamanho</p><div className="flex flex-wrap gap-2">{product.product_variants?.map(v => <button key={v.id} disabled={v.stock_quantity <= 0} onClick={() => setSelectedSize(v.size)} className={"relative min-w-14 rounded-xl border px-4 py-3 text-sm transition-all duration-300 hover:-translate-y-1 " + (selectedSize === v.size ? "border-white bg-white text-black" : "border-white/10 hover:border-white/30") + " disabled:cursor-not-allowed disabled:opacity-25"}>{v.size}{selectedSize === v.size && <Check className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-white text-black" />}</button>)}</div></div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2"><button onClick={() => selectedSize && addItem(product, selectedSize)} disabled={!selectedSize} className="rounded-xl border border-white/20 py-4 font-bold transition-all duration-300 hover:-translate-y-1 hover:bg-white/5 disabled:opacity-30">Adicionar ao carrinho</button><button onClick={buy} disabled={!selectedSize} className="flex items-center justify-center gap-2 rounded-xl bg-white py-4 font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-zinc-200 hover:shadow-[0_18px_45px_rgba(255,255,255,.12)] disabled:opacity-30"><ShoppingBag className="h-4 w-4" /> Comprar agora</button></div>
      </div>
    </div>
  </main></div>;
}
