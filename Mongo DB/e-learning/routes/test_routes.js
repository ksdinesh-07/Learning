import express from "express";

const router=express.Router();

router.get("/error",(req,res,next)=>{
    const error=new Error("This is a test error");
    error.statusCode=400;
    next(error);
});

export default router;
