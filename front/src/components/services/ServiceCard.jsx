import React from 'react';
import Button from '../common/Button';

const ServiceCard = ({ service }) => {
  const {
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

  /* Render exactly 5 star characters — no more, no less */
  const renderStars = (value) => {
    const clamped = Math.min(Math.max(value, 0), 5);
    const full = Math.floor(clamped);
    const hasHalf = clamped % 1 >= 0.5;
    const empty = 5 - full - (hasHalf ? 1 : 0);
    return '★'.repeat(full) + (hasHalf ? '½' : '') + '☆'.repeat(empty);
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
          <Button variant="secondary" size="sm" style={{ width: '100%' }}>
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
