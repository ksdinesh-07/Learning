import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";

//Find students who have completed 100% of their course progress
const task4=async()=>{
    try{
        await connectDB();
        const result=await Enrollment.aggregate([
            {
                $match:{
                    progress: 100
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
                    progress:1
                }
            },
            {
                $sort:{
                    studentName: 1
                }
            }
        ]);
        console.log(result);

    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task4();
