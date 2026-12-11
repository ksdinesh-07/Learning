import mongoose from "mongoose";
import {performance} from "perf_hooks";
import connectDB from "../config/db.js";

await connectDB();
const db=mongoose.connection.db;
const collection = db.collection("phase7_case9_performance");

//Test indexing impact under high load.
async function run() {
    try {
        // Clear only this dedicated test collection
        await collection.deleteMany({});

        // Remove the test index if it exists
        await collection.dropIndex("phase7_category_index").catch(()=>{});
        const categories=["Programming","Database","Web Development","Data Science","Cloud"];
        const documents = [];

        //generate 50,000 documents
        for(let i=1;i<=50000;i++){
            documents.push({
                testId: i,
                name: `Test Student ${i}`,
                category: categories[i % categories.length],
                score: Math.floor(Math.random() * 100),
                createdAt: new Date()
            });
        }
        console.log("Inserting 50,000 documents...");
        await collection.insertMany(documents);
        console.log("Insertion completed.");

        //query repeatedly without an index
        const query={category:"Programming"};
        const withoutIndexStart=performance.now();

        for(let i=0;i<20;i++) {
            await collection.find(query).toArray();
        }
        const withoutIndexEnd=performance.now();
        const withoutIndexExplain=await collection.find(query).explain("executionStats");

        // create index
        await collection.createIndex(
            {category:1},
            {name:"phase7_category_index" }
        );
        console.log("\nIndex created.");

        //query repeatedly with an index
        const withIndexStart=performance.now();
        for(let i=0;i<20;i++){
            await collection.find(query).toArray();
        }

        const withIndexEnd=performance.now();
        const withIndexExplain=await collection.find(query).explain("executionStats");

        //results
        console.log("Without index:",(withoutIndexEnd-withoutIndexStart).toFixed(2),"ms");
        console.log("With index:",(withIndexEnd-withIndexStart).toFixed(2),"ms");
        
    
        console.log("Without index:");
        console.log("Documents examined:",withoutIndexExplain.executionStats.totalDocsExamined);
        console.log("Documents returned:",withoutIndexExplain.executionStats.nReturned);

        console.log("\nWith index:");
        console.log("Documents examined:",withIndexExplain.executionStats.totalDocsExamined);
        console.log("Index keys examined:",withIndexExplain.executionStats.totalKeysExamined);
        console.log("Documents returned:",withIndexExplain.executionStats.nReturned);
        console.log("\nIndex information:");
        console.log(await collection.indexes());

    } 
    catch(error){
        console.error("Error:", error);
    } 
    finally{
        await mongoose.disconnect();
    }
}

run();
