import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { categoryAPI, serviceAPI } from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ServiceCard from '../../components/services/ServiceCard';
import SearchBar from '../../components/common/SearchBar';
import ServiceFilters from '../../components/services/ServiceFilters';
import Pagination from '../../components/common/Pagination';
// import { categories as mockCategories, featuredServices } from '../../data/mockData';

const ITEMS_PER_PAGE = 6;

const Services = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [minRating, setMinRating] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [apiCategories, setApiCategories] = useState([]);
  const [apiServices, setApiServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await categoryAPI.getAllWithServices();
        const categoriesWithServices = response.data;
        
        if (categoriesWithServices && categoriesWithServices.length > 0) {
          const mapped = categoriesWithServices.map(c => ({
            icon: c.iconUrl || '📌',
            title: c.name,
            description: c.slug || 'Explore this category',
            count: (c.services && c.services.length) || 0,
          }));
          setApiCategories(mapped);

          const allServices = [];
          categoriesWithServices.forEach(category => {
            if (category.services && category.services.length > 0) {
              category.services.forEach(service => {
                allServices.push({
                  id: service.id,
                  title: service.title,
                  description: service.description,
                  image: service.imageBytes 
                    ? `data:image/jpeg;base64,${service.imageBytes}` 
                    : 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
                  category: category.name,
                  provider: 'Loading...',
                  providerInitials: 'SP',
                  rating: service.score || 0,
                  reviewCount: service.reviewCount || 0,
                  price: service.price,
                  durationInDays: service.durationInDays,
                  badge: null,
                });
              });
            }
          });
          setApiServices(allServices);

          // Fetch provider names for each service
          const servicesWithProviders = await Promise.all(
            allServices.map(async (service) => {
              try {
                const detailResponse = await serviceAPI.getById(service.id);
                const providerName = detailResponse.data?.providerName || 'Service Provider';
                return {
                  ...service,
                  provider: providerName,
                  providerInitials: providerName.split(' ').map(n => n[0]).join(''),
                };
              } catch (err) {
                return {
                  ...service,
                  provider: 'Service Provider',
                  providerInitials: 'SP',
                };
              }
            })
          );

          setApiServices(servicesWithProviders);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };
    fetchServices();
  }, []);

  /* Reset to page 1 when any filter changes */
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange, minRating, sortBy]);

  /* ── Filtering (memoized to prevent unnecessary recalculations) ── */
  const filteredServices = useMemo(() => 
    apiServices
      .filter(service => {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery =
          !q ||
          service.title.toLowerCase().includes(q) ||
          service.description.toLowerCase().includes(q) ||
          service.provider.toLowerCase().includes(q);

        const matchesCategory =
          !selectedCategory || service.category === selectedCategory;

        let matchesPrice = true;
        if (priceRange) {
          if (priceRange === '1000+') {
            matchesPrice = service.price >= 1000;
          } else {
            const [min, max] = priceRange.split('-').map(Number);
            matchesPrice = service.price >= min && service.price <= max;
          }
        }

        const matchesRating = !minRating || service.rating >= parseFloat(minRating);

        return matchesQuery && matchesCategory && matchesPrice && matchesRating;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'rating':
            return b.rating - a.rating;
          case 'price-low':
            return a.price - b.price;
          case 'price-high':
            return b.price - a.price;
          case 'newest':
            return b.id - a.id;
          case 'popular':
          default:
            return b.reviewCount - a.reviewCount;
        }
      }),
    [apiServices, searchQuery, selectedCategory, priceRange, minRating, sortBy]
  );

  /* ── Pagination ── */
  const totalPages = Math.ceil(filteredServices.length / ITEMS_PER_PAGE);
  const paginatedServices = filteredServices.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  /* Active filter count for the badge */
  const activeFilterCount = [selectedCategory, priceRange, minRating].filter(Boolean).length;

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
              <span className="breadcrumb-current">Services</span>
            </nav>
            <h1>
              Explore Professional <span className="gradient-text">Services</span>
            </h1>
            <p>
              Browse our curated selection of top-rated services from verified
              professionals ready to deliver exceptional results.
            </p>
          </div>
        </div>
      </section>

      {/* ── Search + Filters ── */}
      <section className="filters-section">
        <div className="container">
          <div className="filters-bar">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search by title, description, or provider..."
            />
            <ServiceFilters
              categories={apiCategories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              minRating={minRating}
              onMinRatingChange={setMinRating}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>

          {/* Active filter summary */}
          {(searchQuery || activeFilterCount > 0) && (
            <div className="filters-summary">
              <p className="results-count">
                Showing <strong>{filteredServices.length}</strong> service{filteredServices.length !== 1 ? 's' : ''}
                {searchQuery && <> matching "<strong>{searchQuery}</strong>"</>}
              </p>
              <button
                className="filters-clear"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setPriceRange('');
                  setMinRating('');
                  setSortBy('popular');
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="services-section section">
        <div className="container">
          {paginatedServices.length > 0 ? (
            <>
              <div className="services-grid">
                {paginatedServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No services found</h3>
              <p>Try adjusting your search or filters to find what you're looking for.</p>
              <button
                className="btn btn-secondary"
                style={{ marginTop: '20px' }}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setPriceRange('');
                  setMinRating('');
                  setSortBy('popular');
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Services;
