import asyncHandler from 'express-async-handler';

export const searchRawg = asyncHandler(async (req, res) => {
  const { q = '' } = req.query;
  if (!process.env.RAWG_API_KEY) {
    return res.status(503).json({ success: false, message: 'RAWG API key is not configured. Add RAWG_API_KEY to backend/.env.' });
  }
  if (!q.trim()) return res.status(400).json({ success: false, message: 'Search query q is required' });

  const url = new URL('https://api.rawg.io/api/games');
  url.searchParams.set('key', process.env.RAWG_API_KEY);
  url.searchParams.set('search', q);
  url.searchParams.set('page_size', '12');

  const response = await fetch(url);
  if (!response.ok) return res.status(502).json({ success: false, message: 'Game catalogue provider returned an error' });
  const result = await response.json();
  const data = (result.results || []).map(game => ({
    externalId: game.id,
    title: game.name,
    coverImage: game.background_image || '',
    releaseDate: game.released || null,
    genre: (game.genres || []).map(item => item.name),
    platforms: (game.platforms || []).map(item => item.platform.name),
    source: 'rawg'
  }));
  res.json({ success: true, data });
});
