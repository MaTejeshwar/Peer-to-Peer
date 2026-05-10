import React, { useState, useEffect } from 'react';
import Map from './components/Map';
import Sidebar from './components/Sidebar';
import BookingModal from './components/BookingModal';
import { generateMockChargers } from './data/mockData';

// Initial center: San Francisco area roughly
const INITIAL_CENTER = [37.7749, -122.4194];

function App() {
  const [center, setCenter] = useState(INITIAL_CENTER);
  const [chargers, setChargers] = useState([]);
  const [activeCharger, setActiveCharger] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [chargerToBook, setChargerToBook] = useState(null);
  
  // HUD Boot Sequence state
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    // Generate initial chargers
    const initialChargers = generateMockChargers(INITIAL_CENTER, 25);
    setChargers(initialChargers);

    // Simulate boot sequence
    const bootTimer = setTimeout(() => {
      setIsBooting(false);
    }, 2000);

    return () => clearTimeout(bootTimer);
  }, []);

  const handleSearch = (query) => {
    if (!query) return;
    
    // Simulate finding a new location by just shifting the center slightly and generating new data
    // In a real app, you'd use a geocoding service like Mapbox or Nominatim
    const newLat = center[0] + (Math.random() - 0.5) * 0.5;
    const newLng = center[1] + (Math.random() - 0.5) * 0.5;
    const newCenter = [newLat, newLng];
    
    setCenter(newCenter);
    setActiveCharger(null);
    
    // Generate new chargers for the searched area
    setChargers(generateMockChargers(newCenter, Math.floor(Math.random() * 20) + 10));
  };

  const handleSelectCharger = (charger) => {
    setActiveCharger(charger);
    setCenter([charger.lat, charger.lng]);
  };

  const handleBookInitiate = (charger) => {
    setChargerToBook(charger);
    setIsBookingOpen(true);
  };

  const handleBookSubmit = (chargerId, newBooking) => {
    setChargers(prev => prev.map(c => {
      if (c.id === chargerId) {
        return {
          ...c,
          bookings: [...c.bookings, newBooking],
          // We don't mark it as unavailable immediately unless the booking is happening RIGHT NOW
          // For simplicity in this demo, we'll assume the booking starts soon and mark it unavailable.
          available: false 
        };
      }
      return c;
    }));
  };

  if (isBooting) {
    return (
      <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0a0e17' }}>
        <div style={{ position: 'relative', width: '120px', height: '120px' }}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', animation: 'spin 4s linear infinite' }}>
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(0,240,255,0.2)" strokeWidth="2" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeDasharray="60 200" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px rgba(0,240,255,0.8))' }} />
          </svg>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', fontSize: '0.8rem', fontWeight: 'bold' }}>
            INIT
          </div>
        </div>
        <h2 className="text-glow" style={{ color: 'var(--color-primary)', marginTop: '2rem', letterSpacing: '4px' }}>NEXUS NODE</h2>
        <p className="text-muted" style={{ marginTop: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>Establishing connection...</p>
        
        <style>{`
          @keyframes spin { 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Map 
        center={center} 
        chargers={chargers} 
        activeCharger={activeCharger} 
        onSelectCharger={handleSelectCharger} 
        onBookInitiate={handleBookInitiate}
      />
      
      <Sidebar 
        chargers={chargers} 
        activeCharger={activeCharger} 
        onSelectCharger={handleSelectCharger}
        onSearch={handleSearch}
      />

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        charger={chargerToBook} 
        onBook={handleBookSubmit}
      />
    </div>
  );
}

export default App;
