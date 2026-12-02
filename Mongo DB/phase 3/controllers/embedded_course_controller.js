import Course_Embedded from "../models/course_embedded.js";

//creating embedded coursess
export async function create_embedded_course(req, res){
    try{
        const course=await Course_Embedded.create(req.body);
        res.status(201).json({success:true,message:"Embedded course created successfully",data:course});
    }catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

//updated specific embedded lesson
export async function update_embedded_lesson(req, res){
    try {
        const { course_id,lesson_id}=req.params;
        const { title,content,duration}=req.body;
        const update_fields={};

        if (title!==undefined){
            update_fields["lessons.$.title"]=title;
        }

        if (content!==undefined){
            update_fields["lessons.$.content"]=content;
        }

        if (duration!==undefined) {
            update_fields["lessons.$.duration"]=duration;
        }

        if (Object.keys(update_fields).length===0){
            return res.status(400).json({success: false,message: "Provide at least one field to update"});
        }

        const course=await Course_Embedded.findOneAndUpdate(
            {
                _id: course_id,
                "lessons._id": lesson_id
            },
            {
                $set: update_fields
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!course) {
            return res.status(404).json({success: false,message: "Course or lesson not found"});
        }
        res.status(200).json({success: true,message: "Embedded lesson updated successfully",data: course});
    }
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

//delete the embedded lesson
export async function delete_embedded_lesson(req, res){
    try{
        const {course_id,lesson_id}=req.params;
        const course=await Course_Embedded.findOneAndUpdate(
            {
                _id: course_id,
                "lessons._id": lesson_id
            },
            {
                $pull:{
                    lessons:{
                        _id:lesson_id
                    }
                }
            },
            {
                new:true
            }
        );
        if(!course){
            return res.status(404).json({success: false,message: "Course or lesson not found"});
        }
        res.status(200).json({success: true,message: "Embedded lesson deleted successfully",data: course});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

//add new lesson to course 
export async function add_embedded_lesson(req, res){
    try{
        const{ course_id }=req.params;
        const {title,content,duration}=req.body;
        const course=await Course_Embedded.findByIdAndUpdate(course_id,
            {
                $push: {
                    lessons: {
                        title,
                        content,
                        duration
                    }
                }
            },
            {
                new: true,
                runValidators: true
            }
        );
        if(!course){
            return res.status(404).json({success: false,message: "Course not found"});
        }
        res.status(200).json({success: true,message: "Embedded lesson added successfully",data: course});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}