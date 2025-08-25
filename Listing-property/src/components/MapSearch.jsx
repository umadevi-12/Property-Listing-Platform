import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, FeatureGroup, Circle } from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import L from 'leaflet';
import 'leaflet-draw/dist/leaflet.draw.css';
import { properties } from '../data/properties';
import PropertyCard from './PropertyCard';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom property icons
const propertyIcons = {
  Apartment: L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png', shadowUrl: L.Icon.Default.imagePath, iconSize: [25,41], iconAnchor: [12,41], popupAnchor: [1,-34] }),
  House: L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png', shadowUrl: L.Icon.Default.imagePath, iconSize: [25,41], iconAnchor: [12,41], popupAnchor: [1,-34] }),
  Villa: L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', shadowUrl: L.Icon.Default.imagePath, iconSize: [25,41], iconAnchor: [12,41], popupAnchor: [1,-34] }),
  default: L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png', shadowUrl: L.Icon.Default.imagePath, iconSize: [25,41], iconAnchor: [12,41], popupAnchor: [1,-34] }),
};

// Drawing tools
function DrawTools({ onDrawCreated, onDrawDeleted, onRadiusCreated, radius, mapMode }) {
  const [radiusCenter, setRadiusCenter] = useState(null);

  useMapEvents({
    click(e) {
      if (mapMode === 'radius') {
        setRadiusCenter(e.latlng);
        if (onRadiusCreated) onRadiusCreated(e.latlng);
      }
    },
  });

  return (
    <FeatureGroup>
      {mapMode === 'draw' && (
        <EditControl
          position="topright"
          onCreated={onDrawCreated}
          onDeleted={onDrawDeleted}
          draw={{
            rectangle: { shapeOptions: { color: '#3b82f6' } },
            polyline: false,
            polygon: false,
            circle: false,
            marker: false,
            circlemarker: false,
          }}
        />
      )}

      {radiusCenter && radius && mapMode === 'radius' && (
        <>
          <Circle
            center={radiusCenter}
            radius={radius * 1000} // km to meters
            pathOptions={{ color: '#10b981', fillColor: '#10b981', fillOpacity: 0.2 }}
          />
          <Marker position={radiusCenter} />
        </>
      )}
    </FeatureGroup>
  );
}

export default function MapSearch({ onPropertySelect, filters = {} }) {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [visibleProperties, setVisibleProperties] = useState(properties);
  const [drawnShapes, setDrawnShapes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchRadius, setSearchRadius] = useState(null);
  const [mapMode, setMapMode] = useState('browse');
  const mapRef = useRef();

  // Apply filters + radius search
  useEffect(() => {
    let filtered = properties;

    if (filters.query) {
      const query = filters.query.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.city.toLowerCase().includes(query)
      );
    }

    if (filters.minPrice > 0) filtered = filtered.filter(p => p.price >= filters.minPrice);
    if (filters.maxPrice < 50000000) filtered = filtered.filter(p => p.price <= filters.maxPrice);
    if (filters.types?.length) filtered = filtered.filter(p => filters.types.includes(p.type));
    if (filters.minBeds > 0) filtered = filtered.filter(p => p.beds >= filters.minBeds);

    if (searchRadius) {
      const { center, radius } = searchRadius;
      filtered = filtered.filter(p => {
        if (!p.lat || !p.lng) return false;
        const R = 6371;
        const dLat = (p.lat - center.lat) * Math.PI / 180;
        const dLon = (p.lng - center.lng) * Math.PI / 180;
        const a = Math.sin(dLat/2)**2 + Math.cos(center.lat*Math.PI/180)*Math.cos(p.lat*Math.PI/180)*Math.sin(dLon/2)**2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return (R * c) <= radius;
      });
    }

    setVisibleProperties(filtered);
  }, [filters, searchRadius]);

  // Drawing handlers
  const handleDrawCreated = (e) => {
    const layer = e.layer;
    const bounds = layer.getBounds();
    const propertiesInArea = properties.filter(p => p.lat && p.lng && bounds.contains([p.lat, p.lng]));
    setVisibleProperties(propertiesInArea);
    setDrawnShapes(prev => [...prev, layer]);
    setSearchRadius(null);
  };

  const handleDrawDeleted = (e) => {
    e.layers.eachLayer(layer => {
      setDrawnShapes(prev => prev.filter(shape => shape !== layer));
    });
    if (drawnShapes.length <= 1) {
      setVisibleProperties(properties);
      setSearchRadius(null);
    }
  };

  const handleRadiusCreated = (center) => {
    setSearchRadius({ center, radius: searchRadius?.radius || 5 });
    setDrawnShapes([]);
  };

  const clearSearch = () => {
    drawnShapes.forEach(shape => shape.remove());
    setDrawnShapes([]);
    setSearchRadius(null);
    setVisibleProperties(properties);
    setSearchQuery('');
    setMapMode('browse');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.toLowerCase();
    const results = properties.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.location.toLowerCase().includes(query) ||
      p.city.toLowerCase().includes(query)
    );
    setVisibleProperties(results);
    setDrawnShapes([]);
    setSearchRadius(null);
  };

  const getMapCenter = () => {
    const validProps = visibleProperties.filter(p => p.lat && p.lng);
    if (validProps.length) {
      const avgLat = validProps.reduce((sum, p) => sum + p.lat, 0) / validProps.length;
      const avgLng = validProps.reduce((sum, p) => sum + p.lng, 0) / validProps.length;
      return [avgLat, avgLng];
    }
    return [20, 78];
  };

  const getMapZoom = () => {
    if (visibleProperties.length === 1) return 12;
    if (visibleProperties.length <= 5) return 10;
    return 4;
  };

  return (
    <div className="relative h-full">
      <MapContainer center={getMapCenter()} zoom={getMapZoom()} style={{ height:'100%', width:'100%' }} ref={mapRef}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <DrawTools
          mapMode={mapMode}
          radius={searchRadius?.radius || 5}
          onDrawCreated={handleDrawCreated}
          onDrawDeleted={handleDrawDeleted}
          onRadiusCreated={handleRadiusCreated}
        />

        {visibleProperties.map(p => p.lat && p.lng && (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            icon={propertyIcons[p.type] || propertyIcons.default}
            eventHandlers={{
              click: () => {
                setSelectedProperty(p);
                if (onPropertySelect) onPropertySelect(p);
              }
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm">{p.location}</p>
                <p className="text-sm font-bold">₹{p.price.toLocaleString('en-IN')}</p>
                <button
                  className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-sm"
                  onClick={() => { setSelectedProperty(p); if (onPropertySelect) onPropertySelect(p); }}
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Top Left Search */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <form onSubmit={handleSearch} className="flex gap-2 bg-white p-3 rounded-lg shadow-md w-80">
          <input type="text" placeholder="Search location..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="flex-1 border rounded p-2 text-sm" />
          <button type="submit" className="bg-blue-600 text-white p-2 rounded">Search</button>
        </form>
        <p className="bg-white p-2 rounded-lg shadow-md text-sm font-medium">{visibleProperties.length} property{visibleProperties.length !== 1 ? 'ies' : ''} found</p>
      </div>

      {/* Top Right Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <div className="bg-white p-2 rounded-lg shadow-md">
          <h4 className="font-medium text-sm mb-2">Search Mode</h4>
          <div className="space-y-1">
            <button onClick={() => setMapMode('browse')} className={`w-full text-left px-2 py-1 text-sm rounded ${mapMode==='browse'?'bg-blue-100 text-blue-700':'hover:bg-gray-100'}`}>Browse</button>
            <button onClick={() => setMapMode('draw')} className={`w-full text-left px-2 py-1 text-sm rounded ${mapMode==='draw'?'bg-blue-100 text-blue-700':'hover:bg-gray-100'}`}>Draw Area</button>
            <button onClick={() => setMapMode('radius')} className={`w-full text-left px-2 py-1 text-sm rounded ${mapMode==='radius'?'bg-blue-100 text-blue-700':'hover:bg-gray-100'}`}>Radius Search</button>
          </div>
        </div>
        
        {mapMode==='radius' && searchRadius && (
          <div className="bg-white p-2 rounded-lg shadow-md">
            <label className="block text-sm mb-1">Radius (km)</label>
            <input type="range" min="1" max="50" value={searchRadius.radius} onChange={(e)=>setSearchRadius({...searchRadius, radius:parseInt(e.target.value)})} className="w-full"/>
            <span className="text-xs">{searchRadius.radius} km</span>
          </div>
        )}

        <button onClick={clearSearch} className="bg-gray-600 text-white p-2 rounded-lg shadow-md hover:bg-gray-700 transition-colors">Clear</button>
      </div>

      {/* Property Preview */}
      {selectedProperty && (
        <div className="absolute bottom-4 left-4 z-10 max-w-md bg-white rounded-xl shadow-lg p-4">
          <button onClick={() => setSelectedProperty(null)} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">✕</button>
          <PropertyCard p={selectedProperty} />
        </div>
      )}
    </div>
  );
}
