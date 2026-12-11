import express from "express";
import {create_user} from "../controllers/user_controller.js";

const router = express.Router();

router.post("/",create_user);

export default router;
