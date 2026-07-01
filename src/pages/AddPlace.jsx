// src/pages/AddPlace.jsx
import React, { useState } from "react";
import MapViewLeaflet from "../components/MapViewLeaflet";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { v4 as uuidv4 } from "uuid";

export default function AddPlace({ role }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "Restaurant",
  });
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = [
    "Restaurant",
    "Temple",
    "Shopping",
    "Park",
    "Historic Site",
    "Cafe",
    "Other",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (role !== "developer") {
      alert("Only developers can add places!");
      return;
    }
    if (!selectedLocation) {
      alert("Please select a location on the map!");
      return;
    }

    setLoading(true);
    try {
      // Dummy random image
      const randomImage = `https://picsum.photos/seed/${uuidv4()}/400/300`;

      const newPlace = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
        imageUrl: randomImage,
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "places"), newPlace);

      alert("✅ Place added successfully!");
      setFormData({ name: "", description: "", category: "Restaurant" });
      setSelectedLocation(null);
    } catch (error) {
      console.error("Error adding place:", error);
      alert("❌ Failed to add place. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md"
      >
        <h2 className="text-2xl font-bold mb-4">🛠 Add a New Place</h2>

        <label className="block mb-2 font-semibold">Place Name</label>
        <input
          type="text"
          className="w-full border p-2 rounded mb-4"
          placeholder="Enter place name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          required
        />

        <label className="block mb-2 font-semibold">Description</label>
        <textarea
          className="w-full border p-2 rounded mb-4"
          placeholder="Short description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          required
        />

        <label className="block mb-2 font-semibold">Category</label>
        <select
          className="w-full border p-2 rounded mb-4"
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-60"
        >
          {loading ? "Adding..." : "Add Place"}
        </button>
      </form>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-2">
          📍 Click on the map to select location
        </h3>
        <MapViewLeaflet
          onSelectLocation={setSelectedLocation}
          selectedLocation={selectedLocation}
        />
      </div>
    </div>
  );
}
