// learnX — Stream URL Resolver
// Fetches live stream URLs via DOHStudy backend

const PW_BASE = 'https://doh-studyweb-pw.onrender.com';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { batch_id, subject_id, topic_id, video_id } = req.query;

  if (!batch_id || !subject_id || !topic_id || !video_id) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  try {
    const params = new URLSearchParams({ batch_id, subject_id, topic_id, video_id });
    const response = await fetch(`${PW_BASE}/get-stream-url?${params}`, {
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
    console.error('Stream URL error:', err.message);
    return res.status(502).json({ error: 'Failed to fetch stream URL', detail: err.message });
  }
}
