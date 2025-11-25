import express from "express";
import {
  getSections,
  getSection,
  getSectionsByCourse,
  createSection,
  updateSection,
  deleteSection,
  getSectionsByTeacher
} from "../controllers/sectionController.js";

const router = express.Router();

router.get("/", getSections);
router.get("/:id", getSection);
router.get("/course/:courseId", getSectionsByCourse);
router.post("/", createSection);
router.put("/:id", updateSection);
router.delete("/:id", deleteSection);
router.get("/teacher/:id", getSectionsByTeacher);

export default router;
