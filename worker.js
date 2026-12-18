export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    try {
      const { itemId, title, starsAmount } = await request.json();
      const BOT_TOKEN = "9225731520:AAGp1bQ4Y9Pe_-1VOXgq_ozuaxaiZhXb-EI";
      const tgUrl = "https://" + "api.telegram.org/bot" + BOT_TOKEN + "/createInvoiceLink";

      const tgRes = await fetch(tgUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title || "Neon Drift Item",
          description: `Покупка в игре Neon Drift (${itemId})`,
          payload: itemId || "item",
          provider_token: "",
          currency: "XTR",
          prices: [{ label: title || "Покупка", amount: Number(starsAmount) || 1 }]
        })
      });

      const data = await tgRes.json();
      return new Response(JSON.stringify({ invoiceLink: data.result }), {
        headers: { ...cors, "Content-Type": "application/json" }
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: e.message }), {
        status: 500,
        headers: { ...cors, "Content-Type": "application/json" }
      });
    }
  }
};
