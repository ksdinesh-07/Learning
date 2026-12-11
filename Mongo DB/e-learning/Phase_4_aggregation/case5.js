import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";

//Count number of enrollments per instructor.
const task5=async()=>{
    try{
        await connectDB();
        const result=await Enrollment.aggregate([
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
                $group:{
                    _id:"$courseDetails.instructor",
                    totalEnrollments:{
                        $sum:1
                    }
                }
            },
            {
                $lookup:{
                    from:"users",
                    localField:"_id",
                    foreignField:"_id",
                    as:"instructorDetails"
                }
            },
            {
                $unwind:"$instructorDetails"
            },
            {
                $project:{
                    _id:0,
                    instructorName:"$instructorDetails.name",
                    totalEnrollments:1
                }
            },
            {
                $sort:{
                    totalEnrollments:-1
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

task5();
