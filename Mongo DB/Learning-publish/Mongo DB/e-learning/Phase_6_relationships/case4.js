import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";
import Course from "../models/course.js";
import User from "../models/user.js";

//Compare performance of populate() vs separate queries
const task4=async()=>{
    try{
        await connectDB();
        const student=await User.findOne({
            role: "student"
        });
        if(!student){
            console.log("Student not found");
            return;
        }
        console.log("Student:",student.name);

        //using populate()
        console.log("\nUSING POPULATE");
        let start=Date.now();
        const populateResult=await Enrollment.find({student: student._id}).populate("course");
        let populateTime=Date.now()-start;
        console.log("Total Enrollments:",populateResult.length);
        console.log("Execution Time:",populateTime,"ms");

        //Using separate queries
        console.log("\nUSING SEPARATE QUERIES");
        start=Date.now();
        const enrollments=await Enrollment.find({student:student._id});

        const courseIds=enrollments.map(enrollment=>enrollment.course);
        const courses=await Course.find({_id:{$in:courseIds}});
        let separateTime=Date.now()-start;
        console.log("Total Enrollments:",enrollments.length);
        console.log("Total Courses:",courses.length);
        console.log("Execution Time:",separateTime,"ms");
        console.log("\nPERFORMANCE COMPARISON");
        console.log("Populate:",populateTime,"ms");
        console.log("Separate Queries:",separateTime,"ms");
    } 
    catch(error){
        console.log(error);
    }
    finally{
        await mongoose.connection.close();
    }
};

task4();
