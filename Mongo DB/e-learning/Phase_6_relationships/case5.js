import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";
import User from "../models/user.js";

//Implement cascading delete (delete course → remove enrollments).
const task5=async()=>{
    try{
        await connectDB();

        // Find an existing course to get a valid instructor
        const existingCourse=await Course.findOne();

        // Find an existing student
        const student=await User.findOne({
            role:"student"
        });

        if(!existingCourse || !student){
            console.log("Required course or student not found");
            return;
        }

        // Create a temporary test course
        const testCourse=await Course.create({
            title:"Temporary Test Course",
            description:"Course created to test cascading delete",
            category:"Testing",
            instructor:existingCourse.instructor
        });

        // Create an enrollment for the test course
        await Enrollment.create({
            course:testCourse._id,
            student:student._id,
            progress:30
        });
        console.log("Test course created:",testCourse._id);

        // Check enrollment before deletion
        const beforeDelete=await Enrollment.countDocuments({
            course:testCourse._id
        });
        console.log("Enrollments before deletion:",beforeDelete);

        // Cascading delete
        await Enrollment.deleteMany({
            course:testCourse._id
        });

        await Course.deleteOne({
            _id:testCourse._id
        });
        console.log("\nCourse and related enrollments deleted");

        // Verify deletion
        const afterDelete=await Enrollment.countDocuments({
            course:testCourse._id
        });
        const courseExists=await Course.findById(testCourse._id);
        console.log("Enrollments after deletion:",afterDelete);
        console.log("Course exists:",courseExists !== null);

    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task5();
