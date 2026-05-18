export default async function handler(req, res) {
  const url = req.query.url;
  if (!url || !url.includes('mulebuy.com')) {
    return res.status(400).json({ error: 'Ongeldige URL' });
  }
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'nl-NL,nl;q=0.9,en;q=0.8',
        'Referer': 'https://mulebuy.com/',
      }
    });
    const html = await response.text();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ contents: html });
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
}
