import mongoose from "mongoose";

const course_reference_schema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        default:0,
        min:0,
        max:5
    },

    //lesson are strored in lesson collection keep only ids
    lessons:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Lesson',
        }
    ],

    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    students:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User'
        }
    ]
},{timestamps:true});

course_reference_schema.methods.calculate_total_duration=async function(){
    const lessons=await mongoose.model('Lesson').find({
        _id:{$in:this.lessons}
    });
    let total_duration=0;
    for(let lesson of lessons){
        total_duration=total_duration+lesson.duration;
    }
    return total_duration;
}

course_reference_schema.statics.find_by_category=function(category){
    return this.find({category:category});
}

course_reference_schema.statics.find_top_rated_courses=function(){
    return this.find().sort({rating:-1}).limit(5);
}

course_reference_schema.post('save',function(doc){
    console.log('New referenced course created:');
    console.log('Course title:',doc.title);
    console.log('Course ID:',doc._id);
})


const Course_Referenced=mongoose.model("Course_Referenced",course_reference_schema);
export default Course_Referenced;