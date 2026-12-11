import Course_Referenced from "../models/course_referenced.js";
import Enrollment from "../models/enrollment.js";
import Lesson from "../models/lesson.js";

//create course
export async function create_course(req, res){
    try{
        const course= await Course_Referenced.create(req.body);
        res.status(201).json({success: true,message: "Course created successfully",data: course});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

// //get all course
// export async function get_all_courses(req, res){
//     try{
//         const courses =await Course_Referenced.find()
//             .populate("instructor")
//             .populate("lessons");
//         res.status(200).json({success: true,count: courses.length,data: courses});
//     } 
//     catch(error){
//         res.status(500).json({success: false,message: error.message});
//     }
// }


//get all courses with pagination and sorting
export async function get_all_courses(req, res){
    try {
        let { page =1,limit= 10,sortBy="createdAt",order="desc"}=req.query;
        page=Number(page);
        limit=Number(limit);
        if (!Number.isInteger(page) || page < 1 ||
            !Number.isInteger(limit) || limit < 1) {
            return res.status(400).json({success: false,message: "Page and limit must be positive integers"});
        }

        if (limit > 100) {
            return res.status(400).json({success: false,message: "Limit cannot exceed 100"});
        }

        const allowed_sort_fields = ["title","category","createdAt","updatedAt"];

        if (!allowed_sort_fields.includes(sortBy)){
            return res.status(400).json({success: false,message: "Invalid sort field"});
        }

        if (!["asc","desc"].includes(order.toLowerCase())) {
            return res.status(400).json({success: false,message: "Order must be asc or desc"});
        }

        const skip=(page - 1)*limit;
        const sort_order=order.toLowerCase()==="asc" ? 1 : -1;
        const sort_option={[sortBy]: sort_order};
        const total_courses=await Course_Referenced.countDocuments();
        const courses=await Course_Referenced.find()
            .populate("instructor")
            .populate("lessons")
            .sort(sort_option)
            .skip(skip)
            .limit(limit);

        res.status(200).json({success: true,
            pagination: {
                total_courses,
                current_page: page,
                total_pages: Math.ceil(total_courses / limit),
                page_size: limit,
                has_next_page: page < Math.ceil(total_courses / limit),
                has_previous_page: page > 1
            },
            count: courses.length,
            data: courses
        });

    } 
    catch(error){
        res.status(500).json({success: false,message: error.message});
    }
}


//get course by id
export async function get_course_by_id(req, res){
    try{
        const course= await Course_Referenced.findById(req.params.id)
            .populate("instructor")
            .populate("lessons");
        if(!course){
            return res.status(404).json({success: false,message:"Course not found"});
        }
        res.status(200).json({success: true,data: course});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

//update course
export async function update_course(req, res){
    try{
        const course = await Course_Referenced.findByIdAndUpdate(req.params.id,req.body,{new: true,runValidators: true});
        if(!course){
            return res.status(404).json({success: false,message: "Course not found"});
        }
        res.status(200).json({success: true,message: "Course updated successfully",data: course});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

//delete course
export async function delete_course(req, res){
    try{
        const course= await Course_Referenced.findById(req.params.id);
        if(!course){
            return res.status(404).json({success: false,message: "Course not found"});
        }
        const enrollment =await Enrollment.findOne({course: course._id});
        if(enrollment){
            return res.status(400).json({success: false,message: "Cannot delete course because enrollments exist"});
        }
        await Course_Referenced.findByIdAndDelete(req.params.id);
        res.status(200).json({success: true,message: "Course deleted successfully"});
    }catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

//conditionally delete course based on enrollment progress
export async function delete_course_conditionally(req, res){
    try{
        const { id }=req.params;
        const course=await Course_Referenced.findById(id);
        if(!course){
            return res.status(404).json({success: false,message: "Course not found"});
        }
        const enrollment=await Enrollment.findOne({course: id,progress: { $gte: 50 }});
        if (enrollment){
            return res.status(400).json({success: false,message: "Cannot delete course because enrollment progress is 50% or above"});
        }
        await Course_Referenced.findByIdAndDelete(id);
        res.status(200).json({success: true,message: "Course deleted successfully"});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

//search courses - title or category
export async function search_courses(req, res){
    try{
        const { keyword }=req.query;
        if(!keyword || !keyword.trim()){
            return res.status(400).json({success: false,message: "Please provide a search keyword"});
        }
        const courses=await Course_Referenced.find({
            $or: [
                {
                    title: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    category: {
                        $regex: keyword,
                        $options: "i"
                    }
                }
            ]
        })
        .populate("instructor")
        .populate("lessons");
        res.status(200).json({success: true,count: courses.length,data: courses});
    } 
    catch(error){
        res.status(500).json({success: false,message: error.message});
    }
}