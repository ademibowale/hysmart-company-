// Vercel serverless function. Configure RESEND_API_KEY and CONTACT_TO_EMAIL in Vercel.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { name, company, email, phone, product, message } = req.body || {};
  if (!name || !email || !product || !message) return res.status(400).json({ error: 'Please complete all required fields.' });
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
    return res.status(503).json({ error: 'Contact email service is not configured.' });
  }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'HySmart Website <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `Website enquiry: ${product}`,
      text: `New enquiry from HySmart website\n\nName: ${name}\nCompany: ${company || 'Not provided'}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nProduct: ${product}\n\nRequirements:\n${message}`
    })
  });
  const data = await response.json();
  if (!response.ok) return res.status(502).json({ error: 'Unable to send enquiry.', details: data });
  return res.status(200).json({ ok: true });
}
