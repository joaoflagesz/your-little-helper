import { useEffect,useState } from "react";
import { createFileRoute,Link,useParams } from "@tanstack/react-router";
import { ProductForm } from "@/components/product-form";
import { getAdminProduct } from "@/lib/admin";
import type { Product } from "@/lib/types";
export const Route=createFileRoute("/admin/products/$id")({component:EditProduct});
function EditProduct(){const{id}=useParams({from:"/admin/products/$id"});const[product,setProduct]=useState<Product|null>(null);const[error,setError]=useState("");
useEffect(()=>{getAdminProduct(id).then(setProduct).catch(e=>setError(e instanceof Error?e.message:"Erro ao carregar produto."));},[id]);
return <div className="p-5 sm:p-8"><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm text-zinc-500">Catálogo</p><h1 className="mt-1 text-3xl font-black">Editar produto</h1><p className="mt-2 text-sm text-zinc-500">Atualize informações, imagens e estoque.</p></div><Link to="/admin/products" className="rounded-xl border border-white/10 px-4 py-2 text-sm hover:bg-white/5">Voltar para produtos</Link></div>{error&&<div className="mt-8 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200">{error}</div>}{!error&&!product&&<p className="mt-10 text-zinc-500">Carregando produto...</p>}{product&&<div className="mt-8"><ProductForm product={product}/></div>}</div>}