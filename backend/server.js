import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { db } from "./src/config/db.js";

import teacherRoutes from "./src/routes/teachers.js";
import studentRoutes from "./src/routes/students.js";
import courseRoutes from "./src/routes/courses.js";
import sectionRoutes from "./src/routes/sections.js";
import gradeRoutes from "./src/routes/grades.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/teachers", teacherRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/grades", gradeRoutes);

app.listen(3002, () =>
  console.log("Backend running on http://localhost:3002")
);
