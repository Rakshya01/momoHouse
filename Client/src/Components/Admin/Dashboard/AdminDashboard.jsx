import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="flex min-h-screen font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 text-white p-6 shadow-md">
        <h2 className="text-2xl font-bold mb-8 text-center tracking-wide">
          Admin Panel
        </h2>
        <nav className="flex flex-col gap-4">
          <NavLink
            to="UserManagement"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md transition-all duration-200 ${
                isActive
                  ? "bg-slate-700 text-yellow-300 font-medium"
                  : "hover:bg-slate-700 hover:text-yellow-300"
              }`
            }
          >
            User Management
          </NavLink>
          <NavLink
            to="ProductManagement"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md transition-all duration-200 ${
                isActive
                  ? "bg-slate-700 text-yellow-300 font-medium"
                  : "hover:bg-slate-700 hover:text-yellow-300"
              }`
            }
          >
            Product Management
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminDashboard;
