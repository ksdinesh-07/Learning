import mongoose from "mongoose";

const enrollment_schema=new mongoose.Schema({
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course_Referenced",
        required: true
    },
    student:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    progress:{
        type: Number,
        default: 0,
        min: 0,
        max: 100
    }
}, {
    timestamps: true
});

const Enrollment=mongoose.model("Enrollment", enrollment_schema);
export default Enrollment;
