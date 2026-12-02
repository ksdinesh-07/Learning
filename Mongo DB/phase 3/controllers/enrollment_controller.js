import Enrollment from "../models/enrollment.js";
import User from "../models/user.js";
import Course_Referenced from "../models/course_referenced.js";

// create enrollment
export async function create_enrollment(req, res){
    try{
        const { course, student }= req.body;
        // Check whether course exists
        const course_exists=await Course_Referenced.findById(course);
        if(!course_exists){
            return res.status(404).json({success: false,message: "Course not found"});
        }
        // Check whether  student exists
        const student_exists=await User.findById(student);
        if(!student_exists){
            return res.status(404).json({success: false,message: "Student not found"});
        }
        // Prevent duplicate enrollment
        const existing_enrollment=await Enrollment.findOne({course: course,student: student});
        if(existing_enrollment){
            return res.status(400).json({success: false,message: "Student is already enrolled in this course"});
        }
        const enrollment=await Enrollment.create({course,student,progress: req.body.progress ?? 0});
        res.status(201).json({success: true,message: "Student enrolled successfully",data: enrollment});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

// get all enrollment
export async function get_all_enrollments(req, res){
    try{
        const enrollments=await Enrollment.find()
            .populate("course")
            .populate("student");
        res.status(200).json({success: true,count: enrollments.length,data: enrollments});
    }
    catch(error){
        res.status(500).json({success: false,message: error.message});
    }
}

//get enrollment by id
export async function get_enrollment_by_id(req, res){
    try {
        const enrollment=await Enrollment.findById(req.params.id)
            .populate("course")
            .populate("student");
        if(!enrollment){
            return res.status(404).json({success: false,message: "Enrollment not found"});
        }
        res.status(200).json({success: true,data: enrollment});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}


// update enrollment
export async function update_enrollment_progress(req, res){
    try{
        const{ progress }=req.body;
        if(progress===undefined || typeof progress !== "number" || progress < 0 || progress > 100) {
            return res.status(400).json({success: false,message: "Progress must be a number between 0 and 100"});
        }
        const enrollment=await Enrollment.findByIdAndUpdate(req.params.id,{ progress: progress },{new: true,runValidators: true});
        if(!enrollment){
            return res.status(404).json({success: false,message: "Enrollment not found"});
        }
        res.status(200).json({success: true,message: "Enrollment progress updated successfully",data: enrollment});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

// delete enrollment
export async function delete_enrollment(req, res){
    try{
        const enrollment=await Enrollment.findByIdAndDelete(req.params.id);
        if(!enrollment){
            return res.status(404).json({success: false,message: "Enrollment not found"});
        }
        res.status(200).json({success: true,message: "Student unenrolled successfully"});

    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}