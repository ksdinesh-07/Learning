import express from "express";

import {bulk_insert_lessons,generate_bulk_lessons,generate_bulk_courses} from "../controllers/bulk_controller.js";

const router = express.Router();

router.post("/lessons",bulk_insert_lessons);
router.post("/generate-lessons",generate_bulk_lessons);
router.post("/generate-courses",generate_bulk_courses);

export default router;