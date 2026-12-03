import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  genre: [{ type: String }],
  platforms: [{ type: String }],
  releaseDate: { type: Date },
  coverImage: { type: String, default: '' },
  backgroundImage: { type: String, default: '' },
  developer: { type: String, default: '' },
  publisher: { type: String, default: '' },
  externalId: { type: Number, unique: true, sparse: true },
  source: { type: String, enum: ['local', 'rawg'], default: 'local' }
}, { timestamps: true });

export default mongoose.model('Game', gameSchema);
