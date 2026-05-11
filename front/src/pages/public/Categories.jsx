import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categoryAPI, serviceAPI } from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import CategoryCard from '../../components/services/CategoryCard';
// import { categories as mockCategories } from '../../data/mockData';

const Categories = () => {
  const [apiCategories, setApiCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const categoryIcons = {
    'web-development': '💻',
    'graphic-design': '🎨',
    'video-editing': '🎬',
    'ai-ml': '🤖',
    'mobile-apps': '📱',
    'ui-ux': '✨',
  };

  useEffect(() => {
    const fetchCategoriesWithCounts = async () => {
      try {
        // Fetch categories with their services - gives us service counts for free!
        const response = await categoryAPI.getAllWithServices();
        const categoriesData = response.data;
        
        if (categoriesData && categoriesData.length > 0) {
          const mapped = categoriesData.map(c => ({
            icon: categoryIcons[c.slug] || '📌',
            title: c.name,
            description: c.slug || 'Explore this category',
            count: (c.services && c.services.length) || 0, // Count services in this category
          }));
          setApiCategories(mapped);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategoriesWithCounts();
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
                    key={`${cat.title}-${index}`}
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
