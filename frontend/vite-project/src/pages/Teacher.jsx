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

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("fname");
  const [expanded, setExpanded] = useState(null);
  const [teacherSections, setTeacherSections] = useState({});
  const [addOpen, setAddOpen] = useState(false);
  const [newFname, setNewFname] = useState("");
  const [newLname, setNewLname] = useState("");

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    const res = await api.get("/teachers");
    const sorted = res.data.sort((a, b) => a.fname.localeCompare(b.fname));
    setTeachers(sorted);
  };

  const toggleExpand = async (teacherId) => {
    setExpanded(expanded === teacherId ? null : teacherId);

    if (!teacherSections[teacherId]) {
      const res = await api.get(`/sections/teacher/${teacherId}`);
      setTeacherSections((prev) => ({ ...prev, [teacherId]: res.data }));
    }
  };

  const filteredTeachers = teachers
    .filter((t) =>
      `${t.fname} ${t.lname}`.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => a[sortKey].localeCompare(b[sortKey]));

  //add new teacher
  const addTeacher = async () => {
    if (!newFname.trim() || !newLname.trim()) return;

    await api.post("/teachers", {
      fname: newFname,
      lname: newLname,
    });

    setNewFname("");
    setNewLname("");
    setAddOpen(false);

    loadTeachers();
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Teachers</h1>

        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button>Add Teacher</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Teacher</DialogTitle>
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

              <Button onClick={addTeacher} className="w-full">
                Add Teacher
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="flex gap-4 items-center">
        <Input
          placeholder="Search teachers..."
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
        {filteredTeachers.map((t) => (
          <li
            key={t.id}
            className="border rounded-md p-4 hover:bg-gray-50 cursor-pointer"
            onClick={() => toggleExpand(t.id)}
          >
            <p className="font-medium text-lg">
              {t.fname} {t.lname}
            </p>

            {expanded === t.id && (
              <div className="ml-4 mt-3 space-y-2">
                <p className="font-semibold">Classes Taught:</p>

                {teacherSections[t.id]?.length === 0 && (
                  <p className="text-sm text-gray-500">No classes yet.</p>
                )}

                {teacherSections[t.id]?.map((sec) => (
                  <div
                    key={sec.id}
                    className="border p-2 rounded-md bg-white"
                  >
                    <p className="font-medium">
                      {sec.cname} — {sec.title} (Section {sec.section_code})
                    </p>
                    <p className="text-sm text-gray-600">
                      Students Enrolled: <b>{sec.student_count}</b>
                    </p>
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

export default Teachers;
