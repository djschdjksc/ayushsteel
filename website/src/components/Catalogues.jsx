import React, { useState } from 'react';
import './Catalogues.css';
import CatalogueModal from './CatalogueModal';

const Catalogues = () => {
  const [modalConfig, setModalConfig] = useState({ isOpen: false, path: 'catalogue', pages: 62 });

  const openCatalog = (path, pages) => {
    setModalConfig({ isOpen: true, path, pages });
  };

  const closeCatalog = () => {
    setModalConfig({ ...modalConfig, isOpen: false });
  };

  return (
    <section className="catalogues-section" id="catalogues">
      <div className="container">
        <div className="section-header">
          <h2>OUR CATALOGUES</h2>
          <div className="underline"></div>
          <p>Explore our comprehensive product ranges in our premium 3D flipbooks.</p>
        </div>
        
        <div className="catalogues-grid">
          <div className="catalogue-card" onClick={() => openCatalog('catalogue', 62)}>
            <div className="catalogue-cover">
              <img src="/catalogue/1.png" alt="Main Catalogue" />
              <div className="catalogue-overlay">
                <button className="btn-primary">View Flipbook</button>
              </div>
            </div>
            <h3>Main Product Catalogue</h3>
            <p>Review our complete range of premium steel products and custom fabrications.</p>
          </div>

          <div className="catalogue-card" onClick={() => openCatalog('catalogue2', 35)}>
            <div className="catalogue-cover">
              <img src="/catalogue2/1.png" alt="Secondary Catalogue" />
              <div className="catalogue-overlay">
                <button className="btn-primary">View Flipbook</button>
              </div>
            </div>
            <h3>Specialized Solutions</h3>
            <p>Our exclusive secondary range detailing specialized industrial components.</p>
          </div>
        </div>
      </div>

      <CatalogueModal 
        isOpen={modalConfig.isOpen} 
        onClose={closeCatalog} 
        catalogPath={modalConfig.path}
        totalPages={modalConfig.pages}
      />
    </section>
  );
};

export default Catalogues;
