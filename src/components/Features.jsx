import React from 'react';
   import './Features.css'; // Import Features styles

    const Features = () => {
      return (
        <section className="features">
          <h2>Why Choose BusGo?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🚌</span>
              <h3>Live Bus Tracking</h3>
              <p>Track your bus in real-time and never miss it again.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">⏱️</span>
              <h3>Accurate Arrival Time</h3>
              <p>Get precise arrival times for your bus.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📍</span>
              <h3>Popular Routes</h3>
              <p>Discover the most popular routes in the city.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💰</span>
              <h3>Affordable Travel</h3>
              <p>Enjoy budget-friendly travel options.</p>
            </div>
          </div>
        </section>
      );
    };

    export default Features;