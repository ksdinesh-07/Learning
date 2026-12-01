import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import dns from 'node:dns';
import { performance } from 'node:perf_hooks';

dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1']);

const db_env = process.env.DB_ENV;
const mongo_uri = db_env === 'LOCAL' ? process.env.LOCAL_MONGO_URI : process.env.ATLAS_MONGO_URI;
const client = new MongoClient(mongo_uri);

async function connect_database() {
    try {
        await client.connect();
        console.log(`${db_env} MongoDB connected successfully`);
        const db = client.db(process.env.DB_NAME);
        const result = await db.command({ ping: 1 });
        console.log('Database ping:', result);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
    } finally {
        await client.close();
        console.log('MongoDB connection closed');
    }
}

connect_database();