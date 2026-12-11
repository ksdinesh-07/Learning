import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";
import Course from "../models/course.js";

//Fetch student progress for all courses with nested populate().
const task3=async()=>{
    try{
        await connectDB();
        // Find one student enrollment and populate course details
        const enrollments=await Enrollment.find({
            student:{
                $exists: true
            }
        })
        .populate("course")
        .limit(10);

        if(enrollments.length===0){
            console.log("No enrollments found");
            return;
        }

        console.log("Student Course Progress:");
        console.log("programs")
        enrollments.forEach((enrollment,index) => {
            console.log({
                number:index + 1,
                studentId:enrollment.student,
                courseTitle:enrollment.course?.title,
                category:enrollment.course?.category,
                progress:enrollment.progress,
                enrolledAt:enrollment.enrolledAt
            });
        });

    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task3();
