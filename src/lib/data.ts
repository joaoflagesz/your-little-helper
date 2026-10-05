import { supabase } from "./supabase";
import type { Product } from "./types";

const demoImage="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85";
const demoProducts: Product[]=Array.from({length:12},(_,i)=>({
 id:`00000000-0000-4000-8000-0000000000${String(i+1).padStart(2,"0")}`,
 title:"teste", description:"teste", price:100+i*10,
 category:(["clothes","shoes","accessories"] as const)[i%3], status:"active",
 created_at:new Date(Date.now()-i*86400000).toISOString(),
 product_variants:[{id:`demo-variant-${i}`,product_id:`00000000-0000-4000-8000-0000000000${String(i+1).padStart(2,"0")}`,size:"teste",stock_quantity:10}],
 product_images:[],
}));

function normalizeProduct(product:any):Product{return {...product,price:Number(product.price??0),description:product.description??"",product_variants:(product.product_variants??[]).map((v:any)=>({...v,stock_quantity:Number(v.stock_quantity??0)})),product_images:product.product_images??[]} as Product;}

export async function getActiveProducts(){
 const {data,error}=await supabase.from("products").select("*, product_variants(*), product_images(*)").eq("status","active").order("created_at",{ascending:false});
 if(error) return demoProducts;
 return [...data.map(normalizeProduct), ...demoProducts];
}
export async function getProduct(id:string){
 const {data,error}=await supabase.from("products").select("*, product_variants(*), product_images(*)").eq("id",id).maybeSingle();
 if(!error&&data) return normalizeProduct(data);
 return demoProducts.find(p=>p.id===id)||null;
}
export function primaryImage(product:Product){return product.product_images?.find(i=>i.is_primary)?.image_url??product.product_images?.[0]?.image_url??demoImage;}
