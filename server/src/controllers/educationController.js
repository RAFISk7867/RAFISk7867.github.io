import { Education } from '../models/Education.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getEducation = asyncHandler(async (req, res) => {
  const education = await Education.find().sort({ order: 1, createdAt: 1 }).lean();
  res.json({ success: true, count: education.length, data: education });
});
