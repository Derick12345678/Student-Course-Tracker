import { useEffect, useState } from "react";
import { api } from "@/api/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("fname");
  const [expanded, setExpanded] = useState(null);
  const [studentClasses, setStudentClasses] = useState({});

  // NEW – Add Student Modal State
  const [addOpen, setAddOpen] = useState(false);     
  const [newFname, setNewFname] = useState("");     
  const [newLname, setNewLname] = useState("");        

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState([]);
  const [chosenCourse, setChosenCourse] = useState("");
  const [chosenSection, setChosenSection] = useState("");

  //load all students
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const res = await api.get("/students");
    const sorted = res.data.sort((a, b) => a.fname.localeCompare(b.fname));
    setStudents(sorted);
  };

  const toggleExpand = async (studentId) => {
    setExpanded(expanded === studentId ? null : studentId);

    if (!studentClasses[studentId]) {
      const res = await api.get(`/grades/student/${studentId}`);
      setStudentClasses((prev) => ({ ...prev, [studentId]: res.data }));
    }
  };

  const filteredStudents = students
    .filter((s) =>
      `${s.fname} ${s.lname}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => a[sortKey].localeCompare(b[sortKey]));

  const openRegisterModal = async (student) => {
    setSelectedStudent(student);
    const res = await api.get("/courses");
    setCourses(res.data);
  };

  const loadSections = async (courseId) => {
    setChosenCourse(courseId);
    const res = await api.get(`/sections/course/${courseId}`);
    setSections(res.data);
  };

  const registerStudent = async () => {
    if (!chosenCourse || !chosenSection) return;

    try {
      await api.post("/grades", {
        student_id: selectedStudent.id,
        section_id: chosenSection,
        grade: "NA",
      });

      const res = await api.get(`/grades/student/${selectedStudent.id}`);
      setStudentClasses((prev) => ({ ...prev, [selectedStudent.id]: res.data }));

      setSelectedStudent(null);
      setChosenCourse("");
      setChosenSection("");

    } catch (err) {
      if (err.response?.data?.error === "Student already enrolled in this section") {
        alert("This student is already registered for that section.");
        return;
      }
    }
  };

  const addStudent = async () => {
    if (!newFname.trim() || !newLname.trim()) return;

    await api.post("/students", {
      fname: newFname,
      lname: newLname,
    });

    setNewFname("");
    setNewLname("");
    setAddOpen(false);

    loadStudents(); 
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Students</h1>

        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button>Add Student</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <Input
                placeholder="First Name"
                value={newFname}
                onChange={(e) => setNewFname(e.target.value)}
              />

              <Input
                placeholder="Last Name"
                value={newLname}
                onChange={(e) => setNewLname(e.target.value)}
              />

              <Button onClick={addStudent} className="w-full">
                Add Student
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-4 items-center">
        <Input
          placeholder="Search by name..."
          className="w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded-md"
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
        >
          <option value="fname">Sort by First Name</option>
          <option value="lname">Sort by Last Name</option>
        </select>
      </div>

      <ul className="space-y-4">
        {filteredStudents.map((s) => (
          <li
            key={s.id}
            className="border rounded-md p-4 hover:bg-gray-50 cursor-pointer"
            onClick={() => toggleExpand(s.id)}
          >
            <p className="font-medium text-lg">
              {s.fname} {s.lname}
            </p>

            {expanded === s.id && (
              <div className="ml-4 mt-3 space-y-2">
                <p className="font-semibold">Enrolled Courses:</p>

                {studentClasses[s.id]?.length === 0 && (
                  <p className="text-sm text-gray-500">No classes yet.</p>
                )}

                {studentClasses[s.id]?.map((c) => (
                  <div
                    key={c.grade_id}
                    className="border p-2 rounded-md bg-white"
                  >
                    <p className="font-medium">
                      {c.cname} — {c.title} (Section {c.section_code})
                    </p>
                    <p className="text-sm text-primary font-semibold">
                      Grade: {c.grade}
                    </p>
                  </div>
                ))}

                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="mt-3"
                      onClick={(e) => {
                        e.stopPropagation();
                        openRegisterModal(s);
                      }}
                    >
                      Register to Class
                    </Button>
                  </DialogTrigger>

                  {selectedStudent?.id === s.id && (
                    <DialogContent onClick={(e) => e.stopPropagation()}>
                      <DialogHeader>
                        <DialogTitle>
                          Register {s.fname} {s.lname} to a Class
                        </DialogTitle>
                      </DialogHeader>

                      <label className="block mt-4">Choose Course</label>
                      <select
                        className="border p-2 rounded w-full"
                        onChange={(e) => loadSections(e.target.value)}
                      >
                        <option value="">Select course</option>
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.cname} — {c.title}
                          </option>
                        ))}
                      </select>

                      <label className="block mt-4">Choose Section</label>
                      <select
                        className="border p-2 rounded w-full"
                        onChange={(e) => setChosenSection(e.target.value)}
                      >
                        <option value="">Select section</option>
                        {sections.map((sec) => (
                          <option key={sec.id} value={sec.id}>
                            {sec.section_code} — {sec.fname} {sec.lname}
                          </option>
                        ))}
                      </select>

                      <Button className="mt-4" onClick={registerStudent}>
                        Register
                      </Button>
                    </DialogContent>
                  )}
                </Dialog>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;
