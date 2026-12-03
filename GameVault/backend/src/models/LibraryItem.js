import mongoose from 'mongoose';

const libraryItemSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
  status: { type: String, enum: ['Playing', 'Completed', 'Backlog', 'Dropped'], default: 'Backlog' },
  hoursPlayed: { type: Number, min: 0, default: 0 }
}, { timestamps: true });

libraryItemSchema.index({ user: 1, game: 1 }, { unique: true });
export default mongoose.model('LibraryItem', libraryItemSchema);
