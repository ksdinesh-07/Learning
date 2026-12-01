import connect_database from './config/database.js';
import mongoose from 'mongoose';
import Enrollment from './models/enrollment.js';

async function test_enrollment() {
    try {
        await connect_database();
        const enrollment = await Enrollment.create({
            course: new mongoose.Types.ObjectId(),
            student: new mongoose.Types.ObjectId(),
            progress: 101
        });
        console.log('Enrollment created:', enrollment);
    } 
    catch (error) {
        console.error('Error:', error.message);
    } 
    finally {
        await mongoose.disconnect();
        console.log('MongoDB connection closed');
    }
}

test_enrollment();
