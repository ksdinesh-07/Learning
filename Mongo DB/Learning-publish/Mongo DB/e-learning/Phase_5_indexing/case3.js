import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Add text index on course.title + course.description.
const task3=async()=>{
    try{
        await connectDB();
        const courses=mongoose.connection.db.collection("courses");
        const result=await courses.createIndex({
            title:"text",
            description:"text"
        });
        console.log("Text index created:",result);
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task3();
