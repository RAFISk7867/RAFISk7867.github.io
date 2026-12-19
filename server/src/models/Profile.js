import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    slug: { type: String, default: 'primary', unique: true, immutable: true },
    fullName: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    titles: { type: [String], default: [] },
    supportingIntro: { type: String, default: '', trim: true },
    aboutBio: { type: String, default: '', trim: true },
    journeyAI: { type: String, default: '', trim: true },
    journeyFullStack: { type: String, default: '', trim: true },
    journeySAP: { type: String, default: '', trim: true },
    careerGoals: { type: String, default: '', trim: true },
    interests: { type: [String], default: [] },
    location: { type: String, default: '', trim: true },
    profilePhoto: { type: String, default: '', trim: true },
    resumeUrl: { type: String, default: '', trim: true },
    email: { type: String, default: '', trim: true },
    socialLinks: {
      linkedin: { type: String, default: '', trim: true },
      github: { type: String, default: '', trim: true },
      x: { type: String, default: '', trim: true },
      portfolio: { type: String, default: '', trim: true },
    },
    isPlaceholder: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Profile = mongoose.model('Profile', profileSchema);
