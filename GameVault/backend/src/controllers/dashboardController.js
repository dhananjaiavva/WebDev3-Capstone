import asyncHandler from 'express-async-handler';
import LibraryItem from '../models/LibraryItem.js';
import Wishlist from '../models/Wishlist.js';
import Review from '../models/Review.js';

export const getDashboard = asyncHandler(async (req, res) => {
  const [items, wishlistCount, reviewCount] = await Promise.all([
    LibraryItem.find({ user: req.user._id }).populate('game', 'title coverImage'),
    Wishlist.countDocuments({ user: req.user._id }),
    Review.countDocuments({ user: req.user._id })
  ]);
  const stats = {
    totalGames: items.length,
    playing: items.filter(x => x.status === 'Playing').length,
    completed: items.filter(x => x.status === 'Completed').length,
    backlog: items.filter(x => x.status === 'Backlog').length,
    dropped: items.filter(x => x.status === 'Dropped').length,
    totalHours: items.reduce((sum, x) => sum + x.hoursPlayed, 0),
    wishlist: wishlistCount,
    reviews: reviewCount
  };
  res.json({ success: true, stats, recentGames: items.slice(0, 5) });
});
