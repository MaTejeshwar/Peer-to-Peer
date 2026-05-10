import React, { useState } from 'react';
import { Search, MapPin, Navigation, Zap, Filter } from 'lucide-react';

export default function Sidebar({ chargers, activeCharger, onSelectCharger, onSearch }) {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="hud-sidebar">
      {/* Search HUD */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h2 className="text-glow" style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Navigation size={20} />
          NEXUS_NODE
        </h2>
        
        <form onSubmit={handleSearch}>
          <div className="input-group" style={{ marginBottom: '0' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input 
                type="text" 
                className="input-field" 
                placeholder="Enter coordinates or sector..." 
                value={query}
                onChange={e => setQuery(e.target.value)}
                style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
              />
              <button type="submit" style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', padding: '0.25rem' }}>
                <Zap size={18} />
              </button>
            </div>
          </div>
        </form>

        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <span style={{ fontSize: '0.75rem', background: 'rgba(0, 240, 255, 0.1)', color: 'var(--color-primary)', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(0,240,255,0.3)' }}>Fast Charging</span>
          <span style={{ fontSize: '0.75rem', background: 'rgba(0, 255, 102, 0.1)', color: 'var(--color-success)', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(0,255,102,0.3)' }}>Available Now</span>
        </div>
      </div>

      {/* Charger List */}
      <div className="glass-panel chargers-list">
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: 'var(--color-surface)', zIndex: 10, backdropFilter: 'blur(12px)' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Available Nodes ({chargers.length})</h3>
          <Filter size={16} className="text-primary" style={{ cursor: 'pointer' }} />
        </div>

        <div>
          {chargers.map(charger => (
            <div 
              key={charger.id} 
              className={`charger-card ${activeCharger?.id === charger.id ? 'active' : ''}`}
              onClick={() => onSelectCharger(charger)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h4 style={{ color: '#fff', fontSize: '1rem' }}>{charger.name}</h4>
                <span className={charger.available ? 'text-success' : 'text-danger'} style={{ fontSize: '0.7rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor', boxShadow: '0 0 5px currentColor' }}></div>
                  {charger.available ? 'Online' : 'In Use'}
                </span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Zap size={14} /> {charger.type}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={14} /> {charger.lat.toFixed(4)}, {charger.lng.toFixed(4)}
                </div>
              </div>

              <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px dashed rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--color-primary)' }}>Base Rate:</span> ${charger.basePrice}/kWh
                </div>
                {activeCharger?.id !== charger.id && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Select to book</span>
                )}
              </div>
            </div>
          ))}
          {chargers.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No chargers found in this sector.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
