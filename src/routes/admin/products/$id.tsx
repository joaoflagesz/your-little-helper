import { useEffect, useState } from "react";
import { createFileRoute, useParams } from "@tanstack/react-router";
import { ProductForm } from "@/components/product-form";
import { getProduct } from "@/lib/data";
import type { Product } from "@/lib/types";

export const Route = createFileRoute("/admin/products/$id")({ component: EditProduct });

function EditProduct() {
  const { id } = useParams({ from: "/admin/products/$id" });
  const [product, setProduct] = useState<Product | null>(null);
  useEffect(() => { getProduct(id).then(setProduct).catch(console.error); }, [id]);
  return <div className="p-5 sm:p-8"><p className="text-sm text-zinc-500">Catálogo</p><h1 className="mt-1 text-3xl font-black">Editar produto</h1><p className="mt-2 mb-8 text-sm text-zinc-500">Atualize informações, imagens e estoque.</p>{product ? <ProductForm product={product} /> : <p className="text-zinc-500">Carregando...</p>}</div>;
}
