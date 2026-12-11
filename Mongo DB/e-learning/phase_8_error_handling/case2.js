import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/user.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

//Simulate invalid data insertion and observe Mongoose validation errors.
async function testValidation(modelName,document){
    try{
        await document.save();
        console.log(`${modelName}:Document inserted successfully`);
    } 
    catch(error){
        console.log(`\n${modelName} Validation Error`);
        console.log("Error Type:", error.name);
        console.log("Message:", error.message);
        if(error.errors){
            for(const field in error.errors) {
                console.log(`${field}: ${error.errors[field].message}`);
            }
        }
    }
}

async function run() {
    try{
        await connectDB();
        const invalidUser=new User({role:"student"});
        await testValidation("User",invalidUser);
        const invalidCourse=new Course({instructor:new mongoose.Types.ObjectId(),rating:6});
        await testValidation("Course", invalidCourse);
        const invalidEnrollment=new Enrollment({
            course:new mongoose.Types.ObjectId(),
            student:new mongoose.Types.ObjectId(),
            progress:150
        });
        await testValidation("Enrollment", invalidEnrollment);
    } 
    catch(error){
        console.error("Test failed:", error.message);
    } 
    finally{
        await mongoose.disconnect();
    }
}

run();
