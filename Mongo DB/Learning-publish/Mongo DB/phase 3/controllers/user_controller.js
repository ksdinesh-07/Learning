import User from "../models/user.js";

// user creation
export async function create_user(req, res){
    try{
        const user= await User.create(req.body);
        res.status(201).json({success: true,message: "User created successfully",data: user});
    } 
    catch(error) {
        res.status(400).json({success: false,message: error.message});
    }
}

// get all user
export async function get_all_users(req, res){
    try{
        const users = await User.find();
        res.status(200).json({success: true,count: users.length,data: users});
    } 
    catch(error){
        res.status(500).json({success: false,message: error.message});
    }
}

// get user by id
export async function get_user_by_id(req, res){
    try{
        const user= await User.findById(req.params.id);
        if(!user){
            return res.status(404).json({success: false,message: "User not found"});
        }
        res.status(200).json({success: true,data: user});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

// update user
export async function update_user(req, res){
    try{
        const user= await User.findByIdAndUpdate(req.params.id,req.body,{new: true,runValidators: true});
        if(!user){
            return res.status(404).json({success: false,message: "User not found"});
        }
        res.status(200).json({success: true,message: "User updated successfully",data: user});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}

// delete user
export async function delete_user(req, res){
    try{
        const user =await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({success: false,message: "User not found"});
        }
        res.status(200).json({success: true,message: "User deleted successfully",data: user});
    } 
    catch(error){
        res.status(400).json({success: false,message: error.message});
    }
}
