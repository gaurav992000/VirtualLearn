import "./env.js";
import mongoose from "mongoose";

const connectDb = async () => {
  console.log(process.env.MONGODB_URL)
  const mongoUrl = process.env.MONGODB_URL;

  if (!mongoUrl) {
    throw new Error("MONGODB_URL is not set in the backend .env file");
  }

  try {
    await mongoose.connect(mongoUrl);
    console.log("DB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDb
