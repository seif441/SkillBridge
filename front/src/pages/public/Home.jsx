import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import CategoryCard from '../../components/services/CategoryCard';
import ServiceCard from '../../components/services/ServiceCard';
import Button from '../../components/common/Button';
import heroImg from '../../assets/hero-illustration.png';
import { categories as mockCategories, featuredServices, steps } from '../../data/mockData';

// Backend connection: Configure axios to connect to your backend API
// Update the baseURL below to match your backend server URL and port
// Example: http://localhost:5005 or http://your-backend-domain.com:port
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5005',
});

/* ── Home Page ── */
const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [apiCategories, setApiCategories] = useState(mockCategories);

  /* Fetch real categories from the backend (falls back to mock data on error) */
  useEffect(() => {
    // Backend connection: Making a GET request to /api/Category endpoint
    // Axios automatically includes the baseURL (http://localhost:5005) before the endpoint
    // To change backend: Update baseURL in the axiosInstance configuration above
    axiosInstance
      .get('/api/Category')
      .then(res => {
        const data = res.data;
        if (data && data.length > 0) {
          const mapped = data.map(c => ({
            icon: c.iconUrl || '📌',
            title: c.name,
            description: c.slug || 'Explore this category',
            count: 0,
          }));
          setApiCategories(mapped);
        }
      })
      .catch(() => { /* silently keep mock data if backend is offline */ });
  }, []);

  /* Show only a preview (first 3) on the home page */
  const previewCategories = apiCategories.slice(0, 3);
  const previewServices = featuredServices.slice(0, 3);

  return (
    <>
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="hero-section" id="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text animate-fade-in-up">
              <h1>
                Find Skilled Service{' '}
                <span className="gradient-text">Providers Easily</span>
              </h1>
              <p>
                SkillBridge connects you with top-tier professionals across every
                creative and technical discipline. Get your projects done faster,
                better, and with confidence.
              </p>

              <div className="hero-search">
                <div className="hero-search-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search for any service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  id="hero-search-input"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  id="hero-category-select"
                >
                  <option value="">All Categories</option>
                  {apiCategories.map((cat) => (
                    <option key={cat.title} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>
                <Button variant="primary" size="sm">
                  Search
                </Button>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="hero-stat-value">12K+</span>
                  <span className="hero-stat-label">Active Freelancers</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-value">8K+</span>
                  <span className="hero-stat-label">Projects Done</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-value">98%</span>
                  <span className="hero-stat-label">Satisfaction Rate</span>
                </div>
              </div>
            </div>

            <div className="hero-image animate-fade-in-up animate-delay-2">
              <div className="hero-image-glow"></div>
              <img
                src={heroImg}
                alt="SkillBridge service marketplace illustration"
                width="560"
                height="560"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular Categories (Preview) ── */}
      <section className="categories-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Explore</span>
            <h2 className="section-title">
              Popular <span className="gradient-text">Categories</span>
            </h2>
            <p className="section-subtitle">
              Discover top service categories and find the perfect professional
              for your next project.
            </p>
          </div>
          <div className="categories-grid">
            {previewCategories.map((cat, index) => (
              <CategoryCard
                key={cat.title}
                icon={cat.icon}
                title={cat.title}
                description={cat.description}
                count={cat.count}
                delay={(index % 4) + 1}
              />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/categories" className="btn btn-secondary">
              View All Categories →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Services (Preview) ── */}
      <section className="services-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Handpicked</span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Services</span>
            </h2>
            <p className="section-subtitle">
              Browse our curated selection of top-rated services from verified
              professionals ready to deliver exceptional results.
            </p>
          </div>
          <div className="services-grid">
            {previewServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn btn-secondary">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="how-it-works section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Simple Process</span>
            <h2 className="section-title">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="section-subtitle">
              Getting started with SkillBridge is easy. Follow these three simple
              steps to find and hire the perfect professional.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <div className="step-card" key={step.number}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
