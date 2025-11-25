import { GradeModel } from "../models/gradeModel.js";

export const getGrades = async (req, res) => {
  try {
    const [rows] = await GradeModel.getAll();
    res.json(rows);
  } catch (error) {
    console.error("Error fetching grades:", error);
    res.status(500).json({ error: "Failed to fetch grades" });
  }
};

export const getGrade = async (req, res) => {
  try {
    const [rows] = await GradeModel.getById(req.params.id);
    if (rows.length === 0)
      return res.status(404).json({ error: "Grade not found" });

    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching grade:", error);
    res.status(500).json({ error: "Failed to fetch grade" });
  }
};

export const getGradesByStudent = async (req, res) => {
  try {
    const [rows] = await GradeModel.getByStudent(req.params.studentId);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching grades:", error);
    res.status(500).json({ error: "Failed to fetch student grades" });
  }
};

export const getGradesBySection = async (req, res) => {
  try {
    const [rows] = await GradeModel.getBySection(req.params.sectionId);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching grades:", error);
    res.status(500).json({ error: "Failed to fetch section grades" });
  }
};

export const enrollStudent = async (req, res) => {
  const { student_id, section_id, grade } = req.body;

  try {
    const [result] = await GradeModel.enroll(student_id, section_id, grade);
    res.json({
      id: result.insertId,
      student_id,
      section_id,
      grade,
    });
  } catch (error) {
    if (error.message === "ALREADY_ENROLLED") {
      return res.status(400).json({ error: "Student already enrolled in this section" });
    }
    res.status(500).json({ error: "Failed to enroll student" });
  }
};

export const updateGrade = async (req, res) => {
  let { grade } = req.body;

  const validGrades = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F", "NA"];

  if (!validGrades.includes(grade)) {
    grade = "NA";
  }

  try {
    await GradeModel.update(req.params.id, grade);
    res.json({ message: "Grade updated", grade });
  } catch (err) {
    console.error("Error updating grade:", err);
    res.status(500).json({ error: "Failed to update grade" });
  }
};

export const deleteGrade = async (req, res) => {
  try {
    await GradeModel.delete(req.params.id);
    res.json({ message: "Grade deleted successfully" });
  } catch (error) {
    console.error("Error deleting grade:", error);
    res.status(500).json({ error: "Failed to delete grade" });
  }
};