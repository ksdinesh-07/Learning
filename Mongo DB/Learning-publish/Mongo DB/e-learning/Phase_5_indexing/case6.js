import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Compare performance of embedded lessons vs referenced lessons
const task6=async()=>{
    try{
        await connectDB();
        const courses=mongoose.connection.db.collection("courses");
        const lessons=mongoose.connection.db.collection("lessons");

        // Embedded data
        console.log("EMBEDDED DATA");
        let start=Date.now();
        const embeddedResult=await courses.findOne(
            {},
            {
                projection:{
                    title:1,
                    lessons:1
                }
            }
        );

        let embeddedTime=Date.now()-start;
        console.log("Course:",embeddedResult);
        console.log("Embedded Query Time:",embeddedTime,"ms");

        // Referenced data
        console.log("\nREFERENCED DATA");
        start=Date.now();
        const course=await courses.findOne(
            {},
            {
                projection:{
                    title:1,
                    lessonIds:1
                }
            }
        );

        const referencedLessons = await lessons.find({courseId:course._id}).toArray();
        let referencedTime=Date.now()-start;
        console.log("Course:",course);
        console.log("Lessons:",referencedLessons);
        console.log("Referenced Query Time:",referencedTime,"ms");
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task6();
