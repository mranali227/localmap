// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Login from "./pages/Login";
import Home from "./pages/Home";
import AddPlace from "./pages/AddPlace";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { Toaster } from "react-hot-toast";

function App() {
  const [user, setUser] = useState(null);
  const role = localStorage.getItem("role");

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    localStorage.removeItem("role");
  };

  if (!user) {
    return (
      <>
        <Toaster position="top-right" />
        <Login onLogin={setUser} />
      </>
    );
  }

  return (
    <Router>
      <Toaster position="top-right" />
      <DashboardLayout user={user} role={role} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          {role === "developer" && (
            <Route path="/add" element={<AddPlace user={user} />} />
          )}
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
