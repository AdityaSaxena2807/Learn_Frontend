import { NavLink } from "react-router-dom";

function PublicHeader() {
  return (
    <div className="w-full border-b border-slate-200 bg-white shadow-sm">
      <div className="flex w-full items-center justify-between px-6 py-4">
        <div className="text-xl font-semibold">Student Admin Panel</div>
        <ul className="flex items-center gap-3">
          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              Register
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default PublicHeader;