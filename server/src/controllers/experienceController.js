import { Experience } from '../models/Experience.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getExperiences = asyncHandler(async (req, res) => {
  const experiences = await Experience.find().sort({ order: 1, createdAt: 1 }).lean();
  res.json({ success: true, count: experiences.length, data: experiences });
});
