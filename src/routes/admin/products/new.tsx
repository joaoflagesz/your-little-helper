import { createFileRoute } from "@tanstack/react-router";
import { ProductForm } from "@/components/product-form";

export const Route = createFileRoute("/admin/products/new")({ component: NewProduct });

function NewProduct() {
  return <div className="p-5 sm:p-8"><p className="text-sm text-zinc-500">Catálogo</p><h1 className="mt-1 text-3xl font-black">Novo produto</h1><p className="mt-2 mb-8 text-sm text-zinc-500">Cadastre produto, imagens, tamanhos e estoque.</p><ProductForm /></div>;
}
