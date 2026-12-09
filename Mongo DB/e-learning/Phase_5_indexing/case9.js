import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Drop an index and observe query slowdown
const task9=async()=>{
    try{
        await connectDB();
        const users=mongoose.connection.db.collection("users");
        console.log("Indexes before dropping:");
        console.log(await users.indexes());

        // Drop compound index
        const result=await users.dropIndex("role_1_email_1");
        console.log("\nIndex dropped:",result);
        console.log("\nIndexes after dropping:");
        console.log(await users.indexes());
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task9();
