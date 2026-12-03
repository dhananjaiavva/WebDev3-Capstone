import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
  rating: { type: Number, required: true, min: 1, max: 10 },
  comment: { type: String, required: true, trim: true, maxlength: 1200 }
}, { timestamps: true });

reviewSchema.index({ user: 1, game: 1 }, { unique: true });
export default mongoose.model('Review', reviewSchema);
