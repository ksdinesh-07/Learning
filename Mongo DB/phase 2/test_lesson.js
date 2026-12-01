import connect_database from './config/database.js';
import mongoose from 'mongoose';
import Lesson from './models/lesson.js';

async function test_lesson() {
    try {
        await connect_database();
        const lesson = await Lesson.create({
            title: 'MongoDB Introduction',
            content: 'Introduction to MongoDB concepts',
            duration: 0
        });
        console.log('Lesson created:', lesson);
    } 
    catch (error) {
        console.error('Error:', error.message);
    } 
    finally {
        await mongoose.disconnect();
        console.log('MongoDB connection closed');
    }
}

test_lesson();