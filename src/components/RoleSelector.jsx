import React from "react";

export default function RoleSelector({ onSelectRole }) {
  return (
    <div className="text-center bg-white p-8 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-6">Choose your role</h2>
      <div className="flex gap-6 justify-center">
        <button
          onClick={() => onSelectRole("user")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Login as User
        </button>
        <button
          onClick={() => onSelectRole("developer")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Login as Developer
        </button>
      </div>
    </div>
  );
}
