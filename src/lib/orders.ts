import { supabase } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin";

export type OrderStatus = "pending"|"confirmed"|"processing"|"shipped"|"delivered"|"cancelled";
export type PaymentStatus = "pending"|"paid"|"failed"|"refunded";
export type OrderItem = { id:string; order_id:string; product_id:string|null; product_title:string; size:string; quantity:number; unit_price:number; total_price:number };
export type Order = { id:string; order_number:string; customer_name:string; customer_email:string; customer_phone:string|null; shipping_address:string; status:OrderStatus; payment_method:string; payment_status:PaymentStatus; subtotal:number; shipping_fee:number; discount:number; total:number; notes:string|null; is_demo:boolean; created_at:string; updated_at:string; order_items?:OrderItem[] };

function normalize(o:any):Order {
  return {...o, subtotal:Number(o.subtotal??0), shipping_fee:Number(o.shipping_fee??0), discount:Number(o.discount??0), total:Number(o.total??0), order_items:(o.order_items??[]).map((i:any)=>({...i,quantity:Number(i.quantity??0),unit_price:Number(i.unit_price??0),total_price:Number(i.total_price??0)}))};
}
function orderNumber(){return "AT-"+Date.now().toString(36).toUpperCase().slice(-8);}
export async function createOrder(input:{customer_name:string;customer_email:string;customer_phone?:string;shipping_address:string;items:Array<{product_id:string;product_title:string;size:string;quantity:number;unit_price:number}>;total:number}) {
  const subtotal=input.items.reduce((s,i)=>s+i.unit_price*i.quantity,0);
  const {data,error}=await supabase.from("orders").insert({order_number:orderNumber(),customer_name:input.customer_name.trim(),customer_email:input.customer_email.trim(),customer_phone:input.customer_phone?.trim()||null,shipping_address:input.shipping_address.trim(),subtotal,shipping_fee:0,discount:0,total:input.total,status:"pending",payment_method:"demo",payment_status:"pending",is_demo:true}).select().single();
  if(error)throw error;
  const rows=input.items.map(i=>({order_id:data.id,product_id:i.product_id,product_title:i.product_title,size:i.size,quantity:i.quantity,unit_price:i.unit_price,total_price:i.unit_price*i.quantity}));
  const {error:itemError}=await supabase.from("order_items").insert(rows);
  if(itemError){await supabase.from("orders").delete().eq("id",data.id);throw itemError;}
  return normalize({...data,order_items:rows});
}
export async function ensureDemoOrders(){
  // Demo records must be seeded explicitly and never inserted into a live store automatically.
  await requireAdmin();
}
export async function getAdminOrders(){await requireAdmin();
  const {data,error}=await supabase.from("orders").select("*, order_items(*)").order("created_at",{ascending:false});
  if(error)throw error;
  return (data??[]).map(normalize);
}
export async function updateOrderStatus(id:string,status:OrderStatus){await requireAdmin();
  const {data,error}=await supabase.from("orders").update({status,updated_at:new Date().toISOString()}).eq("id",id).select().single();
  if(error)throw error;
  return normalize(data);
}
export async function updatePaymentStatus(id:string,payment_status:PaymentStatus){await requireAdmin();
  const {data,error}=await supabase.from("orders").update({payment_status,updated_at:new Date().toISOString()}).eq("id",id).select().single();
  if(error)throw error;
  return normalize(data);
}
