// learnX — Batch Data Proxy
// Fetches batch/course data from DOHStudy sources

const PW_BASE = 'https://doh-studyweb-pw.onrender.com';
const DOHSTUDY_BASE = 'https://dohstudy-web.onrender.com';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { source, batch_id } = req.query;

  try {
    let data;

    if (source === 'pw') {
      // PW batches from GitHub (same as DOHStudy proxy)
      const response = await fetch('https://studystark.github.io/batches/batches.json', {
        headers: { 'User-Agent': 'learnX/1.0' },
      });
      data = await response.json();
    } else if (source === 'doh') {
      const response = await fetch(`${DOHSTUDY_BASE}/batches.json`, {
        headers: { 'User-Agent': 'learnX/1.0' },
      });
      data = await response.json();
    } else {
      return res.status(400).json({ error: 'Invalid source. Use: pw, doh' });
    }

    // If batch_id requested, filter for specific batch
    if (batch_id && Array.isArray(data)) {
      data = data.filter(b => b.batch_id === batch_id || b.id === batch_id);
    }

    return res.status(200).json(data);
  } catch (err) {
    console.error('Batch data error:', err.message);
    return res.status(502).json({ error: 'Failed to fetch batch data', detail: err.message });
  }
}
