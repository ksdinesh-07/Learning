import express from "express";
import test_routes from "./routes/test_routes.js";
import not_found from "./middleware/not_found.js";
import error_handler from "./middleware/error_handler.js";
import user_routes from "./routes/user_routes.js"

const app=express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.json({success: true,message:"E-learning API is running"});
});

app.use("/api/test",test_routes);
app.use("/api/users",user_routes)


app.use(not_found);
app.use(error_handler);

export default app;
