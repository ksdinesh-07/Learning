import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Simulate 1000+ users and measure read/write performance.
const task8=async()=>{
    try{
        await connectDB();
        const users=mongoose.connection.db.collection("users");
        const userData=[];

        for(let i=1;i<=1000;i++){
            userData.push({
                name:`Test User ${i}`,
                email:`testuser${i}@example.com`,
                role:"student",
                createdAt:new Date()
            });
        }

        const result=await users.insertMany(userData);
        console.log("Users inserted:",result.insertedCount);
        const totalUsers=await users.countDocuments();
        console.log("Total users in collection:",totalUsers);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task8();
