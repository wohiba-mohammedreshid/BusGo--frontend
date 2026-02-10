import React, { useState } from 'react';
import './BusTracking.css';

export default function BusTracking() {
  const [busNumber, setBusNumber] = useState('12');
  const [route, setRoute] = useState('Route A');
  const [status, setStatus] = useState('On Time');

  return (
    <div className="tracking-page">
      <div className="controls">
        <select value={route} onChange={(e) => setRoute(e.target.value)}>
          <option>Route A</option>
          <option>Route B</option>
        </select>
        <input 
          type="text" 
          value={busNumber}
          onChange={(e) => setBusNumber(e.target.value)}
        />
      </div>

      <div className="card map-card">
        <img 
          src="https://via.placeholder.com/800x400?text=Live+Bus+Map" 
          alt="Bus Map" 
        />
      </div>

      <div className="card status-card">
        <span>{status === 'On Time' ? '🟢' : '🔴'}</span>
        <span>ETA: 7 mins</span>
      </div>
    </div>
  );
}