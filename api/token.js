// learnX — Token Generator
// Generates auth tokens via DOHStudy backend

const DOHSTUDY_BASE = 'https://dohstudy-web.onrender.com';
const PW_BASE = 'https://doh-studyweb-pw.onrender.com';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const response = await fetch(`${PW_BASE}/generate_token.php`, {
      method: 'GET',
      headers: {
        'User-Agent': 'learnX/1.0',
        'Accept': 'application/json',
        'Referer': `${PW_BASE}/`,
        'Origin': PW_BASE,
      },
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    console.error('Token generation error:', err.message);
    return res.status(502).json({ error: 'Failed to generate token', detail: err.message });
  }
}
