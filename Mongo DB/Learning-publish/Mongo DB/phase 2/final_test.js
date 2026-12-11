import connect_database from "./config/database.js";

import User from "./models/user.js";
import Lesson from "./models/lesson.js";
import Course_Embedded from "./models/course_embedded.js";
import Course_Referenced from "./models/course_referenced.js";
import Enrollment from "./models/enrollment.js";

async function test_modals() {
    try{
        await connect_database();
        await User.init();
        const instructor=await User.create({
            name:"Arul Raj",
            email:"arulraj009@gmail.com",
            role:"instructor"
        })

        const student=await User.create({
            name:"Arun",
            email:"arun891@gmail.com",
            role:"student"
        })
        console.log("User created");

        const lesson1=await Lesson.create({
            title: 'Introduction to MongoDB',
            content: 'Learn MongoDB basics',
            duration: 30
        })

        const lesson2 = await Lesson.create({
            title: 'MongoDB CRUD Operations',
            content: 'Learn Create, Read, Update and Delete',
            duration: 45
        });
        console.log("Lesson created")

        const embedded_course=await Course_Embedded.create({
            title:"MongoDB conplete course",
            description:"Learn MongoDB from Scratch",
            category:'Database',
            lessons:[
                {
                    title: 'Introduction to MongoDB',
                    content: 'Learn MongoDB basics',
                    duration: 30
                },
                {
                    title: 'MongoDB CRUD Operations',
                    content: 'Learn CRUD operations',
                    duration: 45
                }
            ],
            instructor:instructor._id,
            students:[student._id]
        })
        console.log('Embedded course created')

        const total_duration=embedded_course.calculate_total_duration();
        console.log("Total Embedded course duration:",total_duration,"minutes")
        //for ref
        console.log("Embedded Course Lessons:");
        console.log(embedded_course.lessons);

        const referenced_course=await Course_Referenced.create({
            title: 'Advanced MongoDB',
            description: 'Learn advanced MongoDB concepts',
            category: 'Database',
            lessons: [lesson1._id, lesson2._id],
            instructor: instructor._id,
            students: [student._id]
        })
        console.log("Refernced course created");

        const referenced_total_duration=await referenced_course.calculate_total_duration();
        console.log("Total Referenced Course Duration:",referenced_total_duration,"minutes")
        //for ref
        const referenced_lessons = await Lesson.find({
            _id: { $in: referenced_course.lessons }
        });

        console.log("Referenced Course Lessons:");
        console.log(referenced_lessons);

        const database_courses=await Course_Referenced.find_by_category('Database');
        console.log(database_courses);

        const top_rated_courses=await Course_Referenced.find_top_rated_courses();
        console.log("Top 5 Rated Courses:")
        console.log(top_rated_courses);


        const enrollment=await Enrollment.create({
            course:referenced_course._id,
            student:student._id,
            progress:50
        })
        console.log('Enrollment created');

        const populated_course=await Course_Referenced
            .findById(referenced_course._id)
            .populate('lessons')
            .populate('instructor')
            .populate('students')
        
        console.log('\n Referenced course details:');
        console.log(populated_course);

        const invalid_email=new User({
            name:'Test User',
            email:'invalidemail.com',
            role:'student'
        });

        await invalid_email.validate()
            .catch(error=>console.log('Email validation:',error.message))
    
        const invalid_lesson=new Lesson({
            title:"Invalid Lesson",
            content:"Testing Duration",
            duration:0
        })

        await invalid_lesson.validate()
            .catch(error=> console.log('Duration Validation:',error.message));

        const invalid_enrollment=new Enrollment({
            course:referenced_course._id,
            student:student._id,
            progress:150
        })

        await invalid_enrollment.validate()
            .catch(error=>console.log('Progress validation:',error.message))


        console.log('First enrollment created')
        try{
            const duplicate_enrollment=await Enrollment.create({
                course:referenced_course._id,
                student:student._id,
                progress:20
            })
        }catch(err){
            console.log('Duplicate Enrollment Error:',err.message)
        }
    }
    catch(err){
        console.log("Error :",err)
    }
}

test_modals();