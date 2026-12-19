import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { createApp } from './app.js';

const startServer = async () => {
  await connectDatabase();
  const app = createApp();

  const server = app.listen(env.port, () => {
    console.log(`[Server] Running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
    console.log(`[Server] Health check: http://localhost:${env.port}/api/health`);
  });

  const shutdown = async (signal) => {
    console.log(`\n[Server] Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer();
