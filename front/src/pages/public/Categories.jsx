import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import CategoryCard from '../../components/services/CategoryCard';
import { categories as mockCategories } from '../../data/mockData';

// Backend connection: Configure axios to connect to your backend API
// Update the baseURL below to match your backend server URL and port
// Example: http://localhost:5005 or http://your-backend-domain.com:port
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5005',
});

const Categories = () => {
  const [apiCategories, setApiCategories] = useState(mockCategories);
  const [searchQuery, setSearchQuery] = useState('');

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

  /* Filter categories by search */
  const filtered = apiCategories.filter(cat => {
    const q = searchQuery.toLowerCase().trim();
    return (
      !q ||
      cat.title.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <Navbar />

      {/* ── Page Header ── */}
      <section className="page-header">
        <div className="container">
          <div className="page-header-content animate-fade-in-up">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">Categories</span>
            </nav>
            <h1>
              Browse <span className="gradient-text">Categories</span>
            </h1>
            <p>
              Explore our full range of service categories and find the perfect
              professional for your next project.
            </p>

            <div className="page-search">
              <div className="page-search-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="categories-search-input"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories Grid ── */}
      <section className="categories-section section">
        <div className="container">
          {filtered.length > 0 ? (
            <>
              <p className="results-count">
                Showing {filtered.length} categor{filtered.length !== 1 ? 'ies' : 'y'}
                {searchQuery && <> for "<strong>{searchQuery}</strong>"</>}
              </p>
              <div className="categories-grid">
                {filtered.map((cat, index) => (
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
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No categories found</h3>
              <p>Try a different search term.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Categories;
