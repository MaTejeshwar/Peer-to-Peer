import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Create custom icons based on availability
const createCustomIcon = (available) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div class="marker-pin ${available ? 'available' : 'unavailable'}"></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

// Component to handle programmatic map movements
function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, {
      animate: true,
      duration: 1.5
    });
  }, [center, zoom, map]);
  return null;
}

export default function Map({ center, chargers, activeCharger, onSelectCharger, onBookInitiate }) {
  const mapRef = useRef(null);

  return (
    <div className="map-container">
      <MapContainer 
        center={center} 
        zoom={14} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {/* We move zoom control to top right to avoid overlap with sidebar */}
        <div className="leaflet-top leaflet-right" style={{ pointerEvents: 'none' }}>
          <div className="leaflet-control-zoom leaflet-bar leaflet-control" style={{ pointerEvents: 'auto', marginTop: '1rem', marginRight: '1rem' }}>
            <a className="leaflet-control-zoom-in" href="#" title="Zoom in" role="button" aria-label="Zoom in" onClick={(e) => { e.preventDefault(); mapRef.current?.zoomIn(); }}>+</a>
            <a className="leaflet-control-zoom-out" href="#" title="Zoom out" role="button" aria-label="Zoom out" onClick={(e) => { e.preventDefault(); mapRef.current?.zoomOut(); }}>&#x2212;</a>
          </div>
        </div>

        <MapController center={center} zoom={activeCharger ? 16 : 14} />

        {chargers.map(charger => (
          <Marker 
            key={charger.id}
            position={[charger.lat, charger.lng]}
            icon={createCustomIcon(charger.available)}
            eventHandlers={{
              click: () => onSelectCharger(charger)
            }}
          >
            <Popup className="cyber-popup">
              <div style={{ padding: '0.5rem', minWidth: '200px' }}>
                <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.2rem', fontFamily: 'var(--font-heading)' }}>
                  {charger.name}
                </h4>
                <p className={charger.available ? 'text-success' : 'text-danger'} style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.8rem', fontWeight: '600' }}>
                  Status: {charger.available ? 'Online' : 'In Use'}
                </p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
                  <div>
                    <span className="text-muted" style={{ display: 'block', fontSize: '0.7rem' }}>Type</span>
                    <span style={{ color: '#fff' }}>{charger.type.split(' ')[0]}</span>
                  </div>
                  <div>
                    <span className="text-muted" style={{ display: 'block', fontSize: '0.7rem' }}>Rate</span>
                    <span style={{ color: '#fff' }}>${charger.basePrice}/kWh</span>
                  </div>
                </div>

                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '0.5rem' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookInitiate(charger);
                  }}
                  disabled={!charger.available}
                >
                  {charger.available ? 'Initialize Link' : 'Node Offline'}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
