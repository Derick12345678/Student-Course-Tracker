import { db } from "../config/db.js";

export const StudentModel = {
  getAll: () => db.query("SELECT * FROM students"),

  getById: (id) =>
    db.query("SELECT * FROM students WHERE id=?", [id]),

  create: (fname, lname) =>
    db.query("INSERT INTO students (fname, lname) VALUES (?, ?)", [fname, lname]),

  update: (id, fname, lname) =>
    db.query("UPDATE students SET fname=?, lname=? WHERE id=?", [fname, lname, id,]),

  delete: (id) =>
    db.query("DELETE FROM students WHERE id=?", [id]),
};
