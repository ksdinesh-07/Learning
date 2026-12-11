import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Lesson from "../models/lesson.js";

//Find the total duration of lessons for every course.
const task3=async()=>{
    try{
        await connectDB();
        const result=await Lesson.aggregate([
            {
                $group:{
                    _id:"$courseId",
                    totalDuration:{
                        $sum:"$duration"
                    }
                }
            },
            {
                $lookup:{
                    from:"courses",
                    localField:"_id",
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
                    courseTitle:"$courseDetails.title",
                    totalDuration:1
                }
            },
            {
                $sort:{
                    totalDuration:-1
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

task3();
