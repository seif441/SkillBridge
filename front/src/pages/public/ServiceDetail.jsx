import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { serviceAPI, categoryAPI, orderAPI } from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Button from '../../components/common/Button';

/**
 * ServiceDetail Component
 * 
 * Displays detailed information about a single service.
 * Fetches service data from the API using the service ID from URL params.
 * Shows service image, description, pricing, provider info, and available actions.
 */
const ServiceDetail = () => {
  // Get service ID from URL parameters (/services/:id)
  const { id } = useParams();
  const navigate = useNavigate();
  
  // State management
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  /**
   * Fetch service details on component mount
   */
  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        let serviceData = null;
        let categoryName = 'Uncategorized';

        // Try to fetch service directly
        try {
          const response = await serviceAPI.getById(id);
          serviceData = response.data;
        } catch (directErr) {
          // If direct fetch fails, fetch from categories (more reliable)
          console.warn('Direct service fetch failed, trying category fallback:', directErr.message);
          const categoriesResponse = await categoryAPI.getAllWithServices();
          
          for (const category of categoriesResponse.data || []) {
            if (category.services) {
              const found = category.services.find(s => s.id === parseInt(id));
              if (found) {
                serviceData = found;
                categoryName = category.name;
                break;
              }
            }
          }
        }

        if (!serviceData) {
          throw new Error('Service not found');
        }

        // If we didn't get category from fallback, fetch it
        if (categoryName === 'Uncategorized') {
          try {
            const categoryResponse = await categoryAPI.getById(serviceData.categoryId);
            categoryName = categoryResponse.data?.name || 'Uncategorized';
          } catch {
            console.warn('Could not fetch category details');
          }
        }
        
        // Transform API data to match frontend display format
        const transformedService = {
          id: serviceData.id,
          title: serviceData.title,
          description: serviceData.description,
          image: serviceData.imageBytes 
            ? `data:image/jpeg;base64,${serviceData.imageBytes}` 
            : 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
          category: categoryName,
          provider: serviceData.providerName || 'Service Provider',
          providerInitials: (serviceData.providerName || 'SP').split(' ').map(n => n[0]).join(''),
          providerEmail: serviceData.serviceProvider?.email || 'contact@provider.com',
          providerPhone: serviceData.serviceProvider?.phone || '+1 (555) 000-0000',
          portfolioUrl: serviceData.portfolioUrl || null,
          rating: serviceData.score || 0,
          reviewCount: serviceData.reviewCount || 0,
          price: serviceData.price,
          durationInDays: serviceData.durationInDays,
          deliveryTime: serviceData.durationInDays ? `${serviceData.durationInDays} days` : 'Negotiable',
        };
        
        setService(transformedService);
        setError(null);
      } catch (err) {
        console.error('Error fetching service:', err);
        setError('Failed to load service details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  /**
   * Render star rating with full and half stars
   * @param {number} value - Rating value (0-5)
   * @returns {string} Stars string with proper counts
   */
  const renderStars = (value) => {
    const clamped = Math.min(Math.max(value, 0), 5);
    const full = Math.floor(clamped);
    const hasHalf = clamped % 1 >= 0.5;
    const empty = 5 - full - (hasHalf ? 1 : 0);
    return '★'.repeat(full) + (hasHalf ? '½' : '') + '☆'.repeat(empty);
  };

  /**
   * Handle Request Service button click
   * Sends service request to provider
   */
  const handleGetStarted = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setSubmitting(true);
      
      const decoded = jwtDecode(token);
      const clientId = decoded.nameid || decoded.sub;
      
      if (!clientId) {
        alert(' Unable to identify user. Please log in again.');
        return;
      }

      await orderAPI.create(clientId, service.id, {
        requirementsNote: '',
        deadline: null,
      });

      alert(' Request sent to provider.');
    } catch (err) {
      console.error('Error sending request:', err);
      alert(' Failed to send request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="service-detail-loading">
          <div className="loader"></div>
          <p>Loading service details...</p>
        </div>
        <Footer />
      </>
    );
  }

  // Error state
  if (error || !service) {
    return (
      <>
        <Navbar />
        <div className="service-detail-error">
          <div className="error-icon">⚠️</div>
          <h2>{error || 'Service not found'}</h2>
          <p>The service you're looking for doesn't exist or has been removed.</p>
          <button className="btn btn-primary" onClick={() => navigate('/services')}>
            Back to Services
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* ── Breadcrumb Navigation ── */}
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/services">Services</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{service.title}</span>
          </nav>
        </div>
      </section>

      {/* ── Main Service Detail Content ── */}
      <section className="service-detail-section">
        <div className="container">
          <div className="service-detail-grid">
            {/* Left Column: Image and Main Info */}
            <div className="service-detail-main">
              {/* Service Image */}
              <div className="service-detail-image-container">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="service-detail-image"
                />
                <div className="service-detail-category-badge">
                  {service.category}
                </div>
              </div>

              {/* Service Title and Basic Info */}
              <div className="service-detail-header">
                <h1 className="service-detail-title">{service.title}</h1>
                
                {/* Rating and Review Info */}
                <div className="service-detail-meta">
                  <div className="service-detail-rating">
                    <span className="stars">{renderStars(service.rating)}</span>
                    <span className="rating-value">
                      {service.rating} ({service.reviewCount} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Service Description */}
              <div className="service-detail-description">
                <h2>About This Service</h2>
                <p>{service.description}</p>
              </div>

              {/* Service Features/What's Included */}
              <div className="service-detail-features">
                <h2>What's Included</h2>
                <ul className="features-list">
                  <li>✓ Professional delivery</li>
                  <li>✓ {service.deliveryTime} delivery time</li>
                  <li>✓ 24/7 customer support</li>
                  <li>✓ Quality guarantee</li>
                </ul>
              </div>
            </div>

            {/* Right Column: Pricing and Provider Card */}
            <aside className="service-detail-sidebar">
              {/* Pricing Card */}
              <div className="pricing-card">
                <div className="pricing-header">
                  <span className="price-label">Price</span>
                  <span className="price-amount">${service.price}</span>
                </div>
                
                <div className="pricing-details">
                  <div className="pricing-detail-item">
                    <span className="detail-icon">⏱️</span>
                    <div className="detail-text">
                      <p className="detail-label">Delivery Time</p>
                      <p className="detail-value">{service.deliveryTime}</p>
                    </div>
                  </div>
                  <div className="pricing-detail-item">
                    <span className="detail-icon">⭐</span>
                    <div className="detail-text">
                      <p className="detail-label">Rating</p>
                      <p className="detail-value">{service.rating} / 5</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pricing-actions">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    style={{ width: '100%' }}
                    onClick={handleGetStarted}
                    disabled={submitting}
                  >
                    {submitting ? 'Sending Request...' : 'Request Service'}
                  </Button>
                </div>
              </div>

              {/* Provider Information Card */}
              <div className="provider-card">
                <h3>Service Provider</h3>
                
                {/* Provider Avatar and Name */}
                <div className="provider-header">
                  <div className="provider-avatar-large">
                    {service.providerInitials}
                  </div>
                  <div className="provider-info">
                    <h4>{service.provider}</h4>
                    <p className="provider-rating">
                      {renderStars(service.rating)} {service.rating}
                    </p>
                  </div>
                </div>

                {/* Provider Contact Details */}
                <div className="provider-contact">
                  <div className="contact-item">
                    <span className="contact-icon">✉️</span>
                    <a href={`mailto:${service.providerEmail}`}>{service.providerEmail}</a>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">📱</span>
                    <a href={`tel:${service.providerPhone}`}>{service.providerPhone}</a>
                  </div>
                  {service.portfolioUrl && (
                    <div className="contact-item">
                      <span className="contact-icon">🔗</span>
                      <a href={service.portfolioUrl} target="_blank" rel="noopener noreferrer">
                        View Portfolio
                      </a>
                    </div>
                  )}
                </div>

                {/* Provider Stats */}
                <div className="provider-stats">
                  <div className="stat">
                    <span className="stat-value">100+</span>
                    <span className="stat-label">Projects</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">98%</span>
                    <span className="stat-label">Satisfied</span>
                  </div>
                </div>
              </div>

              {/* Back Button */}
              <button 
                className="btn btn-outline"
                style={{ width: '100%', marginTop: '16px' }}
                onClick={() => navigate('/services')}
              >
                ← Back to Services
              </button>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ServiceDetail;
