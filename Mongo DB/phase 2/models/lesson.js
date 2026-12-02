import mongoose from 'mongoose';

const lesson_schema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        required: true,
            validate: {
                validator: function (value) {
                    return value > 0;
                },
                message: 'Lesson duration must be greater than 0'
            }
    }
});

const Lesson = mongoose.model('Lesson', lesson_schema);
export default Lesson;
export {lesson_schema};