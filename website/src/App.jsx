import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import { WhyChooseUs, Capabilities } from './components/InfoSections';
import Catalogues from './components/Catalogues';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <ProductGrid />
        <Catalogues />
        <Capabilities />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
