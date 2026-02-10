import React from 'react';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="logo">BusGo</div>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/track">Track</a>
          <a href="/login">Login</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Smart Bus Tracking Made Simple</h1>
        <p>Track public buses in real-time, reduce waiting time, travel smarter.</p>
        <div className="cta-buttons">
          <button className="btn-primary">Track Bus</button>
          <button className="btn-secondary">Login</button>
        </div>
      </section>

      <section className="features">
        <div className="card feature-card">
          <span>🚌</span>
          <h3>Live Tracking</h3>
        </div>
        <div className="card feature-card">
          <span>⏱️</span>
          <h3>Save Time</h3>
        </div>
        <div className="card feature-card">
          <span>📍</span>
          <h3>Nearby Stops</h3>
        </div>
      </section>
    </div>
  );
}