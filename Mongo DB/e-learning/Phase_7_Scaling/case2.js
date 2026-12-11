import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";
import User from "../models/user.js";

//Query all courses with students and log performance
const run=async()=>{
    try{
        await connectDB();
        console.log("MongoDB Connected Successfully");
        console.time("Query Execution Time");

        const courses=await Course.find()
            .populate({
                path:"students",
                select:"name email role"
            })
            .lean();

        console.timeEnd("Query Execution Time");
        console.log("Total courses:", courses.length);

        for(const course of courses){
            const enrollments=await Enrollment.find({course:course._id}).select("student");
            const studentIds=enrollments.map(enrollment=>enrollment.student.toString());
            course.enrolledStudents=courses.length? await User.find({_id: { $in:studentIds}}).select("name email"): [];}

        console.log("\nCourse Details:");
        console.log(JSON.stringify(courses.slice(0,5).map(course=>({title: course.title,students: course.enrolledStudents})),null,2));
    }
    catch(error){
        console.error("Error:", error.message);
    }finally{
        await mongoose.disconnect();
        console.log("MongoDB Disconnected");
    }
};

run();
