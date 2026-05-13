import React from 'react';

const ServiceFilters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortChange,
}) => {
  return (
    <div className="service-filters">
      {/* Category */}
      <div className="filter-group">
        <label htmlFor="filter-category">Category</label>
        <select
          id="filter-category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.title} value={cat.title}>
              {cat.title} {cat.count > 0 && `(${cat.count})`}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="filter-group">
        <label htmlFor="filter-price">Price Range</label>
        <select
          id="filter-price"
          value={priceRange}
          onChange={(e) => onPriceRangeChange(e.target.value)}
        >
          <option value="">Any Price</option>
          <option value="0-300">Under $300</option>
          <option value="300-600">$300 – $600</option>
          <option value="600-1000">$600 – $1,000</option>
          <option value="1000+">Over $1,000</option>
        </select>
      </div>

      {/* Rating */}
      <div className="filter-group">
        <label htmlFor="filter-rating">Minimum Rating</label>
        <select
          id="filter-rating"
          value={minRating}
          onChange={(e) => onMinRatingChange(e.target.value)}
        >
          <option value="">Any Rating</option>
          <option value="4">4+ ★★★★</option>
          <option value="3">3+ ★★★</option>
          <option value="2">2+ ★★</option>
          <option value="1">1+ ★</option>
        </select>
      </div>

     
    </div>
  );
};

export default ServiceFilters;