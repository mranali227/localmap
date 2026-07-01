// src/pages/MapPage.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import MapViewLeaflet from "../components/MapViewLeaflet";

export default function MapPage({ user }) {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const snapshot = await getDocs(collection(db, "places"));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // filter valid coordinates
        const validPlaces = data.filter(
          (p) =>
            p.lat !== undefined &&
            p.lng !== undefined &&
            !isNaN(p.lat) &&
            !isNaN(p.lng)
        );

        console.log("✅ Loaded places from Firestore:", validPlaces);
        setPlaces(validPlaces);
      } catch (error) {
        console.error("❌ Error loading places:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  if (loading) {
    return (
      <p className="text-center text-gray-700 text-lg mt-10">
        🗺️ Loading map and places...
      </p>
    );
  }

  return (
    <div className="w-full h-[90vh] flex flex-col items-center">
      <MapViewLeaflet places={places} user={user} />
    </div>
  );
}
