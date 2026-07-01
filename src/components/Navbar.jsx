import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user, role, onLogout }) {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">🌍 LocalMap — Pune Edition</h1>

      <div className="flex items-center gap-4">
        <Link to="/">Home</Link>
        {role === "developer" && <Link to="/add">Add Place</Link>}
        <span className="text-sm">{user.displayName}</span>
        <button
          onClick={onLogout}
          className="bg-white text-green-700 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
