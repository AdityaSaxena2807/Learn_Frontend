import { NavLink } from "react-router-dom";
import Logout from "../Pages/Logout";

function Header() {
  return (
    <div className="w-full border-b border-slate-200 bg-white shadow-sm">
  <div className="flex w-full items-center justify-between px-6 py-4">
    <div>
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2 text-sm font-medium  transition ${
            isActive
              ? "bg-black text-white"
              : "text-slate-700 hover:bg-slate-100"
          }`
        }
      >
        Home
      </NavLink>
    </div>

    <ul className="flex items-center gap-3">
      <li>
        <Logout />
      </li>
    </ul>
  </div>
</div>
  );
}

export default Header;
