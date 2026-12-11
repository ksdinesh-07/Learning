import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Experiment with storing some data embedded (like lessons) and some referenced (like enrollments) in same document.
const task9=async()=>{
    try{
        await connectDB();
        const courses=mongoose.connection.db.collection("courses");
        const result=await courses.aggregate([
            {
                $lookup:{
                    from:"enrollments",
                    localField:"_id",
                    foreignField:"course",
                    as:"enrollments"
                }
            },
            {
                $match:{
                    enrollments:{ $size: 0 }
                }
            },
            {
                $project:{
                    title:1,
                    category:1,
                    enrollmentCount:{
                        $size:"$enrollments"
                    }
                }
            }
        ]).toArray();
        console.log("Courses without enrollments:");
        console.log(result);
        console.log("\nTotal courses without enrollments:", result.length);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task9();
