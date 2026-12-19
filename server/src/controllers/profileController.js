import { Profile } from '../models/Profile.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

export const getProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne({ slug: 'primary' }).lean();
  if (!profile) {
    throw new ApiError(404, 'Profile not found. Run `npm run seed` to initialize portfolio data.');
  }
  res.json({ success: true, data: profile });
});
