import mongoose from "mongoose";

//embedded lesson schema
const embedded_lesson_schema=new mongoose.Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    content:{
        type: String,
        required: true
    },
    duration:{
        type: Number,
        required: true,
        min: 1
    }
});

// embedded course schema
const course_embedded_schema=new mongoose.Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required: true
    },
    category:{
        type: String,
        required: true
    },
    instructor:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    lessons:[embedded_lesson_schema]
},{
    timestamps: true
});

const Course_Embedded = mongoose.model("Course_Embedded",course_embedded_schema);

export default Course_Embedded;