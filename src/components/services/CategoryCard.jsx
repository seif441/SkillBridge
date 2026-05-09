import React from 'react';

const CategoryCard = ({ icon, title, description, count, delay = 0 }) => {
  return (
    <div
      className={`category-card animate-fade-in-up animate-delay-${delay}`}
      role="button"
      tabIndex={0}
    >
      <div className="category-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="category-count">{count} services</span>
    </div>
  );
};

export default CategoryCard;
