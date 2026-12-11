import "dotenv/config";
import mongoose from "mongoose";
import connect_database from "../config/database.js";
import User from "../models/user.js";

async function user_crud() {
    try{
        await connect_database();
        // CREATE
        const new_user = await User.create({
            name:"Dinesh",
            email:"dinesh@gmail.com",
            age:20,
            role:"student"
        });
        console.log("User created:");
        console.log(new_user);
        const user_id=new_user._id;

        // READ
        const users=await User.find();
        console.log("All users:");
        console.log(users);

        // UPDATE
        const updated_user=await User.findByIdAndUpdate(
            user_id,
            {
                age: 21,
                role: "instructor"
            },
            {
                new: true,
                runValidators: true
            }
        );
        console.log("Updated user:");
        console.log(updated_user);

        // DELETE
        const deleted_user=await User.findByIdAndDelete(user_id);
        console.log("Deleted user:");
        console.log(deleted_user);

    } 
    catch (error) {
        console.log("Error:", error.message);
    } 
    finally {
        await mongoose.disconnect();
    }
}

user_crud();
