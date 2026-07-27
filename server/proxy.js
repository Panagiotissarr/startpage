// Local Express proxy for development
// Usage: node server/proxy.js
// Requires: npm i express node-fetch cors

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const CLOUD_API_BASE = process.env.CLOUD_API_BASE;
const CLOUD_API_KEY = process.env.CLOUD_API_KEY;

if (!CLOUD_API_BASE || !CLOUD_API_KEY) {
  console.warn('Warning: CLOUD_API_BASE or CLOUD_API_KEY not set. Set them to forward requests.');
}

app.post('/api/chat', async (req, res) => {
  if (!CLOUD_API_BASE || !CLOUD_API_KEY) return res.status(500).json({ error: 'Server not configured: CLOUD_API_BASE/CLOUD_API_KEY missing' });

  try {
    const target = CLOUD_API_BASE.replace(/\/+$/,'') + '/chat';
    const r = await fetch(target, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLOUD_API_KEY
      },
      body: JSON.stringify(req.body)
    });

    const text = await r.text();
    try { res.status(r.status).json(JSON.parse(text)); } catch (e) { res.status(r.status).send(text); }
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy listening on http://localhost:${PORT}/api/chat`);
});
