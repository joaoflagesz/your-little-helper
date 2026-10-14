import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/mercadopago/create-preference")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
        if (!token) {
          return Response.json({ error: "Configure MERCADOPAGO_ACCESS_TOKEN no servidor." }, { status: 503 });
        }
        try {
          const body = await request.json();
          if (!Array.isArray(body.items) || body.items.length === 0) {
            return Response.json({ error: "Sacola vazia." }, { status: 400 });
          }
          const catalog = {
            a1: ["Runner Velocity X", 429.9], a2: ["Camiseta Core Training", 119.9],
            a3: ["Jaqueta Wind Tech", 289.9], a4: ["Calça Jogger Motion", 199.9],
            a5: ["Hoodie Essential Heavy", 249.9], a6: ["Tênis Urban Court", 349.9],
            a7: ["Shorts Performance 2-in-1", 139.9], a8: ["Mochila Active 24L", 229.9],
            a9: ["Regata Aero Dry", 89.9], a10: ["Boné Everyday 6-Panel", 79.9],
            a11: ["Meia Sport Cushion 3-Pack", 59.9], a12: ["Tênis Trail Terra", 489.9],
          } as Record<string, [string, number]>;
          const items = body.items.map((line: { id: string; quantity: number }) => {
            const product = catalog[line.id];
            if (!product || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 55) {
              throw new Error("Produto ou quantidade inválida.");
            }
            return { id: line.id, title: product[0], quantity: line.quantity, currency_id: "BRL", unit_price: product[1] };
          });
          const subtotal = items.reduce((sum: number, item: { unit_price: number; quantity: number }) => sum + item.unit_price * item.quantity, 0);
          if (subtotal < 299) items.push({ id: "frete", title: "Frete", quantity: 1, currency_id: "BRL", unit_price: 19.9 });
          const origin = new URL(request.url).origin;
          const reference = `ATH-${crypto.randomUUID()}`;
          const payload: Record<string, unknown> = {
            items, external_reference: reference, payer: { email: body.email },
            statement_descriptor: "ATHLEX",
          };
          if (!["localhost", "127.0.0.1"].includes(new URL(request.url).hostname)) {
            payload.back_urls = {
              success: origin + "/?payment=success",
              pending: origin + "/?payment=pending",
              failure: origin + "/?payment=failure",
            };
            payload.auto_return = "approved";
          }
          const mp = await fetch("https://api.mercadopago.com/checkout/preferences", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "X-Idempotency-Key": reference },
            body: JSON.stringify(payload),
          });
          const data = await mp.json();
          if (!mp.ok) return Response.json({ error: "Falha ao criar checkout. Confira as credenciais de teste." }, { status: 502 });
          const init_point = data.sandbox_init_point || data.init_point;
          if (!init_point) return Response.json({ error: "Link de pagamento não retornado." }, { status: 502 });
          return Response.json({ init_point, external_reference: reference });
        } catch {
          return Response.json({ error: "Não foi possível criar o checkout. Confira os dados e tente novamente." }, { status: 400 });
        }
      },
    },
  },
});
