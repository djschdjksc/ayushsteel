import React from 'react';
import './Footer.css';
import logo from '../assets/logo_transparent.png';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-content">
        <div className="footer-brand">
          <img src={logo} alt="Ayush Steel Co" className="footer-logo" />
          <p>
            Premier steel export and custom fabrication solutions for international markets. 
            Quality driven, globally connected.
          </p>
          <div className="social-links">
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#fabrication">Custom Fabrication</a></li>
          </ul>
        </div>
        
        <div className="footer-products">
          <h4>Our Specialties</h4>
          <ul>
            <li>Professional Hand Tools</li>
            <li>Cabinet & Door Hardware</li>
            <li>Industrial Bench Vices</li>
            <li>Stainless Steel Solutions</li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p><strong>Ayush Taneja</strong> <br/> <small>Director</small></p>
          <p><i className="fas fa-map-marker-alt"></i> H.O Plot no 8 BDA Complex, Tanda Road, Jalandhar, Punjab, India</p>
          <p><i className="fas fa-phone"></i> +91 9888 888 324</p>
          <p><i className="fas fa-envelope"></i> info@ayushsteel.com</p>
          <p><a href="https://wa.me/919888888324" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'none'}}><i className="fab fa-whatsapp"></i> Chat on WhatsApp</a></p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Ayush Steel Co. All rights reserved. | Optimized for International Trade</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
