import connectDB from "../config/db.js";

import User from "../models/user.js"
import Lesson from "../models/lesson.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

const seed_data=async()=>{
    try{
        await connectDB();
        await Enrollment.deleteMany({});
        await Course.deleteMany({});
        await Lesson.deleteMany({});
        await User.deleteMany({});
        
        const users=await User.insertMany([
                    {name:"Dinesh",email:"dinesh@gmail.com",role:"student"},
                    {name:"Arun",email:"arun@gmail.com",role:"student" },
                    {name:"Kumar",email:"kumar@gmail.com",role:"student"},
                    {name:"Priya",email:"priya@gmail.com",role:"student" },
                    {name:"Ravi",email:"ravi@gmail.com",role:"student"},
                    {name:"Suresh",email:"suresh@gmail.com",role:"student" },
                    {name:"Anitha",email:"anitha@gmail.com",role:"student"},
                    {name:"John",email:"john@gmail.com",role:"student"},
                    {name:"Manoj",email:"manoj@gmail.com",role:"instructor" },
                    {name:"Kavitha",email:"kavitha@gmail.com",role:"instructor"}
        ]);
        
        const lessons=await Lesson.insertMany([
                    {title:"JavaScript Basics",content:"Introduction to JS",duration:60},
                    {title:"Node.js Basics",content:"Introduction to Node.js", duration:90},
                    {title:"MongoDB Basics", content:"Introduction to MongoDB",duration:120},
                    {title:"Aggregation",content:"MongoDB Aggregation",duration:150 },
                    {title:"Indexing",content:"MongoDB Indexing",duration:100 }
                ]);
        
        const courses=await Course.insertMany([
                    {
                        title:"JavaScript",
                        description:"Learn JavaScript",
                        category:"Programming",
                        instructor:users[8]._id,
                        lessons:[lessons[0]._id],
                        rating:4.5
                    },
                    {
                        title:"Node.js",
                        description:"Backend development",
                        category:"Programming",
                        instructor:users[8]._id,
                        lessons:[lessons[1]._id],
                        rating:4.2
                    },
                    {
                        title:"MongoDB",
                        description:"Database management",
                        category:"Database",
                        instructor:users[9]._id,
                        lessons:[lessons[2]._id, lessons[3]._id],
                        rating:4.8
                    },
                    {
                        title:"MongoDB Advanced",
                        description:"Advanced database concepts",
                        category:"Database",
                        instructor:users[9]._id,
                        lessons:[lessons[4]._id],
                        rating:4.9
                    },
                    {
                        title:"Full Stack Development",
                        description:"Complete web development",
                        category:"Development",
                        instructor:users[8]._id,
                        lessons:[lessons[0]._id, lessons[1]._id, lessons[2]._id],
                        rating:4.7
                    }
                ]);
        
                const enrollments=[];
                for (let i=0;i<8;i++){
                    enrollments.push({
                        course:courses[i % 5]._id,
                        student:users[i]._id,
                        progress:[100, 75, 50, 25, 90, 60, 0, 40][i],
                        lastProgressUpdate: new Date(Date.now() - i * 86400000)
                    });
                }
        
                enrollments.push(
                    {course:courses[0]._id, student:users[1]._id,progress:100},
                    {course:courses[2]._id, student:users[0]._id,progress:80}
                );
        
                await Enrollment.insertMany(enrollments);
                console.log("Sample data inserted successfully");
                console.log("Users:", users.length);
                console.log("Lessons:", lessons.length);
                console.log("Courses:", courses.length);
                console.log("Enrollments:", enrollments.length);
        
                process.exit(0);
        

    }catch(err){
        console.error(err);
        process.exit(1)
    }
}

seed_data();