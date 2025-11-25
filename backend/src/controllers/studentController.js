import { StudentModel } from "../models/studentModel.js";

export const getStudents = async (req, res) => {
  try {
    const [rows] = await StudentModel.getAll();
    res.json(rows);
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ error: "Failed to fetch students" });
  }
};

export const getStudent = async (req, res) => {
  try {
    const [rows] = await StudentModel.getById(req.params.id);
    if (rows.length === 0)
      return res.status(404).json({ error: "Student not found" });

    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching student:", error);
    res.status(500).json({ error: "Failed to fetch student" });
  }
};

export const createStudent = async (req, res) => {
  const { fname, lname } = req.body;

  try {
    const [result] = await StudentModel.create(fname, lname);
    res.json({ id: result.insertId, fname, lname });
  } catch (error) {
    console.error("Error creating student:", error);
    res.status(500).json({ error: "Failed to create student" });
  }
};

export const updateStudent = async (req, res) => {
  const { fname, lname } = req.body;

  try {
    await StudentModel.update(req.params.id, fname, lname);
    res.json({ message: "Student updated successfully" });
  } catch (error) {
    console.error("Error updating student:", error);
    res.status(500).json({ error: "Failed to update student" });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    await StudentModel.delete(req.params.id);
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ error: "Failed to delete student" });
  }
};