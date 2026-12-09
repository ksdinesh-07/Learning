import mongoose from "mongoose";
import connectDB from "../config/db.js"

import User from "../models/user.js"
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

//Implement many-to-many relationship between students and courses via Enrollment.
const task1=async()=>{
    try{
        await connectDB();

        // find one student
        const student = await User.findOne({role: "student"});

        // find one course
        const course = await Course.findOne();

        if(!student || !course){
            console.log("Student or course not found");
            return;
        }

        // checking for the existing enrollment
        const existingEnrollment=await Enrollment.findOne({
            student: student._id,
            course: course._id
        });

        if(existingEnrollment){
            console.log("Student is already enrolled in this course");
            return;
        }

        // creating the  relationship
        const enrollment=await Enrollment.create({
            student:student._id,
            course:course._id,
            progress:0
        });

        console.log("Enrollment created successfully");
        console.log(enrollment);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task1();
