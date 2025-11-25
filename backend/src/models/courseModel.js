import { db } from "../config/db.js";

export const CourseModel = {
  getAll: () => db.query("SELECT * FROM courses"),

  getById: (id) =>
    db.query("SELECT * FROM courses WHERE id=?", [id]),

  create: (cname, title) =>
    db.query("INSERT INTO courses (cname, title) VALUES (?, ?)", [cname, title]),

  update: (id, cname, title) =>
    db.query("UPDATE courses SET cname=?, title=? WHERE id=?", [cname, title, id]),

  delete: (id) =>
    db.query("DELETE FROM courses WHERE id=?", [id]),

  findByCode: (cname) =>
    db.query("SELECT * FROM courses WHERE cname = ?", [cname]),
};
