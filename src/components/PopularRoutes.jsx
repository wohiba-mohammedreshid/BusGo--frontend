// src/components/PopularRoutes.jsx
import React from 'react';
import './PopularRoutes.css';

const PopularRoutes = () => {
  return (
    <section className="popular-routes">
      <h2>Most Popular Routes</h2>
      <div className="routes-grid">
        <div>Addis → Adama</div>
        <div>Addis → Bahir Dar</div>
        <div>Addis → Hawassa</div>
      </div>
    </section>
  );
};

export default PopularRoutes;