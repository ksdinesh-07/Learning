import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";

//Use $match + $group to find inactive students (no progress in last 30 days).
const task6=async()=>{
    try{
        await connectDB();
        const thirtyDaysAgo=new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate()-30);
        const result=await Enrollment.aggregate([
            {
                $match:{
                    enrolledAt:{
                        $lt:thirtyDaysAgo
                    },
                    progress:{
                        $lt:100
                    }
                }
            },
            {
                $lookup:{
                    from:"users",
                    localField:"student",
                    foreignField:"_id",
                    as:"studentDetails"
                }
            },
            {
                $unwind:"$studentDetails"
            },
            {
                $lookup:{
                    from:"courses",
                    localField:"course",
                    foreignField:"_id",
                    as:"courseDetails"
                }
            },
            {
                $unwind:"$courseDetails"
            },
            {
                $project:{
                    _id:0,
                    studentName:"$studentDetails.name",
                    studentEmail:"$studentDetails.email",
                    courseTitle:"$courseDetails.title",
                    progress:1,
                    enrolledAt:1
                }
            },
            {
                $sort:{
                    enrolledAt:1
                }
            }
        ]);
        console.log(result);
        console.log("Total inactive enrollment records:", result.length);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task6();
