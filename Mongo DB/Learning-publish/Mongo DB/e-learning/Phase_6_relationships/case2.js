import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Course_Referenced from "../models/course.js";
import Enrollment from "../models/enrollment.js";
//for populate
import User from "../models/user.js";

//Fetch a course with all enrolled students using populate().
const task2=async()=>{
    try{
        await connectDB();
        // Find one course
        const course=await Course_Referenced.findOne();

        if(!course){
            console.log("Course not found");
            return;
        }

        // find all enrollments and populate student details
        const enrollments=await Enrollment.find({course: course._id}).populate("student");
        console.log("Course Details:");
        console.log("Course ID:",course._id);
        console.log("Course Title:",course.title);
        console.log("\nEnrolled Students:");

        enrollments.forEach((enrollment,index)=>{
            console.log({
                number:index + 1,
                studentId:enrollment.student?._id,
                studentName:enrollment.student?.name,
                studentEmail:enrollment.student?.email,
                progress:enrollment.progress
            });
        });
        console.log("\nTotal Enrolled Students:",enrollments.length);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task2();
