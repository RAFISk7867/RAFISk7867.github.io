import mongoose from 'mongoose';
import { env } from './env.js';

let isConnected = false;

export const getDbState = () => {
  const readyState = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return {
    connected: readyState === 1,
    state: states[readyState] || 'unknown',
    readyState,
  };
};

export const connectDatabase = async () => {
  if (!env.mongoUri) {
    console.warn('[DB] MONGODB_URI is not configured. Add it to server/.env to enable MongoDB persistence.');
    return false;
  }

  if (isConnected && mongoose.connection.readyState === 1) {
    return true;
  }

  mongoose.set('strictQuery', true);

  mongoose.connection.on('connected', () => {
    isConnected = true;
    console.log('[DB] MongoDB connected successfully.');
  });

  mongoose.connection.on('disconnected', () => {
    isConnected = false;
    console.warn('[DB] MongoDB disconnected.');
  });

  mongoose.connection.on('error', (err) => {
    console.error('[DB] MongoDB error:', err.message);
  });

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    return true;
  } catch (err) {
    console.error('[DB] Failed to connect to MongoDB:', err.message);
    return false;
  }
};

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    isConnected = false;
  }
};
