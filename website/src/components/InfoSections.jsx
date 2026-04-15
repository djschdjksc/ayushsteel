import React from 'react';
import './InfoSections.css';
import capabilitiesImg from '../assets/capabilities.png';

const WhyChooseUs = () => {
  const features = [
    { title: 'Quality Assurance', icon: 'fas fa-shield-alt', desc: 'ISO 9001:2015 certified production processes ensuring zero-defect steel.' },
    { title: 'Global Logistics', icon: 'fas fa-globe-americas', desc: 'Seamless international distribution with real-time tracking and export documentation.' },
    { title: 'Production Capacity', icon: 'fas fa-industry', desc: 'Scalable manufacturing facility capable of handling bulk orders for global infrastructure.' },
  ];

  return (
    <section className="why-choose-us section-padding" id="about">
      <div className="container">
        <div className="section-header">
          <h2>WHY CHOOSE US</h2>
          <div className="underline"></div>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <i className={f.icon}></i>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Capabilities = () => {
  return (
    <section className="capabilities section-padding" id="fabrication">
      <div className="container cap-content">
        <div className="cap-text">
          <h2>OUR CAPABILITIES</h2>
          <div className="underline left"></div>
          <h3>OEM & Contract Manufacturing</h3>
          <p>
            We specialize in custom fabrication of steel components tailored to your specific engineering requirements. 
            Our advanced machinery and expert engineering team allow us to deliver high-precision products 
            for OEMs across various industries including construction, automotive, and energy.
          </p>
          <ul className="cap-list">
            <li><i className="fas fa-check-circle"></i> Precision CNC Cutting & Machining</li>
            <li><i className="fas fa-check-circle"></i> Advanced Automated Welding</li>
            <li><i className="fas fa-check-circle"></i> Custom Structural Assembly</li>
            <li><i className="fas fa-check-circle"></i> Surface Treatment & Coating</li>
          </ul>
          <button className="btn-primary">Explore Fabrication</button>
        </div>
        <div className="cap-image-grid">
          <div className="cap-img-wrapper">
            <img src={capabilitiesImg} alt="Steel Fabrication Capabilities" className="cap-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export { WhyChooseUs, Capabilities };
