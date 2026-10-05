import { supabase } from "./supabase";
import type { Product, ProductImage, ProductVariant } from "./types";

export async function requireAdmin() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("AUTH_REQUIRED");
  return data.user;
}

export async function getAdminProducts() {
  const { data, error } = await supabase.from("products").select("*, product_variants(*), product_images(*)").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function saveProduct(input: {
  id?: string;
  title: string;
  description: string;
  price: number;
  category: Product["category"];
  status: Product["status"];
  variants: Array<{ size: string; stock_quantity: number }>;
  images: Array<{ image_url: string; is_primary: boolean }>;
}) {
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) throw new Error("AUTH_REQUIRED");

  const payload = { title: input.title, description: input.description, price: input.price, category: input.category, status: input.status };
  const productResult = input.id
    ? await supabase.from("products").update(payload).eq("id", input.id).select().single()
    : await supabase.from("products").insert(payload).select().single();
  if (productResult.error) throw productResult.error;
  const product = productResult.data as Product;

  if (input.id) {
    const { error } = await supabase.from("product_variants").delete().eq("product_id", product.id);
    if (error) throw error;
    await supabase.from("product_images").delete().eq("product_id", product.id);
  }

  if (input.variants.length) {
    const { error } = await supabase.from("product_variants").insert(input.variants.map(v => ({ ...v, product_id: product.id })));
    if (error) throw error;
  }
  if (input.images.length) {
    const { error } = await supabase.from("product_images").insert(input.images.map(i => ({ ...i, product_id: product.id })));
    if (error) throw error;
  }
  return product;
}

export async function deleteProduct(id: string) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

export async function uploadProductImage(file: File) {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `products/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("product-media").upload(path, file, { upsert: false, contentType: file.type });
  if (error) throw error;
  const { data } = supabase.storage.from("product-media").getPublicUrl(path);
  return data.publicUrl;
}

export type AdminProductData = { product: Product; variants: ProductVariant[]; images: ProductImage[] };
