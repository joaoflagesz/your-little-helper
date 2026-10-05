import { supabase } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin";
export type StoreCategory={id:string;name:string;slug:string;active:boolean;sort_order:number};
const defaults:StoreCategory[]=[{id:"clothes",name:"Roupas",slug:"roupas",active:true,sort_order:10},{id:"shoes",name:"Calçados",slug:"calcados",active:true,sort_order:20},{id:"accessories",name:"Acessórios",slug:"acessorios",active:true,sort_order:30}];
function slugify(value:string){return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
export async function getCategories(){const{data,error}=await supabase.from("categories").select("id,name,slug,active,sort_order").eq("active",true).order("sort_order").order("name");if(error)return defaults;return(data?.length?data:defaults) as StoreCategory[]}
export async function createCategory(name:string){await requireAdmin();const slug=slugify(name);const{data,error}=await supabase.from("categories").insert({id:slug,name:name.trim(),slug,active:true}).select("id,name,slug,active,sort_order").single();if(error)throw error;return data as StoreCategory}
export async function updateCategory(id:string,name:string){await requireAdmin();const{data,error}=await supabase.from("categories").update({name:name.trim(),slug:slugify(name)}).eq("id",id).select("id,name,slug,active,sort_order").single();if(error)throw error;return data as StoreCategory}
export async function deleteCategory(id:string){await requireAdmin();const{error}=await supabase.from("categories").delete().eq("id",id);if(error)throw error}

export async function getAllCategories(){await requireAdmin();const{data,error}=await supabase.from("categories").select("id,name,slug,active,sort_order").order("sort_order").order("name");if(error)throw error;return(data??[]) as StoreCategory[]}
export async function toggleCategory(id:string,active:boolean){await requireAdmin();const{data,error}=await supabase.from("categories").update({active}).eq("id",id).select("id,name,slug,active,sort_order").single();if(error)throw error;return data as StoreCategory}
