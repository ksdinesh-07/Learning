import mongoose from "mongoose";

const enrollmentSchema=new mongoose.Schema({
    course:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    student:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    progress:{
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },
    enrolledAt:{
        type: Date,
        default: Date.now
    },
    lastProgressUpdate:{
        type: Date,
        default: Date.now
    }
}, 
{
    timestamps: true
});

enrollmentSchema.index({
    course: 1,
    student: 1
}, 
{
    unique: true
});

const Enrollment=mongoose.model("Enrollment", enrollmentSchema);

export default Enrollment;
