// src/components/PlaceCard.jsx
import React, { useState } from "react";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import toast, { Toaster } from "react-hot-toast";

export default function PlaceCard({ place, onViewDetails, user, role, onRefresh }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...place });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true);
      await updateDoc(doc(db, "places", place.id), formData);
      toast.success("✅ Place updated successfully!");
      setIsEditing(false);
      onRefresh?.();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to update place. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`🗑️ Delete "${place.name}" permanently?`)) return;
    try {
      await deleteDoc(doc(db, "places", place.id));
      toast.success("🗑️ Place deleted successfully!");
      onRefresh?.();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to delete place.");
    }
  };

  return (
    <div className="p-4 mb-3 rounded-lg shadow-md bg-white relative border border-gray-200 hover:shadow-lg transition">
      <Toaster position="top-right" />

      {isEditing ? (
        <div className="space-y-2">
          <input
            className="w-full border p-2 rounded"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <textarea
            className="w-full border p-2 rounded"
            rows={2}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <select
            className="w-full border p-2 rounded"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="food">🍔 Food</option>
            <option value="temple">🛕 Temple</option>
            <option value="historic">🏰 Historic</option>
            <option value="nature">🌿 Nature</option>
            <option value="tourist">🗺️ Tourist</option>
          </select>

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
            >
              {loading ? "Saving..." : "💾 Save"}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 px-4 py-1 rounded hover:bg-gray-400"
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <h4 className="text-lg font-semibold text-green-700">{place.name}</h4>
          <p className="text-gray-600 text-sm">{place.description}</p>
          <p className="text-gray-500 text-xs mt-1 capitalize">
            📍 {place.category || "Uncategorized"}
          </p>

          {/* ✅ Always visible — for user to view reviews + book */}
          <button
            onClick={() => onViewDetails(place)}
            className="mt-3 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm"
          >
            🔍 View Details
          </button>

          {/* ✅ Developer-only buttons */}
          {role === "developer" && (
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
              >
                ✏️ Edit
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                🗑️ Delete
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

