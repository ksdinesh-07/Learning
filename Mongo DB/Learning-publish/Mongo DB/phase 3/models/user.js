import mongoose from "mongoose";

const user_schema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },

    email: {
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },

    age:{
        type:Number,
        required:true,
        min:15
    },

    role: {
        type:String,
        enum:["student","instructor","admin"],
        default:"student"
    }

}, {
    timestamps:true
});

const User=mongoose.model("User", user_schema);
export default User;
