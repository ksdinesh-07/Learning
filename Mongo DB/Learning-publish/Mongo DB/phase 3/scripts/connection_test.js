import "dotenv/config";
import mongoose from "mongoose";
import connect_database from "../config/database.js";

async function test_connection() {
    try {
        await connect_database();
        console.log("Phase 3 database is ready");
    } 
    catch (error) {
        console.log(error.message);
    } 
    finally {
        await mongoose.disconnect();
    }
}

test_connection();
