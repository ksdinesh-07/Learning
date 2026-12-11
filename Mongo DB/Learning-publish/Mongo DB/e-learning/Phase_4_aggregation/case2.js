import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";

//Calculate the average progress of students for each course.
const task2=async()=>{
    try{
        await connectDB();
        const result=await Enrollment.aggregate([
            {
                $group:{
                    _id:"$course",
                    averageProgress:{
                        $avg:"$progress"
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
                    averageProgress:{
                        $round:["$averageProgress",2]
                    }
                }
            },
            {
                $sort:{
                    averageProgress:-1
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

task2();
