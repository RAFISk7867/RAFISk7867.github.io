import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true, trim: true },
    degree: { type: String, default: '', trim: true },
    branch: { type: String, default: '', trim: true },
    graduationYear: { type: String, default: '', trim: true },
    academicInfo: { type: String, default: '', trim: true },
    workshops: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true },
    isPlaceholder: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Education = mongoose.model('Education', educationSchema);
