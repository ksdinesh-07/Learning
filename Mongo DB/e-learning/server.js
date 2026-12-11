import "dotenv/config";
import connectDB from "./config/db.js";
import app from "./app.js";

const PORT=process.env.PORT || 3000;

async function startServer(){
    try{
        await connectDB();
        app.listen(PORT,()=>{
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch(error){
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
