import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ImagePlus, Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { categoryLabels, sizesForCategory, type Category, type Product } from "@/lib/types";
import { getCategories, type StoreCategory } from "@/lib/categories";
import { saveProduct, uploadProductImage } from "@/lib/admin";
import { primaryImage } from "@/lib/data";

type Props = { product?: Product | null };

export function ProductForm({ product }: Props) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(product?.title ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product?.price?.toString() ?? "");
  const [category, setCategory] = useState<Category>(product?.category ?? "clothes");
  const [status, setStatus] = useState<"active" | "draft">(product?.status ?? "draft");
  const [variants, setVariants] = useState<Array<{ size: string; stock_quantity: number }>>(product?.product_variants?.map(v => ({ size: v.size, stock_quantity: v.stock_quantity })) ?? []);
  const [images, setImages] = useState<Array<{ image_url: string; is_primary: boolean }>>(product?.product_images?.map(i => ({ image_url: i.image_url, is_primary: i.is_primary })) ?? []);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<StoreCategory[]>([]);

  useEffect(() => {
    if (!product || variants.length) return;
    setVariants(sizesForCategory(product.category).map(size => ({ size, stock_quantity: 0 })));
  }, [product, variants.length]);

  function changeCategory(value: Category) {
    setCategory(value);
    if (!product) setVariants(sizesForCategory(value).map(size => ({ size, stock_quantity: 0 })));
  }

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    try {
      const urls = await Promise.all(Array.from(files).map(uploadProductImage));
      setImages(current => [...current, ...urls.map((url, index) => ({ image_url: url, is_primary: current.length === 0 && index === 0 }))]);
      toast.success("Imagem enviada.");
    } catch (e) { toast.error(e instanceof Error ? e.message : "Falha ao enviar imagem."); }
  }

  async function submit() {
    if (!title.trim() || Number(price) <= 0) return toast.error("Preencha nome e preço.");
    setSaving(true);
    try {
      await saveProduct({ id: product?.id, title, description, price: Number(price), category, status, variants: variants.filter(v => v.size), images });
      toast.success(product ? "Produto atualizado." : "Produto criado com sucesso.");
      navigate({ to: "/admin/products" });
    } catch (e) { toast.error(e instanceof Error ? e.message : "Não foi possível salvar."); }
    finally { setSaving(false); }
  }

  return <div className="max-w-4xl">
    <div className="grid gap-5 rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-7">
      <label className="text-sm">Nome do produto<input value={title} onChange={e => setTitle(e.target.value)} placeholder="Ex.: Oversized Essential Tee" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-white/30" /></label>
      <label className="text-sm">Descrição<textarea value={description} onChange={e => setDescription(e.target.value)} rows={5} className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-white/30" /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm">Preço<input type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none" /></label><label className="text-sm">Categoria<select value={category} onChange={e => changeCategory(e.target.value as Category)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none">{(categories.length ? categories : Object.entries(categoryLabels).map(([key, label]) => ({ id:key, name:label, slug:key, active:true, sort_order:0 }))).map(c => <option key={c.id} value={c.id} className="bg-zinc-900">{c.name}</option>)}</select></label></div>
      <div><div className="mb-3 flex items-center justify-between"><p className="text-sm font-semibold">Imagens</p><label className="cursor-pointer rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/5"><Upload className="mr-2 inline h-4 w-4" /> Enviar<input type="file" accept="image/*" multiple className="hidden" onChange={e => upload(e.target.files)} /></label></div>
        <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/20 text-center text-zinc-500 hover:border-white/30"><ImagePlus className="mb-3 h-7 w-7" /><span className="text-sm">Arraste imagens aqui ou clique para selecionar</span><input type="file" accept="image/*" multiple className="hidden" onChange={e => upload(e.target.files)} /></label>
        {images.length > 0 && <div className="mt-4 grid grid-cols-4 gap-3">{images.map((img, i) => <div key={img.image_url} className="group relative aspect-square overflow-hidden rounded-xl"><img src={img.image_url} alt="" className="h-full w-full object-cover" />{img.is_primary && <span className="absolute bottom-2 left-2 rounded bg-white px-2 py-1 text-[10px] font-bold text-black">Principal</span>}<button type="button" onClick={() => setImages(images.filter((_, index) => index !== i))} className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 opacity-0 transition group-hover:opacity-100"><Trash2 className="h-3.5 w-3.5" /></button></div>)}</div>}
      </div>
      <div><div className="mb-3 flex items-center justify-between"><p className="text-sm font-semibold">Tamanhos e estoque</p><button type="button" onClick={() => setVariants([...variants, { size: "", stock_quantity: 0 }])} className="text-xs text-zinc-400 hover:text-white"><Plus className="mr-1 inline h-4 w-4" /> Adicionar tamanho</button></div><div className="space-y-2">{variants.map((v, i) => <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2"><input value={v.size} onChange={e => setVariants(variants.map((x, j) => j === i ? { ...x, size: e.target.value } : x))} placeholder="Tamanho" className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none" /><input type="number" min="0" value={v.stock_quantity} onChange={e => setVariants(variants.map((x, j) => j === i ? { ...x, stock_quantity: Number(e.target.value) } : x))} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none" /><button type="button" onClick={() => setVariants(variants.filter((_, j) => j !== i))} className="rounded-xl border border-white/10 px-3 hover:bg-white/5"><Trash2 className="h-4 w-4" /></button></div>)}</div></div>
      <div className="flex items-center justify-between border-t border-white/10 pt-5"><div><p className="text-sm font-semibold">Status</p><p className="text-xs text-zinc-500">Produtos ativos aparecem na loja.</p></div><div className="flex rounded-xl border border-white/10 p-1"><button type="button" onClick={() => setStatus("draft")} className={"rounded-lg px-4 py-2 text-xs " + (status === "draft" ? "bg-white text-black" : "text-zinc-500")}>Rascunho</button><button type="button" onClick={() => setStatus("active")} className={"rounded-lg px-4 py-2 text-xs " + (status === "active" ? "bg-white text-black" : "text-zinc-500")}>Ativo</button></div></div>
      <button onClick={submit} disabled={saving} className="rounded-xl bg-white py-3.5 font-bold text-black disabled:opacity-40">{saving ? "Salvando..." : product ? "Salvar alterações" : "Criar produto"}</button>
    </div>
  </div>;
}
