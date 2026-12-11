import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";

//finding the top 5 courses by student count.
const task1=async()=>{
    try{
        await connectDB();
        const result=await Enrollment.aggregate([
            {
                $group:{
                    _id:"$course",
                    totalStudents:{ $sum: 1 }
                }
            },
            {
                $sort:{
                    totalStudents:-1
                }
            },
            {
                $limit:5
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
                    courseId:"$_id",
                    courseTitle:"$courseDetails.title",
                    totalStudents:1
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

task1();


//node "D:\Web development Learning\Mongo DB\e-learning\Phase_4_aggregation\case9.js"