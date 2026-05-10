import React, { useState, useEffect } from 'react';
import { X, Clock, Calendar, Zap, CreditCard, CheckCircle } from 'lucide-react';
import { calculateDynamicPrice } from '../data/mockData';

export default function BookingModal({ isOpen, onClose, charger, onBook }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('1');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const today = new Date().toISOString().split('T')[0];
      setDate(today);
      const now = new Date();
      now.setMinutes(0);
      setTime(now.toTimeString().slice(0, 5));
      setSuccess(false);
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (charger && date && time && duration) {
      const bookingTime = new Date(`${date}T${time}`);
      const estPrice = calculateDynamicPrice(charger.basePrice, bookingTime);
      setPrice((parseFloat(estPrice) * parseInt(duration)).toFixed(2));
    }
  }, [charger, date, time, duration]);

  if (!isOpen || !charger) return null;

  const handleBooking = (e) => {
    e.preventDefault();
    setError('');

    if (!date || !time || !duration) {
      setError('Please fill in all fields.');
      return;
    }

    const bookingStart = new Date(`${date}T${time}`).getTime();
    const bookingEnd = bookingStart + parseInt(duration) * 60 * 60 * 1000;
    
    // Check for double booking
    const hasConflict = charger.bookings.some(b => {
      return (bookingStart < b.end && bookingEnd > b.start);
    });

    if (hasConflict) {
      setError('This time slot is already booked. Please select another time.');
      return;
    }

    // Success
    const newBooking = {
      start: bookingStart,
      end: bookingEnd,
      price
    };
    
    onBook(charger.id, newBooking);
    setSuccess(true);
    
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`}>
      <div className="modal-content glass-panel">
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        {!success ? (
          <>
            <h2 className="text-glow" style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
              <Zap size={24} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
              Book Charger
            </h2>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#fff' }}>{charger.name}</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>{charger.type}</p>
            </div>

            {error && (
              <div style={{ padding: '0.75rem', background: 'rgba(255, 0, 60, 0.1)', border: '1px solid var(--color-danger)', borderRadius: '4px', marginBottom: '1rem', color: 'var(--color-danger)', fontSize: '0.9rem' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleBooking}>
              <div className="input-group">
                <label><Calendar size={16} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: 'sub' }}/> Date</label>
                <input 
                  type="date" 
                  className="input-field" 
                  value={date} 
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setDate(e.target.value)} 
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="input-group" style={{ flex: 1 }}>
                  <label><Clock size={16} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: 'sub' }}/> Start Time</label>
                  <input 
                    type="time" 
                    className="input-field" 
                    value={time} 
                    onChange={e => setTime(e.target.value)} 
                  />
                </div>
                
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Duration (Hours)</label>
                  <select 
                    className="input-field" 
                    value={duration} 
                    onChange={e => setDuration(e.target.value)}
                  >
                    <option value="1">1 Hour</option>
                    <option value="2">2 Hours</option>
                    <option value="3">3 Hours</option>
                    <option value="4">4 Hours</option>
                    <option value="8">8 Hours (Overnight)</option>
                  </select>
                </div>
              </div>

              <div style={{ 
                marginTop: '1.5rem', 
                padding: '1rem', 
                background: 'rgba(0, 240, 255, 0.05)', 
                border: '1px dashed var(--color-primary)',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div className="text-muted" style={{ fontSize: '0.8rem', textTransform: 'uppercase' }}>Est. Total</div>
                  <div className="text-glow" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                    ${price}
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.8rem' }}>
                  <div className="text-muted">Dynamic Rate</div>
                  <div style={{ color: '#fff' }}>${(price/duration).toFixed(2)} / hr</div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                <CreditCard size={18} /> Confirm Booking
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <CheckCircle size={64} className="text-success" style={{ margin: '0 auto 1rem', filter: 'drop-shadow(0 0 10px rgba(0,255,102,0.5))' }} />
            <h2 className="text-success" style={{ marginBottom: '1rem' }}>Booking Confirmed!</h2>
            <p className="text-muted">Your slot at {charger.name} has been successfully reserved.</p>
          </div>
        )}
      </div>
    </div>
  );
}
