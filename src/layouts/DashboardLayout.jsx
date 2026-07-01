// src/layouts/DashboardLayout.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function DashboardLayout({ user, role, onLogout, children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col justify-between">
        <div>
          <div className="p-5 border-b">
            <h1 className="text-xl font-bold text-green-600">🌍 LocalMap</h1>
            <p className="text-xs text-gray-500 mt-1">Pune Edition</p>
          </div>

          <nav className="flex flex-col p-4 space-y-2">
            <Link
              to="/"
              className="hover:bg-green-100 text-green-700 rounded-lg p-2 transition"
            >
              🗺️ Explore Places
            </Link>

            {role === "developer" && (
              <Link
                to="/add"
                className="hover:bg-green-100 text-green-700 rounded-lg p-2 transition"
              >
                ➕ Add New Place
              </Link>
            )}
          </nav>
        </div>

        <div className="p-4 border-t">
          <button
            onClick={onLogout}
            className="bg-green-600 text-white px-4 py-2 rounded-lg w-full hover:bg-green-700 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-green-700">
            Welcome, {user?.displayName?.split(" ")[0] || "Guest"}
          </h2>
          <img
            src={user?.photoURL}
            alt="User"
            className="w-10 h-10 rounded-full border-2 border-green-600"
          />
        </header>
        <div className="bg-white shadow-md rounded-lg p-6">{children}</div>
      </main>
    </div>
  );
}
