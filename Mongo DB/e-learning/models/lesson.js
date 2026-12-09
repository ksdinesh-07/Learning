import mongoose from "mongoose";

const lessonSchema=new mongoose.Schema({
    title:{
        type: String,
        required: true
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
}, 
{
    timestamps: true
});

const Lesson=mongoose.model("Lesson", lessonSchema);

export default Lesson;
