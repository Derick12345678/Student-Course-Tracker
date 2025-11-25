import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import Dashboard from "@/pages/Dashboard.jsx";
import Students from "@/pages/Students.jsx";
import Courses from "@/pages/Courses.jsx";
import Teachers from "@/pages/Teacher.jsx";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route element={<App />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/teacher" element={<Teachers />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
