import dotenv from 'dotenv';

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/intershala_dashboard',
  jwtSecret: process.env.JWT_SECRET ?? 'super-secret-key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173',
  corsOrigins:
    process.env.CORS_ORIGINS?.split(',')
      .map((origin) => origin.trim())
      .filter(Boolean) ?? [],
};

export default env;
