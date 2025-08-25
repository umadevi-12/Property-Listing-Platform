
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet-draw';
import 'leaflet.markercluster';
import { properties } from '../data/properties';

// Fix for default Leaflet markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export const useMap = () => {
  const mapContainer = useRef(null);
  const [map, setMap] = useState(null);
  const [drawnItems, setDrawnItems] = useState(null);
  const mapInitialized = useRef(false);

  useEffect(() => {
    if (mapContainer.current && !mapInitialized.current) {
      // Initialize map
      const newMap = L.map(mapContainer.current).setView([20, 0], 2);

      // Tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(newMap);

      // FeatureGroup for drawn items
      const newDrawnItems = new L.FeatureGroup();
      newMap.addLayer(newDrawnItems);

      // Draw control
      const drawControl = new L.Control.Draw({
        edit: {
          featureGroup: newDrawnItems,
          edit: false,
        },
        draw: {
          polygon: { shapeOptions: { color: '#3b82f6' } },
          rectangle: { shapeOptions: { color: '#3b82f6' } },
          polyline: false,
          circle: false,
          marker: false,
          circlemarker: false,
        },
      });
      newMap.addControl(drawControl);

      // Marker clustering for properties
      const markerCluster = L.markerClusterGroup();
      properties.forEach((property) => {
        const marker = L.marker([property.lat, property.lng]).bindPopup(`
          <div>
            <img src="${property.images[0]}" width="100" height="70" style="object-fit: cover;" />
            <h3>${property.title}</h3>
            <p>${property.location}</p>
            <p><strong>${new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
              maximumFractionDigits: 0,
            }).format(property.price)}</strong></p>
            <a href="/property/${property.id}">View Details</a>
          </div>
        `);
        markerCluster.addLayer(marker);
      });
      newMap.addLayer(markerCluster);

      setMap(newMap);
      setDrawnItems(newDrawnItems);
      mapInitialized.current = true;

      // Cleanup
      return () => {
        if (newMap) {
          newMap.remove();
          mapInitialized.current = false;
        }
      };
    }
  }, []);

  // Draw a rectangle search area
  const drawSearchArea = () => {
    if (map) {
      new L.Draw.Rectangle(map).enable();
    }
  };

  // Clear drawn items
  const clearSearch = () => {
    if (drawnItems) {
      drawnItems.clearLayers();
    }
  };

  return { mapContainer, drawSearchArea, clearSearch, map, drawnItems };
};
