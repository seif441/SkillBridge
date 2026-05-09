import React from 'react';

const CategoryCard = ({ icon, title, description, count, delay = 0, onClick }) => {
  /* Allow keyboard activation for role="button" elements */
  const handleKeyDown = (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={`category-card animate-fade-in-up animate-delay-${delay}`}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      aria-label={`Browse ${title} — ${count} services available`}
    >
      <div className="category-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="category-count">{count} services</span>
    </div>
  );
};

export default CategoryCard;

