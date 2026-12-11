import mongoose from "mongoose";
import connectDB from "../config/db.js";

//Add unique index on users.email
const task1=async()=>{
    try{
        await connectDB();
        const users=mongoose.connection.db.collection("users");
        const indexes=await users.listIndexes().toArray();
        const existingIndex=indexes.find(index => Object.keys(index.key).length===1 && index.key.email === 1 );

        if(existingIndex){
            if(existingIndex.unique){
                console.log("Unique email index already exists");
            }
            else{
                console.log("A non-unique email index already exists.");
                console.log("Review it before creating a unique index.");
            }
        } 
        else{
            const duplicates=await users.aggregate([
                {
                    $group:{
                        _id:"$email",
                        count:{$sum:1}
                    }
                },
                {
                    $match:{
                        count:{$gt:1}
                    }
                }
            ]).toArray();

            if(duplicates.length > 0){
                console.log("Duplicate emails found:");
                console.log(duplicates);
            }
            else{
                const result=await users.createIndex(
                    {email:1},
                    {unique:true}
                );
                console.log("Index created:",result);
            }
        }
    } 
    catch(error){
        console.log(error);
    } 
    finally{
        await mongoose.connection.close();
    }
};

task1();
