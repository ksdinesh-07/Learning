import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";
import Course from "../models/course.js";
import User from "../models/user.js";

//Add a virtual field to calculate completion percentage per course.
const task8=async()=>{
    try{
        await connectDB();
        // Find an existing student
        const student=await User.findOne({
            role:"student"
        });

        // Find an existing course
        const course=await Course.findOne();
        if(!student || !course){
            console.log("Student or course not found");
            return;
        }

        const enrollmentData={
            student:student._id,
            course:course._id,
            progress:0
        };

        // First enrollment
        try{
            const firstEnrollment = await Enrollment.create(enrollmentData);
            console.log("First enrollment created:");
            console.log(firstEnrollment);

        } 
        catch(error){
            if(error.code === 11000){
                console.log("Student is already enrolled");
            }else{
                throw error;
            }
        }

        // Attempt duplicate enrollment
        try{
            await Enrollment.create(enrollmentData);
            console.log("Second enrollment created");
        } 
        catch(error){
            if(error.code === 11000){
                console.log("\nDuplicate enrollment prevented");
                console.log("MongoDB duplicate key error:", error.code);
            } 
            else{
                throw error;
            }
        }

        // Verify enrollment count
        const count=await Enrollment.countDocuments({
            student:student._id,
            course:course._id
        });
        console.log("\nTotal matching enrollments:",count);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task8();
