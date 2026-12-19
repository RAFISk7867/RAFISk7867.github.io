import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, default: '', trim: true },
    domain: { type: String, default: '', trim: true },
    skills: { type: [String], default: [] },
    issueDate: { type: String, default: '', trim: true },
    expiryDate: { type: String, default: '', trim: true },
    credentialId: { type: String, default: '', trim: true },
    verificationUrl: { type: String, default: '', trim: true },
    credlyUrl: { type: String, default: '', trim: true },
    certificateImage: { type: String, default: '', trim: true },
    details: { type: String, default: '', trim: true },
    order: { type: Number, default: 0, index: true },
    isPlaceholder: { type: Boolean, default: true },
  },
  { timestamps: true }
);

certificationSchema.index({ title: 1 }, { unique: true });

export const Certification = mongoose.model('Certification', certificationSchema);
