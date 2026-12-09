import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";
import Course from "../models/course.js";
import User from "../models/user.js";

//Demonstrate difference between shallow and deep population.
const task7=async()=>{
    try{
        await connectDB();

        // Find enrollments with missing courses
        const enrollments=await Enrollment.find().populate("course").populate("student");
        const orphanedEnrollments=enrollments.filter(enrollment=>!enrollment.course || !enrollment.student);
        console.log("Total Enrollments:", enrollments.length);
        console.log("Orphaned Enrollments:",orphanedEnrollments.length);
        
        if(orphanedEnrollments.length>0){
            console.log("\nOrphaned Enrollment Details:");
            orphanedEnrollments.forEach(enrollment=>{
                console.log({enrollmentId: enrollment._id,courseId: enrollment.course,studentId: enrollment.student});
            });
        } 
        else{
            console.log("No orphaned references found");
        }
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task7();
