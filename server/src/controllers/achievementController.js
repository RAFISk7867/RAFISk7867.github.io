import { Achievement } from '../models/Achievement.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAchievements = asyncHandler(async (req, res) => {
  const achievements = await Achievement.find().sort({ order: 1, createdAt: 1 }).lean();
  res.json({ success: true, count: achievements.length, data: achievements });
});
