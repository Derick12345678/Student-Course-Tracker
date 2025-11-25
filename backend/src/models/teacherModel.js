import { db } from "../config/db.js";

export const TeacherModel = {
  getAll: () => db.query("SELECT * FROM teachers"),

  getById: (id) =>
    db.query("SELECT * FROM teachers WHERE id = ?", [id]),

  create: (fname, lname) =>
    db.query("INSERT INTO teachers (fname, lname) VALUES (?, ?)", [fname, lname]),

  update: (id, fname, lname) =>
    db.query("UPDATE teachers SET fname=?, lname=? WHERE id=?", [fname, lname, id]),

  delete: (id) =>
    db.query("DELETE FROM teachers WHERE id=?", [id]),
};
