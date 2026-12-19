import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    icon: { type: String, default: 'code-2', trim: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, name: 1 }, { unique: true });

export const Skill = mongoose.model('Skill', skillSchema);
