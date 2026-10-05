export type Category = string;
export type ProductStatus = "active" | "draft";
export type ProductVariant = { id:string; product_id:string; size:string; stock_quantity:number; };
export type ProductImage = { id:string; product_id:string; image_url:string; is_primary:boolean; };
export type Product = { id:string; title:string; description:string|null; price:number; category:Category; status:ProductStatus; created_at:string; product_variants?:ProductVariant[]; product_images?:ProductImage[]; };
export const categoryLabels: Record<string,string> = { clothes:"Roupas", shoes:"Calçados", accessories:"Acessórios" };
export const categorySizes: Record<string,string[]> = { clothes:["P","M","G","GG"], shoes:["38","39","40","41","42","43","44"], accessories:["Único"] };
export function labelForCategory(category:string){ return categoryLabels[category] ?? category; }
export function sizesForCategory(category:string){ return categorySizes[category] ?? ["Único"]; }
