import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 5001;
export const MONGO_URI :string = process.env.MONGO_URI || "mongodb://localhost:27017/backend-soc-practise ";

export const JWT_SECRET: string =
process.env.JWT_SECRET|| 'default_secret';