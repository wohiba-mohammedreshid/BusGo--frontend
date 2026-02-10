import React, { useState } from 'react';
import './Login.css';

export default function Login() {
  const [role, setRole] = useState('passenger');

  return (
    <div className="login-page">
      <div className="card login-card">
        <h2>Login</h2>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button className="btn-primary">Login</button>
        <div className="role-toggle">
          <button 
            className={role === 'passenger' ? 'active' : ''}
            onClick={() => setRole('passenger')}
          >
            Passenger
          </button>
          <button 
            className={role === 'admin' ? 'active' : ''}
            onClick={() => setRole('admin')}
          >
            Admin
          </button>
        </div>
      </div>
    </div>
  );
}