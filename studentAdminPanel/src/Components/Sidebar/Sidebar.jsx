import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="min-h-screen w-64 border-r border-slate-200 bg-white shadow-sm ">
      <div className="flex h-full flex-col px-4 py-6">

        <ul className="flex flex-col gap-3">
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/addStudent"
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              Add Student
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/allStudents"
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              All Students
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/studentDetails"
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              Student Details
            </NavLink>
          </li>
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;