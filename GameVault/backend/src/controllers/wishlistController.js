import asyncHandler from 'express-async-handler';
import Wishlist from '../models/Wishlist.js';
import Game from '../models/Game.js';

export const getWishlist = asyncHandler(async (req, res) => {
  const items = await Wishlist.find({ user: req.user._id }).populate('game').sort({ createdAt: -1 });
  res.json({ success: true, data: items });
});

export const addWishlist = asyncHandler(async (req, res) => {
  if (!await Game.exists({ _id: req.params.gameId })) return res.status(404).json({ success: false, message: 'Game not found' });
  await Wishlist.updateOne({ user: req.user._id, game: req.params.gameId }, { $setOnInsert: { user: req.user._id, game: req.params.gameId } }, { upsert: true });
  res.status(201).json({ success: true, message: 'Added to wishlist' });
});

export const removeWishlist = asyncHandler(async (req, res) => {
  await Wishlist.findOneAndDelete({ user: req.user._id, game: req.params.gameId });
  res.json({ success: true, message: 'Removed from wishlist' });
});
