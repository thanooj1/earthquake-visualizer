import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  LayersControl,
  Marker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./App.css";
import logo from "./assets/logo.png"; // keep this if logo exists at src/assets/logo.png

const { BaseLayer } = LayersControl;

function App() {
  const [earthquakes, setEarthquakes] = useState([]);

  useEffect(() => {
    fetch(
      "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson"
    )
      .then((res) => res.json())
      .then((data) => setEarthquakes(data.features || []))
      .catch((err) => {
        console.error("Failed to fetch USGS data:", err);
      });
  }, []);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <img src={logo} alt="Logo" className="logo" />
          <h1>Earthquake Visualizer</h1>
        </div>
      </header>

      {/* Map */}
      <div className="map-wrapper">
        <MapContainer center={[20, 0]} zoom={2} className="map-container">
          <LayersControl position="bottomright">
            <BaseLayer checked name="Map View">
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap contributors'
                maxZoom={19}
              />
            </BaseLayer>

            {/* ===== Esri Satellite (no token required) ===== */}
            <BaseLayer name="Satellite View">
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution='Tiles &copy; Esri'
                maxZoom={19}
              />
            </BaseLayer>
          </LayersControl>

          {/* Earthquake markers */}
          {earthquakes.map((eq) => {
            const coords = eq.geometry?.coordinates || [];
            if (coords.length < 2) return null;
            const [lon, lat] = coords;
            return (
              <Marker key={eq.id} position={[lat, lon]}>
                <Popup>
                  <strong>{eq.properties?.place}</strong>
                  <br />
                  Magnitude: {eq.properties?.mag}
                  <br />
                  Time: {new Date(eq.properties?.time).toLocaleString()}
                  <br />
                  <a href={eq.properties?.url} target="_blank" rel="noreferrer">
                    More info
                  </a>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}

export default App;
