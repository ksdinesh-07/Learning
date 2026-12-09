import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Identify a slow query and optimize using indexes.
const task7=async()=>{
    try{
        await connectDB();
        const users=mongoose.connection.db.collection("users");

        // Query without index
        console.log("WITHOUT INDEX");
        let start=Date.now();
        const withoutIndex=await users.find({role: "student"}).sort({ email: 1 }).hint({ $natural: 1 }).explain("executionStats");
        let withoutIndexTime=Date.now()-start;
        console.log("Execution Time:",withoutIndexTime,"ms");
        console.log("Documents Examined:",withoutIndex.executionStats.totalDocsExamined);
        console.log("Keys Examined:",withoutIndex.executionStats.totalKeysExamined);

        // Create compound index
        await users.createIndex({role: 1,email: 1});

        // Query with index
        console.log("\nWITH COMPOUND INDEX");
        start=Date.now();
        const withIndex=await users.find({role: "student"}).sort({ email: 1 }).hint({ role: 1, email: 1 }).explain("executionStats");
        let withIndexTime=Date.now()-start;
        console.log("Execution Time:", withIndexTime, "ms");
        console.log("Documents Examined:",withIndex.executionStats.totalDocsExamined);
        console.log("Keys Examined:",withIndex.executionStats.totalKeysExamined);

    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task7();
