export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const { itemId, title, starsAmount } = req.body || {};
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
    return res.status(200).json({ invoiceLink: data.result });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
