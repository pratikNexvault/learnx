// learnX — PW/Mission Jeet API Proxy
// Proxies requests to DOHStudy backend

const DOHSTUDY_BASE = 'https://dohstudy-web.onrender.com';
const PW_BASE = 'https://doh-studyweb-pw.onrender.com';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { type, path } = req.query;

  if (!type || !path) {
    return res.status(400).json({ error: 'Missing type or path parameter' });
  }

  try {
    let targetUrl;

    switch (type) {
      case 'pw':
        targetUrl = `${PW_BASE}/${path}`;
        break;
      case 'mission-jeet':
        targetUrl = `${DOHSTUDY_BASE}/mission-jeet/${path}`;
        break;
      case 'doh':
        targetUrl = `${DOHSTUDY_BASE}/${path}`;
        break;
      default:
        return res.status(400).json({ error: 'Invalid type. Use: pw, mission-jeet, doh' });
    }

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        'User-Agent': 'learnX/1.0',
        'Accept': 'application/json, text/html, */*',
        'Referer': `${DOHSTUDY_BASE}/`,
      },
    });

    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const data = await response.json();
      return res.status(response.status).json(data);
    } else {
      const text = await response.text();
      res.setHeader('Content-Type', contentType);
      return res.status(response.status).send(text);
    }
  } catch (err) {
    console.error('Proxy error:', err.message);
    return res.status(502).json({ error: 'Failed to reach upstream server', detail: err.message });
  }
}
