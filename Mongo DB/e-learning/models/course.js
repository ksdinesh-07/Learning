import mongoose from "mongoose";

const courseSchema=new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    description: 
    {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    lessons:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lesson"
    }],
    instructor:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    students:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    rating:{
        type: Number,
        min: 0,
        max: 5,
        default: 0
    }
}, 
{
    timestamps: true
});

const Course=mongoose.model("Course", courseSchema);

export default Course;
