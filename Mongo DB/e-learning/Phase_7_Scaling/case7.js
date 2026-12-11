import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";

//Analyze slow queries and propose schema redesign
const run=async()=>{
    try{
        await connectDB();
        console.log("MongoDB Connected Successfully\n");
        const collection=Enrollment.collection;

        // remove only our test index if it already exists
        const indexes=await collection.indexes();
        if(indexes.some(index=>index.name==="phase7_progress_test")){
            await collection.dropIndex("phase7_progress_test");
        }
        // query without index
        console.log("WITHOUT INDEX");
        let start=Date.now();
        const withoutIndex=await collection.find({progress:{$gte:50}}).hint({$natural:1}).explain("executionStats");
        let end=Date.now();
        console.log("Execution time:",end-start,"ms");
        console.log("Documents examined:",withoutIndex.executionStats.totalDocsExamined);
        console.log("Documents returned:",withoutIndex.executionStats.nReturned);
        console.log("Execution stages:",withoutIndex.executionStats.executionStages.stage);

        // creating index
        await collection.createIndex(
            {progress:1},
            {name:"phase7_progress_test" }
        );

        // query with index
        console.log("\nWITH INDEX");
        start=Date.now();
        const withIndex=await collection.find({progress:{$gte:50}}).hint("phase7_progress_test").explain("executionStats");
        end=Date.now();
        console.log("Execution time:",end-start,"ms");
        console.log("Documents examined:",withIndex.executionStats.totalDocsExamined);
        console.log("Keys examined:",withIndex.executionStats.totalKeysExamined);
        console.log("Documents returned:",withIndex.executionStats.nReturned);
        console.log("Execution stages:",withIndex.executionStats.executionStages.stage);

        // display query plan
        console.log("\nINDEXED QUERY PLAN");
        console.log(JSON.stringify(withIndex.queryPlanner.winningPlan,null,2));
        console.log("\nAnalysis completed.");
    }
    catch(error){
        console.error("Error:",error.message);
    } 
    finally{
        await mongoose.disconnect();
        console.log("MongoDB Disconnected");
    }
};

run();
