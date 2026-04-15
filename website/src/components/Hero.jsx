import React from 'react';
import './Hero.css';
import heroBg from '../assets/hero_bg.png';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <img src={heroBg} alt="Steel Manufacturing" className="hero-img" />
      <div className="container hero-content">
        <h1 className="fade-in">GLOBAL STEEL SOLUTIONS</h1>
        <h2 className="fade-in" style={{animationDelay: '0.2s'}}>Custom Fabrication & Distribution</h2>
        <p className="fade-in" style={{animationDelay: '0.4s'}}>
          Serving International Markets with Premium Steel Products
        </p>
        <div className="hero-btns fade-in" style={{animationDelay: '0.6s'}}>
          <button className="btn-primary">Learn More</button>
          <a 
            href="#catalogues"
            className="btn-outline" 
            style={{borderColor: 'white', color: 'white', marginLeft: '1rem', display: 'inline-block', textDecoration: 'none'}}
          >
            View Catalog
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
