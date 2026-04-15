import React, { useState } from 'react';
import './Navbar.css';
import logo from '../assets/logo_transparent.png';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    if (lang === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname;
    } else {
      document.cookie = `googtrans=/en/${lang}; path=/`;
    }
    window.location.reload();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <div className="logo-section">
          <img src={logo} alt="Ayush Steel Co Logo" className="logo" />
        </div>
        
        <ul className={`nav-links ${isMobileMenuOpen ? 'nav-active' : ''}`}>
          <li><a href="#home" onClick={closeMobileMenu}>HOME</a></li>
          <li><a href="#about" onClick={closeMobileMenu}>ABOUT US</a></li>
          <li><a href="#products" onClick={closeMobileMenu}>PRODUCTS</a></li>
          <li><a href="#catalogues" onClick={closeMobileMenu}>CATALOGUES</a></li>
          <li><a href="#fabrication" onClick={closeMobileMenu}>CUSTOM FABRICATION</a></li>
          <li><a href="#certifications" onClick={closeMobileMenu}>CERTIFICATIONS</a></li>
          <li><a href="#logistics" onClick={closeMobileMenu}>LOGISTICS</a></li>
          <li><a href="#contact" onClick={closeMobileMenu}>CONTACT US</a></li>
          <li>
            <div className="language-selector">
              <i className="fas fa-globe"></i>
              <select className="lang-dropdown" aria-label="Select Language" onChange={handleLanguageChange}>
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="ar">العربية (Arabic)</option>
              </select>
              <div id="google_translate_element" style={{display: 'none'}}></div>
            </div>
          </li>
        </ul>

        <div className="nav-actions">
          <button className="btn-primary quote-btn desktop-only">REQUEST A QUOTE</button>
          
          <div className="hamburger" onClick={toggleMobileMenu}>
            <i className={isMobileMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
