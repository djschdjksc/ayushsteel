import React from 'react';
import './ProductGrid.css';
import ssCoils from '../assets/Product/ss_coils.png';
import steelPipes from '../assets/Product/steel_pipes.png';
import spanner from '../assets/Product/Spanner.jpg';
import carpentry from '../assets/Product/carpenty tools.jpg';
import doorLocker from '../assets/Product/door locker.jpg';
import garden from '../assets/Product/garden tools.jpg';
import striking from '../assets/Product/striking tools.jpg';
import vices from '../assets/Product/vices.jpg';

const products = [
  { id: 1, title: 'Stainless Steel Coils', img: ssCoils },
  { id: 2, title: 'Premium Steel Pipes', img: steelPipes },
  { id: 3, title: 'Professional Spanners & Wrenches', img: spanner },
  { id: 4, title: 'Carpentry & Woodworking Tools', img: carpentry },
  { id: 5, title: 'Secure Door Locking Systems', img: doorLocker },
  { id: 6, title: 'Garden & Agricultural Tools', img: garden },
  { id: 7, title: 'Striking Tools (Hammers/Mallets)', img: striking },
  { id: 8, title: 'Bench Vices & Industrial Clamps', img: vices },
];

const ProductGrid = () => {
  return (
    <section className="product-section section-padding" id="products">
      <div className="container">
        <div className="section-header">
          <h2 className="brand-font">OUR PREMIUM PRODUCTS</h2>
          <div className="underline"></div>
        </div>
        
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.img} alt={product.title} className="product-image" />
                <div className="product-overlay">
                  <button className="btn-primary mini-btn">View Specs</button>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                <button className="btn-get-price">Get Latest Price</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
