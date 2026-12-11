import mongoose from "mongoose";
import {performance} from "perf_hooks";
import connectDB from "../config/db.js";

//Understand how splitting one large collection into multiple smaller collections can affect query performance
await connectDB();
const db=mongoose.connection.db;
const singleCollection=db.collection("phase7_case8_all");
const splitCollections={
    programming:db.collection("phase7_case8_programming"),
    database:db.collection("phase7_case8_database"),
    web:db.collection("phase7_case8_web"),
    cloud:db.collection("phase7_case8_cloud")
};

async function run(){
    try{
        // cleating only dedicated test collections
        await singleCollection.deleteMany({});
        for(const collection of Object.values(splitCollections)) {
            await collection.deleteMany({});
        }
        const categories=["programming","database","web","cloud"];
        const documents=[];

        //genarating 20000 record
        for (let i=1;i<=20000;i++){
            const category=categories[(i - 1) % 4];
            documents.push({documentId:i,name:`Student${i}`,category,score:Math.floor(Math.random()*100)});
        }

        // insert into one collection
        const singleWriteStart=performance.now();
        await singleCollection.insertMany(documents);
        const singleWriteEnd=performance.now();
        console.log("\nSingle collection write time:",(singleWriteEnd - singleWriteStart).toFixed(2),"ms");

        // split documents into separate collections
        const splitWriteStart=performance.now();
        for(const category of categories){
            const categoryDocuments=documents.filter(doc=>doc.category===category);
            await splitCollections[category].insertMany(categoryDocuments);
        }
        const splitWriteEnd=performance.now();
        console.log("Multiple collections write time:",(splitWriteEnd-splitWriteStart).toFixed(2),"ms");

        //get single collection
        const singleReadStart=performance.now();
        const singleResult=await singleCollection.find({category:"programming"}).toArray();
        const singleReadEnd=performance.now();
        
        //get programming collection directly
        const splitReadStart=performance.now();
        const splitResult=await splitCollections.programming.find({}).toArray();
        const splitReadEnd=performance.now();

        console.log("Single collection:",(singleReadEnd-singleReadStart).toFixed(2),"ms");
        console.log("Single collection results:",singleResult.length);
        console.log("Multiple collections:",(splitReadEnd- splitReadStart).toFixed(2),"ms");
        console.log("Split collection results:",splitResult.length);

        // Explain query execution
        const singleExplain=await singleCollection.find({category:"programming"}).explain("executionStats");
        const splitExplain=await splitCollections.programming.find({}).explain("executionStats");

        console.log("\nexecution status");
        console.log("Single collection:");
        console.log("Documents examined:",singleExplain.executionStats.totalDocsExamined);
        console.log("Documents returned:",singleExplain.executionStats.nReturned);
        console.log("\nMultiple collections:");
        console.log("Documents examined:",splitExplain.executionStats.totalDocsExamined);
        console.log("Documents returned:",splitExplain.executionStats.nReturned);
    } 
    catch(error){
        console.error("Error:", error);
    } 
    finally{
        await mongoose.disconnect();
    }
}

run();
