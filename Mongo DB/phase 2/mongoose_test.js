import connect_database from './config/database.js';
import mongoose from 'mongoose';

async function test_connection() {
    try {
        await connect_database();
        console.log('Mongoose connection state:', mongoose.connection.readyState);
    } 
    catch (error) {
        console.log('Connection test failed');
    } 
    finally {
        await mongoose.disconnect();
        console.log('Mongoose connection closed');
    }
}

test_connection();