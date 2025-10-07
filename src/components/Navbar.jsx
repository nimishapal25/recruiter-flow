import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-800 p-4 flex gap-4 z-50 justify-center">
        <NavLink className={({ isActive }) => `bg-slate-400 p-4 rounded-lg ${isActive ? "text-yellow-400" : "text-white"}`} to="/add-box">Add Box</NavLink>
        <NavLink className={({ isActive }) => `bg-slate-400 p-4 rounded-lg ${isActive ? "text-yellow-400" : "text-white"}`} to="/list">View Boxes</NavLink>
    </nav>
  );
};
