import { CourseModel } from "../models/courseModel.js";

export const getCourses = async (req, res) => {
  try {
    const [rows] = await CourseModel.getAll();
    res.json(rows);
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ error: "Failed to fetch courses" });
  }
};

export const getCourse = async (req, res) => {
  try {
    const [rows] = await CourseModel.getById(req.params.id);
    if (rows.length === 0)
      return res.status(404).json({ error: "Course not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({ error: "Failed to fetch course" });
  }
};

export const createCourse = async (req, res) => {
  const { cname, title } = req.body;

  if (!cname || !title) {
    return res.status(400).json({ error: "Missing cname or title" });
  }

  try {
    const [existing] = await CourseModel.findByCode(cname);
    if (existing.length > 0) {
      return res.status(400).json({ error: "Course code already exists" });
    }

    const [result] = await CourseModel.create(cname, title);

    res.json({
      id: result.insertId,
      cname,
      title,
    });
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ error: "Failed to create course" });
  }
};

export const updateCourse = async (req, res) => {
  const { cname, title } = req.body;

  try {
    await CourseModel.update(req.params.id, cname, title);
    res.json({ message: "Course updated successfully" });
  } catch (error) {
    console.error("Error updating course:", error);
    res.status(500).json({ error: "Failed to update course" });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    await CourseModel.delete(req.params.id);
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error("Error deleting course:", error);
    res.status(500).json({ error: "Failed to delete course" });
  }
};