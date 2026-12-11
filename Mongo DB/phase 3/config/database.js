import mongoose from "mongoose";

async function connect_database() {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
        console.log("Database:", mongoose.connection.name);
    } 
    catch(err){
        console.log("MongoDB connection failed:", err.message);
        throw err;
    }
}

export default connect_database;
