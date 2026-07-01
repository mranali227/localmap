import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import MapViewLeaflet from "../components/MapViewLeaflet";
import PlaceCard from "../components/PlaceCard";
import PlaceDetails from "../components/PlaceDetails";

export default function Home({ user }) {
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const role = localStorage.getItem("role");

  const fetchPlaces = async () => {
    try {
      const snapshot = await getDocs(collection(db, "places"));
      const fetched = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPlaces(fetched);
    } catch (error) {
      console.error("❌ Error fetching places:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  const handleViewDetails = (place) => setSelectedPlace(place);

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full">
      <div className="flex-1">
        <h2 className="text-xl font-semibold mb-2">LocaMap — Pune (Pilot)</h2>

        {loading ? (
          <p className="text-gray-600 text-center">Loading map...</p>
        ) : (
          <MapViewLeaflet
            places={places}
            onMarkerClick={handleViewDetails}
            user={user}
          />
        )}

        {selectedPlace && (
          <div className="mt-4">
            <PlaceDetails place={selectedPlace} user={user} />
          </div>
        )}
      </div>

      <aside className="w-full lg:w-80">
        <h3 className="text-lg font-semibold mb-3">Places</h3>
        {places.length === 0 ? (
          <p className="text-gray-500">No places found.</p>
        ) : (
          places.map((p) => (
            <PlaceCard
              key={p.id}
              place={p}
              onViewDetails={() => handleViewDetails(p)}
              user={user}
              role={role}
              onRefresh={fetchPlaces}
            />
          ))
        )}
      </aside>
    </div>
  );
}
