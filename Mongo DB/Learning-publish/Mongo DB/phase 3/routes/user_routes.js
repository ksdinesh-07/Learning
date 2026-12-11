import express from "express";
import {create_user,get_all_users,get_user_by_id,update_user,delete_user} from "../controllers/user_controller.js";

const router = express.Router();

router.post("/",create_user);
router.get("/",get_all_users);
router.get("/:id",get_user_by_id);
router.put("/:id", update_user);
router.delete("/:id",delete_user);

export default router;
