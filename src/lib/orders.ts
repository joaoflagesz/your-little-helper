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
  await requireAdmin();
  const {count,error:countError}=await supabase.from("orders").select("id",{count:"exact",head:true});
  if(countError)throw countError;
  if((count??0)>0)return;
  const demos=[
    {name:"Carlos Mendes",email:"carlos.demo@example.com",phone:"(11) 99999-1001",address:"Rua Augusta, 1000 — São Paulo/SP",status:"pending",payment_status:"pending",total:299.90,items:[["teste","M","2",149.95]]},
    {name:"Lucas Almeida",email:"lucas.demo@example.com",phone:"(21) 98888-2002",address:"Av. Atlântica, 500 — Rio de Janeiro/RJ",status:"confirmed",payment_status:"paid",total:389.80,items:[["teste","42","1",389.80]]},
    {name:"Rafael Costa",email:"rafael.demo@example.com",phone:"(31) 97777-3003",address:"Rua Savassi, 250 — Belo Horizonte/MG",status:"processing",payment_status:"paid",total:249.90,items:[["teste","G","1",249.90]]},
    {name:"Pedro Martins",email:"pedro.demo@example.com",phone:"(41) 96666-4004",address:"Rua XV, 700 — Curitiba/PR",status:"shipped",payment_status:"paid",total:519.70,items:[["teste","40","1",519.70]]},
    {name:"André Rocha",email:"andre.demo@example.com",phone:"(51) 95555-5005",address:"Av. Ipiranga, 120 — Porto Alegre/RS",status:"delivered",payment_status:"paid",total:179.90,items:[["teste","Único","1",179.90]]},
    {name:"Marcos Silva",email:"marcos.demo@example.com",phone:"(85) 94444-6006",address:"Av. Beira-Mar, 900 — Fortaleza/CE",status:"cancelled",payment_status:"refunded",total:329.90,items:[["teste","GG","2",164.95]]}
  ];
  for(const d of demos){const {data,error}=await supabase.from("orders").insert({order_number:orderNumber(),customer_name:d.name,customer_email:d.email,customer_phone:d.phone,shipping_address:d.address,status:d.status,payment_method:"demo",payment_status:d.payment_status,subtotal:d.total,total:d.total,is_demo:true}).select().single();if(error)throw error;const {error:itemError}=await supabase.from("order_items").insert(d.items.map(([title,size,qty,price])=>({order_id:data.id,product_id:null,product_title:title,size,quantity:Number(qty),unit_price:Number(price),total_price:Number(price)*Number(qty)})));if(itemError)throw itemError;}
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
