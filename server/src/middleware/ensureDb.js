import { getDbState } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

export const ensureDb = (req, res, next) => {
  const { connected } = getDbState();
  if (!connected) {
    return next(
      new ApiError(
        503,
        'Database connection is not active. Configure MONGODB_URI in server/.env and ensure MongoDB is running.'
      )
    );
  }
  return next();
};
