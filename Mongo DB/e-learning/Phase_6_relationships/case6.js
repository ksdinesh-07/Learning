import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Course from "../models/course.js";
import User from "../models/user.js";
import Enrollment from "../models/enrollment.js";

//Implement cascading update (change course instructor → update related data).
const task6=async()=>{
    try{
        await connectDB();
        // Find an existing course
        const course=await Course.findOne();
        if(!course){
            console.log("Course not found");
            return;
        }
        // Find a different instructor
        const newInstructor=await User.findOne({
            role:"instructor",
            _id:{$ne:course.instructor }
        });

        if(!newInstructor){
            console.log("Another instructor not found");
            return;
        }
        console.log("Course:", course.title);
        console.log("Old Instructor:", course.instructor);

        // Update course instructor
        await Course.updateOne(
            { _id:course._id },
            {$set:{instructor:newInstructor._id}}
        );
        console.log("\nCourse instructor updated");

        // Fetch enrollments with updated course and instructor
        const enrollments=await Enrollment.find({
            course:course._id
        }).populate({
            path:"course",
            populate:{
                path:"instructor"
            }
        });

        console.log("\nUpdated Related Data:");
        enrollments.forEach((enrollment)=>{
            console.log({
                courseTitle: enrollment.course.title,
                instructorName: enrollment.course.instructor.name,
                studentId: enrollment.student,
                progress: enrollment.progress
            });
        });

        console.log("\nNew Instructor:", newInstructor.name);
        console.log("Total Enrollments:", enrollments.length);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task6();
