import mongoose from 'mongoose';
import env from './env';
import logger from '../utils/logger';

const connectDB = async (): Promise<void> => {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.mongoUri);
    logger.info('✅ MongoDB connected');
  } catch (error) {
    logger.error('❌ MongoDB connection error', error);
    process.exit(1);
  }
};

export default connectDB;
