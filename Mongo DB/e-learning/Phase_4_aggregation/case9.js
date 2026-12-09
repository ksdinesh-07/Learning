import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Course from "../models/course.js";

//Combine $lookup with $group to get student progress per course.
const task9=async()=>{
    try{
        await connectDB();
        const result=await Course.aggregate([
            {
                $lookup:{
                    from:"enrollments",
                    localField:"_id",
                    foreignField:"course",
                    as:"enrollmentDetails"
                }
            },
            {
                $unwind:{
                    path:"$enrollmentDetails",
                    preserveNullAndEmptyArrays:true
                }
            },
            {
                $lookup:{
                    from:"users",
                    localField:"enrollmentDetails.student",
                    foreignField:"_id",
                    as:"studentDetails"
                }
            },
            {
                $unwind:{
                    path:"$studentDetails",
                    preserveNullAndEmptyArrays:true
                }
            },
            {
                $group:{
                    _id:"$_id",
                    courseTitle:{
                        $first:"$title"
                    },
                    totalStudents:{
                        $sum:{
                            $cond:[
                                {$ne:["$enrollmentDetails",null]},
                                1,
                                0
                            ]
                        }
                    },
                    students:{
                        $push:{
                            name:"$studentDetails.name",
                            email:"$studentDetails.email",
                            progress:"$enrollmentDetails.progress"
                        }
                    },
                    averageProgress:{
                        $avg:"$enrollmentDetails.progress"
                    }
                }
            },
            {
                $project:{
                    _id:0,
                    courseTitle:1,
                    totalStudents:1,
                    averageProgress:{
                        $round:[
                            {$ifNull:["$averageProgress",0]},
                            2
                        ]
                    },
                    students:{
                        $filter:{
                            input:"$students",
                            as:"student",
                            cond:{
                                $ne:["$$student.name", null]
                            }
                        }
                    }
                }
            },
            {
                $sort:{
                    totalStudents:-1
                }
            }
        ]);
        console.log(JSON.stringify(result,null,2));
    } 
    catch(error){
        console.log(error);
    }
    finally{
        await mongoose.connection.close();
    }
};

task9();
