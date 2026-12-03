import asyncHandler from 'express-async-handler';
import Game from '../models/Game.js';
import Review from '../models/Review.js';

export const listGames = asyncHandler(async (req, res) => {
  const { search = '', genre = '', platform = '', page = 1 } = req.query;
  const limit = 12;
  const filter = {};
  if (search) filter.title = { $regex: search, $options: 'i' };
  if (genre) filter.genre = genre;
  if (platform) filter.platforms = platform;
  const currentPage = Math.max(1, Number(page) || 1);
  const [games, total] = await Promise.all([
    Game.find(filter).sort({ createdAt: -1 }).skip((currentPage - 1) * limit).limit(limit),
    Game.countDocuments(filter)
  ]);
  res.json({ success: true, data: games, pagination: { page: currentPage, pages: Math.ceil(total / limit), total } });
});

export const getGame = asyncHandler(async (req, res) => {
  const game = await Game.findById(req.params.id);
  if (!game) return res.status(404).json({ success: false, message: 'Game not found' });
  const reviews = await Review.find({ game: game._id }).populate('user', 'name avatar').sort({ createdAt: -1 });
  res.json({ success: true, data: { ...game.toObject(), reviews } });
});

export const createGame = asyncHandler(async (req, res) => {
  const game = await Game.create(req.body);
  res.status(201).json({ success: true, data: game });
});

export const deleteGame = asyncHandler(async (req, res) => {
  const game = await Game.findByIdAndDelete(req.params.id);
  if (!game) return res.status(404).json({ success: false, message: 'Game not found' });
  await Review.deleteMany({ game: game._id });
  res.json({ success: true, message: 'Game deleted' });
});
