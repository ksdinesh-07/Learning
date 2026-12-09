import connectDB from "./config/db.js";
import mongoose from "mongoose";

const testConnection=async()=>{
    await connectDB();
    await mongoose.connection.close();
    console.log("Database connection closed");
};

testConnection();
