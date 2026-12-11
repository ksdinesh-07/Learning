import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Lesson from "../models/lesson.js";

//Use $bucket to group courses by total duration ranges.
const task8=async()=>{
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
                $bucket:{
                    groupBy:"$totalDuration",
                    boundaries:[0, 100, 200, 300, 400, 500],
                    default:"Other",
                    output:{
                        totalCourses:{
                            $sum:1
                        },
                        averageDuration:{
                            $avg:"$totalDuration"
                        },
                        courseIds:{
                            $push:"$_id"
                        }
                    }
                }
            },
            {
                $project:{
                    totalCourses:1,
                    averageDuration:{
                        $round:["$averageDuration",2]
                    },
                    courseIds:1
                }
            }
        ]);
        console.log(JSON.stringify(result,null,2));
    } 
    catch(error){
        console.log(error);
    }
    finally{
        await mongoose.connection.close();
    }
};

task8();
