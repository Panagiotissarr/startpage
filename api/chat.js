// Vercel Serverless function (api/chat.js)
// Expects two env vars: CLOUD_API_BASE and CLOUD_API_KEY

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const CLOUD_API_BASE = process.env.CLOUD_API_BASE;
  const CLOUD_API_KEY = process.env.CLOUD_API_KEY;

  if (!CLOUD_API_BASE || !CLOUD_API_KEY) {
    res.status(500).json({ error: 'Cloud API not configured on server. Set CLOUD_API_BASE and CLOUD_API_KEY.' });
    return;
  }

  let body = req.body;
  // In some serverless environments req.body may be a string
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) {}
  }

  try {
    const target = CLOUD_API_BASE.replace(/\/+$/,'') + '/chat';
    const r = await fetch(target, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLOUD_API_KEY
      },
      body: JSON.stringify(body)
    });

    const text = await r.text();
    // try parse
    try {
      const data = JSON.parse(text);
      res.status(r.status).json(data);
    } catch (e) {
      res.status(r.status).send(text);
    }
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
}
