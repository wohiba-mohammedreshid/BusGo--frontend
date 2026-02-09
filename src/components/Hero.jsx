// src/components/Hero.jsx
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>More Routes. More Buses. Smarter Travel.</h1>
        <p>Search and track buses across the city in real time.</p>
      </div>
      <div className="search-card">
        <input type="text" placeholder="From" />
        <input type="text" placeholder="To" />
        <input type="date" placeholder="Date" />
        <button className="btn-primary">Search Bus</button>
      </div>
    </section>
  );
};

export default Hero;