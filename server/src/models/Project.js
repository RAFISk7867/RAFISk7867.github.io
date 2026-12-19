import mongoose from 'mongoose';

const featureDetailSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const techGroupSchema = new mongoose.Schema(
  {
    group: { type: String, required: true, trim: true },
    items: { type: [String], default: [] },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '', trim: true },
    tagline: { type: String, default: '', trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, default: 'AI & Full Stack', trim: true },
    tags: { type: [String], default: [] },
    shortDescription: { type: String, default: '', trim: true },
    problemStatement: { type: String, default: '', trim: true },
    solution: { type: String, default: '', trim: true },
    objective: { type: String, default: '', trim: true },
    features: { type: [String], default: [] },
    featureDetails: { type: [featureDetailSchema], default: [] },
    technologies: { type: [String], default: [] },
    techGroups: { type: [techGroupSchema], default: [] },
    architecture: { type: String, default: '', trim: true },
    technicalApproach: { type: String, default: '', trim: true },
    technicalApproachLabel: { type: String, default: 'AI & Technical Approach', trim: true },
    researchModels: { type: [String], default: [] },
    multilingualInfo: { type: String, default: '', trim: true },
    workflow: { type: [String], default: [] },
    securityInfo: { type: String, default: '', trim: true },
    resultsNote: { type: String, default: '', trim: true },
    futureEnhancements: { type: [String], default: [] },
    disclaimer: { type: String, default: '', trim: true },
    coverImage: { type: String, default: '', trim: true },
    coverIsTemporary: { type: Boolean, default: false },
    screenshots: { type: [String], default: [] },
    additionalImages: { type: [String], default: [] },
    githubUrl: { type: String, default: '', trim: true },
    liveDemoUrl: { type: String, default: '', trim: true },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0, index: true },
    isPlaceholder: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
