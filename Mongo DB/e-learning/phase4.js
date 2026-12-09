
const mongoose = require("mongoose");
const connectDB = require("../../config/db");
const Enrollment = require("../../models/Enrollment");

const task1 = async () => {
    try {
        await connectDB();

        const result = await Enrollment.aggregate([
            {
                $group: {
                    _id: "$course",
                    totalStudents: { $sum: 1 }
                }
            },
            {
                $sort: {
                    totalStudents: -1
                }
            },
            {
                $limit: 5
            },
            {
                $lookup: {
                    from: "courses",
                    localField: "_id",
                    foreignField: "_id",
                    as: "courseDetails"
                }
            },
            {
                $unwind: "$courseDetails"
            },
            {
                $project: {
                    _id: 0,
                    courseId: "$_id",
                    courseTitle: "$courseDetails.title",
                    totalStudents: 1
                }
            }
        ]);

        console.log(result);

    } catch (error) {
        console.log(error);
    } finally {
        await mongoose.connection.close();
    }
};

task1();
