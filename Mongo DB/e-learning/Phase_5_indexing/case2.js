import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Add compound index on role + email.
const task2=async()=>{
    try{
        await connectDB();
        const users=mongoose.connection.db.collection("users");
        const result=await users.createIndex({
            role: 1,
            email: 1
        });
        console.log("Compound index created:", result);

    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task2();
