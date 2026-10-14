import { createFileRoute } from "@tanstack/react-router";

type CatalogProduct = { title: string; price: number; stock: number };
type CartLine = { id: string; quantity: number };

const catalog: Record<string, CatalogProduct> = {
  a1: { title: "Nike Air Max Excee", price: 469.99, stock: 8 },
  a2: { title: "Camiseta Nike Sportswear Dri-FIT Tech Essentials", price: 170.99, stock: 10 },
  a3: { title: "Jaqueta Wind Tech", price: 289.9, stock: 12 },
  a4: { title: "Calça Jogger Motion", price: 199.9, stock: 25 },
  a5: { title: "Hoodie Essential Heavy", price: 249.9, stock: 22 },
  a6: { title: "Tênis Nike Court Vision Low", price: 399.99, stock: 7 },
  a7: { title: "Shorts Nike Dri-FIT Masculino", price: 85.49, stock: 15 },
  a8: { title: "Mochila Nike Brasilia 24L", price: 179.99, stock: 6 },
  a9: { title: "Regata Aero Dry", price: 89.9, stock: 31 },
  a10: { title: "Boné Everyday 6-Panel", price: 79.9, stock: 40 },
  a11: { title: "Meia Nike Everyday Cushioned", price: 89.99, stock: 20 },
  a12: { title: "Tênis Trail Terra", price: 489.9, stock: 9 },
  a13: { title: "Tênis Sprint Core", price: 329.9, stock: 12 },
  a14: { title: "Tênis Urban Street", price: 279.9, stock: 10 },
  a15: { title: "Tênis Run Velocity", price: 449.9, stock: 8 },
  a16: { title: "Tênis Court Minimal", price: 359.9, stock: 11 },
  a17: { title: "Camiseta Oversized Core", price: 99.9, stock: 30 },
  a18: { title: "Camiseta Essential Cotton", price: 79.9, stock: 35 },
  a19: { title: "Calça Cargo Utility", price: 219.9, stock: 14 },
  a20: { title: "Calça Training Flex", price: 189.9, stock: 18 },
  a21: { title: "Jaqueta Urban Shell", price: 319.9, stock: 9 },
  a22: { title: "Moletom Zip Essential", price: 229.9, stock: 17 },
  a23: { title: "Shorts Training Flex", price: 89.9, stock: 24 },
  a24: { title: "Regata Performance", price: 69.9, stock: 20 },
  a25: { title: "Mochila Urban 20L", price: 149.9, stock: 16 },
  a26: { title: "Boné Sport Classic", price: 69.9, stock: 22 },
  a27: { title: "Bolsa Gym Duffel", price: 159.9, stock: 12 },
  a28: { title: "Garrafa Térmica Steel", price: 59.9, stock: 40 },
  a29: { title: "Meia Sport Crew 3 Pares", price: 49.9, stock: 28 },
  a30: { title: "Shoulder Bag Street", price: 89.9, stock: 13 },
};

export const Route = createFileRoute("/api/mercadopago/create-preference")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const runtime = globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } };\n        const token = runtime.process?.env?.MERCADOPAGO_ACCESS_TOKEN;
        if (!token) {
          return Response.json(
            { error: "Configure MERCADOPAGO_ACCESS_TOKEN nas variáveis secretas do servidor." },
            { status: 503 },
          );
        }

        try {
          const body = await request.json() as { items?: CartLine[]; email?: string; coupon?: string };
          const email = typeof body.email === "string" ? body.email.trim() : "";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return Response.json({ error: "Informe um e-mail válido." }, { status: 400 });
          }
          if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) {
            return Response.json({ error: "A sacola está vazia ou contém itens demais." }, { status: 400 });
          }

          const coupon = typeof body.coupon === "string" ? body.coupon.trim().toUpperCase() : "";
          const hasCoupon = coupon === "PRIMEIRACOMPRA";
          const items = [];
          for (const line of body.items) {
            const product = catalog[line?.id];
            if (!product || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > product.stock) {
              return Response.json({ error: "Produto ou quantidade inválida." }, { status: 400 });
            }
            items.push({
              id: line.id,
              title: product.title,
              quantity: line.quantity,
              currency_id: "BRL",
              unit_price: hasCoupon ? Math.round(product.price * 0.9 * 100) / 100 : product.price,
            });
          }

          const originalSubtotal = body.items.reduce((sum, line) => sum + catalog[line.id]!.price * line.quantity, 0);
          if (originalSubtotal < 299) {
            items.push({ id: "frete", title: "Frete", quantity: 1, currency_id: "BRL", unit_price: 19.9 });
          }

          const requestUrl = new URL(request.url);
          const reference = `ATH-${crypto.randomUUID()}`;
          const payload: Record<string, unknown> = {
            items,
            payer: { email },
            external_reference: reference,
            statement_descriptor: "ATHLEX",
            metadata: { store: "ATHLEX", environment: "test" },
          };

          if (!["localhost", "127.0.0.1"].includes(requestUrl.hostname)) {
            payload.back_urls = {
              success: `${requestUrl.origin}/?payment=success`,
              pending: `${requestUrl.origin}/?payment=pending`,
              failure: `${requestUrl.origin}/?payment=failure`,
            };
            payload.auto_return = "approved";
          }

          const mpResponse = await fetch("https://api.mercadopago.com/checkout/preferences", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              "X-Idempotency-Key": reference,
            },
            body: JSON.stringify(payload),
          });
          const result = await mpResponse.json();
          if (!mpResponse.ok) {
            console.error("Mercado Pago preference error", mpResponse.status, result?.message);
            return Response.json(
              { error: "O Mercado Pago recusou a criação do checkout. Confira as credenciais de teste." },
              { status: 502 },
            );
          }

          const initPoint = result.sandbox_init_point || result.init_point;
          if (typeof initPoint !== "string" || !initPoint.startsWith("https://")) {
            return Response.json({ error: "O Mercado Pago não retornou um link de pagamento válido." }, { status: 502 });
          }
          return Response.json({ init_point: initPoint, external_reference: reference });
        } catch (error) {
          console.error("Mercado Pago checkout creation failed", error);
          return Response.json({ error: "Não foi possível iniciar o pagamento. Confira os dados e tente novamente." }, { status: 400 });
        }
      },
    },
  },
});
