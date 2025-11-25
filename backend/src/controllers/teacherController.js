import { TeacherModel } from "../models/teacherModel.js";

export const getTeachers = async (req, res) => {
  try {
    const [rows] = await TeacherModel.getAll();
    res.json(rows);
  } catch (error) {
    console.error("Error fetching teachers:", error);
    res.status(500).json({ error: "Failed to fetch teachers" });
  }
};

export const getTeacher = async (req, res) => {
  try {
    const [rows] = await TeacherModel.getById(req.params.id);
    if (rows.length === 0)
      return res.status(404).json({ error: "Teacher not found" });

    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching teacher:", error);
    res.status(500).json({ error: "Failed to fetch teacher" });
  }
};

export const createTeacher = async (req, res) => {
  const { fname, lname } = req.body;

  try {
    const [result] = await TeacherModel.create(fname, lname);
    res.json({ id: result.insertId, fname, lname });
  } catch (error) {
    console.error("Error creating teacher:", error);
    res.status(500).json({ error: "Failed to create teacher" });
  }
};

export const updateTeacher = async (req, res) => {
  const { fname, lname } = req.body;

  try {
    await TeacherModel.update(req.params.id, fname, lname);
    res.json({ message: "Teacher updated successfully" });
  } catch (error) {
    console.error("Error updating teacher:", error);
    res.status(500).json({ error: "Failed to update teacher" });
  }
};

export const deleteTeacher = async (req, res) => {
  try {
    await TeacherModel.delete(req.params.id);
    res.json({ message: "Teacher deleted successfully" });
  } catch (error) {
    console.error("Error deleting teacher:", error);
    res.status(500).json({ error: "Failed to delete teacher" });
  }
};