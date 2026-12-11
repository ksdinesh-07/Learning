import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/user.js";

const testDatabase =`mongodb://127.0.0.1:27017/e-learning_phase8_case5_${process.pid}`;
async function run(){
    try{
        // Connect to a separate test database
        await mongoose.connect(testDatabase);

        // Ensure the unique email index exists
        await User.init();
        const orderedUsers=[
            {
                name:"Ordered User 1",
                email:"ordered1@example.com",
                role:"student"
            },
            {
                name:"Ordered User 2",
                email:"ordered1@example.com",
                role:"student"
            },
            {
                name:"Ordered User 3",
                email:"ordered3@example.com",
                role:"student"
            }
        ];

        try{
            await User.insertMany(orderedUsers);
        }catch(error){
            console.log("Bulk insert failed.");
            console.log("Error:", error.message);
            console.log("Error code:", error.code);
        }
        const orderedCount=await User.countDocuments();
        console.log("Documents inserted:", orderedCount);
        const unorderedUsers=[
            {
                name:"Unordered User 1",
                email:"unordered1@example.com",
                role:"student"
            },
            {
                name:"Unordered User 2",
                email:"unordered1@example.com",
                role:"student"
            },
            {
                name:"Unordered User 3",
                email:"unordered3@example.com",
                role:"student"
            }
        ];

        try{
            await User.insertMany(
                unorderedUsers,
                {ordered:false }
            );

        }catch(error){
            console.log("Bulk insert completed with errors.");
            console.log("Error:", error.message);
            console.log("Error code:", error.code);
            if(error.writeErrors){
                console.log("Failed operations:",error.writeErrors.length);
            }
        }

        const unorderedCount = await User.countDocuments();
        console.log("Documents inserted:", unorderedCount);
        const users=await User.find().select("name email role -_id").lean();
        console.log(users);
    }
    catch(error){
        console.error("Test failed:", error.message);
    }
    finally{
        if (mongoose.connection.readyState === 1){
            await mongoose.connection.dropDatabase();
            await mongoose.disconnect();
        }
    }
}

run();
