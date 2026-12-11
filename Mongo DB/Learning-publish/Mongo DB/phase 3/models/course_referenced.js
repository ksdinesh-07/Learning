import mongoose from "mongoose";

const course_reference_schema=new mongoose.Schema({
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

    // Store lesson ObjectIds
    lessons:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lesson"
        }
    ],
    instructor:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true
});

const Course_Referenced = mongoose.model("Course_Referenced",course_reference_schema);
export default Course_Referenced;
