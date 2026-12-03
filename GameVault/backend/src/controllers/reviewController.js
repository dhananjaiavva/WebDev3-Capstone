import asyncHandler from 'express-async-handler';
import Review from '../models/Review.js';
import Game from '../models/Game.js';

export const createReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  if (!await Game.exists({ _id: req.params.id })) return res.status(404).json({ success: false, message: 'Game not found' });
  if (!comment?.trim() || Number(rating) < 1 || Number(rating) > 10) return res.status(400).json({ success: false, message: 'Rating (1–10) and comment are required' });
  const review = await Review.findOneAndUpdate(
    { user: req.user._id, game: req.params.id },
    { rating: Number(rating), comment: comment.trim() },
    { new: true, upsert: true, runValidators: true }
  ).populate('user', 'name avatar');
  res.status(201).json({ success: true, data: review });
});

export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
  if (String(review.user) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Not allowed to delete this review' });
  await review.deleteOne();
  res.json({ success: true, message: 'Review deleted' });
});
