import { MongoClient } from 'mongodb';

const client = new MongoClient(
    'mongodb://localhost:27099',
    {
        serverSelectionTimeoutMS: 5000
    }
);

async function test_network_failure() {
    try {
        console.log('Connecting to MongoDB...');
        await client.connect();
        console.log('Connected successfully');
    } catch (error) {
        console.log('Connection failed');
        console.log('Error:', error.message);
    } finally {
        await client.close();
        console.log('Connection attempt completed');
    }
}

test_network_failure();