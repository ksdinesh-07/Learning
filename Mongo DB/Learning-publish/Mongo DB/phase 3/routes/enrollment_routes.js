import express from "express";

import {create_enrollment,get_all_enrollments,get_enrollment_by_id,update_enrollment_progress,delete_enrollment} from "../controllers/enrollment_controller.js";

const router = express.Router();

router.post("/",create_enrollment);
router.get("/",get_all_enrollments);
router.get("/:id",get_enrollment_by_id);
router.put("/:id",update_enrollment_progress);
router.delete("/:id",delete_enrollment);

export default router;