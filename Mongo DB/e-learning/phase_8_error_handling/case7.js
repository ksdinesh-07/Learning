import mongoose from "mongoose";
import User from "../models/user.js";
import Course from "../models/course.js";

const testDatabase=`mongodb://127.0.0.1:27017/e-learning_phase8_case7_${process.pid}`;

//Test aggregation pipelines with missing/invalid data
async function runTest(){
    try {
        await mongoose.connect(testDatabase);
        console.log("Connected to temporary database");

        // create valid user and course
        const instructor=await User.create({
            name:"Test Instructor",
            email:`instructor_${process.pid}@test.com`,
            role:"instructor"
        });

        const student=await User.create({
            name:"Test Student",
            email:`student_${process.pid}@test.com`,
            role:"student"
        });

        const course=await Course.create({
            title:"MongoDB Testing",
            description:"Testing aggregation pipelines",
            category:"Database",
            instructor:instructor._id
        });

        await mongoose.connection.collection("enrollments").insertMany([
            {
                course:course._id,
                student:student._id,
                progress:80
            },
            {
                course:course._id,
                student:new mongoose.Types.ObjectId(),
                progress:50
            },
            {
                course:course._id,
                student:new mongoose.Types.ObjectId(),
                progress:0
            },
            {
                course:course._id,
                student:new mongoose.Types.ObjectId()
                // missing progress in the fields
            },
            {
                course:course._id,
                student: new mongoose.Types.ObjectId(),
                progress:"abc"
            },
            {
                course:course._id,
                student:new mongoose.Types.ObjectId(),
                progress:150
            },
            {
                course:course._id,
                student:new mongoose.Types.ObjectId(),
                progress:-5
            },
            {
                course:new mongoose.Types.ObjectId(),
                student:student._id,
                progress:60
            }
        ]);
        const result=await mongoose.connection.collection("enrollments").aggregate([
            {
                $addFields:{
                    progressNumber:{
                        $convert:{
                            input:"$progress",
                            to:"double",
                            onError:null,
                            onNull:null
                        }
                    }
                }
            },
            {
                $match:{
                    $expr:{
                        $and: [
                            {$ne:["$progressNumber",null] },
                            {$gte:["$progressNumber",0] },
                            {$lte:["$progressNumber",100] }
                        ]
                    }
                }
            },
            {
                $lookup:{
                    from:"courses",
                    localField:"course",
                    foreignField:"_id",
                    as:"courseDetails"
                }
            },
            {
                $unwind:{
                    path:"$courseDetails",
                    preserveNullAndEmptyArrays:true
                }
            },
            {
                $group:{
                    _id:"$course",
                    courseTitle:{
                        $first:{
                            $ifNull:["$courseDetails.title","Unknown Course"]
                        }
                    },
                    totalEnrollments:{$sum:1},
                    averageProgress:{$avg:"$progressNumber"}
                }
            }
        ]).toArray();
        console.log(result);

        const missingCourses=await mongoose.connection
            .collection("enrollments")
            .aggregate([
                {
                    $lookup:{
                        from:"courses",
                        localField:"course",
                        foreignField:"_id",
                        as:"courseDetails"
                    }
                },
                {
                    $match:{
                        courseDetails:{$eq:[]}
                    }
                },
                {
                    $project:{
                        _id:1,
                        course:1,
                        progress:1
                    }
                }
            ])
            .toArray();

        console.log(missingCourses);
        const missingStudents=await mongoose.connection.collection("enrollments")
            .aggregate([
                {
                    $lookup:{
                        from:"users",
                        localField:"student",
                        foreignField:"_id",
                        as:"studentDetails"
                    }
                },
                {
                    $match:{
                        studentDetails:{$eq:[]}
                    }
                },
                {
                    $project:{
                        _id:1,
                        student:1,
                        progress:1
                    }
                }
            ])
            .toArray();

        console.log(missingStudents);
    }
    catch(error){
        console.error("Test failed:", error.message);
    } 
    finally{
        await mongoose.connection.dropDatabase();
        await mongoose.disconnect();
        console.log("\nTemporary database cleaned up");
    }
}

runTest();
