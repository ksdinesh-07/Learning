import Lesson from "../models/lesson.js";
import Course_Referenced from "../models/course_referenced.js";

// bulk insertion of the lessons
export async function bulk_insert_lessons(req, res){
    try{
        const lessons=req.body;
        if (!Array.isArray(lessons) || lessons.length ===0){
            return res.status(400).json({success: false,message: "Please provide an array of lessons"});
        }

        const inserted_lessons=await Lesson.insertMany(lessons);
        res.status(201).json({success:true,message:"Lessons inserted successfully",count:inserted_lessons.length,data:inserted_lessons});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

export async function generate_bulk_lessons(req, res){
    try{
        const lessons=[];
        for(let i = 1;i <= 50;i++){
            lessons.push({
                title: `MongoDB Lesson ${i}`,
                content: `This is the content for MongoDB lesson ${i}.`,
                duration: 20 + (i % 5) * 5
            });
        }
        const inserted_lessons=await Lesson.insertMany(lessons);
        res.status(201).json({success: true,message: "50 lessons inserted successfully",count: inserted_lessons.length,data: inserted_lessons});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}


export async function generate_bulk_courses(req, res){
    try{
        const lessons=await Lesson.find()
            .sort({ createdAt: -1 })
            .limit(50);
        if(lessons.length < 50){
            return res.status(400).json({success: false,message: "At least 50 lessons are required"});
        }
        const courses=[];
        for(let i=1;i<=50;i++){
            courses.push({
                title: `MongoDB Course ${i}`,
                description: `This is MongoDB course ${i}.`,
                category: "Database",
                instructor: "6b107ffdfc74f4551b1ba228",
                lessons: [lessons[i - 1]._id]
            });
        }
        const inserted_courses=await Course_Referenced.insertMany(courses);
        res.status(201).json({success: true,message: "50 courses inserted successfully",count: inserted_courses.length,data: inserted_courses});
    }catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}