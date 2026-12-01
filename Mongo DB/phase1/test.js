import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import dns from 'node:dns';
import { performance } from 'node:perf_hooks';

dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1']);

const db_env = process.env.DB_ENV;
const mongo_uri = db_env === 'LOCAL' ? process.env.LOCAL_MONGO_URI : process.env.ATLAS_MONGO_URI;
const client = new MongoClient(mongo_uri);


function generate_users() {
    const users = [];
    for (let i = 1; i <= 50; i++) {
        users.push({
            user_id: i,
            name: `User ${i}`,
            email: `user${i}@gmail.com`,
            age: 20 + (i % 15),
            department: i % 2 === 0 ? 'IT' : 'HR'
        });
    }
    return users;
}

async function insert_users(collection) {
    const users = generate_users();
    await collection.deleteMany({});
    const start_time = performance.now();
    const result = await collection.insertMany(users);
    const end_time = performance.now();
    const insertion_time = end_time - start_time;
    console.log(`Inserted users: ${result.insertedCount}`);
    console.log(`Insertion time: ${insertion_time.toFixed(2)} ms`);
}

async function fetch_users(collection) {
    const start_time = performance.now();
    const users = await collection.find({}).toArray();
    const end_time = performance.now();
    const query_time = end_time - start_time;
    console.log(`Fetched users: ${users.length}`);
    console.log(`Query time: ${query_time.toFixed(2)} ms`);
}

async function run_performance_test() {
    try {
        await client.connect();
        console.log(`\nConnected to ${db_env} MongoDB`);
        const db = client.db(process.env.DB_NAME);
        const collection = db.collection('users');
        await insert_users(collection);
        await fetch_users(collection);
    } catch (error) {
        console.error('Performance test failed:', error.message);
    } finally {
        await client.close();
        console.log('MongoDB connection closed');
    }
}
run_performance_test();