import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Enrollment from "../models/enrollment.js";

//Use $facet to get course statistics and top students in a single query.
const task7 =async()=>{
    try{
        await connectDB();
        const result=await Enrollment.aggregate([
            {
                $facet:{
                    totalEnrollments:[
                        {
                            $count:"count"
                        }
                    ],
                    averageProgress:[
                        {
                            $group:{
                                _id:null,
                                average:{
                                    $avg:"$progress"
                                }
                            }
                        },
                        {
                            $project:{
                                _id:0,
                                average:{
                                    $round:["$average", 2]
                                }
                            }
                        }
                    ],
                    enrollmentByStatus:[
                        {
                            $group:{
                                _id:"$status",
                                total:{
                                    $sum:1
                                }
                            }
                        },
                        {
                            $sort:{
                                total:-1
                            }
                        }
                    ]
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

task7();
