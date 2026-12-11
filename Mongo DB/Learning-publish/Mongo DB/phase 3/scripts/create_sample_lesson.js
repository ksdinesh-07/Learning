import "dotenv/config";

import mongoose from "mongoose";
import connect_database from "../config/database.js";
import Lesson from "../models/lesson.js";

async function create_sample_lesson(){
    try{
        await connect_database();
        const lesson=await Lesson.create({
            title: "Introduction to MongoDB",
            content: "Learn MongoDB fundamentals, documents, collections and databases.",
            duration: 30
        });
        console.log("Sample lesson created successfully");
        console.log("Lesson ID:", lesson._id);
        console.log(lesson);
    } 
    catch(error){
        console.log("Error:", error.message);
    } 
    finally{
        await mongoose.disconnect();
    }
}

create_sample_lesson();