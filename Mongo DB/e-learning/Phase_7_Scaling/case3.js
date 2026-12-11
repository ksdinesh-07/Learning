import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/user.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

//Implement a transaction for: enroll student + update course enrollment atomically
const run=async()=>{
    let session;
    try{
        await connectDB();

        console.log("MongoDB Connected Successfully");

        // Find test student and test course
        const student=await User.findOne({
            name:"Test Student 1",
            role:"student"
        });

        const course=await Course.findOne({
            title:"Test Course 1"
        });

        if(!student || !course){
            throw new Error("Test student or course not found. Run Case 1 first.");
        }

        // Check existing enrollment
        const existingEnrollment=await Enrollment.findOne({
            student:student._id,
            course:course._id
        });

        if(existingEnrollment){
            console.log("Student is already enrolled in this course.");
            return;
        }

        // Start session
        session=await mongoose.startSession();

        // Start transaction
        await session.withTransaction(async()=>{

            //create enrollment
            await Enrollment.create(
                [{
                    student:student._id,
                    course:course._id,
                    progress:0
                }],
                {session}
            );
            console.log("Enrollment document inserted.");

            // update course students array
            const result = await Course.updateOne(
                { _id: course._id},
                {
                    $addToSet:{
                        students:student._id
                    }
                },
                {session}
            );

            if(result.matchedCount!== 1){
                throw new Error("Course update failed.");
            }
            console.log("Course student list updated.");
        });
        console.log("\nTransaction committed successfully.");

        // Verify the result
        const updatedEnrollment=await Enrollment.findOne({student:student._id,course:course._id});
        const updatedCourse=await Course.findById(course._id);
        console.log("\nVerification:");
        console.log("Enrollment exists:",!!updatedEnrollment);
        console.log("Student in course list:",updatedCourse.students.some(id=>id.toString()===student._id.toString()));
    } 
    catch(error){
        console.error("Transaction failed:", error.message);
    }
    finally{
        if(session){
            await session.endSession();
        }
        await mongoose.disconnect();
        console.log("MongoDB Disconnected");
    }
};

run();

