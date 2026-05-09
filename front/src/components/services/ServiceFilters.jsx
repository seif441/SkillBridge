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
              {cat.title}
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
        <label htmlFor="filter-rating">Rating</label>
        <select
          id="filter-rating"
          value={minRating}
          onChange={(e) => onMinRatingChange(e.target.value)}
        >
          <option value="">Any Rating</option>
          <option value="4.5">4.5+ ★</option>
          <option value="4.0">4.0+ ★</option>
          <option value="3.5">3.5+ ★</option>
        </select>
      </div>

      {/* Sort */}
      <div className="filter-group">
        <label htmlFor="filter-sort">Sort By</label>
        <select
          id="filter-sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="popular">Most Popular</option>
          <option value="rating">Highest Rated</option>
          <option value="price-low">Lowest Price</option>
          <option value="price-high">Highest Price</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );
};

export default ServiceFilters;
