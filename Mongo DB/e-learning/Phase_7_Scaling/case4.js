import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/user.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

//Simulate a failed transaction and observe rollback
const run=async()=>{
    let session;
    try{
        await connectDB();
        console.log("MongoDB Connected Successfully");
        const student=await User.findOne({
            name:"Test Student 2",
            role:"student"
        });

        const course=await Course.findOne({
            title:"Test Course 2"
        });

        if(!student || !course){
            throw new Error("Test student or course not found. Run Case 1 first.");
        }

        const existing=await Enrollment.findOne({
            student:student._id,
            course:course._id
        });

        if(existing){
            throw new Error("This student is already enrolled. Choose another test student or course.");
        }
        session=await mongoose.startSession();

        try{
            await session.withTransaction(async()=>{
                //insert enrollment
                await Enrollment.create(
                    [{
                        student: student._id,
                        course: course._id,
                        progress: 0
                    }],
                    { session }
                );
                console.log("Enrollment inserted inside transaction.");

                // deliberately cause an error
                throw new Error("Simulated failure during course update.");

                // this operation will never execute
                await Course.updateOne(
                    { _id:course._id },
                    {
                        $addToSet:{
                            students:student._id
                        }
                    },
                    {session}
                );
            });

        }catch(error){
            console.log("\nTransaction aborted:", error.message);
        }

        // Verify rollback outside the transaction
        const enrollment=await Enrollment.findOne({
            student:student._id,
            course:course._id
        });

        const updatedCourse=await Course.findById(course._id);
        const studentExists=updatedCourse.students.some(
            id=>id.toString()===student._id.toString()
        );

        console.log("\nRollback Verification:");
        console.log("Enrollment exists:", !!enrollment);
        console.log("Student in course list:", studentExists);

        if(!enrollment && !studentExists){
            console.log("\nRollback successful!");
        }else{
            console.log("\nUnexpected database state. Check the records.");
        }

    }
    catch(error){
        console.error("Error:", error.message);
    } 
    finally{
        if (session) {
            await session.endSession();
        }
        await mongoose.disconnect();
        console.log("MongoDB Disconnected");
    }
};

run();
