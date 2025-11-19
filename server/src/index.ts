import env from './config/env';
import connectDB from './config/db';
import app from './app';
import logger from './utils/logger';

const startServer = async () => {
  await connectDB();

  app.listen(env.port, () => {
    logger.info(`🚀 Server ready at http://localhost:${env.port}`);
  });
};

startServer().catch((error) => {
  logger.error('Failed to start server', error);
  process.exit(1);
});
