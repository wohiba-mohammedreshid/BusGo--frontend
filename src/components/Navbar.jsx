// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">BusGo</div>
      <div className="nav-links">
        <Link to="/routes">Routes</Link>
        <Link to="/operators">Operators</Link>
        <Link to="/help">Help</Link>
        <Link to="/login">Login</Link>
        <button className="btn-primary">Book Ticket</button>
      </div>
    </nav>
  );
};

export default Navbar;
