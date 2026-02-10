import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features">
      <div className="features-grid">
        {/* Feature 1: Live Bus Tracking */}
        <div className="feature-card">
          <span className="feature-icon">🚌</span>
          <h3>Live Bus Tracking</h3>
        </div>

        {/* Feature 2: Reduced Waiting Time */}
        <div className="feature-card">
          <span className="feature-icon">⏱️</span>
          <h3>Reduced Waiting Time</h3>
        </div>

        {/* Feature 3: Nearby Stops Visibility */}
        <div className="feature-card">
          <span className="feature-icon">📍</span>
          <h3>Nearby Stops Visibility</h3>
        </div>
      </div>
    </section>
  );
};


const SocialProof = () => {
  return (
    <section className="social-proof">
      <p className="social-proof-text">“Designed for smart cities & modern commuters”</p>
    </section>
  );
};

export default Features;