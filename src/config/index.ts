import dotenv from 'dotenv';

dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5050,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/influcollab_db',
  jwtSecret: process.env.JWT_SECRET || 'my_secret_key',
  jwtExpire: '7d' as const,
};
