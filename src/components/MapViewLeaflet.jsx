// src/components/MapViewLeaflet.jsx
import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// ✅ Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// 📍 Component that captures click events
function LocationPicker({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect(e.latlng);
    },
  });
  return null;
}

export default function MapViewLeaflet({
  places = [],
  user,
  onSelectLocation,
  selectedLocation,
}) {
  const defaultCenter = { lat: 18.5204, lng: 73.8567 }; // Pune

  return (
    <MapContainer
      center={defaultCenter}
      zoom={12}
      style={{ height: "60vh", width: "100%", borderRadius: "12px" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Existing places */}
      {places.map((place, idx) => (
        <Marker key={idx} position={[place.lat, place.lng]}>
          <Popup>
            <b>{place.name}</b>
            <br />
            {place.description}
          </Popup>
        </Marker>
      ))}

      {/* User’s selected point while adding */}
      {selectedLocation && (
        <Marker position={[selectedLocation.lat, selectedLocation.lng]}>
          <Popup>📍 New Place Location</Popup>
        </Marker>
      )}

      {/* Allow selecting a new location */}
      {onSelectLocation && <LocationPicker onSelect={onSelectLocation} />}
    </MapContainer>
  );
}

