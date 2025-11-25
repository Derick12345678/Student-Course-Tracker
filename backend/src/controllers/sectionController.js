import { SectionModel } from "../models/sectionModel.js";

export const getSections = async (req, res) => {
  try {
    const [rows] = await SectionModel.getAll();
    res.json(rows);
  } catch (error) {
    console.error("Error fetching sections:", error);
    res.status(500).json({ error: "Failed to fetch sections" });
  }
};

export const getSection = async (req, res) => {
  try {
    const [rows] = await SectionModel.getById(req.params.id);
    if (rows.length === 0)
      return res.status(404).json({ error: "Section not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching section:", error);
    res.status(500).json({ error: "Failed to fetch section" });
  }
};

export const getSectionsByCourse = async (req, res) => {
  try {
    const [rows] = await SectionModel.getByCourse(req.params.courseId);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching sections:", error);
    res.status(500).json({ error: "Failed to fetch sections by course" });
  }
};

export const createSection = async (req, res) => {
  const { course_id, teacher_id, section_code } = req.body;

  try {
    const [result] = await SectionModel.create(
      course_id,
      teacher_id,
      section_code
    );

    res.json({
      id: result.insertId,
      course_id,
      teacher_id,
      section_code,
    });
  } catch (error) {
    console.error("Error creating section:", error);
    res.status(500).json({ error: "Failed to create section" });
  }
};

export const updateSection = async (req, res) => {
  const { course_id, teacher_id, section_code } = req.body;

  try {
    await SectionModel.update(
      req.params.id,
      course_id,
      teacher_id,
      section_code
    );

    res.json({ message: "Section updated successfully" });
  } catch (error) {
    console.error("Error updating section:", error);
    res.status(500).json({ error: "Failed to update section" });
  }
};

export const deleteSection = async (req, res) => {
  try {
    await SectionModel.delete(req.params.id);
    res.json({ message: "Section deleted successfully" });
  } catch (error) {
    console.error("Error deleting section:", error);
    res.status(500).json({ error: "Failed to delete section" });
  }
};

export const getSectionsByTeacher = async (req, res) => {
  try {
    const [rows] = await SectionModel.getByTeacher(req.params.id);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching teacher sections:", error);
    res.status(500).json({ error: "Failed to fetch teacher sections" });
  }
};