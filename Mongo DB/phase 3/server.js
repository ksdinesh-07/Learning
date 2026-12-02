import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import connect_database from "./config/database.js";
import user_routes from "./routes/user_routes.js";
import course_routes from "./routes/course_routes.js"
import enrollment_routes from "./routes/enrollment_routes.js";
import bulk_routes from "./routes/bulk_routes.js";
import embedded_course_routes from "./routes/embedded_course_routes.js";


const app=express();

app.use(express.json());
app.use("/api/users", user_routes);
app.use("/api/courses",course_routes);
app.use("/api/enrollments", enrollment_routes);
app.use("/api/bulk",bulk_routes);
app.use("/api/embedded-courses",embedded_course_routes);

const PORT =process.env.PORT || 3000;

async function start_server(){
    try{
        await connect_database();
        app.listen(PORT,()=>{
            console.log(`Server running on port ${PORT}`);
        });
    } 
    catch(error){
        console.log("Server startup failed:", error.message);
        await mongoose.disconnect();
    }
}

start_server();
