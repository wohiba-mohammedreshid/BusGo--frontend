import React, { useState } from 'react';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [busNumber, setBusNumber] = useState('12');
  const [route, setRoute] = useState('Route A');

  return (
    <div className="admin-page">
      <h1>Dashboard</h1>
      <div className="card">
        <label>Bus Number</label>
        <input 
          type="text" 
          value={busNumber}
          onChange={(e) => setBusNumber(e.target.value)}
        />
        
        <label>Route</label>
        <select value={route} onChange={(e) => setRoute(e.target.value)}>
          <option>Route A</option>
          <option>Route B</option>
        </select>

        <div className="status">
          <span>🟢 On Time</span>
        </div>

        <button className="btn-primary" style={{marginTop: '1rem'}}>
          Update Location
        </button>
      </div>
    </div>
  );
}