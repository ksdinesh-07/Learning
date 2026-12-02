import mongoose from "mongoose";
import {lesson_schema} from './lesson.js'

const course_embedded_schema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    //sub doc that stores inside this course doc
    lessons:[lesson_schema],
    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    students:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User'
        }
    ]
},{timestamps:true})

course_embedded_schema.methods.calculate_total_duration=function(){
    let total_duration=0;
    for(let lesson of this.lessons){
        total_duration=total_duration+lesson.duration;
    }
        return total_duration;
}

course_embedded_schema.post('save',function(doc){
    console.log('New embedded course created:');
    console.log('Course title:', doc.title);
    console.log('Course ID:', doc._id);
})

const Course_Embedded=mongoose.model('Course_Embedded',course_embedded_schema)
export default Course_Embedded;