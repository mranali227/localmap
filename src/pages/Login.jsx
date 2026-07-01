// src/pages/Login.jsx
import React, { useState } from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

export default function Login({ onLogin }) {
  const [role, setRole] = useState(localStorage.getItem("role") || "user");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // ✅ Ensure role persists properly
      localStorage.setItem("role", role);
      const userData = { ...user, role };
      console.log("🧑‍💻 Logged in as:", userData);
      onLogin(userData);
    } catch (err) {
      console.error("❌ Login failed:", err);
      alert("Failed to login. Please allow popups and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-green-300">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-green-700 mb-4">🌍 LocalMap</h1>
        <p className="text-gray-600 mb-6">
          Discover & share hidden gems of Pune.
        </p>

        <div className="flex justify-center gap-3 mb-6">
          <button
            onClick={() => {
              setRole("user");
              localStorage.setItem("role", "user");
            }}
            className={`px-4 py-2 rounded-lg font-semibold ${
              role === "user"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            👤 User
          </button>
          <button
            onClick={() => {
              setRole("developer");
              localStorage.setItem("role", "developer");
            }}
            className={`px-4 py-2 rounded-lg font-semibold ${
              role === "developer"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            🧑‍💻 Developer
          </button>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-70"
        >
          {loading ? "Signing in..." : "Sign in with Google"}
        </button>
      </div>
    </div>
  );
}
