import React from 'react';

const CategoryCard = ({
  icon,
  title,
  description,
  delay = 0,
  onClick,
}) => {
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
      aria-label={`Browse ${title}`}
    >
      <div className="category-icon">{icon}</div>

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  );
};

export default CategoryCard;