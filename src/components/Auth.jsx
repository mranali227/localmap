// src/components/Auth.jsx
import React, { useState, useEffect } from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";

export default function Auth({ onUserChange }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(localStorage.getItem("role") || "user");
  const [error, setError] = useState("");

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const savedRole = localStorage.getItem("role") || "user";
        const userWithRole = { ...currentUser, role: savedRole };
        setUser(userWithRole);
        onUserChange(userWithRole);
      } else {
        setUser(null);
        onUserChange(null);
      }
    });

    return () => unsubscribe();
  }, [onUserChange]);

  // Google Sign-In
  const loginWithGoogle = async () => {
    try {
      setError("");
      const result = await signInWithPopup(auth, provider);
      const loggedInUser = result.user;
      const userWithRole = { ...loggedInUser, role };

      localStorage.setItem("role", role);
      setUser(userWithRole);
      onUserChange(userWithRole);
    } catch (err) {
      console.error("Login failed:", err);
      setError("⚠️ Google sign-in blocked or failed. Try again.");
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem("role");
      onUserChange(null);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md text-center w-full max-w-md">
      {!user ? (
        <>
          <h2 className="text-xl font-semibold mb-3">Sign in to LocalMap</h2>

          <div className="flex justify-center mb-4 space-x-3">
            <button
              className={`px-4 py-2 rounded-lg ${
                role === "user" ? "bg-green-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setRole("user")}
            >
              👤 User
            </button>
            <button
              className={`px-4 py-2 rounded-lg ${
                role === "developer" ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
              onClick={() => setRole("developer")}
            >
              🧑‍💻 Developer
            </button>
          </div>

          <button
            onClick={loginWithGoogle}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
          >
            Sign in with Google
          </button>

          {error && <p className="text-red-600 mt-3 text-sm">{error}</p>}
        </>
      ) : (
        <>
          <p className="text-gray-600 mb-3">
            Welcome, <strong>{user.displayName}</strong> 👋
            <br />
            <span className="text-sm text-gray-500">(Role: {role})</span>
          </p>

          <button
            onClick={logout}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}
