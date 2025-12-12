// src/App.jsx — THE BEST VERSION EVER (2025 READY)
import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout & Shared Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const ClientPage = lazy(() => import('./pages/ClientPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function App() {
  return (
    <div>
     <Navbar />

      <ScrollToTop />

      <main>
        <Suspense
          fallback={
            <div>
             
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductPage />} />
            <Route path="/services" element={<ServicePage />} />
            <Route path="/clients" element={<ClientPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Suspense>
      </main>

      {/* Fixed Footer */}
      <Footer />
    </div>
  );
}

export default App;