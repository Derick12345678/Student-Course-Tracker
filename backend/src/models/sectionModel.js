import { db } from "../config/db.js";

export const SectionModel = {
  getAll: () =>
    db.query(
      `SELECT course_sections.*, courses.cname, courses.title, teachers.fname, teachers.lname
       FROM course_sections
       JOIN courses ON course_sections.course_id = courses.id
       JOIN teachers ON course_sections.teacher_id = teachers.id`
    ),

  getById: (id) =>
    db.query(
      `SELECT course_sections.*, courses.cname, courses.title, teachers.fname, teachers.lname
       FROM course_sections
       JOIN courses ON course_sections.course_id = courses.id
       JOIN teachers ON course_sections.teacher_id = teachers.id
       WHERE course_sections.id = ?`,
      [id]
    ),

  getByCourse: (courseId) =>
    db.query(
      `SELECT 
          cs.id,
          cs.section_code,
          t.fname AS fname,
          t.lname AS lname,
          c.cname,
          c.title
      FROM course_sections cs
      JOIN teachers t ON cs.teacher_id = t.id
      JOIN courses c ON cs.course_id = c.id
      WHERE cs.course_id = ?`,
      [courseId]
    ),

  create: (course_id, teacher_id, section_code) =>
    db.query(
      "INSERT INTO course_sections (course_id, teacher_id, section_code) VALUES (?, ?, ?)",
      [course_id, teacher_id, section_code]
    ),

  update: (id, course_id, teacher_id, section_code) =>
    db.query(
      "UPDATE course_sections SET course_id=?, teacher_id=?, section_code=? WHERE id=?",
      [course_id, teacher_id, section_code, id]
    ),

  delete: (id) =>
    db.query("DELETE FROM course_sections WHERE id=?", [id]),

  getByTeacher: (teacherId) =>
  db.query(
    `SELECT cs.*, c.cname, c.title,
            (SELECT COUNT(*) FROM grades g WHERE g.section_id = cs.id) AS student_count
     FROM course_sections cs
     JOIN courses c ON cs.course_id = c.id
     WHERE cs.teacher_id = ?`,
    [teacherId]
  ),
};
