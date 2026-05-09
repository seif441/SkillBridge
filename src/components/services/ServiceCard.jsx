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
  } = service;

  const renderStars = (rating) => {
    const stars = [];
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) stars.push('★');
    if (hasHalf) stars.push('★');
    while (stars.length < 5) stars.push('☆');
    return stars.join('');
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
            <small>/hr</small>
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
