import mongoose from "mongoose";
import dotEnv from "dotenv";

dotEnv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected!");
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDB;