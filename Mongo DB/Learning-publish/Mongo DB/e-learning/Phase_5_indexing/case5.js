import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Use explain() on slow queries to check index usage.
const task5=async()=>{
    try{
        await connectDB();
        const users=mongoose.connection.db.collection("users");
        const result=await users.find({role:"student"}).explain("executionStats");

        console.log("Query Planner:");
        console.log(result.queryPlanner);
        console.log("\nExecution Statistics:");
        console.log(result.executionStats);

        //execution time
        console.log("\nExecution Time:",result.executionStats.executionTimeMillis,"ms");
        console.log("Documents Examined:",result.executionStats.totalDocsExamined);
        console.log("Keys Examined:",result.executionStats.totalKeysExamined);

    }
    catch(error){
        console.log(error);
    }
    finally{
        await mongoose.connection.close();
    }
};

task5();
