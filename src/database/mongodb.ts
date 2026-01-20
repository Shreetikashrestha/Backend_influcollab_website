import mongoose from "mongoose";
import { MONGO_URI } from "../config/index";

export async function connectDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("database connected succesfully  ");
  } catch (error) {
    console.error("database error:", error);
    process.exit(1);// exit application on exception 
  }
}