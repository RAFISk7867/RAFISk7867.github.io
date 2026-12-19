import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, default: '', trim: true },
    program: { type: String, default: '', trim: true },
    domain: { type: String, default: '', trim: true },
    duration: { type: String, default: '', trim: true },
    completionDate: { type: String, default: '', trim: true },
    issuedBy: { type: String, default: '', trim: true },
    certificateId: { type: String, default: '', trim: true },
    studentId: { type: String, default: '', trim: true },
    grade: { type: String, default: '', trim: true },
    type: { type: String, default: 'Internship', trim: true },
    description: { type: String, default: '', trim: true },
    responsibilities: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    projectsCompleted: { type: [String], default: [] },
    images: { type: [String], default: [] },
    certificateImage: { type: String, default: '', trim: true },
    order: { type: Number, default: 0, index: true },
    isPlaceholder: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Experience = mongoose.model('Experience', experienceSchema);
