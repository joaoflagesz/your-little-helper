import { supabase } from "./supabase";
import type { Product } from "./types";

function normalizeProduct(product: any): Product {
  return {
    ...product,
    price: Number(product.price ?? 0),
    description: product.description ?? "",
    product_variants: (product.product_variants ?? []).map((v: any) => ({
      ...v,
      stock_quantity: Number(v.stock_quantity ?? 0),
    })),
    product_images: product.product_images ?? [],
  } as Product;
}

export async function getActiveProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_variants(*), product_images(*)")
    .eq("status", "active")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(normalizeProduct);
}

export async function getProduct(id: string) {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_variants(*), product_images(*)")
    .eq("id", id)
    .eq("status", "active")
    .maybeSingle();
  if (error) throw error;
  return data ? normalizeProduct(data) : null;
}

export function primaryImage(product: Product) {
  return product.product_images?.find((i) => i.is_primary)?.image_url
    ?? product.product_images?.[0]?.image_url
    ?? "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85";
}
