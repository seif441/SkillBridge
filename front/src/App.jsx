import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/public/Home';
import Categories from './pages/public/Categories';
import Services from './pages/public/Services';
import ServiceDetail from './pages/public/ServiceDetail';

/**
 * App Component
 * 
 * Main application router configuration
 * Routes:
 *   / - Home page
 *   /categories - Browse all service categories
 *   /services - Browse all services with filters
 *   /services/:id - View detailed information about a specific service
 */
function App() {
  return (
    <Router>
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        
        {/* Services Routes */}
        <Route path="/services" element={<Services />} />
        
        {/* Dynamic Route: Service Detail Page */}
        {/* :id - service ID from URL parameter */}
        <Route path="/services/:id" element={<ServiceDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
