import mongoose from 'mongoose';

const enrollment_schema = new mongoose.Schema({
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course_Referenced',
        required: true
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    progress: {
        type: Number,
        default:0,
        validate: {
            validator: function (value) {
                return value >= 0 && value <= 100;
            },
            message: 'Progress must be between 0 and 100'
        }
    },
    enrolledAt: {
        type: Date,
        default: Date.now
    }
});

enrollment_schema.pre('save',async function(){
    //check alrady preasent in that 
    const existing_enrollment=await this.constructor.findOne({
        course:this.course,
        student:this.student
    });
    if(existing_enrollment){
        throw new Error('Student is already enrolled in this course');
    }
    console.log('Pre-save hook: Enrollment checked successfully');
})


const Enrollment = mongoose.model('Enrollment', enrollment_schema);
export default Enrollment;
