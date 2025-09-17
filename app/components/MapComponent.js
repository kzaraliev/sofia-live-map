"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

if (typeof window !== "undefined") {
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  });
}

export default function MapComponent({ vehicles }) {
  return (
    <MapContainer
      center={[42.6977, 23.3219]} // Sofia coords
      zoom={12}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {vehicles.map((v, index) =>
        v.lat && v.lon ? (
          <Marker key={`${v.vehicleId || 'unknown'}-${v.routeId || 'no-route'}-${index}`} position={[v.lat, v.lon]}>
            <Popup>
              <strong>Vehicle ID:</strong> {v.vehicleId || "?"} <br />
              <strong>Route ID:</strong> {v.routeId || "?"} <br />
              <strong>Speed:</strong>{" "}
              {v.speed !== null ? v.speed.toFixed(1) + " m/s" : "N/A"}
            </Popup>
          </Marker>
        ) : null
      )}
    </MapContainer>
  );
}
