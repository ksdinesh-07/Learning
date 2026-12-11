import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/user.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

//Experiment with shard key selection (if using Atlas sharding).
const analyzeShardKey=async(collection,field,label)=>{
    const totalDocuments=await collection.countDocuments();
    const distinctValues=await collection.distinct(field);
    const distribution=await collection.aggregate([
        {
            $group:{
                _id:`$${field}`,
                count:{ $sum: 1 }
            }
        },
        {
            $sort:{count:-1 }
        },
        {
            $limit:5
        }
    ]).toArray();
    const highestCount=distribution.length ? distribution[0].count:0;
    const highestPercentage=totalDocuments?(highestCount/totalDocuments)*100:0;
    console.log(`\n${label}`);
    console.log("Total documents:",totalDocuments);
    console.log("Distinct values:",distinctValues.length);
    console.log("Most frequent values:",distribution);
    console.log("Highest value percentage:",highestPercentage.toFixed(2)+"%");
};

const run=async()=>{
    try{
        await connectDB();
        console.log("MongoDB Connected Successfully");

        // Users collection
        await analyzeShardKey(
            User.collection,
            "email",
            "Users - email"
        );

        await analyzeShardKey(
            User.collection,
            "role",
            "Users - role"
        );

        // Courses collection
        await analyzeShardKey(
            Course.collection,
            "category",
            "Courses - category"
        );

        await analyzeShardKey(
            Course.collection,
            "instructor",
            "Courses - instructor"
        );

        // enrollments collection
        await analyzeShardKey(
            Enrollment.collection,
            "course",
            "Enrollments - course"
        );

        await analyzeShardKey(
            Enrollment.collection,
            "student",
            "Enrollments - student"
        );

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
