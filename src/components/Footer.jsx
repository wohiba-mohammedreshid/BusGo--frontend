// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">BusGo</div>
      <div className="quick-links">
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Privacy</a>
      </div>
      <div className="payment-icons">
        <span>We Accept</span>
        <img src="visa-icon.png" alt="Visa" />
        <img src="mastercard-icon.png" alt="Mastercard" />
      </div>
      <div className="copyright">© 2023 BusGo. All rights reserved.</div>
    </footer>
  );
};

export default Footer;