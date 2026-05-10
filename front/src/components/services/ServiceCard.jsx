import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

/**
 * ServiceCard Component
 * 
 * Displays a service in card format within the services grid.
 * Shows service image, title, provider, rating, price and a button to view details.
 * Clicking "View Details" navigates to the detailed service page.
 * 
 * @param {Object} service - Service object containing all service information
 */
const ServiceCard = ({ service }) => {
  // Hook to navigate to service detail page
  const navigate = useNavigate();

  const {
    id,
    image,
    title,
    provider,
    providerInitials,
    rating,
    reviewCount,
    price,
    description,
    badge,
    durationInDays,
  } = service;

  /**
   * Render star rating with full and half stars
   * Exactly 5 stars displayed - filled, half-filled, or empty
   * @param {number} value - Rating value (0-5)
   * @returns {string} Stars string representation
   */
  const renderStars = (value) => {
    const clamped = Math.min(Math.max(value, 0), 5);
    const full = Math.floor(clamped);
    const hasHalf = clamped % 1 >= 0.5;
    const empty = 5 - full - (hasHalf ? 1 : 0);
    return '★'.repeat(full) + (hasHalf ? '½' : '') + '☆'.repeat(empty);
  };

  /**
   * Handle View Details button click
   * Navigates to service detail page with service ID
   */
  const handleViewDetails = () => {
    navigate(`/services/${id}`);
  };

  return (
    <div className="service-card">
      <div className="service-card-image">
        <img src={image} alt={title} loading="lazy" />
        {badge && <span className="service-card-badge">{badge}</span>}
      </div>
      <div className="service-card-body">
        <h3 className="service-card-title">{title}</h3>
        <div className="service-card-provider">
          <div className="provider-avatar">{providerInitials}</div>
          <span className="provider-name">{provider}</span>
        </div>
        <p className="service-card-desc">{description}</p>
        <div className="service-card-footer">
          <div className="service-card-rating">
            {renderStars(rating)}{' '}
            <span>
              {rating} ({reviewCount})
            </span>
          </div>
          <div className="service-card-price">
            ${price}
            {durationInDays
              ? <small> / {durationInDays}d</small>
              : <small> flat</small>
            }
          </div>
        </div>
        <div style={{ marginTop: '16px' }}>
          {/* View Details button - links to service detail page */}
          <Button 
            variant="secondary" 
            size="sm" 
            style={{ width: '100%' }}
            onClick={handleViewDetails}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
