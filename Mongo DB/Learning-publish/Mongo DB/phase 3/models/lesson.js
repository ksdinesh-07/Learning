import mongoose from "mongoose";

const lesson_schema=new mongoose.Schema({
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
}, {
    timestamps: true
});

const Lesson=mongoose.model("Lesson", lesson_schema);
export default Lesson;