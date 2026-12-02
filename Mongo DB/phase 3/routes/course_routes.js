import express from "express";
import {create_course,get_all_courses,get_course_by_id,update_course,delete_course,delete_course_conditionally,search_courses} from "../controllers/course_controller.js";

const router=express.Router();

router.post("/",create_course);
router.get("/",get_all_courses);
router.get("/search",search_courses);
router.get("/:id",get_course_by_id);
router.put("/:id",update_course);
router.delete("/:id",delete_course);
router.delete("/:id/conditional-delete",delete_course_conditionally);


export default router;