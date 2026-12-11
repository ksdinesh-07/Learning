import mongoose from "mongoose";
import {performance} from "node:perf_hooks";
import connectDB from "../config/db.js";

//Compare read/write performance for small vs large datasets.
const run=async()=>{
    try{
        await connectDB();
        console.log("MongoDB Connected Successfully\n");
        const db=mongoose.connection.db;
        const smallCollection=db.collection("phase7_case5_small");
        const largeCollection=db.collection("phase7_case5_large");

        // clear only the dedicated test collections
        await smallCollection.deleteMany({});
        await largeCollection.deleteMany({});

        // Generate test data
        const generateData=(count)=>{
            const data=[];

            for (let i=1;i<=count;i++) {
                data.push({
                    testId: i,
                    name: `Test User ${i}`,
                    category: i % 5 === 0 ? "Programming" : "Database",
                    score: Math.floor(Math.random() * 100),
                    createdAt: new Date()
                });
            }

            return data;
        };

        const smallData=generateData(500);
        const largeData=generateData(10000);

        //smll data write test
        let start=performance.now();
        await smallCollection.insertMany(smallData);
        let end=performance.now();
        const smallWriteTime=end-start;

        console.log("SMALL DATASET");
        console.log("Documents inserted: 500");
        console.log("Write time:", smallWriteTime.toFixed(2), "ms");

        //large data write test
        start=performance.now();
        await largeCollection.insertMany(largeData);
        end=performance.now();
        const largeWriteTime=end-start;
        console.log("\nLARGE DATASET");
        console.log("Documents inserted: 10000");
        console.log("Write time:",largeWriteTime.toFixed(2),"ms");

        //small data reading test
        start=performance.now();
        const smallResults=await smallCollection.find({category:"Programming"}).toArray();
        end=performance.now();
        const smallReadTime=end-start;
        console.log("\nSMALL DATASET READ");
        console.log("Documents found:", smallResults.length);
        console.log("Read time:", smallReadTime.toFixed(2), "ms");

        //large read test
        start=performance.now();
        const largeResults=await largeCollection.find({category:"Programming"}).toArray();
        end=performance.now();
        const largeReadTime=end-start;
        console.log("\nLARGE DATASET READ");
        console.log("Documents found:",largeResults.length);
        console.log("Read time:",largeReadTime.toFixed(2), "ms");

        //performance comparision
        console.log("\nPERFORMANCE COMPARISON");
        console.log([
            {
                Dataset:"Small",
                Documents:500,
                WriteTime:smallWriteTime.toFixed(2)+"ms",
                ReadTime:smallReadTime.toFixed(2)+"ms"
            },
            {
                Dataset:"Large",
                Documents:10000,
                WriteTime:largeWriteTime.toFixed(2)+" ms",
                ReadTime:largeReadTime.toFixed(2)+" ms"
            }
        ]);
    } 
    catch(error){
        console.error("Error:", error.message);
    } 
    finally{
        await mongoose.disconnect();
        console.log("\nMongoDB Disconnected");
    }
};

run();
