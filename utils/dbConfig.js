import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URL = process.env.MONGO_URL;

export const connectDb = () => {
  if (!MONGO_URL) {
    console.log("connection uri not correct");
  } else {
    mongoose
      .connect(MONGO_URL)
      .then(() => console.log("MongoDB connected"))
      .catch((err) => console.log(err));
  }
};
