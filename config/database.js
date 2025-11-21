import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config();

// connecting database to the backend

const connectDB = async () =>{
 try{
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Database connected");
 } catch (err) {
    console.error("Failed to connect to the database");
    process.exit(1);
 }
};

export default connectDB;

