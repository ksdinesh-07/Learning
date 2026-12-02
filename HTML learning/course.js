import mongoose from 'mongoose';
import Lesson from '../Mongo DB/phase 2/models/lesson.js';

const course_schema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    lessons: {
        embedded: [Lesson.schema],
        referenced: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Lesson'
        }]
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    students: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
});

const Course = mongoose.model('Course', course_schema);
export default Course;
