import React from "react";
import { useNavigate, NavLink } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-950 text-slate-100 flex justify-between items-center
                    px-4 md:px-8 py-3 sticky top-0 z-50 shadow-md">

      <div className="text-2xl font-bold tracking-wide text-violet-400">
        FairSplit
      </div>

      <ul className="flex items-center gap-2 text-base md:text-lg">

        <NavLink to="/groups" end className={({ isActive }) =>isActive? "px-4 py-2 rounded-md bg-violet-600 text-white transition": "px-4 py-2 rounded-md hover:bg-white/10 transition"}>
          Groups
        </NavLink>

        <NavLink to="/insights" end className={({ isActive }) =>isActive? "px-4 py-2 rounded-md bg-violet-600 text-white transition": "px-4 py-2 rounded-md hover:bg-white/10 transition"}>
          Insights
        </NavLink>

        <button onClick={logout} className="px-4 py-2 rounded-md text-red-400 hover:bg-red-500/10 transition">
          Logout
        </button>

      </ul>
    </nav>
  );
};

export default Navbar;

