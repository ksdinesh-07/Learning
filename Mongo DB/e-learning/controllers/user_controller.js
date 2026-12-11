import User from "../models/user.js";

export const create_user=async(req,res,next)=>{
    try{
        const user=await User.create(req.body);
        res.status(201).json({success:true,message:"User created successfully",data:user});
    } 
    catch(error){
        next(error);
    }
};
