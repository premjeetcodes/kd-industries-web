import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import BusinessSegments from './pages/BusinessSegments';
import Contact from './pages/Contact';

import Photos from './pages/Photos';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Placeholder About Page (Simple enough to inline or make file)
const About = () => (
  <div className="section">
    <div className="container">
      <h1 className="section-title">About KD Industries</h1>
      <div style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--gray)' }}>
        <p style={{ marginBottom: '1.5rem' }}>
          Established in the year <strong>2016</strong>, "Kd Industries" is one of the leading Manufacturer and Wholesale Trader of
          Scooty Mobile Holder, Car Phone Holder, Bike Mobile Holder and many more.
        </p>
        <p style={{ marginBottom: '1.5rem' }}>
          We direct all our activities to cater the expectations of customers by providing them excellent quality products as per their gratifications.
          Moreover, we follow moral business policies and crystal pure transparency in all our transactions to keep healthy relations with the customers.
        </p>
        <div style={{ backgroundColor: '#f8fafc', padding: '2rem', borderRadius: '1rem', marginTop: '3rem', borderLeft: '4px solid var(--secondary)' }}>
          <h3>Our Mission</h3>
          <p>To provide high-quality automotive accessories that enhance the driving experience while ensuring affordability and durability.</p>
        </div>
      </div>
    </div>
  </div>
);

import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-color)', transition: 'background-color 0.3s' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<BusinessSegments />} />
              <Route path="/photos" element={<Photos />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
