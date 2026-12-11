import express from "express";
import {create_embedded_course,update_embedded_lesson,delete_embedded_lesson,add_embedded_lesson} from "../controllers/embedded_course_controller.js";

const router = express.Router();

router.post("/",create_embedded_course);
router.put("/:course_id/lessons/:lesson_id",update_embedded_lesson);
router.delete("/:course_id/lessons/:lesson_id",delete_embedded_lesson);
router.post("/:course_id/lessons",add_embedded_lesson);

export default router;