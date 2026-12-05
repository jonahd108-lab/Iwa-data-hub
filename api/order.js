// IWA DATA HUB - Automatic Order - LIVE
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { reference, phone, planId, network } = req.body;
  if (!reference || !phone || !planId) return res.status(400).json({ error: 'Missing fields' });
  try {
    const verify = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` }
    });
    const verifyData = await verify.json();
    if (!verifyData.data || verifyData.data.status !== 'success') {
      return res.status(400).json({ error: 'Payment not confirmed' });
    }
    const meleRes = await fetch(`${process.env.MELE_BASE_URL}/buy-data`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.MELE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ plan_id: planId, phone_number: phone, network: network, reference: reference })
    });
    const meleData = await meleRes.json();
    return res.status(200).json({ success: true, mele: meleData });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
