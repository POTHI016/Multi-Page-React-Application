import React from "react";
import { NavLink } from "react-router-dom";

const linkClasses = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200"}`;

export default function NavBar() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center space-x-4">
            <div className="text-xl font-semibold">Next-Node</div>
            <div className="hidden md:flex items-center space-x-1">
              <NavLink to="/" className={linkClasses} end>Home</NavLink>
              <NavLink to="/about" className={linkClasses}>About</NavLink>
              <NavLink to="/users" className={linkClasses}>Employee</NavLink>
            </div>
          </div>
          
        </div>
      </div>
    </nav>
  );
}
