import { useEffect, useState } from "react";
import { api } from "@/api/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [courseSections, setCourseSections] = useState({});
  const [sortKey, setSortKey] = useState("cname");
  const [search, setSearch] = useState("");

  // Create Course modal
  const [addOpen, setAddOpen] = useState(false);
  const [newCname, setNewCname] = useState("");
  const [newTitle, setNewTitle] = useState("");

  // Add Section modal
  const [sectionDialogOpen, setSectionDialogOpen] = useState(false);
  const [sectionCourseId, setSectionCourseId] = useState(null);
  const [newSectionCode, setNewSectionCode] = useState("");
  const [chosenTeacher, setChosenTeacher] = useState("");
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    const res = await api.get("/courses");
    setCourses(res.data);
  };

  // Load sections + enrolled students for a course
  const loadSectionsForCourse = async (courseId) => {
    const secRes = await api.get(`/sections/course/${courseId}`);
    const sectionData = [];

    for (const sec of secRes.data) {
      const stuRes = await api.get(`/grades/section/${sec.id}`);
      sectionData.push({
        ...sec,
        students: stuRes.data,
      });
    }

    setCourseSections((prev) => ({ ...prev, [courseId]: sectionData }));
  };

  const toggleExpand = async (courseId) => {
    const isSame = expanded === courseId;
    setExpanded(isSame ? null : courseId);

    if (!isSame && !courseSections[courseId]) {
      await loadSectionsForCourse(courseId);
    }
  };

  const filteredCourses = courses
    .filter((c) =>
      `${c.cname} ${c.title}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortKey === "teacher") {
        const teacherA = (a.teacher_lname || "").toLowerCase();
        const teacherB = (b.teacher_lname || "").toLowerCase();
        return teacherA.localeCompare(teacherB);
      }
      return a[sortKey].localeCompare(b[sortKey]);
    });

  // Update a student's grade
  const updateGrade = async (gradeId, newGrade, courseId) => {
    await api.put(`/grades/${gradeId}`, { grade: newGrade });
    await loadSectionsForCourse(courseId);
  };

  // Create new course
  const addCourse = async () => {
    if (!newCname.trim() || !newTitle.trim()) {
      alert("Course code and title cannot be empty.");
      return;
    }

    try {
      await api.post("/courses", {
        cname: newCname,
        title: newTitle,
      });

      // Reset form + close modal
      setNewCname("");
      setNewTitle("");
      setAddOpen(false);

      // Refresh list
      loadCourses();

    } catch (err) {
      if (err.response && err.response.status === 400) {
        // ALERT when course already exists
        alert(err.response.data.error || "Course already exists!");
      } else {
        alert("Unexpected error creating course.");
      }
    }
  };

  // ----- Add Section helpers -----

  const loadTeachers = async () => {
    const res = await api.get("/teachers");
    setTeachers(res.data);
  };

  const openAddSectionDialog = async (courseId, e) => {
    e.stopPropagation(); // don’t toggle accordion
    setSectionCourseId(courseId);
    setNewSectionCode("");
    setChosenTeacher("");
    await loadTeachers();
    setSectionDialogOpen(true);
  };

  const addSection = async () => {
    if (!newSectionCode.trim() || !chosenTeacher || !sectionCourseId) return;

    await api.post("/sections", {
      course_id: sectionCourseId,
      teacher_id: chosenTeacher,
      section_code: newSectionCode,
    });

    // Refresh sections for this course
    await loadSectionsForCourse(sectionCourseId);

    setNewSectionCode("");
    setChosenTeacher("");
    setSectionDialogOpen(false);
  };

  return (
    <div className="p-6 space-y-4">
      {/* Header + Create Course Button */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold mb-2">Courses</h1>

        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button>Create Course</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Course</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <Input
                placeholder="Course Code (e.g., COMP355)"
                value={newCname}
                onChange={(e) => setNewCname(e.target.value)}
              />

              <Input
                placeholder="Course Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />

              <Button className="w-full" onClick={addCourse}>
                Add Course
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* ADD SECTION DIALOG (GLOBAL) */}
      <Dialog open={sectionDialogOpen} onOpenChange={setSectionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Section</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              placeholder="Section Code (e.g., A)"
              value={newSectionCode}
              onChange={(e) => setNewSectionCode(e.target.value)}
            />

            <label className="block text-sm font-medium">Teacher</label>
            <select
              className="border p-2 rounded w-full"
              value={chosenTeacher}
              onChange={(e) => setChosenTeacher(e.target.value)}
            >
              <option value="">Select teacher</option>
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.fname} {t.lname}
                </option>
              ))}
            </select>

            <Button className="w-full" onClick={addSection}>
              Create Section
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* COURSE LIST */}
      <ul className="space-y-4">
        {filteredCourses.map((c) => (
          <li
            key={c.id}
            className="border rounded-md p-4 hover:bg-gray-50 cursor-pointer"
            onClick={() => toggleExpand(c.id)}
          >
            <p className="font-semibold text-lg flex justify-between">
              <span>
                {c.cname} — {c.title}
              </span>
            </p>

            {expanded === c.id && (
              <div className="ml-4 mt-3 space-y-4">
                {/* Add Section button for this course */}
                <Button
                  size="sm"
                  onClick={(e) => openAddSectionDialog(c.id, e)}
                >
                  Add Section
                </Button>

                {courseSections[c.id]?.map((sec) => (
                  <div
                    key={sec.id}
                    className="border p-3 rounded-md bg-white"
                  >
                    <p className="font-medium">
                      Section {sec.section_code} — {sec.fname} {sec.lname}
                    </p>

                    <div className="mt-3 space-y-2 ml-4">
                      {sec.students.map((s) => (
                        <div
                          key={s.grade_id}
                          className="flex items-center gap-4"
                          onClick={(e) => e.stopPropagation()}  // prevent collapse
                        >
                          <span className="w-52">
                            {s.student_fname} {s.student_lname}
                          </span>
                          <input
                            className="border p-1 w-16 rounded"
                            value={s.grade === "NA" ? "" : s.grade}
                            onChange={(e) => {
                              e.stopPropagation();
                              s.grade = e.target.value.toUpperCase(); // local only
                              setCourseSections({ ...courseSections }); // force re-render
                            }}
                          />

                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              updateGrade(s.grade_id, s.grade, c.id);
                            }}
                          >
                            Save
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;
