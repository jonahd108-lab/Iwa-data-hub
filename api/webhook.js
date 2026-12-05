export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const body = req.body;
  const ref = body?.data?.reference || "";
  const metadata = body?.data?.metadata || {};
  const isData = ref.startsWith("DATA-") || metadata.product === "data";
  if (isData) {
    console.log("Data payment:", ref);
    return res.json({ received: true, handled: "data" });
  }
  try {
    await fetch("https://daniel-nasarawa-lesson-plan-ai.ai.studio/api/billing/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (e) {}
  return res.json({ received: true, handled: "lesson-plan-forwarded" });
}
