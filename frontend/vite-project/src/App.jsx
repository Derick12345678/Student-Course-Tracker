import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarRail } from "@/components/ui/sidebar.jsx";
import { Link, Outlet } from "react-router-dom";

function App() {
  return (
    <SidebarProvider>
      <div className="flex h-screen">
        
        <Sidebar>
          <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Student Course Tracker</h2>
            <ul className="space-y-2 text-sm">
              <li><Link to="/">Dashboard</Link></li>
              <li><Link to="/students">Students</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/teacher">Teachers</Link></li>
            </ul>
          </div>
        </Sidebar>

        <SidebarRail />

        <SidebarInset className="flex-1 p-6">
          <SidebarTrigger />
          <Outlet /> 
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

export default App;
