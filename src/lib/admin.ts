import { supabase } from "./supabase";
import type { Product, ProductImage, ProductVariant } from "./types";

function normalizeProduct(product: any): Product {
  return {...product, price:Number(product.price??0), description:product.description??"", product_variants:(product.product_variants??[]).map((v:any)=>({...v,stock_quantity:Number(v.stock_quantity??0)})), product_images:product.product_images??[]} as Product;
}
export async function isAdmin() {
  const {data:userData,error:userError}=await supabase.auth.getUser();
  if(userError||!userData.user)return false;
  const {data,error}=await supabase.from("admin_users").select("user_id").eq("user_id",userData.user.id).maybeSingle();
  return !error&&Boolean(data);
}
export async function requireAdmin() {
  const {data}=await supabase.auth.getUser();
  if(!data.user||!(await isAdmin()))throw new Error("ADMIN_REQUIRED");
  return data.user;
}
async function seedDemoProducts(count:number) {
  const demo=Array.from({length:count},(_,i)=>({title:"teste",description:"teste",price:100+i*10,category:(["clothes","shoes","accessories"] as const)[i%3],status:"active" as const}));
  const {data:products,error}=await supabase.from("products").insert(demo).select();
  if(error)throw error;
  const rows=(products??[]).map((p:any)=>({product_id:p.id,size:"teste",stock_quantity:10}));
  if(rows.length){const {error:variantError}=await supabase.from("product_variants").insert(rows);if(variantError)throw variantError;}
}
export async function getAdminProducts() {
  await requireAdmin();
  const {data,error}=await supabase.from("products").select("*, product_variants(*), product_images(*)").order("created_at",{ascending:false});
  if(error)throw error;
  let products=(data??[]).map(normalizeProduct);
  if(products.length<12){await seedDemoProducts(12-products.length);const {data:seeded,error:seedError}=await supabase.from("products").select("*, product_variants(*), product_images(*)").order("created_at",{ascending:false});if(seedError)throw seedError;products=(seeded??[]).map(normalizeProduct);}
  return products;
}
export async function getAdminProduct(id:string) {
  await requireAdmin();
  const {data,error}=await supabase.from("products").select("*, product_variants(*), product_images(*)").eq("id",id).maybeSingle();
  if(error)throw error;
  return data?normalizeProduct(data):null;
}
export async function saveProduct(input:{id?:string;title:string;description:string;price:number;category:Product["category"];status:Product["status"];variants:Array<{size:string;stock_quantity:number}>;images:Array<{image_url:string;is_primary:boolean}>}) {
  await requireAdmin();
  const payload={title:input.title.trim()||"teste",description:input.description?.trim()||"teste",price:Number(input.price)||0,category:input.category,status:input.status};
  const result=input.id?await supabase.from("products").update(payload).eq("id",input.id).select().single():await supabase.from("products").insert(payload).select().single();
  if(result.error)throw result.error;
  const product=normalizeProduct(result.data);
  if(input.id){const {error}=await supabase.from("product_variants").delete().eq("product_id",product.id);if(error)throw error;const {error:imageError}=await supabase.from("product_images").delete().eq("product_id",product.id);if(imageError)throw imageError;}
  const variants=input.variants.filter(v=>v.size.trim()).map(v=>({product_id:product.id,size:v.size.trim(),stock_quantity:Number(v.stock_quantity)||0}));
  if(variants.length){const {error}=await supabase.from("product_variants").insert(variants);if(error)throw error;}
  if(input.images.length){const {error}=await supabase.from("product_images").insert(input.images.map(i=>({...i,product_id:product.id})));if(error)throw error;}
  return product;
}
export async function deleteProduct(id:string){await requireAdmin();const {error}=await supabase.from("products").delete().eq("id",id);if(error)throw error;}
export async function uploadProductImage(file:File){await requireAdmin();const ext=file.name.split(".").pop()?.toLowerCase()??"jpg";const path=`products/${crypto.randomUUID()}.${ext}`;const {error}=await supabase.storage.from("product-media").upload(path,file,{upsert:false,contentType:file.type});if(error)throw error;return supabase.storage.from("product-media").getPublicUrl(path).data.publicUrl;}
export type AdminProductData={product:Product;variants:ProductVariant[];images:ProductImage[]};
export async function updateVariantStock(variantId:string,stockQuantity:number){await requireAdmin();const{error}=await supabase.from("product_variants").update({stock_quantity:Math.max(0,Math.floor(stockQuantity))}).eq("id",variantId);if(error)throw error;}


export async function updateProductStatus(productId:string,status:Product["status"]){
  await requireAdmin();
  const {error}=await supabase.from("products").update({status}).eq("id",productId);
  if(error)throw error;
}

export async function duplicateProduct(productId:string){
  await requireAdmin();
  const {data:source,error:sourceError}=await supabase.from("products").select("*, product_variants(*), product_images(*)").eq("id",productId).single();
  if(sourceError)throw sourceError;
  const {data:created,error:createError}=await supabase.from("products").insert({
    title:`${source.title} (cópia)`,
    description:source.description??"",
    price:Number(source.price)||0,
    category:source.category,
    status:"draft",
  }).select().single();
  if(createError)throw createError;
  const variants=(source.product_variants??[]).map((v:any)=>({product_id:created.id,size:v.size,stock_quantity:Number(v.stock_quantity)||0}));
  if(variants.length){const {error}=await supabase.from("product_variants").insert(variants);if(error)throw error;}
  const images=(source.product_images??[]).map((i:any)=>({product_id:created.id,image_url:i.image_url,is_primary:Boolean(i.is_primary)}));
  if(images.length){const {error}=await supabase.from("product_images").insert(images);if(error)throw error;}
  return normalizeProduct({...created,product_variants:variants,product_images:images});
}
