import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'node:dns';

dotenv.config();

dns.setServers(['8.8.8.8', '1.1.1.1']);

const db_env = process.env.DB_ENV;
const mongo_uri = db_env === 'LOCAL' ? process.env.LOCAL_MONGO_URI : process.env.ATLAS_MONGO_URI;

async function connect_database() {
    try {
        await mongoose.connect(mongo_uri, {dbName: process.env.DB_NAME});
        console.log(`${db_env} MongoDB connected using Mongoose`);
    } 
    catch (error) {
        console.error('MongoDB connection failed:', error.message);
        throw error;
    }
}

export default connect_database;
