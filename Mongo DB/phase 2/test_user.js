
import connect_database from './config/database.js';
import mongoose from 'mongoose';
import User from './models/user.js';

async function test_user() {
    try {
        await connect_database();
        const user = await User.create({
            name: 'kumaran',
            email: 'kumarangmail.com',
            role: 'instructor'
        });
        console.log('User created:', user);
    } 
    catch (error) {
        console.error('Error:', error.message);
    } 
    finally {
        await mongoose.disconnect();
        console.log('MongoDB connection closed');
    }
}

test_user();
