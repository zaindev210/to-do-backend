import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();
const MONGO_URL = process.env.MONGO_URL;

const dbConnection = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connection has been established successfully");
  } catch (error) {
    console.log("Error while connecting to db", error);
  }
};

export default dbConnection;
