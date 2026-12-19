import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    date: { type: String, default: '', trim: true },
    eventDetails: { type: String, default: '', trim: true },
    image: { type: String, default: '', trim: true },
    awardImage: { type: String, default: '', trim: true },
    images: { type: [String], default: [] },
    verificationUrl: { type: String, default: '', trim: true },
    order: { type: Number, default: 0, index: true },
    isPlaceholder: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Achievement = mongoose.model('Achievement', achievementSchema);
