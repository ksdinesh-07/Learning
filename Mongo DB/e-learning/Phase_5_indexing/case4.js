import mongoose from "mongoose";
import connectDB from "../config/db.js";

// measure query time before and after indexes.
const task4=async()=>{
    try{
        await connectDB();
        const users=mongoose.connection.db.collection("users");

        //without the indexing
        console.log("WITHOUT INDEX");
        const withoutIndex=await users.find({role: "student"}).hint({ $natural: 1 }).explain("executionStats");
        console.log("Execution Time:",withoutIndex.executionStats.executionTimeMillis);
        console.log("Documents Examined:",withoutIndex.executionStats.totalDocsExamined);
        console.log("Keys Examined:",withoutIndex.executionStats.totalKeysExamined);
        console.log("Execution Stage:",withoutIndex.queryPlanner.winningPlan.stage);

        //with index
        console.log("\nWITH INDEX");
        const withIndex=await users.find({role: "student"}).hint({ role: 1 }).explain("executionStats");
        console.log("Execution Time:",withIndex.executionStats.executionTimeMillis);
        console.log("Documents Examined:",withIndex.executionStats.totalDocsExamined);
        console.log("Keys Examined:",withIndex.executionStats.totalKeysExamined);
        console.log("Execution Stage:",withIndex.queryPlanner.winningPlan.stage);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task4();
