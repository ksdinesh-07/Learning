import connectDB from "./config/db.js";
import User from "./models/user.js";
import Course from "./models/course.js";
import Lesson from "./models/lesson.js";
import Enrollment from "./models/enrollment.js";

const testModels=async()=>{
    await connectDB();
    console.log("User collection:", User.collection.name);
    console.log("Course collection:", Course.collection.name);
    console.log("Lesson collection:", Lesson.collection.name);
    console.log("Enrollment collection:", Enrollment.collection.name);
    process.exit(0);
};

testModels();