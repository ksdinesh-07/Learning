function error_handler(err, req, res, next) {
    console.error("Error:", err.message);
    
    if (res.headersSent){
        return next(err);
    }
    let statusCode=500;
    if(err.statusCode || err.status){
        statusCode=err.statusCode || err.status;
    }
    else if(err.name==="ValidationError" || err.name==="CastError"){
        statusCode = 400;
    }
    else if(err.code===11000){
        statusCode = 409;
    }
    res.status(statusCode).json({success:false,message:err.message || "Internal Server Error"});
}
export default error_handler;
