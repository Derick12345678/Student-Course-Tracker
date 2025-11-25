import express from "express";
import {
  getGrades,
  getGrade,
  getGradesByStudent,
  getGradesBySection,
  enrollStudent,
  updateGrade,
  deleteGrade,
} from "../controllers/gradeController.js";

const router = express.Router();

router.get("/", getGrades);
router.get("/:id", getGrade);
router.get("/student/:studentId", getGradesByStudent);
router.get("/section/:sectionId", getGradesBySection);

router.post("/", enrollStudent);
router.put("/:id", updateGrade);
router.delete("/:id", deleteGrade);

export default router;
