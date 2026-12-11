import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/user.js";
import Course from "../models/course.js";

const run=async()=>{
    try{
        await connectDB();
        console.log("MongoDB Connected Successfully");
        const runId=Date.now();

        // Find an existing instructor
        let instructor=await User.findOne({ role: "instructor" });

        // Create an instructor if none exists
        if(!instructor){
            instructor=await User.create({
                name:"Test Instructor",
                email:`testinstructor${runId}@example.com`,
                role:"instructor"
            });
        }

        // Generate 1000 fake students
        const students=[];

        for(let i=1; i <=1000;i++) {
            students.push({
                name: `Test Student ${i}`,
                email: `student${i}_${runId}@example.com`,
                role: "student"
            });
        }

        const insertedStudents = await User.insertMany(students);

        console.log("Students inserted:", insertedStudents.length);

        // Generate 50 fake courses
        const courses = [];

        const categories = [
            "Programming",
            "Database",
            "Web Development",
            "Data Science",
            "Cloud Computing"
        ];

        for (let i = 1; i <= 50; i++) {
            courses.push({
                title: `Test Course ${i}`,
                description: `This is the description for Test Course ${i}`,
                category: categories[(i - 1) % categories.length],
                instructor: instructor._id,
                students: [],
                rating: 0
            });
        }

        const insertedCourses = await Course.insertMany(courses);

        console.log("Courses inserted:", insertedCourses.length);

        console.log("Total students in database:", await User.countDocuments({ role: "student" }));
        console.log("Total courses in database:", await Course.countDocuments());

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.disconnect();
        console.log("MongoDB Disconnected");
    }
};

run();
