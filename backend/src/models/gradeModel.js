import { db } from "../config/db.js";

export const GradeModel = {
  getAll: () =>
    db.query(
      `SELECT grades.*, students.fname AS student_fname, students.lname AS student_lname,
              course_sections.section_code, courses.cname
       FROM grades
       JOIN students ON grades.student_id = students.id
       JOIN course_sections ON grades.section_id = course_sections.id
       JOIN courses ON course_sections.course_id = courses.id`
    ),

  getById: (id) =>
    db.query("SELECT * FROM grades WHERE id=?", [id]),

  getByStudent: (studentId) =>
    db.query(
      `SELECT 
          g.id AS id,
          g.grade,

          c.cname,
          c.title,

          cs.section_code,
          t.fname AS teacher_fname,
          t.lname AS teacher_lname

      FROM grades g
      JOIN course_sections cs ON g.section_id = cs.id
      JOIN courses c ON cs.course_id = c.id
      JOIN teachers t ON cs.teacher_id = t.id
      WHERE g.student_id = ?`,
      [studentId]
    ),


  getBySection: (sectionId) =>
    db.query(
      `SELECT 
          g.id AS grade_id,
          g.grade,
          s.id AS student_id,
          s.fname AS student_fname,
          s.lname AS student_lname,
          cs.section_code,
          c.cname,
          c.title
      FROM grades g
      JOIN students s ON g.student_id = s.id
      JOIN course_sections cs ON g.section_id = cs.id
      JOIN courses c ON cs.course_id = c.id
      WHERE g.section_id = ?`,
      [sectionId]
    ),

  enroll: async (student_id, section_id, grade) => {
    const [exists] = await db.query(
      `SELECT id FROM grades WHERE student_id = ? AND section_id = ?`,
      [student_id, section_id]
    );

    if (exists.length > 0) {
      throw new Error("ALREADY_ENROLLED");
    }

    return db.query(
      "INSERT INTO grades (student_id, section_id, grade) VALUES (?, ?, ?)",
      [student_id, section_id, grade]
    );
  },

  update: (id, grade) =>
    db.query("UPDATE grades SET grade=? WHERE id=?", [grade, id]),

  delete: (id) =>
    db.query("DELETE FROM grades WHERE id=?", [id]),
};
