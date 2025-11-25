import { useEffect, useState } from "react";
import { api } from "@/api/api";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState({});
  const [loading, setLoading] = useState(true);

  //load courses
  useEffect(() => {
    async function loadCourses() {
      const res = await api.get("/courses");
      const sorted = res.data.sort((a, b) => a.cname.localeCompare(b.cname));
      setCourses(sorted);
      setLoading(false);
    }
    loadCourses();
  }, []);

  //load sections + grades
  const loadCourseSections = async (courseId) => {
    if (sections[courseId]) return;

    const res = await api.get(`/sections/course/${courseId}`);
    const sectionData = [];

    for (const sec of res.data) {
      const gradesRes = await api.get(`/grades/section/${sec.id}`);
      sectionData.push({
        ...sec,
        students: gradesRes.data,
      });
    }

    setSections((prev) => ({ ...prev, [courseId]: sectionData }));
  };

  if (loading) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-gray-600 mb-4">
        Select a course to view all sections, students, and grades.
      </p>

      <Card className="p-4">
        <Accordion type="multiple">
          {courses.map((course) => (
            <AccordionItem 
              key={course.id} 
              value={course.cname}
              onClick={() => loadCourseSections(course.id)}
            >
              <AccordionTrigger>
                {course.cname} — {course.title}
              </AccordionTrigger>

              <AccordionContent>
                {/* No sections loaded yet */}
                {!sections[course.id] && (
                  <p className="text-sm text-gray-500">Loading sections...</p>
                )}

                {/* Sections + Students */}
                {sections[course.id]?.map((section) => (
                  <div key={section.id} className="border p-3 my-2 rounded-md">
                    <p className="font-medium">
                      Section {section.section_code} — Teacher: {section.fname} {section.lname}
                    </p>

                    {section.students.length === 0 && (
                      <p className="text-sm text-gray-500 ml-4">No students enrolled</p>
                    )}

                    <ul className="ml-4 mt-2 space-y-1">
                      {section.students.map((s) => (
                        <li key={s.id} className="flex gap-4">
                          <span>{s.student_fname} {s.student_lname}</span>
                          <span className="font-bold text-primary">{s.grade}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Card>
    </div>
  );
}

export default Dashboard;
