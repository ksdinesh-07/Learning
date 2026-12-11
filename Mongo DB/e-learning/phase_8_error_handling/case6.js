import mongoose from "mongoose";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

const testDatabase=`mongodb://127.0.0.1:27017/e-learning_phase8_case6_${process.pid}`;

// Function to delete a course only when it has no enrollments
async function deleteCourseIfNoEnrollments(courseId){
    const course=await Course.findById(courseId);
    if(!course){
        throw new Error("Course not found");
    }
    const enrollmentCount=await Enrollment.countDocuments({
        course:courseId
    });

    if(enrollmentCount > 0){
        throw new Error(`Cannot delete course. ${enrollmentCount} enrollment(s) exist.`);
    }
    const result=await Course.deleteOne({
        _id:courseId
    });

    if(result.deletedCount==0){
        throw new Error("Course deletion failed");
    }
    return "Course deleted successfully";
}

async function run(){
    try{
        await mongoose.connect(testDatabase);
        console.log("Connected to test database.");
        // Create temporary courses
        const instructorId=new mongoose.Types.ObjectId();
        const courses=await Course.insertMany([
            {
                title: "Test Course Without Enrollment",
                description: "Temporary course for deletion testing",
                category: "Database",
                instructor: instructorId
            },
            {
                title: "Test Course With Enrollment",
                description: "Temporary course with enrollment",
                category: "Programming",
                instructor: instructorId
            }
        ]);
        const courseWithoutEnrollment=courses[0];
        const courseWithEnrollment=courses[1];

        // Create an enrollment for the second course
        await Enrollment.create({
            course:courseWithEnrollment._id,
            student:new mongoose.Types.ObjectId(),
            progress:60
        });

        //delete course without enrollment
        try{
            const result=await deleteCourseIfNoEnrollments(
                courseWithoutEnrollment._id
            );
            console.log(result);
        } 
        catch (error){
            console.log("Delete failed:", error.message);
        }

        //delete course with enrollment
        try{
            const result=await deleteCourseIfNoEnrollments(
                courseWithEnrollment._id
            );
            console.log(result);
        } 
        catch(error){
            console.log("Delete failed:", error.message);
        }

        // delete a course that does not exist
        try{
            const result=await deleteCourseIfNoEnrollments(
                new mongoose.Types.ObjectId()
            );
            console.log(result);
        }
        catch (error){
            console.log("Delete failed:", error.message);
        }

        // display remaining temporary courses
        const remainingCourses=await Course.find().select("title -_id");
        console.log(remainingCourses);
    } 
    catch(error){
        console.error("Test failed:", error.message);
    }
    finally{
        if (mongoose.connection.readyState===1){
            await mongoose.connection.dropDatabase();
            await mongoose.disconnect();
        }
    }
}

run();
