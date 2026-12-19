import { env } from '../config/env.js';

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  const details = err.details || null;

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid identifier format.';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(', ');
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'A record with this unique value already exists.';
  }

  if (statusCode >= 500) {
    console.error('[API Error]', err);
  }

  res.status(statusCode).json({
    success: false,
    message: env.isProduction && statusCode >= 500 ? 'Something went wrong on the server.' : message,
    ...(details ? { details } : {}),
    ...(!env.isProduction && statusCode >= 500 ? { stack: err.stack } : {}),
  });
};
