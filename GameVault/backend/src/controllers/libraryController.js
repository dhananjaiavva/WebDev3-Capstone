import asyncHandler from 'express-async-handler';
import LibraryItem from '../models/LibraryItem.js';
import Game from '../models/Game.js';

export const getLibrary = asyncHandler(async (req, res) => {
  const items = await LibraryItem.find({ user: req.user._id }).populate('game').sort({ updatedAt: -1 });
  res.json({ success: true, data: items });
});

export const saveLibraryItem = asyncHandler(async (req, res) => {
  const { gameId, status = 'Backlog', hoursPlayed = 0 } = req.body;
  if (!gameId || !await Game.exists({ _id: gameId })) return res.status(404).json({ success: false, message: 'Valid gameId is required' });
  if (!['Playing', 'Completed', 'Backlog', 'Dropped'].includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });
  const item = await LibraryItem.findOneAndUpdate(
    { user: req.user._id, game: gameId },
    { status, hoursPlayed: Math.max(0, Number(hoursPlayed) || 0) },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  ).populate('game');
  res.status(200).json({ success: true, data: item });
});

export const removeLibraryItem = asyncHandler(async (req, res) => {
  await LibraryItem.findOneAndDelete({ user: req.user._id, game: req.params.gameId });
  res.json({ success: true, message: 'Removed from library' });
});
